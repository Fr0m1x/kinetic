# KINETIC R01 — Beyond the road

A bilingual editorial study of a fictional grand tourer. The figures are illustrative engineering targets. The local demo clears the fields after validation. Only the language preference is stored.

## Local review

Use the Node version in `.nvmrc` and npm.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
npm start
```

Open [the local site](http://127.0.0.1:4174/kinetic/). The server exposes only files from `dist/`. Stop it before running browser checks on the same port. Rebuild after source edits.

The build generates semantic HTML with relative paths. `src/frames.js` supplies the photography metadata to the static markup and viewers. `src/locale.js` updates text and accessible names without replacing form controls. The optional key `kinetic.language` holds only `en` or `ru`. The form has no named fields or submission endpoint, and the page policy disallows form and script connections. Successful validation clears the fields.

Use the arrow keys, Home and End in the angle viewer or gallery. Escape closes either dialog. The mobile opening uses a separate portrait rendering. With scripting off the English editorial content and individual image links remain available.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npm test
./node_modules/.bin/playwright install --no-shell chromium
npm run qa
CHROME_PATH="$(node -p "require('playwright').chromium.executablePath()")" npm run lighthouse
```

The browser must support sandboxed execution. A compatible installed Chromium can be supplied via `CHROME_PATH`. To reuse a dedicated sandboxed local test browser, set `QA_PORT` to its loopback debugging port. Never point it at a personal profile. The tests use isolated contexts. They check both languages at 320, 390, 768, 1024, 1440 and 1920 CSS pixels. Touch is emulated through 768. Full and opening PNGs use reduced motion. A separate motion check exercises the default animation path. The output folder `evidence/` also includes interaction states, axe summaries and Lighthouse reports. Preserve a copy outside that directory before rerunning. Use `BASELINE=/absolute/path/to/copy npm run qa` for byte comparisons in an identical browser, platform and font environment. Inspect changed screenshots manually.

On Linux x86_64 with CPython 3.12, curl and tar, install the pinned scanners and run them independently.

```sh
bash quality/native/setup.sh
bash quality/security.sh semgrep
bash quality/security.sh gitleaks
bash quality/security.sh osv
```

The three local Semgrep rules cover HTML assignment, dynamic eval and insecure Node TLS settings. Gitleaks checks the working tree and fetched history. OSV-Scanner uses a downloaded database with the npm lockfile. Automated checks have limited coverage. The public-repository workflow uses standard Ubuntu runners and read-only contents access. It retains browser artifacts for five days.

## Release preparation

Pull requests run the quality workflow on the submitted head SHA. The mobile Lighthouse gate requires 90 or higher in each category. Set `FINAL_REVIEW=1` for the smaller screenshot set used in CI. It covers the full page and key interactions at 390 and 1440 in both languages while all six widths still run.

The separate Pages workflow accepts pushes to main or manual runs on main only. It builds the static site into `dist/` with relative asset paths for `/kinetic/`. Only the deploy job receives Pages and identity-token write permissions. The workflow does not enable Pages. Release requires a separate decision to enable GitHub Actions as the Pages source.

## Credits

The 13 original AI-generated campaign renderings are visual studies, with minor geometric variation between angles. They do not represent a production vehicle or a CAD model. The share image is the supplied Adobe 1200 × 630 crop. Open Graph URLs describe the intended repository subpath and are unverified until release.

Barlow Condensed and Space Grotesk serve English. Oswald and Manrope serve Russian. The four SIL Open Font License texts are in `assets/fonts/`.
