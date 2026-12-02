(() => {
  'use strict';
  const params = new URLSearchParams(window.location.search);
  const card = document.querySelector('#install-card');
  if (params.get('test') === '1') {
    if (card) card.hidden = true;
    return; // No registration or asynchronous UI changes during API checks.
  }
  if (!card) return;
  const guide = document.querySelector('#install-guide');
  const button = document.querySelector('#install-app');
  const status = document.querySelector('#install-status');
  const offline = document.querySelector('#offline-status');
  const installed = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  let promptEvent = null;
  function showInstalled() {
    button.hidden = true;
    status.textContent = 'Mastermind est ouvert comme une application. Bonne partie !';
  }
  if (installed()) showInstalled();
  if (params.get('installer') === '1' && !installed()) guide.open = true;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); promptEvent = event;
    if (!installed()) {
      button.hidden = false;
      status.textContent = 'Votre navigateur propose l’installation de Mastermind Couleurs.';
    }
  });
  button.addEventListener('click', async () => {
    if (!promptEvent) { guide.open = true; return; }
    button.disabled = true;
    const request = promptEvent; promptEvent = null;
    try {
      await request.prompt();
      const choice = await request.userChoice;
      button.hidden = true;
      status.textContent = choice.outcome === 'accepted'
        ? 'Demande d’installation acceptée. Suivez la confirmation de votre navigateur.'
        : 'Installation annulée. Vous pouvez continuer à jouer et installer plus tard depuis le menu du navigateur.';
    } catch {
      status.textContent = 'L’installation automatique est indisponible. Utilisez le guide ci-dessous.';
      guide.open = true;
    } finally { button.disabled = false; }
  });
  window.addEventListener('appinstalled', () => { promptEvent = null; showInstalled(); });
  if ('serviceWorker' in navigator && window.isSecureContext && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
      .then(() => navigator.serviceWorker.ready)
      .then(() => { offline.textContent = 'Jeu prêt hors connexion sur cet appareil après cette première ouverture.'; })
      .catch(() => { offline.textContent = 'La préparation hors connexion a échoué. Le jeu reste utilisable en ligne ; réessayez après rechargement.'; });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      offline.textContent = 'Version hors connexion prête. Les mises à jour se chargent à la prochaine ouverture, sans interrompre votre partie.';
    });
  } else {
    offline.textContent = 'Installation et mode hors connexion disponibles à l’adresse HTTPS publique, dans un navigateur compatible.';
  }
})();
