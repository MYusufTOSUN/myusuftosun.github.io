# Kişisel site

Muhammed Yusuf Tosun — portfolyo. Türkçe / İngilizce, tek sayfa.

## Açmak

`index.html` dosyasına çift tıkla. Derleme yok, kurulum yok, sunucu gerekmiyor.

## Dosyalar

| | |
|---|---|
| `index.html` | içeriğin tamamı — iki dil de burada |
| `styles.css` | tasarım |
| `main.js` | dil değiştirme |
| `assets/` | görseller (şu an boş) |

## Görsel eklemek

Sergi fotoğrafı, kabin görüntüsü, uygulama ekranı — `assets/` içine koy, sonra
ilgili projenin `</div>` kapanışından önce ekle:

```html
<figure>
  <img src="assets/hologram.jpg" alt="Kabinde hologram figürü" loading="lazy">
  <figcaption>BilimFest Konya, 2026</figcaption>
</figure>
```

Stil zaten hazır — çerçeve, boşluk ve alt yazı kendiliğinden geliyor.

## İçerik nasıl düzenlenir

Her metin sayfada iki kez var: `class="tr"` ve `class="en"`. İkisini birden
güncelle, yoksa diller birbirini tutmaz.

```html
<p class="ozet tr" lang="tr">Türkçe metin.</p>
<p class="ozet en" lang="en">English text.</p>
```

`lang` niteliği yalnız gizleme için değil — tarayıcı büyük harf kuralını ona
göre uyguluyor. Teknik terimlere `lang="en"` verilmesinin sebebi bu: aksi hâlde
Türkçe kuralıyla "JAVASCRİPT" ve "GİTHUB" çıkıyor.

Yeni proje eklemek için mevcut bir `<article class="is">` bloğunu kopyala.

## Yayınlamak

GitHub Pages en kolayı:

1. Yeni bir depo aç, adı `myusuftosun.github.io` olsun
2. Bu üç dosyayı ve `assets/` klasörünü içine koy, push et
3. Settings → Pages → Source: `main` / root

Birkaç dakika içinde `myusuftosun.github.io` adresinde yayında olur.
Kendi alan adını bağlamak istersen `nizamiyeweb` deposundaki düzenin aynısı.

## Tasarım notları

Kart yok, gradyan yok, gölge yok, yuvarlatılmış köşe yok. Sayfa bir kart
ızgarası değil **teknik bir kayıt** gibi kuruldu: ince çizgiler, sola hizalı
sütunlar, mono künye satırları, bol boşluk.

Renk tek bir yerde kullanılıyor — bağlantılar. Gerisi tek renk.

Yazı aileleri: **Newsreader** (başlık), **Public Sans** (gövde),
**IBM Plex Mono** (künye). Google Fonts üzerinden geliyor; internet yoksa
sistem yazı tiplerine düşüyor ve düzen bozulmuyor.

Koyu tema işletim sistemi ayarını takip ediyor, ayrı bir düğme yok.
