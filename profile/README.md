# Profile generator

Membuat README profil GitHub dari panel SVG beranimasi (tema editorial ala Awwwards). Data diambil dari GitHub (GraphQL) lalu dirender oleh `src/index.mjs`. GitHub Actions menjalankannya setiap hari.

## Pasang
1. Buat repo **publik** bernama persis `JukutPremium` (sama dengan username), lalu push seluruh isi folder ini.
2. Buka tab **Actions** → *Regenerate profile cards* → **Run workflow**. Data contoh (demo) diganti data asli akunmu.
3. Opsional: buat token (classic, scope `read:user`, plus `repo` jika ingin menghitung kontribusi privat) dan simpan sebagai secret `PROFILE_TOKEN`. Tanpa itu workflow memakai `github.token` (data publik).

## Ubah isi
Semua teks ada di `data/profile.json`: nama tampilan, headline, about, daftar marquee, stack, email, sosial, dan proyek pilihan. Repo publik terbaru muncul otomatis di "Selected work"; sembunyikan lewat `projects_auto.exclude`.

## Jalankan lokal
```
cd profile
npm ci
GH_TOKEN=$(gh auth token) node src/index.mjs   # ambil data asli
node src/index.mjs --offline                    # render dari data/stats.json
npm test
```
Warna ada di `src/render/theme.mjs`, tiap panel di `src/cards/`.

## Kartu opsional (muncul otomatis kalau datanya ada)
- `experience`, `education`, `certifications` di `data/profile.json` → kartu karier (isi `linkedin.experience` / `linkedin.certifications` untuk link).
- `wakatime: {"user": "<id>", "url": "https://wakatime.com/@2c32ce41-75f4-4c7b-a0d1-5616322df4e5"}` → kartu waktu coding.
- `blog: {"url": "https://shakapratama.netlify.app/news"}` → kartu tulisan terbaru (butuh `sitemap.xml`).
- Open source (PR ke repo orang lain), kontribusi per tahun, dan "Now" muncul otomatis dari data GitHub; ubah teks "Now" lewat `now`.
- Snake: workflow `snake.yml` membuat branch `output`; jalankan sekali dari tab Actions.

## Blog dari situs jktport
Situs memakai Supabase dan menyajikan `/sitemap.xml` berisi `/news/<slug>`. Isi `data/profile.json`:
`"blog": { "url": "https://shakapratama.netlify.app/", "section": "news" }`
