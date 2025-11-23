import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { locations } from "@/lib/locations";
import type { Dispatch, SetStateAction } from "react";

type Props = {
    location: string;
    onLocationChange: Dispatch<SetStateAction<string>>;
};

export default function LocationDropdown({
    location,
    onLocationChange,
}: Props) {
    return (
        <div className="flex flex-col gap-2 items-start">
            <h2 className="text-xl font-semibold">Location</h2>
            <Select value={location} onValueChange={onLocationChange}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent className="z-1001">
                    <SelectItem value="custom">Custom</SelectItem>
                    {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                            {location}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
