/* Launch-gate checklist (state kept in localStorage, this browser only). */
(function () {
  const KEY = 'nextech.gates.v1';
  const items = [
    ['gate.1', 'Trademark search in Egypt / target markets'],
    ['gate.2', 'Education + relevant software classes reviewed'],
    ['gate.3', 'Legal professional opinion on similar names'],
    ['gate.4', 'Domain ownership / registration confirmed'],
    ['gate.5', 'Matching social handles available'],
    ['gate.6', 'Logos, policies, parental permissions approved']
  ];
  const ul = document.getElementById('gates');
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  const T = (k, d) => (window.nxT ? window.nxT(k, d) : d);

  function render() {
    ul.innerHTML = items.map(([k, d], i) => `
      <li class="${state[i] ? 'done' : ''}"><label>
        <input type="checkbox" data-i="${i}" ${state[i] ? 'checked' : ''}>
        <span>${T(k, d)}</span>
        <span class="status-pill">${state[i] ? T('gate.done', 'DONE') : T(i === 0 ? 'gate.notcleared' : 'gate.pending', i === 0 ? 'NOT CLEARED' : 'PENDING')}</span>
      </label></li>`).join('');
    const n = items.filter((_, i) => state[i]).length, pct = Math.round(n / items.length * 100);
    const bar = document.getElementById('gbar');
    bar.firstElementChild.style.width = pct + '%'; bar.setAttribute('aria-valuenow', pct);
    document.getElementById('gtext').textContent = `${n} / ${items.length} ` + T('gate.complete', 'complete') + (n === items.length ? ' ✓ ' + T('gate.ready', 'Ready to launch') : '');
  }
  ul.addEventListener('change', (e) => {
    const i = e.target.dataset.i; if (i === undefined) return;
    state[i] = e.target.checked;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) {}
    render();
  });
  document.getElementById('greset').addEventListener('click', () => {
    state = {}; try { localStorage.removeItem(KEY); } catch (e) {} render();
  });
  document.addEventListener('nextech:lang', render);
  render();
})();
