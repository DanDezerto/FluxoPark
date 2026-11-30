import React from "react";
import { createRoot } from "react-dom/client";
import { useQueryClient } from "@tanstack/react-query";
import { DriverHeader, ParkingCard } from "../components/driver/DriverComponents.jsx";
import { AppProviders } from "../providers/AppProviders.jsx";
import { readCollection } from "../lib/api.js";
import {getHourlyRate} from "../lib/parkingPricing.js";
import {getSpotFeatures, SPOT_FEATURES, toggleSpotFeature} from "../lib/spotFeatures.js";
import "../../paginaInicialMotorista-react.css";

		const PARKING_SEARCH_RADIUS_METERS = 4000;
		const WEEKDAYS = ["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];

		function coordinates(location) {
			return {
				lat:typeof location?.lat === "function" ? location.lat() : Number(location?.lat),
				lng:typeof location?.lng === "function" ? location.lng() : Number(location?.lng)
			};
		}

		function distanceBetween(first, second) {
			first = coordinates(first);
			second = coordinates(second);
			const radians = degrees => degrees * Math.PI / 180;
			const latitudeDifference = radians(second.lat - first.lat);
			const longitudeDifference = radians(second.lng - first.lng);
			const latitude = radians(first.lat);
			const otherLatitude = radians(second.lat);
			const value = Math.sin(latitudeDifference / 2) ** 2 +
				Math.cos(latitude) * Math.cos(otherLatitude) * Math.sin(longitudeDifference / 2) ** 2;
			return 6371000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
		}

		function openingHoursDescription(openingHours) {
			return Object.entries(openingHours || {}).flatMap(([weekday,hours]) =>
				hours?.open && hours?.close ? [`${WEEKDAYS[Number(weekday)]}: ${hours.open}–${hours.close}`] : []
			);
		}

		function databaseParkingOptions(parkings, spots) {
			return parkings
				.filter(parking => parking.partner && !(parking.banned && (!parking.banUntil || new Date(parking.banUntil) > new Date())))
				.map(parking => {
					const parkingSpots = spots.filter(spot => spot.parkingId === parking.id);
					const features = [...new Set(parkingSpots.flatMap(getSpotFeatures))];
					const hourlyRate = parkingSpots
						.flatMap(spot => getSpotFeatures(spot).map(feature => getHourlyRate(parking.hourlyRates, feature, 1)))
						.filter(rate => Number.isFinite(rate) && rate > 0)
						.sort((first, second) => first - second)[0] || 0;
					const location = parking.location && Number.isFinite(Number(parking.location.lat)) && Number.isFinite(Number(parking.location.lng))
						? {lat:Number(parking.location.lat),lng:Number(parking.location.lng)}
						: null;
					return {
						id:parking.id,
						parkingId:parking.id,
						googlePlaceId:parking.googlePlaceId,
						name:parking.name,
						address:parking.address,
						location,
						phone:parking.phone,
						openingHours:openingHoursDescription(parking.openingHours),
						walkingMinutes:Number.MAX_SAFE_INTEGER,
						distanceMeters:Number.MAX_SAFE_INTEGER,
						rating:0,
						reviewCount:0,
						hourlyRate,
						features,
						priceLevel:0,
						partner:parking.partner,
						source:"database",
						detailsLoaded:true
					};
				});
		}

		function googleParkingOptions(places, registeredPlaceIds) {
			return places.flatMap(place => {
				const location = coordinates(place.location);
				if (!place.id || registeredPlaceIds.has(place.id) ||
					!Number.isFinite(location.lat) || !Number.isFinite(location.lng)) return [];
				return [{
					id:`google-${place.id}`,
					placeId:place.id,
					name:place.displayName || "Estacionamento",
					address:place.formattedAddress || "Endereço não informado",
					location,
					phone:null,
					openingHours:[],
					walkingMinutes:Number.MAX_SAFE_INTEGER,
					distanceMeters:Number.MAX_SAFE_INTEGER,
					rating:Number(place.rating) || 0,
					reviewCount:Number(place.userRatingCount) || 0,
					hourlyRate:0,
					features:[],
					priceLevel:0,
					partner:false,
					source:"google",
					detailsLoaded:false,
					place,
					googleMapsURI:place.googleMapsURI
				}];
			});
		}

		function normalizedPlaceName(name) {
			return String(name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
		}

		function googlePlaceMatchesParking(parking, place) {
			if (parking.googlePlaceId) return parking.googlePlaceId === place.id;
			const nameMatches = normalizedPlaceName(parking.name) === normalizedPlaceName(place.displayName);
			return nameMatches && parking.location &&
				distanceBetween(parking.location,coordinates(place.location)) <= 100;
		}

		function parkingSearchStatus(result, destination) {
			const messages = [];
			if (result.count) {
				messages.push(`${result.count} estacionamento${result.count === 1 ? "" : "s"} encontrado${result.count === 1 ? "" : "s"} perto de ${destination}.`);
			} else if (result.placesError) {
				messages.push(`Não foi possível pesquisar estacionamentos no Google Places perto de ${destination}.`);
			} else {
				messages.push(`Nenhum estacionamento foi encontrado em até ${PARKING_SEARCH_RADIUS_METERS / 1000} km de ${destination}.`);
			}
			if (result.routeFailures) {
				messages.push(`${result.routeFailures} rota(s) a pé indisponível(is); confira a cota da Routes API.`);
			}
			if (result.placesError) {
				messages.push(`Falha no Google Places: ${result.placesError.message || String(result.placesError)}`);
			}
			if (result.databaseError) {
				messages.push(`Não foi possível carregar parceiros FluxoPark: ${result.databaseError.message || String(result.databaseError)}`);
			}
			if (result.ratingFailures) {
				messages.push(`Não foi possível consultar a nota Google de ${result.ratingFailures} parceiro(s).`);
			}
			if (result.unlinkedPartnerRatings) {
				messages.push(`${result.unlinkedPartnerRatings} parceiro(s) sem vínculo com um local do Google não recebeu nota Google; vincule o Place ID no cadastro do estacionamento.`);
			}
			return messages.join(" ");
		}

		function App() {
			const queryClient = useQueryClient();
			const [query, setQuery] = React.useState("");
			const selectedDestinationRef = React.useRef(null);
			const [destinationName, setDestinationName] = React.useState("");
			const [sort, setSort] = React.useState("distance");
			const [selected, setSelected] = React.useState(null);
			const [menuOpen, setMenuOpen] = React.useState(false);
			const [status, setStatus] = React.useState("Carregando estacionamentos cadastrados no banco...");
			const [options, setOptions] = React.useState([]);
			const [mapReady, setMapReady] = React.useState(false);
			const [mapsError, setMapsError] = React.useState("");
			const [selectedFeatures, setSelectedFeatures] = React.useState([]);
			const mapElement = React.useRef(null);
			const mapRef = React.useRef(null);
			const placesRef = React.useRef(null);
			const routesRef = React.useRef(null);
			const markersRef = React.useRef([]);
			const routeLinesRef = React.useRef([]);
			const destinationMarkerRef = React.useRef(null);
			const routesByIdRef = React.useRef(new Map());
			const destinationRef = React.useRef(null);
			const requestIdRef = React.useRef(0);
			const shownOptions = React.useMemo(() => options
				.filter(option => selectedFeatures.every(feature => option.features.includes(feature)))
				.sort((a, b) => sort === "rating" ? b.rating - a.rating : sort === "price" ? (a.hourlyRate ?? a.priceLevel ?? 99) - (b.hourlyRate ?? b.priceLevel ?? 99) : a.distanceMeters - b.distanceMeters), [options, selectedFeatures, sort]);

			React.useEffect(() => {
				const apiKey = window.FLUXOPARK_CONFIG?.googleMapsApiKey;
				if (!apiKey) {
					setMapsError("Google Maps sem configuração. Copie public/config.example.js para public/config.local.js e informe sua chave de API.");
					return;
				}
				if (!/^AIza[0-9A-Za-z_-]{35}$/.test(apiKey)) {
					setMapsError("A chave configurada não tem o formato de uma chave válida do Google Maps Platform. Atualize public/config.local.js.");
					return;
				}
				const previousAuthFailure = window.gm_authFailure;
				window.gm_authFailure = () => {
					setMapReady(false);
					setMapsError("O Google recusou a chave. Confira as restrições, APIs habilitadas e faturamento no Google Cloud.");
				};
				window.initFluxoParkMap = async () => {
					try {
						mapRef.current = new google.maps.Map(mapElement.current, {
							center: {lat:-22.8964, lng:-43.1246},
							zoom: 14,
							mapTypeControl: false,
							streetViewControl: false,
							fullscreenControl: false
						});
						const [{Place}, {Route}] = await Promise.all([
							google.maps.importLibrary("places"),
							google.maps.importLibrary("routes")
						]);
						placesRef.current = Place;
						routesRef.current = Route;
						setMapReady(true);
						setMapsError("");
					} catch(error) {
						console.error("Falha ao iniciar Places API (New) ou Routes API.", error);
						setMapsError("Não foi possível iniciar a busca. Confira Places API (New), Routes API e faturamento no Google Cloud.");
					}
				};
				const script = document.createElement("script");
				script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&loading=async&callback=initFluxoParkMap&v=weekly`;
				script.async = true;
				script.onerror = () => setMapsError("Não foi possível carregar o Google Maps. Verifique a chave e a conexão.");
				document.head.appendChild(script);
				return () => {
					delete window.initFluxoParkMap;
					window.gm_authFailure = previousAuthFailure;
					script.remove();
				};
			}, []);

			function updateMapMarkers(places, destination) {
				markersRef.current.forEach(marker => marker.setMap(null));
				markersRef.current = [];
				routeLinesRef.current.forEach(line => line.setMap(null));
				routeLinesRef.current = [];
				routesByIdRef.current.clear();
				if (destinationMarkerRef.current) destinationMarkerRef.current.setMap(null);
				if (destination) {
					destinationMarkerRef.current = new google.maps.Marker({map:mapRef.current, position:destination, title:"Seu destino", icon:{path:google.maps.SymbolPath.CIRCLE, scale:10, fillColor:"#ef4444", fillOpacity:1, strokeColor:"#fff", strokeWeight:3}});
				}
				places.forEach((place, index) => {
					const marker = new google.maps.Marker({map:mapRef.current, position:place.location, title:place.partner ? `${place.name} (parceiro)` : place.name, label:{text:String(index + 1), color:"#fff", fontWeight:"700"}, icon:{path:google.maps.SymbolPath.CIRCLE, scale:10, fillColor:place.partner ? "#7c3aed" : "#416cf2", fillOpacity:1, strokeColor:"#fff", strokeWeight:3}});
					marker.addListener("click", () => {
						const option = optionsRef.current.find(item => item.id === place.id);
						if (option) selectParking(option);
					});
					markersRef.current.push(marker);
				});
				const bounds = new google.maps.LatLngBounds();
				if (destination) bounds.extend(destination);
				places.forEach(place => bounds.extend(place.location));
				if (places.length || destination) mapRef.current.fitBounds(bounds, 48);
			}

			async function searchAround(location, label) {
				if (!placesRef.current || !routesRef.current || !mapRef.current) throw new Error("O Google Maps ainda está carregando. Tente novamente em instantes.");
				const requestId = ++requestIdRef.current;
				let databaseOptions = [];
				let databaseError;
				try {
					const [parkings,spots] = await Promise.all([
						queryClient.fetchQuery({queryKey:["parkings"],queryFn:() => readCollection("parkings")}),
						queryClient.fetchQuery({queryKey:["spots"],queryFn:() => readCollection("spots")})
					]);
					databaseOptions = databaseParkingOptions(parkings,spots);
				} catch(error) {
					console.error("Não foi possível carregar os estacionamentos parceiros do FluxoPark.", error);
					databaseError = error;
				}
				let googlePlaces = [];
				let googleCandidates = [];
				let placesError;
				try {
					const {places = []} = await placesRef.current.searchNearby({
						fields:["id","displayName","formattedAddress","location","googleMapsURI","rating","userRatingCount"],
						locationRestriction:{center:coordinates(location),radius:PARKING_SEARCH_RADIUS_METERS},
						includedTypes:["parking"],
						maxResultCount:20
					});
					googlePlaces = places;
				} catch(error) {
					console.error("Não foi possível buscar estacionamentos próximos no Google Places.", error);
					placesError = error;
				}
				const matchedPlaceIds = new Set();
				const ratedDatabaseOptions = databaseOptions.map(option => {
					const googlePlace = googlePlaces.find(place => googlePlaceMatchesParking(option,place));
					if (!googlePlace) return option;
					matchedPlaceIds.add(googlePlace.id);
					return {
						...option,
						rating:Number(googlePlace.rating) || 0,
						reviewCount:Number(googlePlace.userRatingCount) || 0,
						place:googlePlace,
						googleMapsURI:googlePlace.googleMapsURI
					};
				});
				const databaseCandidates = ratedDatabaseOptions
					.filter(option => option.location && distanceBetween(option.location,location) <= PARKING_SEARCH_RADIUS_METERS);
				const registeredPlaceIds = new Set([
					...ratedDatabaseOptions.map(option => option.googlePlaceId).filter(Boolean),
					...matchedPlaceIds
				]);
				googleCandidates = googleParkingOptions(googlePlaces,registeredPlaceIds);
				const candidates = [...databaseCandidates,...googleCandidates]
					.sort((first,second) => distanceBetween(first.location,location) - distanceBetween(second.location,location))
					.slice(0,10);
				let routeFailures = 0;
				let ratingFailures = 0;
				const results = await Promise.all(candidates.map(async option => {
					let ratedOption = option;
					if (option.partner && option.googlePlaceId && !option.place) {
						const place = new placesRef.current({id:option.googlePlaceId});
						try {
							await place.fetchFields({fields:["rating","userRatingCount","googleMapsURI"]});
							ratedOption = {
								...option,
								rating:Number(place.rating) || 0,
								reviewCount:Number(place.userRatingCount) || 0,
								place,
								googleMapsURI:place.googleMapsURI
							};
						} catch(error) {
							ratingFailures += 1;
							console.warn(`Não foi possível consultar a nota Google de ${option.name}.`, error);
						}
					}
					const straightLineDistance = distanceBetween(ratedOption.location,location);
					let distanceMeters = Math.round(straightLineDistance);
					let walkingMinutes = Number.MAX_SAFE_INTEGER;
					try {
						const result = await routesRef.current.computeRoutes({origin:ratedOption.location, destination:location, travelMode:"WALKING", fields:["distanceMeters","durationMillis","path","viewport"]});
						const route = result.routes?.[0];
						if (route) {
							distanceMeters = route.distanceMeters;
							walkingMinutes = Math.max(1, Math.round(route.durationMillis / 60000));
							routesByIdRef.current.set(ratedOption.id, route);
						} else {
							routeFailures += 1;
						}
					} catch(error) {
						routeFailures += 1;
						console.warn(`Não foi possível calcular a rota a pé para ${ratedOption.name}.`, error);
					}
					return {
						...ratedOption,
						walkingMinutes,
						distanceMeters
					};
				}));
				if (requestId !== requestIdRef.current) return null;
				optionsRef.current = results;
				setOptions(results);
				destinationRef.current = location;
				setDestinationName(label);
				setSelected(null);
				updateMapMarkers(results, location);
				const unlinkedPartnerRatings = results.filter(option => option.partner && !option.place && !option.googlePlaceId).length;
				return {count:results.length,routeFailures,placesError,databaseError,ratingFailures,unlinkedPartnerRatings};
			}
			const optionsRef = React.useRef([]);

			async function loadDatabaseParkings() {
				setStatus("Carregando estacionamentos cadastrados no banco...");
				try {
					const [parkings, spots] = await Promise.all([
						queryClient.fetchQuery({queryKey:["parkings"], queryFn:() => readCollection("parkings")}),
						queryClient.fetchQuery({queryKey:["spots"], queryFn:() => readCollection("spots")})
					]);
					const databaseOptions = databaseParkingOptions(parkings,spots);
					optionsRef.current = databaseOptions;
					setOptions(databaseOptions);
					setDestinationName("");
					setSelected(null);
					destinationRef.current = null;
					if (mapRef.current) updateMapMarkers(databaseOptions.filter(option => option.location), null);
					setStatus(databaseOptions.length
						? `${databaseOptions.length} estacionamento(s) parceiro(s) carregado(s) do banco. Informe um destino para calcular proximidade e rotas.`
						: "O banco ainda não possui estacionamentos parceiros ativos. Pesquise um destino para encontrar locais no Google Maps.");
				} catch(error) {
					console.error("Não foi possível carregar os estacionamentos do banco.", error);
					setStatus(`Falha ao carregar estacionamentos: ${error.message || "erro ao consultar a API local."} Verifique se a API e o PostgreSQL estão ativos.`);
				}
			}

			React.useEffect(() => {
				void loadDatabaseParkings();
			}, []);

			React.useEffect(() => {
				if (mapReady && !destinationRef.current && options.length) {
					updateMapMarkers(options.filter(option => option.location), null);
				}
			}, [mapReady,options]);

			async function submitSearch(event) {
				event.preventDefault();
				const destination = query.trim();
				if (!destination) return;
				setSelected(null);
				if (!mapReady) {
					setStatus("Os estacionamentos cadastrados continuam disponíveis. Configure o Google Maps para localizar destinos e calcular rotas.");
					return;
				}
				setStatus("Procurando o destino e estacionamentos próximos...");
				try {
					let place = selectedDestinationRef.current;
					if (place) {
						await place.fetchFields({fields:["displayName","formattedAddress","location"]});
					} else {
						const {places} = await placesRef.current.searchByText({textQuery:destination, fields:["displayName","formattedAddress","location"], maxResultCount:1, region:"br"});
						place = places?.[0];
					}
					if (!place?.location) throw new Error("Destino não encontrado. Tente informar o endereço completo e a cidade.");
					const result = await searchAround(place.location, place.formattedAddress || destination);
					if (result) setStatus(parkingSearchStatus(result,place.formattedAddress || destination));
				} catch(error) {
					console.error("Falha ao pesquisar destino e estacionamentos.", error);
					setStatus(error.message || "Não foi possível concluir a busca.");
				}
			}

			function showRoute(option) {
				if (!option.location || !mapRef.current || !destinationRef.current) return;
				routeLinesRef.current.forEach(line => line.setMap(null));
				routeLinesRef.current = [];
				const route = routesByIdRef.current.get(option.id);
				if (route) {
					routeLinesRef.current = route.createPolylines();
					routeLinesRef.current.forEach(line => {
						line.setOptions({strokeColor:"#f2684a", strokeOpacity:.9, strokeWeight:5});
						line.setMap(mapRef.current);
					});
					if (route.viewport) mapRef.current.fitBounds(route.viewport, 48);
					else mapRef.current.panTo(option.location);
				} else {
					mapRef.current.panTo(option.location);
					mapRef.current.setZoom(16);
				}
			}

			function selectParking(option) {
				setSelected(option.id);
				showRoute(option);
				expandPlace(option);
				window.requestAnimationFrame(() => {
					document.getElementById(`parking-${option.id}`)?.scrollIntoView({behavior:"smooth", block:"center"});
				});
			}

			async function expandPlace(option) {
				if (!option.place || option.detailsLoaded) return;
				try {
					await option.place.fetchFields({fields:["formattedAddress","nationalPhoneNumber","regularOpeningHours","photos","reviews","rating","userRatingCount","googleMapsURI"]});
					const details = option.place;
					const updated = {...option, address:details.formattedAddress || option.address, phone:details.nationalPhoneNumber, openingHours:details.regularOpeningHours?.weekdayDescriptions || [], photos:details.photos?.slice(0,4).map(photo => photo.getURI({maxWidth:240,maxHeight:120})) || [], reviews:details.reviews || [], rating:Number(details.rating) || option.rating || 0, reviewCount:Number(details.userRatingCount) || option.reviewCount || 0, googleMapsURI:details.googleMapsURI || option.googleMapsURI, detailsLoaded:true};
					optionsRef.current = optionsRef.current.map(item => item.id === option.id ? updated : item);
					setOptions(optionsRef.current);
				} catch(error) {
					console.error("Falha ao carregar detalhes do estacionamento.", error);
					setStatus(`Não foi possível carregar os detalhes: ${error.message}`);
				}
			}

			function toggleSelection(option) {
				const nextId = selected === option.id ? null : option.id;
				setSelected(nextId);
				if (nextId) {
					showRoute(option);
					expandPlace(option);
				} else {
					routeLinesRef.current.forEach(line => line.setMap(null));
					routeLinesRef.current = [];
				}
			}

			function useMyLocation() {
				if (!navigator.geolocation) {
					setStatus("A geolocalização não está disponível neste navegador.");
					return;
				}
				setStatus("Obtendo sua localização...");
				navigator.geolocation.getCurrentPosition(position => {
					const location = {lat:position.coords.latitude, lng:position.coords.longitude};
					if (mapRef.current) mapRef.current.setCenter(location);
					if (mapReady) searchAround(location, "Minha localização")
						.then(result => {if (result) setStatus(parkingSearchStatus(result,"sua localização"));})
						.catch(error => setStatus(error.message));
					else setStatus("Localização encontrada. Configure o Google Maps para buscar estacionamentos.");
				}, error => {
					setStatus(error.code === error.PERMISSION_DENIED ? "Permita o acesso à localização nas configurações do navegador." : "Não foi possível obter sua localização.");
				}, {enableHighAccuracy:true, timeout:10000});
			}

			function reservationUrl(option) {
				const params = new URLSearchParams({parkingId:option.parkingId});
				return `paginaReserva.html?${params.toString()}`;
			}

			return (
				<div className="min-h-screen bg-white text-[#172749]">
					<DriverHeader
						query={query}
						onQueryChange={value => {
							selectedDestinationRef.current = null;
							setQuery(value);
						}}
						onSelectDestination={place => {selectedDestinationRef.current = place;}}
						mapReady={mapReady}
						onSearch={submitSearch}
						menuOpen={menuOpen}
						onToggleMenu={() => setMenuOpen(!menuOpen)}
					/>

					<main className="mx-auto grid max-w-[1500px] gap-7 px-4 py-6 sm:px-7 lg:grid-cols-[minmax(330px,0.78fr)_minmax(0,1.5fr)] lg:gap-10 lg:px-10 lg:py-8">
						<section aria-labelledby="results-title" className="order-2 flex min-w-0 flex-col lg:order-1">
							<div className="flex items-start justify-between border-b border-[#e5e7eb] pb-4">
								<div><p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#416cf2]">Busca inteligente</p><h1 id="results-title" className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">Estacionamentos <span className="text-[#416cf2]">próximos</span></h1></div>
							</div>
							<fieldset className="mt-3 flex flex-wrap items-center gap-2">
								<legend className="sr-only">Filtrar por características da vaga</legend>
								<span className="text-xs font-semibold text-[#526079]">Vagas com tags:</span>
								{SPOT_FEATURES.map(feature => <label key={feature} className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold ${selectedFeatures.includes(feature) ? "border-[#6250b5] bg-[#eee8ff] text-[#6236bc]" : "border-[#d9dee8] bg-white text-[#526079]"}`}>
									<input type="checkbox" className="sr-only" checked={selectedFeatures.includes(feature)} onChange={event => setSelectedFeatures(current => toggleSpotFeature(current, feature, event.target.checked))} />{feature}
								</label>)}
							</fieldset>
							<div className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs text-[#68738a]">
								<span>{shownOptions.length} {shownOptions.length === 1 ? "opção encontrada" : "opções encontradas"}</span>
								<label className="flex items-center gap-1.5 font-semibold text-[#34415c]" htmlFor="preview-sort">Ordenar por
									<select id="preview-sort" value={sort} onChange={event => setSort(event.target.value)} className="max-w-[140px] rounded-md border border-[#e1e4eb] bg-white px-2 py-1.5 text-xs text-[#34415c] outline-none focus:border-[#416cf2]">
										<option value="distance">Proximidade</option><option value="rating">Nota</option><option value="price">Preço</option>
									</select>
								</label>
							</div>
							<div className="grid gap-2.5">
								{shownOptions.map((option, index) => <ParkingCard
									key={option.id}
									option={option}
									index={index}
									isSelected={selected === option.id}
									onSelect={() => toggleSelection(option)}
									reservationHref={reservationUrl(option)}
								/>)}
								{shownOptions.length === 0 && <div className="rounded-xl border border-dashed border-[#d7dce6] px-4 py-9 text-center text-sm text-[#68738a]">{options.length ? "Nenhum estacionamento corresponde aos filtros selecionados." : status.startsWith("Carregando") ? "Carregando estacionamentos..." : status.startsWith("Procurando") ? "Buscando estacionamentos próximos..." : status}</div>}
							</div>
							<div className="mt-auto flex items-center gap-2 border-t border-[#e5e7eb] pt-3 text-[11px] text-[#758098]"><span className={`h-2 w-2 rounded-full ${status.includes("Falha") ? "bg-red-500" : "bg-[#17a66a]"}`}></span>{status}</div>
						</section>

						<section aria-label="Mapa dos estacionamentos" className="order-1 min-w-0 lg:order-2">
							<div className="flex h-12 items-center justify-between rounded-t-xl border border-[#dedfe4] bg-[#f0eff0] px-4">
								<div className="flex items-center gap-2.5 font-display text-sm font-semibold text-[#303b50] sm:text-base"><span className="text-xl text-[#4285f4]">◆</span> {mapReady ? "Rotas do Google Maps" : "Mapa de referência"}</div>
								<button type="button" onClick={useMyLocation} aria-label="Usar minha localização" title="Usar minha localização" className="grid h-8 w-8 place-items-center rounded-lg border border-[#d8dbe2] bg-white text-lg text-[#33415f] transition hover:border-[#416cf2] hover:text-[#416cf2]">◎</button>
							</div>
							<div className="map-grid relative h-[320px] overflow-hidden border-x border-b border-[#dedfe4] sm:h-[390px] lg:h-[min(60vh,570px)] lg:min-h-[430px]">
								<div className="absolute inset-0 bg-[#e9eee1]/25"></div><div className="map-river"></div><div className="map-road map-road-one"></div><div className="map-road map-road-two"></div><div className="map-road map-road-three"></div>
								<div id="google-map" ref={mapElement} className="google-map-canvas" aria-label="Mapa Google Maps"></div>
							{!mapReady && <div className="absolute inset-0 z-20 grid place-items-center bg-white/75 p-5 text-center backdrop-blur-[2px]" role={mapsError ? "alert" : "status"}>
								<div className="max-w-md rounded-xl border border-[#dfe3eb] bg-white p-5 shadow-lg">
									<strong className="block font-display text-base text-[#172749]">{mapsError ? "Mapa indisponível" : "Carregando Google Maps…"}</strong>
									<p className="mt-2 text-sm leading-6 text-[#526079]">{mapsError || "Aguarde enquanto o mapa é inicializado."}</p>
									{destinationName && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destinationName)}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-10 items-center rounded-lg bg-[#416cf2] px-4 text-sm font-semibold text-white hover:bg-[#315bd4]">Abrir destino no Google Maps</a>}
								</div>
							</div>}
								<div className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-lg border border-white/70 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm"><strong className="block font-display text-xs text-[#172749]">{destinationName || "Digite um destino para começar"}</strong><span className="mt-0.5 block text-[11px] text-[#68738a]">{destinationRef.current ? "Google Maps" : "Prévia ilustrativa do mapa"}</span></div>
								{!mapReady && <div className="absolute right-3 top-3 z-10 flex flex-col overflow-hidden rounded-lg border border-[#d6d8de] bg-white shadow-sm"><button type="button" aria-label="Aproximar mapa" className="h-9 w-9 border-b border-[#e5e7eb] text-xl text-[#46536d] hover:bg-[#f4f6fa]">+</button><button type="button" aria-label="Afastar mapa" className="h-9 w-9 text-xl text-[#46536d] hover:bg-[#f4f6fa]">−</button></div>}
							</div>
							<div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-[11px] text-[#68738a]"><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ef4444]"></i>Destino</span><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#416cf2]"></i>Google Maps</span><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#7c3aed]"></i>Parceiro FluxoPark</span><span className="ml-auto text-[#9098a8]">{mapReady ? "Google Places · rotas a pé" : "Configure o Maps para pesquisar"}</span></div>
							{mapsError && <div role="status" className="rounded-lg bg-[#fff7e8] px-3 py-2 text-xs text-[#815b12]">A busca por destino e as rotas estão indisponíveis; parceiros cadastrados ainda podem aparecer na lista. {mapsError}</div>}
						</section>
					</main>
				</div>
			);
		}
		createRoot(document.getElementById("root")).render(<AppProviders><App /></AppProviders>);
