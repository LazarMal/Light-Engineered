/* V06.9 — mobile keyboard focus after the existing configurator replaces its fields. */
(() => {
  'use strict';
  const mobile = matchMedia('(max-width: 850px) and (min-height: 481px)');
  document.addEventListener('click', event => {
    if (!mobile.matches || event.detail !== 0) return;
    const old = event.target.closest('#config-fields [data-choice-group]');
    if (!old) return;
    const {choiceGroup, choice} = old.dataset;
    queueMicrotask(() => {
      const candidates = [...document.querySelectorAll('#config-fields [data-choice-group]')];
      const next = candidates.find(b => b.dataset.choiceGroup === choiceGroup && b.dataset.choice === choice);
      if (next && !old.isConnected) next.focus({preventScroll: true});
    });
  }, true);
})();
