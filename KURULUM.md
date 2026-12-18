# SKY Takip – Kurulum

Bu dosyalar herkese açık bir GitHub deposunda durabilir: içlerinde şifre ya da öğrenci verisi yoktur.
**Firebase "hizmet hesabı" JSON dosyasını ASLA depoya yükleme.** O dosya yalnızca GitHub "Secrets" alanına yapıştırılır.

## 1. GitHub
1. github.com/new → ad: `sky-takip` → Public → Create repository.
2. "uploading an existing file" → şu dosyaları yükle: index.html, config.js, sw.js, manifest.json, icon-192.png, icon-512.png, firestore.rules, gonder.mjs, package.json, KURULUM.md → Commit changes.
3. Settings → Pages → Deploy from a branch → main / (root) → Save.
   Adres: https://KULLANICIADI.github.io/sky-takip/

## 2. Firebase projesi
1. console.firebase.google.com → Proje oluştur → `sky-takip` (Google Analytics: kapalı).
2. Authentication → Başlayın → Oturum açma yöntemi → E-posta/Şifre → Etkinleştir.
3. Authentication → Users → Kullanıcı ekle: iki kişinin e-postası ve güçlü, başka yerde kullanılmayan şifreler.
4. Authentication → Settings → Yetkili alan adları → `KULLANICIADI.github.io` ekle.
   Aynı yerde "Kullanıcı işlemleri" bölümü varsa "Oluşturmayı (kaydolmayı) etkinleştir" seçeneğini kapat.
5. Firestore Database → Veritabanı oluştur → Konum: `europe-west3 (Frankfurt)` → Üretim modunda başlat.
6. Firestore → Kurallar → `firestore.rules` içeriğini yapıştır, iki e-postayı kendi adreslerinizle değiştir → Yayınla.

## 3. Uygulamayı Firebase'e bağla
1. Proje ayarları (dişli) → Genel → Uygulamalarınız → Web (</>) → takma ad `sky-takip` → Uygulamayı kaydet.
2. Gösterilen `firebaseConfig` değerlerini GitHub'da `config.js` dosyasına yapıştır (dosyayı aç → kalem simgesi → Commit).
3. Proje ayarları → Cloud Messaging → Web yapılandırması → Web Push sertifikaları → Anahtar çifti oluştur → anahtarı `config.js` içindeki `VAPID_KEY` alanına yapıştır.

## 4. Sabah bildirimi (GitHub zamanlayıcısı)
1. Firebase → Proje ayarları → Hizmet hesapları → Yeni özel anahtar oluştur → JSON dosyası iner.
2. GitHub deposu → Settings → Secrets and variables → Actions → New repository secret
   Ad: `FIREBASE_SA` – Değer: JSON dosyasının tüm içeriği. Sonra JSON dosyasını cihazından sil.
3. Aynı sayfada Variables sekmesi → New repository variable → Ad: `APP_URL` – Değer: uygulama adresi (sonunda / olsun).
4. Depo → Add file → Create new file → ad: `.github/workflows/hatirlat.yml` → `hatirlat.yml` içeriğini yapıştır → Commit.
5. Actions → "Sabah hatırlatması" → Run workflow ile dene. Her gün 08:30'da kendiliğinden çalışır.
   Not: Depoda 60 gün hiç değişiklik olmazsa GitHub zamanlayıcıyı durdurur ve e-posta atar; Actions sekmesinden yeniden etkinleştirilir.

## 5. Kullanım
- Uygulamayı aç → giriş yap → "Başlangıç yapısını oluştur" (yalnızca bir kez).
- ⋯ → Bildirimleri aç (her iki kişi kendi telefonunda).
- Chrome ⋮ → Uygulamayı yükle / Ana ekrana ekle.

## Güvenlik
- Firebase'i açan Google hesabında iki adımlı doğrulama açık olsun.
- Uygulama her açılışta şifre ister; 5 dakikadan uzun arka planda kalırsa oturumu kapatır.
- Telefon numarası, TC kimlik no gibi gereksiz kişisel veri girmeyin.
