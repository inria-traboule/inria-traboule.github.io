/* =========================================
   Bouton thème sombre / clair - sombre par défaut.
   Le choix est mémorisé dans localStorage
   Les onglets ouverts sont aussi resynchronisés (événements storage, focus, visibilitychange,
   pageshow).
   ======================== */
(function () {
  'use strict';

  var KEY = 'traboule-theme';
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function apply(theme) {
    var light = theme === 'light';
    document.documentElement.classList.toggle('light', light);
    btn.title = light ? 'Dark' : 'Light';
  }

  function current() {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark';
  }

  function sync() {
    apply(current());
  }

  apply(current());

  btn.addEventListener('click', function () {
    var next = document.documentElement.classList.contains('light') ? 'dark' : 'light';
    apply(next);
    localStorage.setItem(KEY, next);
  });

  /* un onglet qui redevient visible / reçoit le focus est resynchronisé */
  window.addEventListener('storage', function (e) {
    if (e.key === KEY || e.key === null) sync();
  });
  window.addEventListener('focus', sync);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) sync();
  });
  window.addEventListener('pageshow', sync);
})();
