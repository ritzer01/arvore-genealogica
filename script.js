/* CLÃ YORIICHI — script.js v3 */

// ── Tooltips ─────────────────────────────────────────────────
document.querySelectorAll('.node[data-tooltip]').forEach(node => {
  const [local, classe] = node.dataset.tooltip.split('|');
  const tooltip = node.querySelector('.tooltip');
  if (!tooltip) return;
  tooltip.innerHTML = `
    <span class="tooltip-local">${local || ''}</span>
    ${classe ? `<span class="tooltip-classe">${classe}</span>` : ''}
  `;
});

// ── Linhas conectoras ─────────────────────────────────────────
// Abordagem: mede a posição de cada filho e cria stems absolutamente
// posicionados dentro de .connector-wrap, garantindo que toquem a barra.

function buildConnectors() {
  const wrap     = document.querySelector('.connector-wrap');
  const bar      = wrap.querySelector('.horizontal-bar');
  const children = document.querySelectorAll('.children-row .node');
  if (!wrap || !bar || children.length < 1) return;

  // Remove stems antigos
  wrap.querySelectorAll('.child-stem-abs').forEach(s => s.remove());

  const wrapRect = wrap.getBoundingClientRect();

  // Calcula centro de cada filho
  const centers = Array.from(children).map(node => {
    const r = node.getBoundingClientRect();
    return r.left + r.width / 2 - wrapRect.left;
  });

  const leftEdge  = centers[0];
  const rightEdge = centers[centers.length - 1];

  // Posiciona barra horizontal
  bar.style.left  = leftEdge + 'px';
  bar.style.width = (rightEdge - leftEdge) + 'px';

  // Cria um stem por filho
  centers.forEach(cx => {
    const stem = document.createElement('div');
    stem.className = 'child-stem-abs';
    stem.style.left = cx + 'px';
    wrap.appendChild(stem);
  });
}

window.addEventListener('load',   buildConnectors);
window.addEventListener('resize', buildConnectors);