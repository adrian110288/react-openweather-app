import "./App.css";
import { useQuery } from "@tanstack/react-query";
import { getWeather } from "./api";
import DailyForecast from "./components/cards/DailyForecast";
import HourlyForecast from "./components/cards/HourlyForecast";
import CurrentWeather from "./components/cards/CurrentWeather";
import AdditionalInfo from "./components/cards/AdditionalInfo";

function App() {
    const { data } = useQuery({
        queryKey: ["weather"],
        queryFn: () => getWeather({ lat: 51.5074, lon: -0.1278 }),
    });

    return (
        <div className="flex flex-col gap-4">
            <CurrentWeather coords={{ lat: 51.5074, lon: -0.1278 }} />
            <HourlyForecast coords={{ lat: 51.5074, lon: -0.1278 }} />
            <DailyForecast coords={{ lat: 51.5074, lon: -0.1278 }} />
            <AdditionalInfo coords={{ lat: 51.5074, lon: -0.1278 }} />
        </div>
    );
}

export default App;
