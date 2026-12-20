# Contact API (Cloudflare Worker)

Server kecil untuk form kontak dan tombol "CV dan kontak langsung" di bryanfrisco.github.io. Semuanya gratis di paket free Cloudflare.

Yang dijaga Worker ini:

- **Turnstile** (pengecekan bot dari Cloudflare) diverifikasi di server, bukan hanya di halaman.
- **Batas kirim:** 3 pesan per jam per IP, dan 40 pesan per hari untuk seluruh situs.
- **Jebakan bot:** field tersembunyi dan pengiriman yang terlalu cepat dibalas "sukses palsu" tanpa mengirim email.
- **Email, WhatsApp, dan CV** tidak ada di repo publik. Semuanya disimpan sebagai secret dan baru dikirim setelah pengunjung lolos Turnstile. Link CV hanya berlaku 15 menit.

## Sekali setup

Butuh Node.js dan akun Cloudflare (gratis). Jalankan perintah dari folder `worker/`.

1. **Login ke Cloudflare**

   ```bash
   npx wrangler login
   ```

2. **Buat penyimpanan KV**, lalu tempel `id` yang muncul ke `wrangler.toml` di bagian `[[kv_namespaces]]`.

   ```bash
   npx wrangler kv namespace create STORE
   ```

3. **Buat widget Turnstile** di dashboard Cloudflare, menu Turnstile, lalu Add widget.
   - Hostname: `bryanfrisco.github.io`
   - Mode: Managed
   - Simpan **Site Key** dan **Secret Key**.

4. **Siapkan pengiriman email.** Pilih salah satu:
   - **Resend (disarankan):** daftar di resend.com dengan email yang ingin menerima pesan, lalu buat API key. Tanpa domain sendiri, Resend hanya bisa mengirim ke email akun Anda sendiri, dan untuk form kontak itu sudah cukup.
   - **Formspree:** buat form **baru** (jangan pakai form lama karena alamatnya sudah terlihat di riwayat git), lalu salin endpoint-nya.

5. **Isi secret** satu per satu. Setiap perintah akan meminta nilainya.

   ```bash
   npx wrangler secret put TURNSTILE_SECRET
   npx wrangler secret put SIGNING_SECRET      # string acak minimal 32 karakter
   npx wrangler secret put CONTACT_TO          # email penerima pesan form
   npx wrangler secret put CONTACT_EMAIL       # email yang ditampilkan ke HR
   npx wrangler secret put CONTACT_WHATSAPP    # contoh: 6281234567890
   npx wrangler secret put RESEND_API_KEY      # atau: FORMSPREE_ENDPOINT
   ```

6. **Unggah CV** ke KV (file PDF tidak pernah masuk repo):

   ```bash
   npx wrangler kv key put --binding STORE --remote "file:cv" --path "C:/Users/frisco/Downloads/BRYAN FRISCO PERAIRA/CV_Bryan_Frisco_Peraira_ATS.pdf"
   ```

7. **Deploy**, lalu catat alamat `https://bryanfrisco-contact.<subdomain>.workers.dev` yang muncul.

   ```bash
   npx wrangler deploy
   ```

8. **Sambungkan ke website.** Isi `assets/js/config.js`:

   ```js
   window.SITE_CONFIG = {
       contactApi: 'https://bryanfrisco-contact.<subdomain>.workers.dev',
       turnstileSiteKey: '<Site Key dari langkah 3>'
   };
   ```

9. **Matikan form Formspree lama** di dashboard Formspree, supaya bot tidak bisa mengirim langsung ke sana.

## Memperbarui CV

Ulangi langkah 6. Tidak perlu deploy ulang.

## Tes

```bash
npm test
```

Tes memakai Node bawaan, tanpa perlu install apa pun.
