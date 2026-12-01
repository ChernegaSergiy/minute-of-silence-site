<script>
  import { t } from '../i18n/index.js';
  let { home = '' } = $props();
</script>

<header class="header">
  <div class="header-inner">
    <a href={home || '/'} class="logo-block">
      <img class="logo-mark" src="/logo-header.svg" alt="" aria-hidden="true" />
      <div class="logo-text">
        <div class="logo-text__title">{$t.header.logoTitle}</div>
        <div class="logo-text__subtitle">{$t.header.logoSubtitle}</div>
      </div>
    </a>

    <button class="nav-toggle">
      {$t.header.menu} <span></span>
    </button>

    <nav class="nav" aria-label="Основна навігація">
      <ul class="nav-list">
        <li><a class="nav-link" href={home + '#about'}>{$t.header.nav.about}</a></li>
        <li><a class="nav-link" href={home + '#features'}>{$t.header.nav.features}</a></li>
        <li><a class="nav-link" href={home + '#builder'}>{$t.header.nav.builder}</a></li>
        <li><a class="nav-link" href={home + '#origin'}>{$t.header.nav.origin}</a></li>
        <li><a class="nav-link" href={home + '#community'}>{$t.header.nav.community}</a></li>
        <li><a class="nav-link" href={home + '#download'}>{$t.header.nav.download}</a></li>
        <li><a class="nav-link" href={home + '#faq'}>{$t.header.nav.faq}</a></li>
      </ul>
    </nav>
  </div>
</header>
