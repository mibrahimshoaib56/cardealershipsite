import { useState } from 'react';

import Navbar              from './components/Navbar';
import Hero                from './components/Hero';
import BrandPreloader      from './components/global/BrandPreloader';
import CustomCursor        from './components/global/CustomCursor';
import FlagshipSpotlight   from './components/inventory/FlagshipSpotlight';
import MarquesStrip        from './components/shared/MarquesStrip';
import InventorySection    from './components/inventory/InventorySection';
import CinemaSection       from './components/cinema/CinemaSection';
import ImportSection       from './components/imports/ImportSection';
import HeritageSection     from './components/heritage/HeritageSection';
import TradeInSection      from './components/tradein/TradeInSection';
import ShowroomSection     from './components/showroom/ShowroomSection';
import Footer              from './components/footer/Footer';

import ScrollProgress      from './components/global/ScrollProgress';
import VIPConcierge        from './components/global/VIPConcierge';
import AdminPasscodeModal  from './components/admin/AdminPasscodeModal';
import AdminDashboard      from './components/admin/AdminDashboard';

import { useInventoryStore } from './store/inventoryStore';
import { useSiteSettings   } from './store/siteSettingsStore';

/**
 * Prestige Cars — Full Site
 * Phase 1 : Navbar + Cinematic Hero
 * Phase 2 : Curated Inventory Grid + Vehicle Telemetry Modal
 * Phase 3 : Import Pipeline · Heritage · Trade-In · Showroom · Footer
 * Phase 4 : Persistent Store · Admin Dashboard · Scroll FX · VIP Pill
 * Phase 4B: Smart Hero Video · Cinema Section · 3-Tab Admin · Site Settings
 */
export default function App() {
  const store    = useInventoryStore();
  const siteStore = useSiteSettings();

  /* ── Admin access state ──────────────────────────────────── */
  const [showPasscode, setShowPasscode] = useState(false);
  const [adminOpen,    setAdminOpen]    = useState(false);

  function handleAdminClick() {
    if (adminOpen) return;
    setShowPasscode(true);
  }
  function handlePasscodeSuccess() {
    setShowPasscode(false);
    setAdminOpen(true);
  }

  const { settings, videos, updateSettings, resetSettings, addVideo, deleteVideo, moveVideo } = siteStore;

  return (
    <>
      {/* ── Global chrome ─────────────────────────────────── */}
      <BrandPreloader brandPrimary={settings?.brandPrimary} brandSecondary={settings?.brandSecondary} />
      <CustomCursor />
      <ScrollProgress />
      <VIPConcierge whatsappNumber={settings.whatsappNumber} />

      {/* ── Page ──────────────────────────────────────────── */}
      <div style={{ background: '#060608', minHeight: '100vh' }}>
        <Navbar settings={settings} />
        <Hero   settings={settings} />
        <FlagshipSpotlight
          vehicle={store.vehicles.find(v => v.pinned && v.status !== 'Sold') || store.vehicles.find(v => v.status !== 'Sold')}
          onInspect={() => document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' })}
        />
        <InventorySection vehicles={store.vehicles} settings={settings} />
        <MarquesStrip />
        <CinemaSection    videos={videos} />
        <ImportSection />
        <HeritageSection />
        <TradeInSection />
        <ShowroomSection settings={settings} />
        <Footer settings={settings} onAdminClick={handleAdminClick} />
      </div>

      {/* ── Admin gate ───────────────────────────────────── */}
      {showPasscode && (
        <AdminPasscodeModal
          onSuccess={handlePasscodeSuccess}
          onClose={() => setShowPasscode(false)}
        />
      )}

      {/* ── Admin dashboard ──────────────────────────────── */}
      {adminOpen && (
        <AdminDashboard
          vehicles={store.vehicles}
          store={store}
          settings={settings}
          onUpdateSettings={updateSettings}
          onResetSettings={resetSettings}
          videos={videos}
          onAddVideo={addVideo}
          onDeleteVideo={deleteVideo}
          onMoveVideo={moveVideo}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </>
  );
}
