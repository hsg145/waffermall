import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';
import { INITIAL_STORE_STATE } from '../data/mock-settings';
import { mallReducer, type MallAction } from '../lib/store-logic';
import type { MallStoreState } from '../types/mall';

const STORAGE_KEY = 'waffer_maana_mall_preview_state_v10';

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface MallContextValue {
  state: MallStoreState;
  dispatch: React.Dispatch<MallAction>;
  toasts: ToastItem[];
  showToast: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
}

const MallContext = createContext<MallContextValue | null>(null);

function loadInitialState(): MallStoreState {
  if (typeof window === 'undefined') return INITIAL_STORE_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STORE_STATE;
    const parsed = JSON.parse(raw) as Partial<MallStoreState>;
    if (!parsed || !Array.isArray(parsed.categories) || !Array.isArray(parsed.offers)) {
      return INITIAL_STORE_STATE;
    }
    return {
      ...INITIAL_STORE_STATE,
      ...parsed,
      homepage: { ...INITIAL_STORE_STATE.homepage, ...(parsed.homepage ?? {}) },
      mallInfo: { ...INITIAL_STORE_STATE.mallInfo, ...(parsed.mallInfo ?? {}) },
      siteSettings: { ...INITIAL_STORE_STATE.siteSettings, ...(parsed.siteSettings ?? {}) },
    };
  } catch {
    return INITIAL_STORE_STATE;
  }
}

export function MallProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(mallReducer, undefined, loadInitialState);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [state]);

  const showToast = (message: string, type: ToastItem['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <MallContext.Provider
      value={{
        state,
        dispatch,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </MallContext.Provider>
  );
}

export function useMallStore() {
  const ctx = useContext(MallContext);
  if (!ctx) {
    throw new Error('useMallStore must be used within MallProvider');
  }
  return ctx;
}
