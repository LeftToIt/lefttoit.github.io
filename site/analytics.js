(() => {
  'use strict';
  const id = 'G-D2DGQ9216M';
  const cookie = 'lti_analytics_choice';
  const panel = document.querySelector('#lti-analytics-choices');
  if (!panel) return;
  const getChoice = () => document.cookie.split('; ').find(value => value.startsWith(cookie + '='))?.split('=')[1];
  const setChoice = value => {
    document.cookie = cookie + '=' + value + '; Max-Age=15552000; Path=/; SameSite=Lax; Secure';
  };
  let active = false;

  function start() {
    if (active || getChoice() !== 'yes') return;
    active = true;
    const dataLayer = window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    let referrer = '';
    if (document.referrer) {
      try { referrer = new URL(document.referrer).origin; } catch {}
    }
    gtag('event', 'page_view', {
      page_location: location.origin + '/',
      page_referrer: referrer,
      page_title: 'Left To It'
    });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }

  document.querySelector('#lti-analytics-settings').addEventListener('click', () => {
    panel.hidden = false;
    panel.querySelector('button').focus();
  });
  panel.addEventListener('click', event => {
    const choice = event.target.closest('[data-analytics-choice]')?.dataset.analyticsChoice;
    if (choice !== 'yes' && choice !== 'no') return;
    setChoice(choice);
    panel.hidden = true;
    if (choice === 'yes') start();
    if (choice === 'no' && active) {
      window['ga-disable-' + id] = true;
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        for (const domain of ['', '; Domain=' + location.hostname, '; Domain=lefttoit.com']) {
          document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure' + domain;
        }
      }
      location.reload();
    }
  });

  panel.hidden = Boolean(getChoice());
  if (getChoice() === 'yes') start();
})();
