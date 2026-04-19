import { MapView } from './map/MapView';
import './styles.css';

export default function App() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <p className="eyebrow">Visit Verification</p>
        <h1>Audit prototype workspace</h1>
        <p className="copy">
          Stack locked: Vite, React, TypeScript, OpenLayers, TanStack Query, and Supabase.
        </p>
      </aside>
      <section className="map-panel">
        <MapView />
      </section>
    </main>
  );
}
