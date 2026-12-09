// The app used to register Create React App's Workbox service worker at
// /service-worker.js. The Vite build ships no precaching worker, so this
// module only removes any worker still installed in a browser.
// public/service-worker.js is a self-destroying worker that replaces the old
// one for clients that never load this bundle (the old worker serves the
// cached index.html).

export function unregister() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        registrations.forEach((registration) => registration.unregister());
      })
      .catch((error) => {
        console.error(error.message);
      });
  }
}
