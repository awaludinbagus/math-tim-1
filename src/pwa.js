/** Mendaftarkan service worker untuk dukungan install dan offline. */
export function registerServiceWorker() {
  const capacitor = window.Capacitor;
  const isBundledApp =
    capacitor?.isNativePlatform?.() === true ||
    capacitor?.platform === "android" ||
    (navigator.userAgent || "").includes("Electron");

  // APK dan EXE sudah membawa seluruh aset secara lokal.
  if (isBundledApp || !("serviceWorker" in navigator) || !window.isSecureContext) return;

  window.addEventListener("load", () => {
    const serviceWorkerUrl = new URL("../sw.js", import.meta.url);
    navigator.serviceWorker.register(serviceWorkerUrl, { scope: "./" }).catch(() => {
      // Aplikasi tetap berjalan normal jika service worker tidak tersedia.
    });
  });
}
