export function registerSW() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      const swPath = `${import.meta.env.BASE_URL}service-worker.js`; 

      navigator.serviceWorker
        .register(swPath)
        .then((reg) => {
          console.log("Service Worker registrado:", reg.scope);
        })
        .catch((err) => {
          console.error("Erro ao registrar Service Worker:", err);
        });
    });
  }
}
