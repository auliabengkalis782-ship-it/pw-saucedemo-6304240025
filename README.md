
# Playwright SauceDemo Testing

Repository ini berisi proyek pengujian otomatis aplikasi SauceDemo menggunakan Playwright.

## Status Pengujian

![Playwright Tests](https://github.com/auliabengkalis782-ship-it/pw-saucedemo-6304240025/actions/workflows/playwright.yml/badge.svg)

## Teknologi yang Digunakan

- Node.js
- Playwright
- JavaScript
- GitHub Actions

## Persiapan

Pastikan Node.js sudah terinstal.

Clone repository:

```bash
git clone https://github.com/auliabengkalis782-ship-it/pw-saucedemo-6304240025.git
```

Masuk ke folder proyek:

```bash
cd pw-saucedemo-6304240025
```

Install dependencies:

```bash
npm install
```

Install browser Playwright:

```bash
npx playwright install
```

## Menjalankan Pengujian

Menjalankan seluruh pengujian:

```bash
npx playwright test
```

Menjalankan pengujian pada Chromium:

```bash
npx playwright test --project=chromium
```

Menampilkan HTML Report:

```bash
npx playwright show-report
```

## Struktur Folder

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── InventoryPage.js
│   └── LoginPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── checkout.spec.js
│   ├── fixtures.js
│   ├── login.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## GitHub Actions

Pengujian otomatis dijalankan menggunakan GitHub Actions pada tiga browser:

- Chromium
- Firefox
- WebKit

Workflow dijalankan ketika terdapat push ke branch `main` atau pull request.

Hasil pengujian dapat dilihat pada tab Actions di repository GitHub.
