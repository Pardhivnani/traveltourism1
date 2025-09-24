import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapView({ places = [] }){
  const center = places.length ? [places[0].geometry.location.lat, places[0].geometry.location.lng] : [28.6139,77.2090];
  return (
    <MapContainer center={center} zoom={13} style={{ height: '400px', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {places.map(p => (
        <Marker key={p.place_id} position={[p.geometry.location.lat, p.geometry.location.lng]}>
          <Popup>{p.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}