/* Cohort unit-economics calculator. Blank inputs show a dash; nothing is pre-filled. */
(function () {
  const $ = (id) => document.getElementById(id);
  const ids = ['c-seats', 'c-price', 'c-leads', 'c-conv', 'c-instr', 'c-venue', 'c-mkt'];
  const num = (id) => { const v = $(id).value.trim(); return v === '' ? null : Number(v); };
  const egp = (n) => n === null || !isFinite(n) ? '—' : 'EGP ' + Math.round(n).toLocaleString('en-US');

  function calc() {
    const seats = num('c-seats'), price = num('c-price'), leads = num('c-leads'), conv = num('c-conv');
    const instr = num('c-instr'), venue = num('c-venue'), mkt = num('c-mkt');
    const note = $('o-note');
    note.textContent = '';

    const invalid = ids.map($).find(input => !input.validity.valid);
    if (invalid) {
      note.textContent = invalid.id === 'c-conv'
        ? 'Conversion must be between 0 and 100.'
        : 'Enter non-negative numbers and use whole numbers for seats and enquiries.';
      note.className = 'form-status err';
      ['o-enrol', 'o-rev', 'o-cost', 'o-surplus', 'o-cpl', 'o-cac', 'o-be'].forEach(id => { $(id).textContent = '—'; });
      $('o-surplus').style.color = '';
      return;
    }
    note.className = 'form-status';

    // Enrolled = min(seats, enquiries × conversion)
    let enrol = null;
    if (leads !== null && conv !== null) enrol = Math.floor(leads * conv / 100);
    if (enrol !== null && seats !== null) enrol = Math.min(seats, enrol);
    $('o-enrol').textContent = enrol === null ? '—' : enrol.toLocaleString('en-US');

    const rev = enrol !== null && price !== null ? enrol * price : null;
    $('o-rev').textContent = egp(rev);

    const costs = (instr !== null || venue !== null || mkt !== null)
      ? (instr || 0) + (venue || 0) + (mkt || 0) : null;
    $('o-cost').textContent = egp(costs);

    const surplus = rev !== null && costs !== null ? rev - costs : null;
    const s = $('o-surplus');
    s.innerHTML = '<b>' + (surplus === null ? '—' : (surplus < 0 ? '(' + egp(-surplus) + ')' : egp(surplus))) + '</b>';
    s.style.color = surplus !== null && surplus < 0 ? '#B3261E' : '';

    $('o-cpl').textContent = leads && mkt !== null ? egp(mkt / leads) : '—';
    $('o-cac').textContent = enrol && mkt !== null ? egp(mkt / enrol) : '—';

    // Break-even students = costs ÷ price, compared with the seat cap
    let be = null;
    if (costs !== null && price) be = Math.ceil(costs / price);
    if (be === null) $('o-be').textContent = '—';
    else if (seats !== null && be > seats) {
      $('o-be').textContent = be + ' (above the ' + seats + '-seat cap: price or costs must change)';
    } else $('o-be').textContent = be + (seats !== null ? ' of ' + seats + ' seats' : '');
  }

  document.getElementById('calc-form').addEventListener('input', calc);
  calc();
})();
