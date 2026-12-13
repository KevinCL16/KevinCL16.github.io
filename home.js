(() => {
  const gallery = document.querySelector('#latest .gallery');
  const template = document.querySelector('#news-preview');
  const entries = Array.from(document.querySelectorAll('#news > article')).slice(0, 3);
  const month = document.querySelector('#latest .sh time');
  const firstDate = entries[0]?.querySelector('.when time');
  const sameMonth =
    firstDate && entries.every((entry) => entry.querySelector('.when time')?.dateTime === firstDate.dateTime);
  if (sameMonth) {
    month.dateTime = firstDate.dateTime;
    month.textContent = firstDate.textContent;
    month.hidden = false;
  }

  entries.forEach((entry, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const { title, summary, image, alt, credit } = entry.dataset;
    const link = card.querySelector('h3 a');
    if (!entry.id) entry.id = 'news-item-' + index;
    link.href = '#' + entry.id;
    link.textContent = title || entry.querySelector('h3').textContent.trim();
    card.querySelector('p').textContent = summary || entry.querySelector('p')?.textContent.trim() || '';
    const copy = card.querySelector('.copy');
    const date = entry.querySelector('.when time');
    if (!sameMonth && date) copy.prepend(date.cloneNode(true));
    const links = entry.querySelector('.minilinks');
    if (links?.childElementCount) copy.append(links.cloneNode(true));

    const button = card.querySelector('.art');
    if (image) {
      const img = button.querySelector('img');
      img.src = image;
      img.alt = alt || link.textContent;
      button.setAttribute('aria-label', 'Enlarge figure for ' + link.textContent);
      button.dataset.credit = credit || '';
    } else {
      button.remove();
      card.classList.add('text-only');
    }
    gallery.append(card);
  });

  const panels = Array.from(document.querySelectorAll('.story:not(.text-only)'));
  const dialog = document.querySelector('dialog');
  const counter = dialog.querySelector('.switch span');
  let active = 0;
  function displayFigure(i) {
    active = (i + panels.length) % panels.length;
    const panel = panels[active];
    document.querySelector('#zoomTitle').textContent = panel.querySelector('h3').textContent;
    document.querySelector('#credit').textContent = panel.querySelector('button').dataset.credit;
    document.querySelector('#big').replaceChildren(panel.querySelector('img').cloneNode(true));
    const links = panel.querySelector('.minilinks');
    document.querySelector('#zlinks').replaceChildren(links?.cloneNode(true) ?? '');
    counter.textContent = active + 1 + ' / ' + panels.length;
  }
  panels.forEach((item, i) =>
    item.querySelector('button').addEventListener('click', () => {
      displayFigure(i);
      dialog.showModal();
    }),
  );
  dialog.querySelector('.x').addEventListener('click', () => dialog.close());
  dialog
    .querySelector('.switch button:first-child')
    .addEventListener('click', () => displayFigure(active - 1));
  dialog
    .querySelector('.switch button:last-child')
    .addEventListener('click', () => displayFigure(active + 1));
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') displayFigure(active + 1);
    if (e.key === 'ArrowLeft') displayFigure(active - 1);
  });
})();
