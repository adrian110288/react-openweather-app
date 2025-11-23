import type { Dispatch, SetStateAction } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";

type Props = {
    mapType: string;
    setMapType: Dispatch<SetStateAction<string>>;
};

export default function MapTypeDropdown({ mapType, setMapType }: Props) {
    return (
        <div className="flex flex-col gap-2 items-start">
            <h2 className="text-xl font-semibold">Map Type</h2>
            <Select value={mapType} onValueChange={(value) => setMapType(value)}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Map Type" />
                </SelectTrigger>
                <SelectContent className="z-1001">
                    {types.map((type) => (
                        <SelectItem key={type.value} value={type.value} className="capitalize">
                            {type.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}

const types = [
    { value: "clouds_new", label: "Clouds" },
    { value: "precipitation_new", label: "Precipitation" },
    { value: "pressure_new", label: "Pressure" },
    { value: "wind_new", label: "Wind" },
    { value: "temp_new", label: "Temperature" },
];
