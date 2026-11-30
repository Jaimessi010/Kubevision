const buttons = [...document.querySelectorAll('[data-manifest]')];
const code = document.querySelector('#yaml');
const filename = document.querySelector('#filename');
let current = '';

async function loadManifest(name) {
  // Lista explícita: no permite cargar rutas arbitrarias.
  if (!['namespace.yaml','deployment.yaml','service.yaml'].includes(name)) return;
  filename.textContent = name;
  buttons.forEach(b => b.classList.toggle('selected', b.dataset.manifest === name));
  code.textContent = 'Cargando manifiesto...';
  try {
    const response = await fetch(`/manifests/${name}`, {cache:'no-store'});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    current = await response.text();
    code.textContent = current;
  } catch (_) {
    current = '';
    code.textContent = 'No se pudo cargar el manifiesto. Verifica que estés usando el contenedor Nginx.';
  }
}
buttons.forEach(button => button.addEventListener('click', () => loadManifest(button.dataset.manifest)));
document.querySelector('#copy').addEventListener('click', async () => {
  if (!current) return;
  try { await navigator.clipboard.writeText(current); } catch (_) { /* puede no estar disponible en HTTP */ }
});
loadManifest('namespace.yaml');
