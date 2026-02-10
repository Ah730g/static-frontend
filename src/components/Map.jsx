import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import Pin from './Pin';

// Fix for default marker icons in react-leaflet
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function Map({ data }) {
  const position = [15.3567, 44.2002]; // Sana'a, Yemen coordinates
  
  if (!data || data.length === 0) {
    return (
      <MapContainer
        center={position}
        zoom={7}
        scrollWheelZoom={false}
        className="h-full rounded-md"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      </MapContainer>
    );
  }
  
  return (
    <MapContainer
      center={position}
      zoom={7}
      scrollWheelZoom={false}
      className="h-full rounded-md"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {data.map((d) => {
        return <Pin key={d.id} item={d} />;
      })}
    </MapContainer>
  );
}

export default Map;

