import { mount } from 'svelte';
import Header from './lib/components/Header.svelte';
import Footer from './lib/components/Footer.svelte';
import { t } from './lib/i18n/index.js';
import './app.css';

const language = location.hash === '#en' ? 'en' : 'uk';
t.init(language);
mount(Header, { target: document.querySelector('#site-header'), props: { home: '/?lang=' + language } });
mount(Footer, { target: document.querySelector('#site-footer') });
