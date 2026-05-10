# 🌟 GlowHolder — Warm Light for Quiet Moments

GlowHolder adalah sebuah proyek e-commerce landing page untuk produk lampu LED kayu yang dibuat secara handcrafted. Proyek ini menampilkan desain modern, responsif, dan user-friendly dengan fokus pada pengalaman pengguna yang seamless.

## ✨ Fitur Utama

- **🎨 Desain Modern & Minimalis**: Aesthetic yang warm dan inviting
- **📱 Fully Responsive**: Bekerja sempurna di desktop, tablet, dan mobile
- **⚡ Performance Optimized**: Fast loading dan smooth animations
- **🔗 WhatsApp Integration**: Direct order link via WhatsApp
- **📝 FAQ Section**: Jawaban untuk pertanyaan umum
- **🖼️ Interactive Gallery**: Swappable product images
- **💬 Testimonials**: Customer reviews section

## 🚀 Quick Start

### Persyaratan
- Browser modern (Chrome, Firefox, Safari, Edge)
- Tidak memerlukan build process atau instalasi dependencies

### Cara Membuka

1. Clone repository ini:
```bash
git clone https://github.com/mahsugoi/GlowHolder.git
cd GlowHolder
```

2. Buka file `index.html` di browser:
```bash
# Menggunakan Python
python -m http.server 8000

# Atau buka langsung
open index.html  # macOS
start index.html # Windows
```

3. Akses di browser: `http://localhost:8000`

## 📁 Struktur Project

```
GlowHolder/
├── index.html           # Main HTML file
├── css/
│   └── styles.css       # All styling
├── js/
│   ├── config.js        # Configuration (WhatsApp links, etc)
│   └── script.js        # Main JavaScript logic
├── images/              # Product images
│   ├── hero-product.png
│   ├── product-main.jpg
│   └── ...
├── .gitignore           # Git ignore rules
├── README.md            # Documentation (ini)
└── LICENSE              # MIT License
```

## ⚙️ Konfigurasi

### Mengubah Nomor WhatsApp

Edit file `js/config.js`:

```javascript
const CONFIG = {
  whatsapp: {
    phone: 'NOMOR_ANDA_DI_SINI',  // Format: 62XXXXXXXXXX
    defaultMessage: 'Pesan default Anda...'
  }
};
```

### Mengubah Jam Operasional

Edit file `js/config.js`:

```javascript
business: {
  operatingHours: 'Jam operasional Anda'
}
```

Dan update di file `index.html` bagian order section.

## 🎯 Sections

### 1. **Hero Section**
- Headline yang menarik
- CTA buttons (Lihat Produk, Order via WhatsApp)
- Product showcase image

### 2. **About Section**
- Brand story
- Value proposition
- Brand image

### 3. **Product Section**
- Interactive gallery dengan thumbnail
- Product name dan description
- Specifications (color temperature, power, lifespan, warranty)
- Features grid
- CTA button

### 4. **Order Section**
- 4-step ordering process
- Operating hours
- WhatsApp CTA button

### 5. **FAQ Section**
- Accordion-style Q&A
- 4 pertanyaan umum
- Expandable/collapsible items

### 6. **Footer**
- Links ke semua section
- Copyright info
- Floating WhatsApp button

## 🎨 Warna & Brand

```css
--cream: #FAF5EC          /* Background utama */
--sand: #F0E6D3           /* Secondary background */
--caramel: #C9871F        /* Accent color */
--bark: #7B5533           /* Dark brown */
--ink: #1A1208            /* Text utama */
--green: #25D366          /* WhatsApp green */
--white: #FFFDF8          /* Off-white */
```

## 📱 Responsive Breakpoints

- **Desktop**: > 860px
- **Tablet**: 500px - 860px
- **Mobile**: < 500px

## 🔧 Maintenance

### Menambah Product Gallery Images

1. Simpan gambar di folder `images/`
2. Update di `index.html` bagian gallery thumbnails:

```html
<button onclick="swap(this,'images/image-baru.jpg')">
  <img src="images/image-baru.jpg" alt="Description">
</button>
```

### Menambah FAQ Items

Edit section `#faq` di `index.html`:

```html
<div class="faq-item fade">
  <button class="faq-q" onclick="faq(this)">Pertanyaan?<span class="faq-ico">+</span></button>
  <div class="faq-a">Jawaban Anda di sini.</div>
</div>
```

## 🌐 Deployment

### GitHub Pages

1. Pastikan repository publik
2. Settings → Pages → Source: main branch
3. Akses di `https://mahsugoi.github.io/GlowHolder`

### Hosting Alternatif
- Netlify (drag & drop)
- Vercel
- Firebase Hosting

## 📄 Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file `LICENSE` untuk detail.

## 👨‍💻 Kontribusi

Kontribusi sangat diterima! Silakan:

1. Fork repository
2. Buat branch feature (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

## 📧 Kontak

- WhatsApp: [Hubungi GlowHolder](https://wa.me/6281234567890)
- GitHub: [@mahsugoi](https://github.com/mahsugoi)

## 🙏 Terima Kasih

Terima kasih telah tertarik dengan GlowHolder! 🌟

---

**Made with ♥ by a student developer**