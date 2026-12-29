/** Video popups: open the matching <dialog>, load YouTube only then, and stop playback on close. */

document.querySelectorAll<HTMLAnchorElement>('a[data-video]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const dialog = document.getElementById(`video-${link.dataset.video}`) as HTMLDialogElement | null;
    if (!dialog) return;
    event.preventDefault();
    const { youtube } = dialog.dataset;
    const video = dialog.querySelector('video');
    if (video?.dataset.poster) video.poster = video.dataset.poster;
    if (youtube) {
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${youtube}?rel=0`;
      frame.title = dialog.getAttribute('aria-label') ?? 'Video';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      dialog.querySelector('.popup__frame')?.replaceChildren(frame);
    }
    dialog.showModal();
  });
});

document.querySelectorAll<HTMLDialogElement>('dialog.popup').forEach((dialog) => {
  dialog.querySelector('.popup__close')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close(); // the backdrop
  });
  dialog.addEventListener('close', () => {
    dialog.querySelector('video')?.pause();
    dialog.querySelector('iframe')?.remove();
  });
});
