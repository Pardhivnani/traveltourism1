import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import MapView from './MapView';

export default function Dashboard({ user }){
  const [coords,setCoords] = useState(user.coords);
  const [weather,setWeather] = useState(null);
  const [places,setPlaces] = useState({ hotels: [], tourist: [], petrol: [] });
  const [helpers, setHelpers] = useState([]);

  useEffect(()=>{
    const run = async () => {
      try{
        if (coords){
          const w = await API.get(`/places/weather?lat=${coords.latitude}&lon=${coords.longitude}`);
          setWeather(w.data);
          const hotels = await API.get(`/places/nearby?lat=${coords.latitude}&lng=${coords.longitude}&type=lodging&radius=5000&maxprice=2`);
          const tourist = await API.get(`/places/nearby?lat=${coords.latitude}&lng=${coords.longitude}&type=tourist_attraction&radius=5000`);
          const petrol = await API.get(`/places/nearby?lat=${coords.latitude}&lng=${coords.longitude}&type=gas_station&radius=5000`);
          setPlaces({ hotels: hotels.data.results, tourist: tourist.data.results, petrol: petrol.data.results });
        } else {
          const h = await API.get('/places/helpers?city=default');
          setHelpers(h.data.helpers || []);
        }
      }catch(err){ console.error(err); }
    };
    run();
  }, [coords]);

  return (
    <div>
      <h2>Welcome back</h2>
      {weather && <div>Temp: {weather.current.temp}°C</div>}
      <h3>Top tourist spots</h3>
      <ul>{places.tourist.map(p => <li key={p.place_id}>{p.name} — rating {p.rating}</li>)}</ul>
      <h3>Hotels under budget</h3>
      <ul>{places.hotels.map(p => <li key={p.place_id}>{p.name} — price_level {p.price_level || 'N/A'}</li>)}</ul>
      <h3>Nearby petrol bunks / garages</h3>
      <ul>{places.petrol.map(p => <li key={p.place_id}>{p.name}</li>)}</ul>

      {!coords && <div>
        <h3>Helpers near you</h3>
        <ul>{helpers.map(h => <li key={h.phone}>{h.name} — {h.phone}</li>)}</ul>
      </div>}

      <MapView places={[...places.tourist, ...places.hotels]} />
    </div>
  );
}