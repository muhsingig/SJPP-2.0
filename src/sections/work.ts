/**
 * Brand cards. Each card names a brand and the work done for it; opening one
 * shows that work's two samples beside its write-up, in a native <dialog> built
 * the same way as the travel passes' (focus trapping, Escape and the backdrop
 * all come from the platform).
 */
export function initWork() {
  const dialog = document.querySelector<HTMLDialogElement>('.work-story');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const gallery = dialog.querySelector<HTMLElement>('.work-story-gallery');
  const text = dialog.querySelector<HTMLElement>('.work-story-text');
  const close = dialog.querySelector<HTMLButtonElement>('.work-story-close');
  if (!gallery || !text) return;

  document.querySelectorAll<HTMLButtonElement>('button.work-brand').forEach((card) => {
    card.addEventListener('click', () => {
      const names = (card.dataset.images ?? '').split(',').filter(Boolean);
      const alt = card.dataset.alt ?? '';

      gallery.textContent = '';
      names.forEach((name, i) => {
        const img = document.createElement('img');
        img.src = `/${name}.jpg`;
        // the second sample repeats the first's subject, so it carries no alt of its own
        img.alt = i === 0 ? alt : '';
        img.width = 900;
        img.height = 1125;
        img.decoding = 'async';
        gallery.appendChild(img);
      });

      // the brand's mark heads the write-up, a little smaller than on the card
      text.textContent = '';
      const logo = card.querySelector<HTMLImageElement>('.work-brand-logo img');
      if (logo) {
        const mark = logo.cloneNode() as HTMLImageElement;
        mark.className = 'work-story-logo';
        mark.style.height = `${Math.round(parseFloat(logo.style.height || '40') * 0.85)}px`;
        text.appendChild(mark);
      }
      const story = card.parentElement?.querySelector('template');
      if (story) text.appendChild(story.content.cloneNode(true));

      const title = text.querySelector('.work-story-title')?.textContent ?? '';
      dialog.setAttribute('aria-label', title);
      gallery.scrollTop = 0;
      text.scrollTop = 0;
      dialog.showModal();
    });
  });

  close?.addEventListener('click', () => dialog.close());

  // Clicking the backdrop closes it; clicks on the panel itself must not.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // Drop the images once it is shut. The close event is queued, so leave them be
  // if another card reopened the dialog first.
  dialog.addEventListener('close', () => {
    if (!dialog.open) gallery.textContent = '';
  });
}
