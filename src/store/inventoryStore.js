/**
 * Prestige Cars — Inventory Store
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for inventory state.
 * Persists to localStorage under the key "pc_inventory".
 * Architecture note: replace the two localStorage helpers
 * (load / save) with Supabase/Firebase calls to migrate
 * to a backend without changing any consumer component.
 */

import { useState, useEffect, useCallback } from 'react';
import { inventory as DEFAULT_INVENTORY, STATUS } from '../data/inventoryData';

const STORAGE_KEY = 'pc_inventory';

/* ── Additional admin-only statuses ───────────────────────────── */
export const ALL_STATUSES = {
  ...STATUS,
  RESERVED: 'Reserved',
  SOLD:     'Sold',
};

/* ── Persistence helpers (swap these for Supabase later) ──────── */
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* storage unavailable */ }
  return null;
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch { /* storage unavailable */ }
}

/* ── ID generator ─────────────────────────────────────────────── */
export function generateId() {
  return `vehicle-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/* ── Export helpers ───────────────────────────────────────────── */
export function exportAsJSON(vehicles) {
  const blob = new Blob([JSON.stringify(vehicles, null, 2)], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `prestige-inventory-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportAsJS(vehicles) {
  const lines = [
    `// Prestige Cars — Inventory Export — ${new Date().toLocaleString()}`,
    `// Paste into src/data/inventoryData.js to make permanent.\n`,
    `export const inventory = ${JSON.stringify(vehicles, null, 2)};`,
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/javascript' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `inventoryData-${new Date().toISOString().slice(0,10)}.js`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ── The hook ─────────────────────────────────────────────────── */
export function useInventoryStore() {
  const [vehicles, setVehicles] = useState(() => {
    return loadFromStorage() ?? DEFAULT_INVENTORY;
  });
  const [loading, setLoading] = useState(true);

  /* Hydrate from Neon via /api/inventory on mount */
  useEffect(() => {
    let active = true;
    fetch('/api/inventory')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (!Array.isArray(data)) { setLoading(false); return; }
        if (data.length === 0) {
          // Seed Neon on first run
          fetch('/api/inventory', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(DEFAULT_INVENTORY),
          }).catch(() => {});
          setLoading(false);
          return;
        }
        setVehicles(data);
        saveToStorage(data);
        setLoading(false);
      })
      .catch(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  /* Persist to localStorage cache on every change */
  useEffect(() => {
    saveToStorage(vehicles);
  }, [vehicles]);

  const addVehicle = useCallback(vehicle => {
    const newVehicle = { ...vehicle, id: generateId() };
    setVehicles(v => [...v, newVehicle]);
    fetch('/api/inventory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newVehicle),
    }).catch(() => {});
  }, []);

  const updateVehicle = useCallback(updated => {
    setVehicles(v => v.map(x => x.id === updated.id ? updated : x));
    fetch('/api/inventory', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    }).catch(() => {});
  }, []);

  const deleteVehicle = useCallback(id => {
    setVehicles(v => v.filter(x => x.id !== id));
    fetch(`/api/inventory?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }).catch(() => {});
  }, []);

  const updateStatus = useCallback((id, status) => {
    setVehicles(v => {
      const next = v.map(x => x.id === id ? { ...x, status } : x);
      const updated = next.find(x => x.id === id);
      if (updated) {
        fetch('/api/inventory', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updated),
        }).catch(() => {});
      }
      return next;
    });
  }, []);

  const resetToDefaults = useCallback(() => {
    setVehicles(DEFAULT_INVENTORY);
    saveToStorage(DEFAULT_INVENTORY);
    fetch('/api/inventory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(DEFAULT_INVENTORY),
    }).catch(() => {});
  }, []);

  return {
    vehicles,
    loading,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    updateStatus,
    resetToDefaults,
  };
}
