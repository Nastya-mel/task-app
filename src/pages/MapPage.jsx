import { useState, useEffect } from 'react';
import YMap from '../components/YMap.jsx';

 
async function fetchCoords() {
  return { lat: 55.008, lon: 82.935 };  
}

export default function MapPage() {
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    fetchCoords().then(setCoords);
  }, []);

  if (!coords) {
    return <p>Загрузка карты...</p>;
  }

  return (
    <section>
      <h1>Карта</h1>
      <YMap lat={coords.lat} lon={coords.lon} />
    </section>
  );
}
