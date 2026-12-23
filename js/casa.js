// A cordinha: arrasta ou toca, solta, e a luz troca.
const c = document.querySelector('.corda'), B = document.body;
if (c) {
  const troca = () => { const a = B.classList.toggle('acesa'); c.setAttribute('aria-pressed', a); c.setAttribute('aria-label', a ? 'Apagar as luzes' : 'Acender as luzes'); };
  const puxa = n => c.style.setProperty('--puxa', n + 'px'); let y = null, foi = 0;
  c.addEventListener('pointerdown', e => { y = e.clientY; foi = 0; c.classList.remove('solta'); c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (y === null) return; foi = Math.min(110, Math.max(0, e.clientY - y)); puxa(foi); });
  const solta = () => { if (y === null) return; y = null; c.classList.add('solta'); puxa(0); if (foi > 28) { troca(); foi = -1; } }; c.addEventListener('pointerup', solta); c.addEventListener('pointercancel', solta);
  c.addEventListener('click', () => { if (foi === -1) { foi = 0; return; } c.classList.add('solta'); puxa(46); setTimeout(() => { puxa(0); troca(); }, 150); });
  document.querySelector('.lig')?.addEventListener('click', troca);
}
