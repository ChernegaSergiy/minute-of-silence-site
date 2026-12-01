import { mount } from 'svelte';
import Header from './lib/components/Header.svelte';
import Footer from './lib/components/Footer.svelte';
import { t } from './lib/i18n/index.js';
import './app.css';

import { fromStore, get, writable } from 'svelte/store';

const home = writable('/');
const activeHome = fromStore(home);
const languageNav = document.querySelector('.policy nav');
function syncLanguage() {
  const language = location.hash === '#en' ? 'en' : 'uk';
  t.init(language);
  home.set('/?lang=' + language);
  document.documentElement.lang = language;
  const translations = get(t);
  document.title = translations.footer.privacy + ' · ' + translations.hero.title;
  languageNav?.setAttribute('aria-label', translations.download.language);
}
syncLanguage();
window.addEventListener('hashchange', syncLanguage);
mount(Header, { target: document.querySelector('#site-header'), props: { get home() { return activeHome.current; } } });
mount(Footer, { target: document.querySelector('#site-footer') });
