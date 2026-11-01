// Tiny early gate: run before the stylesheets and the large map bundle so the
// dawn fallback also works while loading, or when WebGL cannot start.
// This is the only place that parses the prototype URL. No persistent setting.
if (new URLSearchParams(location.search).get('proto') === 'A') {
  document.documentElement.classList.add('proto-a');
}
