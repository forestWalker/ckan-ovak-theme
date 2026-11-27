(() => {
  if (window.top !== window || window.location.hostname !== 'stids.ovakszeged.hu') return;

  const id = document.currentScript.dataset.ovakGa4Id;
  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag('js', new Date());
  gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: 'none',
    cookie_prefix: 'ovak',
    page_location: window.location.origin + window.location.pathname,
    page_referrer: '',
  });
  gtag('event', 'page_view', { send_to: id });

  const tag = document.createElement('script');
  tag.async = true;
  tag.referrerPolicy = 'no-referrer';
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.append(tag);
})();
