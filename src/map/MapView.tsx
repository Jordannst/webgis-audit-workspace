import { useEffect, useRef } from 'react';
import { createMap } from './createMap';

export function MapView() {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    const map = createMap(mapRef.current);
    return () => map.setTarget(undefined);
  }, []);

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />;
}
