<script>
  import { t } from '../i18n/index.js';
</script>

<footer class="footer">
  <div class="footer-row">
    <div>{$t.hero.title} · <a class="underline hover:underline-wavy" href="https://github.com/ChernegaSergiy/minute-of-silence" target="_blank">GitHub</a> · <a class="underline hover:underline-wavy" href="https://github.com/ChernegaSergiy/minute-of-silence/releases" target="_blank">Releases</a></div>
    <div><a class="underline hover:underline-wavy" href={$t.footer.privacyUrl}>{$t.footer.privacy}</a> · © 2026</div>
  </div>
  <div class="footer-row opacity-70" style="border-top: 1px solid #000; padding-top: 0.5rem;">
    <div>{$t.footer.remembrance}</div>
  </div>
</footer>
