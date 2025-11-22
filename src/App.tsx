import { useState } from "react";
import "./App.css";
import AdditionalInfo from "./components/cards/AdditionalInfo";
import CurrentWeather from "./components/cards/CurrentWeather";
import DailyForecast from "./components/cards/DailyForecast";
import HourlyForecast from "./components/cards/HourlyForecast";
import Map from "./components/Map";
import type { Coords } from "./types";

function App() {
    const [coords, setCoords] = useState<Coords>({ lat: 51.5074, lon: -0.1278 });

    const handleMapClick = (lat: number, lon: number) => {
        setCoords({ lat, lon });
    };

    return (
        <div className="flex flex-col gap-4">
            <Map coords={coords} onMapClick={handleMapClick} />
            <CurrentWeather coords={coords} />
            <HourlyForecast coords={coords} />
            <DailyForecast coords={coords} />
            <AdditionalInfo coords={coords} />
        </div>
    );
}

export default App;
