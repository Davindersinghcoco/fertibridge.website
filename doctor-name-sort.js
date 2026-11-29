(() => {
  const settings = document.currentScript.dataset;
  const collator = new Intl.Collator('en-IN', { sensitivity: 'base', numeric: true });
  const dynamicList = settings.dynamic && document.querySelector(settings.dynamic);
  const cards = () => Array.from(document.querySelectorAll(settings.cards));
  const groups = [...new Set(cards().map(card => card.parentElement))];
  if (dynamicList) groups.push(dynamicList);
  if (!groups.length) return;

  const name = card => card.querySelector(settings.heading)?.textContent.trim()
    .replace(/^dr[.,]?\s+/i, '') ?? '';
  const label = document.createElement('label');
  label.style.cssText = 'display:block;margin:1rem 0;font-weight:700';
  label.textContent = 'Sort by name ';
  const order = document.createElement('select');
  order.style.cssText = 'width:auto;margin-inline-start:.5rem;padding:.45rem';
  order.add(new Option('A–Z', 'asc'));
  order.add(new Option('Z–A', 'desc'));
  label.append(order);
  const anchor = settings.anchor ? document.querySelector(settings.anchor) : groups[0];
  anchor.before(label);

  function sortCards() {
    const direction = order.value === 'desc' ? -1 : 1;
    for (const group of groups) {
      const current = Array.from(group.children).filter(card => card.matches(settings.cards));
      const sorted = [...current].sort((a, b) => direction * collator.compare(name(a), name(b)));
      if (sorted.some((card, index) => card !== current[index])) group.append(...sorted);
    }
  }

  order.addEventListener('change', sortCards);
  sortCards();
  if (dynamicList) new MutationObserver(sortCards).observe(dynamicList, { childList: true });
})();
