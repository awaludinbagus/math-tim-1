/** Mendaftarkan service worker untuk dukungan install dan offline. */
export function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;

  window.addEventListener("load", () => {
    const serviceWorkerUrl = new URL("../sw.js", import.meta.url);
    navigator.serviceWorker.register(serviceWorkerUrl, { scope: "./" }).catch(() => {
      // Aplikasi tetap berjalan normal jika service worker tidak tersedia.
    });
  });
}
