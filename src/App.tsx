import { useQuery } from "@tanstack/react-query";
import { Suspense, useState } from "react";
import { getGeocode } from "./api";
import "./App.css";
import AdditionalInfo from "./components/cards/AdditionalInfo";
import CurrentWeather from "./components/cards/CurrentWeather";
import DailyForecast from "./components/cards/DailyForecast";
import HourlyForecast from "./components/cards/HourlyForecast";
import LocationDropdown from "./components/drodowns/LocationDropdown";
import MapTypeDropdown from "./components/drodowns/MapTypeDropdown";
import Map from "./components/Map";
import locations from "./lib/locations";
import type { Coords } from "./types";
import CurrentSkeleton from "./components/skeletons/CurrentSkeleton";
import HourlySkeleton from "./components/skeletons/HourlySkeleton";
import DailySkeleton from "./components/skeletons/DailySkeleton";
import AdditionalInfoSkeleton from "./components/skeletons/AdditionalInfoSkeleton";

function App() {
  const [customCoords, setCustomCoords] = useState<Coords>({
    lat: 51.5074,
    lon: -0.1278,
  });
  const [mapType, setMapType] = useState("clouds_new");
  const [location, setLocation] = useState<string>(locations[0]);
  const { data: geocodeData } = useQuery({
    queryKey: ["geocode", location],
    queryFn: () => getGeocode(location),
  });

  const handleMapClick = (lat: number, lon: number) => {
    setCustomCoords({ lat, lon });
    setLocation("custom");
  };

  const coords =
    location === "custom"
      ? customCoords
      : {
          lat: geocodeData?.[0].lat ?? 0,
          lon: geocodeData?.[0].lon ?? 0,
        };

  return (
    <div className="flex flex-col gap-3 sm:gap-4 w-full">
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <LocationDropdown location={location} onLocationChange={setLocation} />
        <MapTypeDropdown mapType={mapType} setMapType={setMapType} />
      </div>
      <Map coords={coords} onMapClick={handleMapClick} mapType={mapType} />
      <Suspense fallback={<CurrentSkeleton />}>
        <CurrentWeather coords={coords} />
      </Suspense>
      <Suspense fallback={<HourlySkeleton />}>
        <HourlyForecast coords={coords} />
      </Suspense>
      <Suspense fallback={<DailySkeleton />}>
        <DailyForecast coords={coords} />
      </Suspense>
      <Suspense fallback={<AdditionalInfoSkeleton />}>
        <AdditionalInfo coords={coords} />
      </Suspense>
    </div>
  );
}

export default App;
