// Set this to the GA4 web stream's Measurement ID (G-…) for this portfolio.
(() => {
  const measurementId = '';
  if (!/^G-[A-Z0-9]{6,}$/.test(measurementId) || location.protocol !== 'https:') return;

  const key = 'linux-engineer:analytics-choice';
  const preferences = document.querySelector('#consent');
  const settings = document.querySelector('#privacy');
  let enabled = false;
  let choice;
  try { choice = localStorage.getItem(key); } catch { /* Storage is optional. */ }

  function startAnalytics() {
    if (enabled) return;
    enabled = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', measurementId, {
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer.split(/[?#]/)[0],
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_path: '/linux-engineer/'
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);

    document.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!enabled || !link) return;
      const area = link.closest('section')?.id || (link.closest('.hero') ? 'hero' : 'other');
      if (link.protocol === 'tel:' || link.protocol === 'mailto:') {
        gtag('event', 'contact_click', {
          contact_method: link.protocol === 'tel:' ? 'phone' : 'email', placement: area
        });
      } else if (link.hasAttribute('download')) {
        gtag('event', 'cv_click', {placement: area});
      }
    });
  }

  settings.hidden = false;
  preferences.hidden = choice === 'yes' || choice === 'no';
  if (choice === 'yes') startAnalytics();
  settings.addEventListener('click', () => {
    preferences.hidden = false;
    document.querySelector('#decline').focus({preventScroll: true});
  });
  function choose(allow) {
    try { localStorage.setItem(key, allow ? 'yes' : 'no'); } catch { /* Tab only. */ }
    preferences.hidden = true;
    if (allow) {
      startAnalytics();
    } else if (enabled) {
      enabled = false;
      window['ga-disable-' + measurementId] = true;
      window.gtag('consent', 'update', {analytics_storage: 'denied'});
      location.reload();
    }
  }
  document.querySelector('#accept').addEventListener('click', () => choose(true));
  document.querySelector('#decline').addEventListener('click', () => choose(false));
})();
