import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { tryOneTimeChunkReload } from './engine/utils/lazyWithRetry';

if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    tryOneTimeChunkReload();
  });

  // Guard against mobile browsers stuck in "Desktop site" (~980px viewport on a ~390px touch phone).
  // Never activates on laptops/desktops (which have fine pointer / hover) or tablets (screen >= 540px).
  const syncMobileViewportGuard = () => {
    const root = document.documentElement;
    const isCoarseTouchOnly =
      window.matchMedia('(pointer: coarse)').matches &&
      window.matchMedia('(hover: none)').matches;
    const physicalMin = Math.min(window.screen.width || 0, window.screen.height || 0);
    const vv = window.visualViewport;
    const vvPhysicalWidth = vv && vv.scale > 0 ? vv.width * vv.scale : 0;
    const isZoomedOutPhone =
      Boolean(vv && vv.scale > 0 && vv.scale < 0.72 && vvPhysicalWidth > 0 && vvPhysicalWidth <= 540);
    const isPhoneScreen = (physicalMin > 0 && physicalMin <= 520) || isZoomedOutPhone;
    const isDesktopForcedOnPhone =
      isCoarseTouchOnly && isPhoneScreen && window.innerWidth >= 700;

    if (isDesktopForcedOnPhone) {
      const effectivePhoneW = Math.min(
        physicalMin > 0 && physicalMin <= 520 ? physicalMin : 412,
        vvPhysicalWidth > 0 && vvPhysicalWidth <= 540 ? vvPhysicalWidth : 412
      );
      const ratio = Math.min(2.6, Math.max(1.5, window.innerWidth / Math.max(360, effectivePhoneW)));
      root.dataset.mobileDesktopSite = 'true';
      root.style.fontSize = `${(16 * ratio).toFixed(1)}px`;
    } else {
      if (root.dataset.mobileDesktopSite) {
        delete root.dataset.mobileDesktopSite;
        root.style.fontSize = '';
      }
    }
  };

  syncMobileViewportGuard();
  window.addEventListener('resize', syncMobileViewportGuard, { passive: true });
  window.addEventListener('orientationchange', syncMobileViewportGuard, { passive: true });
  window.visualViewport?.addEventListener('resize', syncMobileViewportGuard, { passive: true });

  if (import.meta.env.DEV && 'serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const registration of registrations) {
          const scriptUrl =
            registration.active?.scriptURL ||
            registration.installing?.scriptURL ||
            registration.waiting?.scriptURL ||
            '';
          if (scriptUrl.includes('dev-sw.js')) {
            registration.unregister().catch(() => {});
          }
        }
      })
      .catch(() => {});
  }
}

createRoot(document.getElementById('root')!).render(<App />);
