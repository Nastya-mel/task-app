import { useRef, useEffect } from 'react';

export default function YMap({ lat, lon }) {
  const containerRef = useRef(null);  
  const mapRef = useRef(null);        

  
  useEffect(() => {
    function createMap() {
      if (!containerRef.current || mapRef.current) return;
      mapRef.current = new window.ymaps.Map(containerRef.current, {
        center: [lat, lon],
        zoom: 15,
      });
    }
    if (window.ymaps) {
      window.ymaps.ready(createMap);
    }
  }, []);
 
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.geoObjects.removeAll();
    mapRef.current.geoObjects.add(new window.ymaps.Placemark([lat, lon]));
    mapRef.current.setCenter([lat, lon]);
  }, [lat, lon]);

  return <div ref={containerRef} className="map" />;
}
