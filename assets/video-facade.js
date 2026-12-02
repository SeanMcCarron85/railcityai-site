/* Click-to-load YouTube facade. No iframe (and no YouTube request) until the button is used.
   Without JavaScript the poster is a plain link to YouTube. */
(function () {
  document.querySelectorAll('[data-video-id]').forEach(function (box) {
    var btn = box.querySelector('.video-start-btn');
    var link = box.querySelector('.video-start-link');
    if (!btn) return;
    btn.hidden = false;
    if (link) link.hidden = true;
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(box.getAttribute('data-video-id')) + '?autoplay=1';
      f.title = box.getAttribute('data-video-title') || 'Video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      box.replaceChildren(f);
      f.focus();
    });
  });
})();
