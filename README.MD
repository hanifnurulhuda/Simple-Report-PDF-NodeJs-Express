
# REPORT-SERVICE

PDF Reporting Engine for PointOfSales System

Service ini bertugas membuat laporan **HTML preview** dan **PDF export** untuk berbagai modul seperti Merchant, Product, Staff, Category, Transaction, dan agregasi lainnya. Engine ini menggunakan:

* Node.js + Express sebagai HTTP service
* Handlebars sebagai template engine
* Puppeteer sebagai PDF renderer (A4, print-optimized)
* Modular mock data untuk local development
* Dynamic `.hbs` templates agar mudah di-design seperti halaman website

Service dapat digantikan datanya dengan API dari Laravel/Go tanpa mengubah core logic.

---

## 1. Fitur Utama

### PDF Generation (A4)

Menggunakan Puppeteer Chromium untuk membuat PDF profesional dengan:

* printBackground aktif
* margin konsisten
* auto page-break
* tabel panjang multi-page
* CSS full support

### HTML Preview

Route khusus untuk menampilkan laporan dalam bentuk HTML sebelum dicetak PDF.

### Handlebars Templating

* Template bisa ditulis seperti HTML biasa
* Support helper (eq, inc)
* Mudah menambah template baru:

  * `merchant-report.hbs`
  * `product-report.hbs`
  * `staff-report.hbs`
  * custom lain

### Mock Data Dipisahkan

Tersimpan pada folder `src/mock/`.

### Production-Ready

* No-sandbox Chrome flags
* Headless mode
* Express routing
* Bisa di-Dockerize

---

## 2. Struktur Folder

```
REPORT-SERVICE/
  package.json
  tsconfig.json
  src/
    server.ts
    templates/
      merchant-report.hbs
    mock/
      merchantReport.ts
```

---

## 3. Instalasi

Install dependency:

```
npm install
```

Jalankan development:

```
npm run dev
```

Build TypeScript:

```
npm run build
```

Jalankan hasil build:

```
npm start
```

---

## 4. Endpoint

### HTML Preview

```
GET /owner/report/merchant/:id/preview
```

Contoh:

```
http://localhost:4000/owner/report/merchant/1/preview
```

### Generate PDF

```
GET /api/report/merchant/:id/pdf
```

Contoh:

```
http://localhost:4000/api/report/merchant/1/pdf
```

PDF akan tampil langsung di browser (Content-Disposition: inline).

---

## 5. Cara Menambah Report Baru

1. Buat template baru di folder:

```
src/templates/staff-report.hbs
```

2. Buat mock data:

```
src/mock/staffReport.ts
```

3. Tambah route:

```ts
app.get('/owner/report/staff/:id/preview', ...)
app.get('/api/report/staff/:id/pdf', ...)
```

4. Kompilasi dengan Handlebars dan render PDF dengan Puppeteer.

---

## 6. Menggunakan API Nyata

Ganti mock fetch:

```ts
async function getMerchantReport(id: string) {
  const res = await fetch(`${process.env.API_URL}/owner/report/merchant/${id}`)
  return await res.json()
}
```

Dan panggil:

```ts
const data = await getMerchantReport(merchantId)
```

Tidak perlu mengubah template HTML.

---

## 7. Tips Development

### Live Preview

Gunakan halaman preview HTML untuk styling cepat dan akurat.

### Styling Template

Bisa gunakan:

* Inline CSS
* Font system-ui
* Print CSS rules
* Page-break untuk tabel panjang

### Page Break

Atur agar tabel tidak pecah berantakan:

```css
page-break-inside: avoid;
page-break-after: auto;
```

---

## 8. Dependencies

* express
* puppeteer
* handlebars
* typescript
* nodemon (dev)

---

## 9. Contoh Template Dasar

```hbs
<div class="section-title">Merchant Info</div>
{{merchant.name}} - {{merchant.code}}
```

Helper:

```hbs
{{#if (eq merchant.status "active")}}
  Active
{{else}}
  Inactive
{{/if}}
```

---

