/* Cookie consent and Google Analytics for olegburkov.github.io
   - Uses CookieConsent v3 by Orest Bida (MIT licence), self-hosted in this folder.
   - Google Analytics 4 (and the Leadfeeder destination set up in the same Google tag)
     loads ONLY after the visitor accepts "Analytics". Nothing is sent to Google before that
     (Google Consent Mode v2, "basic" mode).
   - Change the measurement ID below. Increase REVISION when you change the cookies or texts:
     every visitor will then be asked again. */

const GA_ID = 'G-XXXXXXXXXX';   // <-- your GA4 measurement ID (Admin > Data streams)
const REVISION = 1;             // <-- raise by 1 after changing tools, cookies or banner texts

(function () {
  const ROOT = new URL('../../', document.currentScript.src).href;   // site root, works from any folder
  const LEGAL = ROOT + 'legal.html';
  const LEGAL_PL = ROOT + 'legal.html#pl';
  let gaLoaded = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  function loadGA() {
    if (gaLoaded || GA_ID.indexOf('XXXX') !== -1) return;   // not loaded while the ID is still a placeholder
    gaLoaded = true;
    gtag('consent', 'default', {
      analytics_storage: 'granted',          // the visitor accepted analytics
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', GA_ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  const cookieTableEN = {
    headers: { name: 'Cookie', service: 'Service', purpose: 'Purpose and duration' },
    body: [
      { name: '_ga', service: 'Google Analytics', purpose: 'Tells visits apart. Up to 2 years.' },
      { name: '_ga_*', service: 'Google Analytics', purpose: 'Keeps the session state. Up to 2 years.' },
      { name: '_lfa, _lfa_expiry', service: 'Leadfeeder', purpose: 'Recognises a returning browser for company-level visit statistics. 1 year.' }
    ]
  };
  const cookieTablePL = {
    headers: { name: 'Plik cookie', service: 'Usługa', purpose: 'Cel i czas przechowywania' },
    body: [
      { name: '_ga', service: 'Google Analytics', purpose: 'Rozróżnia wizyty. Do 2 lat.' },
      { name: '_ga_*', service: 'Google Analytics', purpose: 'Przechowuje stan sesji. Do 2 lat.' },
      { name: '_lfa, _lfa_expiry', service: 'Leadfeeder', purpose: 'Rozpoznaje powracającą przeglądarkę na potrzeby statystyk wizyt firm. 1 rok.' }
    ]
  };

  CookieConsent.run({
    revision: REVISION,
    cookie: { name: 'cc_cookie', expiresAfterDays: 182 },
    guiOptions: {
      consentModal: { layout: 'box', position: 'bottom right', equalWeightButtons: true, flipButtons: false },
      preferencesModal: { layout: 'box', equalWeightButtons: true, flipButtons: false }
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {
        enabled: false,
        autoClear: { cookies: [{ name: /^_ga/ }, { name: /^_lf/ }], reloadPage: true },
        services: {
          ga4: { label: 'Google Analytics 4' },
          leadfeeder: { label: 'Leadfeeder (via the Google tag)' }
        }
      }
    },
    onConsent: () => { if (CookieConsent.acceptedCategory('analytics')) loadGA(); },
    onChange: ({ changedCategories }) => {
      if (!changedCategories.includes('analytics')) return;
      if (CookieConsent.acceptedCategory('analytics')) loadGA();
      else gtag('consent', 'update', { analytics_storage: 'denied' });   // autoClear deletes the cookies and reloads
    },
    language: {
      default: 'en',
      autoDetect: 'document',
      translations: {
        en: {
          consentModal: {
            title: 'Can I count your visit?',
            description: 'I would like to use Google Analytics and Leadfeeder to see which pages are useful and which companies visit the site. They set cookies on your device, and the data is processed by Google (also in the USA) and Leadfeeder. I only turn them on if you agree. The site works the same either way, and you can change your choice anytime under "Cookie settings" at the bottom of every page.',
            acceptAllBtn: 'Accept',
            acceptNecessaryBtn: 'Reject',
            showPreferencesBtn: 'Settings',
            footer: '<a href="' + LEGAL + '">Privacy and cookies</a>'
          },
          preferencesModal: {
            title: 'Cookie settings',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject all',
            savePreferencesBtn: 'Save my choices',
            closeIconLabel: 'Close',
            sections: [
              { description: 'Choose which cookies this website may use. You can change your choice at any time. Details are in the <a href="' + LEGAL + '">privacy policy</a>.' },
              { title: 'Necessary <span class="pm__badge">Always on</span>', description: 'One cookie (cc_cookie, 6 months) remembers your choice. No tracking.', linkedCategory: 'necessary' },
              { title: 'Analytics', description: 'Google Analytics 4 counts visits and shows which pages are useful. Leadfeeder shows which companies visit the site, based on the company network, not on your name. Both are off until you accept.', linkedCategory: 'analytics', cookieTable: cookieTableEN },
              { title: 'Questions', description: 'Write to <a href="mailto:oleg.burkov@gmail.com">oleg.burkov@gmail.com</a>.' }
            ]
          }
        },
        pl: {
          consentModal: {
            title: 'Czy mogę policzyć twoją wizytę?',
            description: 'Chciałbym używać Google Analytics i Leadfeeder, żeby sprawdzać, które strony są przydatne i jakie firmy odwiedzają stronę. Te narzędzia zapisują pliki cookies na twoim urządzeniu, a dane przetwarzają Google (również w USA) i Leadfeeder. Włączę je tylko za twoją zgodą. Strona działa tak samo w obu przypadkach, a swój wybór możesz zmienić w każdej chwili w „Ustawieniach cookies” na dole każdej strony.',
            acceptAllBtn: 'Akceptuję',
            acceptNecessaryBtn: 'Odrzucam',
            showPreferencesBtn: 'Ustawienia',
            footer: '<a href="' + LEGAL_PL + '">Prywatność i cookies</a>'
          },
          preferencesModal: {
            title: 'Ustawienia cookies',
            acceptAllBtn: 'Akceptuję wszystkie',
            acceptNecessaryBtn: 'Odrzucam wszystkie',
            savePreferencesBtn: 'Zapisz wybór',
            closeIconLabel: 'Zamknij',
            sections: [
              { description: 'Wybierz, z jakich plików cookies może korzystać ta strona. Swój wybór możesz zmienić w każdej chwili. Szczegóły znajdziesz w <a href="' + LEGAL_PL + '">polityce prywatności</a>.' },
              { title: 'Niezbędne <span class="pm__badge">Zawsze włączone</span>', description: 'Jeden plik cookie (cc_cookie, 6 miesięcy) zapamiętuje twój wybór. Bez śledzenia.', linkedCategory: 'necessary' },
              { title: 'Analityczne', description: 'Google Analytics 4 liczy wizyty i pokazuje, które strony są przydatne. Leadfeeder pokazuje, jakie firmy odwiedzają stronę, na podstawie sieci firmowej, a nie twojego imienia i nazwiska. Oba narzędzia są wyłączone, dopóki nie wyrazisz zgody.', linkedCategory: 'analytics', cookieTable: cookieTablePL },
              { title: 'Pytania', description: 'Napisz na <a href="mailto:oleg.burkov@gmail.com">oleg.burkov@gmail.com</a>.' }
            ]
          }
        }
      }
    }
  });
})();
