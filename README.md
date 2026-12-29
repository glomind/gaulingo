# Gaulingo by Glomind

Situs statis (HTML, Tailwind CSS, JavaScript) dengan Vercel Functions di `api/`.

```
npm install
npm run dev      # Tailwind, watch
npm run build    # Tailwind, minify
```

- Link internal ditulis tanpa `.html` (`/situations/stall`). Buka situs lewat `npx vercel dev --local`, bukan sebagai file.
- GSAP dan Lenis disimpan di `src/vendor/` dengan nomor versi di nama filenya. Untuk memperbarui, salin file `.min.js` baru dari `node_modules` dan ganti namanya di semua halaman.
- Ikon Phosphor diambil dari `src/icons.css`, yang hanya berisi ikon yang dipakai. Tidak ada cadangan dari CDN.
- Link dengan `data-soon` (Terms, Privacy, media sosial) belum punya tujuan. Isi `href`, lalu hapus `data-soon`, `role`, dan `aria-disabled`.
- Layar pembuka ada di `src/preloader.js` dan `src/preloader.css`. Muncul sekali per sesi browser. Untuk melihatnya lagi, hapus `gaulingo_intro` dari sessionStorage atau buka tab baru. Setiap halaman baru perlu kedua file itu di `<head>`, sebelum `motion-boot.js`.

## Audio & Gali

### Audio

Semua tombol play memakai satu fungsi, `playGaliAudio(text, rate, button, dialect)` di `src/gali-audio.js`. Di HTML cukup atribut data, tanpa `onclick`:

```html
<button data-play-phrase="Punten" data-play-dialect="Sunda" data-play-rate="0.75">
```

Tanpa `data-play-dialect`, bahasanya Indonesia. Tombol lambat memakai rate `0.75`; kecepatan diatur di browser, bukan di server.

Urutan sumber suara:

1. File statis di `audio/`, dicari lewat `audio/manifest.json`.
2. `GET /api/speech?text=...&lang=Sunda`: Gemini TTS (maksimal 2 key, 8 detik untuk keduanya), lalu Google Translate TTS.
3. Suara bawaan browser (`speechSynthesis`, `id-ID`).
4. Toast "Audio belum bisa diputar".

**Manifest** berisi `{ "<dialek>|<teks>": "/audio/<dialek>/<slug>-<hash6>.mp3" }` dan diambil sekali per halaman. Teksnya harus sama persis dengan teks di tombol, jadi jalankan generator lagi setelah mengubah frasa.

**Cache `/api/speech`:** satu tahun di CDN. Kalau bahasa daerah terpaksa dibaca suara Indonesia (Google hanya punya suara Indonesia, Sunda, dan Jawa), cache hanya satu jam supaya bisa berganti ke suara Gemini.

### Membuat audio

Butuh Node 22+, FFmpeg dengan dukungan MP3 (di `PATH`, atau isi `FFMPEG_PATH`), dan key Gemini untuk bahasa selain Indonesia, Sunda, dan Jawa. Simpan key di `.env.local` (tidak ikut ke Git).

```
npm run audio:generate -- --dry-run          # hitung yang belum ada
npm run audio:generate                       # buat yang belum ada
npm run audio:generate -- --dialect=Bali     # satu bahasa saja
npm run audio:generate -- --dialect=Bali --force   # buat ulang
```

- Frasa dikumpulkan dari `src/phrases/*.js`, `data-play-phrase` di HTML, frasa default di `script.js`, dan jawaban cadangan Gali.
- File yang sudah ada dilewati, jadi proses yang terhenti bisa dilanjutkan.
- Yang gagal dicatat di `audio/_errors.json`. Script mengirim 3 permintaan Gemini per menit (batas gratis; ubah dengan `--rpm=`) dan menunggu kalau kena limit. Kalau setelah tiga kali menunggu masih ditolak, script berhenti memakai Gemini untuk sisa proses itu.
- `--allow-indonesian-voice` membuat bahasa daerah dengan suara Indonesia. Hasilnya bukan pelafalan bahasa aslinya; ganti nanti dengan `--force`.
- Status sekarang: Indonesia, Sunda, dan Jawa memakai suara bahasanya sendiri dari Google. Bali, Batak, Betawi, Bugis, Banjar, Papua, Makassar, dan Minang memakai suara Indonesia, kecuali 6 frasa Minang dari Gemini. Akun Gemini gratis hanya dapat 10 audio per hari.

### Gali

`src/gali-chat.js` menangani drawer, chat inline, dan halaman `/chatGali`. Ketiganya memakai `/api/gali`, aturan history, dan jawaban cadangan yang sama.

- `/api/gali` mencoba `gemini-3.5-flash-lite`, lalu `gemini-3.1-flash-lite`, untuk setiap key. HTTP 429 dan 503 diulang sekali setelah 800 ms. Batas total 20 detik, setelah itu `503 { "error": "busy" }`.
- Detail kegagalan hanya ada di log server (nomor key, model, status, pesan, durasi).
- Pertanyaan masuk history hanya kalau Gali benar-benar menjawab.
- Kalau gagal, pengguna melihat `jawabanFallback()` dengan catatan kecil bahwa itu jawaban cadangan.
- Teks dari pengguna dan model selalu lewat `esc()`. Format yang dikenal hanya `**tebal**`.

### Environment variables

Beberapa key dipisahkan koma.

| Nama | Isi |
| --- | --- |
| `GEMINI_CHAT_KEYS` | Key untuk Gali |
| `GEMINI_TTS_KEYS` | Key untuk audio |
| `GEMINI_API_KEYS`, `GEMINI_API_KEY` | Dipakai kalau variabel di atas kosong |
| `GEMINI_TTS_MODEL` | Opsional, default `gemini-3.8-flash-tts` (harus model yang mendukung Interactions API) |

Pakai key dari project Google yang berbeda untuk chat dan audio, karena kuota dihitung per project.

### Pengujian lokal

```
npm test                    # API, tanpa key dan tanpa internet, sekitar 20 detik
npx vercel dev --local      # situs dan API di http://localhost:3000
```

Di Windows, `vercel dev` membuat symlink, jadi butuh Developer Mode atau terminal administrator.
