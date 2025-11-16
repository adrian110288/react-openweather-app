import { weatherSchema } from "./schemas/weatherSchema";

const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function getWeather({ lat, lon }: { lat: number; lon: number }) {
    const res = await fetch(
        `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=imperial&exclude=minutely,alerts&appid=${OPENWEATHER_API_KEY}`
    );
    const data = await res.json();
    return weatherSchema.parse(data);
}
