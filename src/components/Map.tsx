import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { Coords } from "../types";
import { useEffect } from "react";
// import { MaptilerLayer } from "@maptiler/leaflet-maptilersdk";

const API_KEY = import.meta.env.VITE_API_KEY;

type Props = {
    coords: Coords;
    onMapClick: (lat: number, lon: number) => void;
    // mapType: string;
};

export default function Map({ coords, onMapClick }: Props) {
// export default function Map({ coords, onMapClick, mapType }: Props) {
    const { lat, lon } = coords;
    return (
        <MapContainer
            center={[lat, lon]}
            zoom={5}
            style={{ width: "500px", height: "500px" }}
        >
            <MapClick onMapClick={onMapClick} coords={coords} />
            {/* <MapTileLayer /> */}
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[lat, lon]} />
        </MapContainer>
    );
}

function MapClick({
    onMapClick,
    coords,
}: {
    onMapClick: (lat: number, lon: number) => void;
    coords: Coords;
}) {
    const map = useMap();
    map.panTo([coords.lat, coords.lon]);

    map.on("click", (e) => {
        const { lat, lng } = e.latlng;
        onMapClick(lat, lng);
    });

    return null;
}

// function MapTileLayer() {
//     const map = useMap();

//     useEffect(() => {
//         const tileLayer = new MaptilerLayer({
//             style: "basic-dark",
//             apiKey: "IhKaCSDZTkOXDUTqcSbm",
//         });
//         tileLayer.addTo(map);

//         return () => {
//             map.removeLayer(tileLayer);
//         };
//     }, [map]);

//     return null;
// }
