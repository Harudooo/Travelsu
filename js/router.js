// js/router.js

const routes = {
  '#home': {
    render: home,
    init: initHeroCarousel
  },
  '#destination': {
    render: destination,
    init: initDestinationEffects
  },
  '#journal': {
    render: journal,
    init: initJournal
  },
  '#signup': {
    render: signup,
    init: initSignup
  },
  '#login': { 
    render: login,
    init: initLogin
  }

};

function router() {
  const app  = document.getElementById('app');
  const hash = window.location.hash || '#home';
  const route = routes[hash];

  if (route) {
    // 1. Put the HTML into the page
    app.innerHTML = route.render();

    // 2. Run any JS logic (like the carousel)
    if (typeof route.init === 'function') {
      route.init();
    }
  }
}

// Listen for hash changes (when you click a link)
window.addEventListener('hashchange', router);

// Handle initial page load
window.addEventListener('DOMContentLoaded', router);