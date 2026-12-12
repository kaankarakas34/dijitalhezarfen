# Kaan Karakaş kişisel profil, SEO ve GEO teknik raporu

12 Aralık 2026 · Dijital Hezarfen

## 1. Yönetici özeti

Mevcut yazar adresi kapsamlı bir kişisel profile dönüştürüldü. “Ben Kimim?” bağlantısı ana menüye, biyografi özeti ana sayfaya eklendi. Türkçe ve İngilizce profil, makaleler ve videolar aynı kişi kimliğini kullanıyor. Türkçe GEO rehberi, resmî belgelerdeki uygulamaları sitenin profil ve yayın örnekleriyle açıklıyor.

## 2. Mevcut mimari

Site React ve Vite kullanıyor. Tarayıcı yönlendirmesi `src/App.jsx`, yayın içerikleri `public/articles/`, yazar ve içerik kayıtları `src/data/` altında. Makale ve profil sayfalarının ilk HTML yanıtını `scripts/generate-ssg.js` üretiyor. XML sitemap, `robots.txt` ve iki `llms` dosyası mevcut. Genel dil tercihi aynı URL’de metni değiştirebiliyordu. Profil ailesinde dile göre ayrı ve taranabilir URL’ler oluşturuldu. Siteye ait bir RSS veya JSON Feed bulunmadı. YouTube kanalının kamuya açık Atom akışı video kaynağı olarak kullanıldı.

## 3. Oluşturulan ve güncellenen sayfalar

| Adres | Değişiklik |
| --- | --- |
| `/yazarlar/kaan-karakas` | Mevcut Türkçe canonical profil genişletildi. |
| `/en/kaan-karakas` | İngilizce profil oluşturuldu. |
| `/ben-kimim` | Türkçe profile kalıcı 308 yönlendirmesi Vercel yapılandırmasına eklendi. |
| `/rehberler/geo` | Türkçe GEO rehberi oluşturuldu. |
| `/`, `/dijital-hezarfen`, `/yazarlar` | Profilin keşfi ve Dijital Hezarfen mahlasının bağlamı güncellendi. |
| `/medya`, `/yayinlar/<slug>` | Video ve makale kimliği, yaratıcı ve yayın bilgileri güncellendi. |

## 4. Person mimarisi

Yayındaki `https://www.dijitalhezarfen.com/#person-kaan-karakas` kimliği korundu. `Person.url` Türkçe yazar profiline işaret ediyor. Her dil kendi `ProfilePage` kimliğine ve canonical adresine sahip. İki sayfa, aynı kişiye `mainEntity` üzerinden bağlanıyor. “Kaan Karakas” ve “Dijital Hezarfen” ad varyasyonları olarak kullanıldı. Portre, doğrulanan YouTube kanalının profil görselinden alındı.

## 5. Kurum ilişkileri

- Overseas Marketing için kurucu ilişkisi şirketin Kaan Karakaş uzmanlık profiliyle destekleniyor. [Overseas Marketing uzmanlık profili](https://www.overseas.marketing/ekip/kaan-karakas)
- Event4Network için kurucu ortaklık ve Phronarch için kuruculuk, sağlanan biyografideki beyanlara dayanıyor. Kamuya açık kurum sayfaları faaliyet alanlarını destekliyor. [Event4Network](https://www.event4network.com/), [Phronarch](https://phronarch.nexus/)
- Pardus Business Chamber, Event4Network bünyesinde kapalı iş grubu olarak anlatılıyor. Dijital Hezarfen, kişi mahlası ve site adı olarak kullanılıyor. Genel editör byline’ları, sitenin editör ekibi kimliğini koruyor.

## 6. Bilgi grafiği

`WebSite → ProfilePage → Person` bağlantısını kurumsal `founder`, `Article.author`, `VideoObject.creator` ve `CreativeWork.author` ilişkileri tamamlıyor. Apple ve Meta makale konuları olarak işaretlendi. Şirket vakaları, profil içindeki makale ve videolara bağlandı. `sameAs` LinkedIn, doğrulanmış YouTube kanal kimliği ve Overseas Marketing’deki kişiye özel uzmanlık profilini içeriyor.

## 7. Yapılandırılmış veri

Profil grafiği `ProfilePage`, `Person`, `Organization`, `BreadcrumbList`, `ImageObject` ve `CreativeWork` kullanıyor. Yapılandırılmış veri, biyografi ve yayın listeleri ile birlikte ilk HTML yanıtında bulunuyor. Rehberde Google’ın Türkçe AI, ProfilePage ve Article belgeleri ile Person, Organization, OpenAI tarayıcıları ve iki doğrulama aracı ele alınıyor. Profil SSS’si görünür HTML olarak sunuluyor.

## 8. Yazar otoritesi

Kaan Karakaş imzalı ve metin dosyası bulunan 23 yayımlanmış yazı dinamik arşive dahil edildi. Kaynak dosyası bulunmayan beş katalog kaydı arşiv filtresinde dışarıda kalıyor. Diğer yazarların ve editör ekibinin imzaları korunuyor. Makale sayfalarında görünen imza ve şemadaki `author.url` aynı profil adresine bağlanıyor. Yayın ve güncelleme bilgileri mevcut kaynak tarihlerinden geliyor.

## 9. Makale ve video entegrasyonu

İstenen sekiz makale başlığından yedisi depoda yayında. “Kendi Cehenneminden Sağ Çıkanlar” için yayın URL’si bulunamadığı için metinde biyografide anılan çalışma olarak yer alıyor. Apple, Toys“R”Us, Tupperware, Y Combinator, startup ve humanoid bölümlerinin altısının da kanal kimliği, yayın tarihi ve süresi doğrulandı. Medya sayfasında altı video oynatıcı ve `VideoObject` bulunuyor. Profil, kanalın Atom akışından seçilen altı kısa içeriğe ve Shorts koleksiyonuna da bağlanıyor. [Kaan Karakaş’ın YouTube kanalı](https://www.youtube.com/@dijitalhezarfen)

## 10. Kitaplar ve CreativeWork

Biyografide adı geçen altı kitap projesi konu, kapsam ve yayın durumuyla işlendi. Her biri `CreativeWork` olarak aynı yazara bağlanıyor. Beş eser için eldeki durum “Henüz yayımlanmadı”, *Belirsizliğin Karşısında Harekete Geçebilmek* için “Araştırma ve hazırlık aşamasında” olarak kaydedildi. Tamamlanma durumu, ISBN, yayınevi ve yayın tarihi için ek veri bulunmuyor.

## 11. İç bağlantılar

Menü, ana sayfa, alt bilgi, yazar dizini, makale imzaları ve medya sayfası profile bağlanıyor. Profilde iki dil arasında görünür bağlantılar, 18 konu bölümü için içindekiler, vaka kaynakları ve SSS bağlantıları var. Alt sayfa ihtiyacını karşılamak için kitap, sözler, mentorluk, sağlık turizmi ve gelecek vizyonu bağımsız bölüm adresleriyle erişilebilir.

## 12. Dış profillerin doğrulanması

YouTube kanal başlığı ve kanal kimliği hem `@dijitalhezarfen` hem `/channel/UC0xVK9RzlDyFcVMm_iGiARA` ile eşleşti. Overseas Marketing uzmanlık profili canlı erişimde kuruculuğu ve çalışma alanlarını doğruladı. Profil ve rehberdeki 30 benzersiz dış bağlantının 29’u HTTP 200 döndürdü. LinkedIn doğrudan otomatik isteğe HTTP 999 döndürdü. Kullanıcının sağladığı adresin aynı slug’ı Türkiye LinkedIn arama kaydında Event4Network ile, kamuya açık ilan ve gönderi sonuçlarında Dijital Hezarfen ile eşleşti. Benzer isimle görünen başka kariyer ve YouTube profilleri kaynak olarak kullanılmadı. [LinkedIn](https://www.linkedin.com/in/kaan-karakas/), [Overseas Marketing uzmanlık profili](https://www.overseas.marketing/ekip/kaan-karakas), [YouTube](https://www.youtube.com/@dijitalhezarfen)

## 13. Teknik SEO

Yerel üretim önizlemesi Türkçe profil, İngilizce profil, GEO rehberi, medya sayfası ve portre için HTTP 200 döndürdü. Profillerde tek H1, doğru HTML dili, karşılıklı `hreflang`, kendi canonical adresi, index/follow, breadcrumb ve portre paylaşım metadata’sı doğrulandı. Türkçe profil özeti 106, İngilizce özet 107 kelime. Profil içi anchor hedefleri ve iç bağlantıların üretilmiş sayfalara karşılık gelmesi kontrol edildi. Sitemap 89 benzersiz sayfa adresi içeriyor. Değişen çekirdek sayfalar için gerçek değişiklik tarihi, makaleler için kayıtlı yayın ve güncelleme tarihleri kullanıldı.

## 14. Tarayıcı erişimi

Mevcut canlı profil Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot ve PerplexityBot kullanıcı aracısı dizeleriyle HTTP 200 ve `X-Robots-Tag` başlığı olmadan yanıt verdi. Bu, test istemcisinin gözlemidir. Resmî kaynak IP’sinden erişim ve CDN davranışı yayın sonrasında tekrar ölçülebilir. `robots.txt` arama, kullanıcı istekleri ve model geliştirme gruplarını açıkça tanımlıyor. GPTBot, ClaudeBot ve Google-Extended izinleri ile `/api/`, `/admin/` ve `/taslak/` kısıtları korundu. [OpenAI tarayıcıları](https://developers.openai.com/api/docs/bots), [Claude tarayıcıları](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity tarayıcıları](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

## 15. İçerik doğrulaması

Türkçe biyografi verilen metni, İngilizce profil aynı konu kapsamını esas alıyor. Deneyim, eğitim ve geçmiş organizasyon üyelikleri biyografi kaynağına dayanıyor. Ortaklık sözü için LinkedIn gönderisi, zihin sözü için makale, startup sözü için yayımlanmış video bağlandı. Diğer sözlerde biyografi kaynak olarak belirtildi. Overseas Marketing vakaları ajans çalışması olarak bağlandı. [LinkedIn ortaklık yazısı](https://tr.linkedin.com/posts/kaan-karakas_k%C3%B6t%C3%BC-bir-ortak-k%C3%B6t%C3%BC-bir-fikirden-daha-h%C4%B1zl%C4%B1-activity-7492142655607410688-RSjj), [Overseas Marketing vaka analizleri](https://www.overseas.marketing/basari-hikayeleri)

## 16. Açık bilgi alanları

Event4Network kurucu ortaklığı, Phronarch kuruculuğu, geçmiş üyelikler ve eğitim için kapsamlı bağımsız belgeleme bulunamadı. Doğrudan erişilebilen video transkriptleri ve vakalarda kişisel katkıyı ayrı ayrı gösteren belgeler bu çalışmada elde edilemedi. Ajansın vaka metrikleri kişinin bireysel performans verisi olarak sunulmadı. Yayın sonrası canlı 308, gerçek bot IP erişimi, alan Core Web Vitals verisi ve dizine eklenme durumu henüz ölçülebilir değil.

## 17. GEO başlangıç ölçümü

12 Aralık 2026’da, değişiklikler yayında değilken yapılan aramalar:

| Platform ve sorgu | Gözlem |
| --- | --- |
| Web araması · Kaan Karakaş kimdir? | Dijital Hezarfen ve LinkedIn sonuçlarının yanı sıra benzer isimli profiller bulundu. Canlı profil HTTP 200 döndü ve yazar biyografisi yer tutucusu içeriyordu. |
| Web araması · Dijital Hezarfen kimdir Kaan Karakaş? | Site ana sayfası, medya arşivi ve Kaan Karakaş ile eşleşen profesyonel yayınlar bulundu. |
| Web araması · Who is Kaan Karakas entrepreneur? | Benzer isimli teknoloji ve veri bilimi profilleri de bulundu. |
| Web araması · Kaan Karakaş kitapları Phronarch’ın kurucusu kimdir? | Kitapların yayın durumunu ve kuruculuk ilişkilerinin tamamını gösteren sonuç elde edilmedi. |
| Doğrudan Google ve Bing HTML sorguları · altı örnek sorgu | Google sonucu çıkarılamadı. Bing’den erişilen HTML ilgisiz sonuçlar verdi. Sıralama ölçümü için kullanılmadı. |

Tekrar ölçüm seti: Kaan Karakaş kimdir? · Dijital Hezarfen kimdir? · Kaan Karakaş’ın şirketleri nelerdir? · Overseas Marketing’in kurucusu kimdir? · Phronarch’ın kurucusu kimdir? · Kaan Karakaş’ın kitapları nelerdir? · Kaan Karakaş’ın girişimcilik felsefesi nedir? · Kaan Karakaş’ın sağlık turizmi uzmanlığı nedir? · Kaan Karakaş growth hacker mı? · Kaan Karakaş hangi şirketleri araştırmıştır? · Kaan Karakaş girişim mentorü mü? · Who is Kaan Karakas?

Bir sonraki ölçümde platform, tarih, kaynak URL’si, doğru kişi, şirket ilişkileri, uzmanlık ve kitap durumu ayrı alanlar olarak kaydedilebilir. Üçüncü taraf yapay zekâ ürünlerinin verdiği yanıtlar bu çalışma kapsamında ölçülmedi.

## 18. Derleme ve test sonuçları

- `npm run build` 48 makale, 41 çekirdek yol ve 89 sitemap adresi üretti.
- `npm run lint` hata vermedi. Depoda önceden bulunan kullanılmayan import ve React Hook uyarıları sürüyor.
- `npm run audit:seo-geo` tamamlandı. Canlı çekirdek rotalarda 404 yoktu. Bu tarama o tarihte yayındaki sürümü ölçtü.
- Playwright, 390 pikselde menü, portre ve konu bağlantısını, 1024 pikselde dar ekran menüsünü ve 1366 pikselde masaüstü menüsünü kontrol etti. Türkçe ve İngilizce arasında iki yönlü geçiş, makale imzasından profile dönüş ve GEO rehberine erişim başarılı oldu.
- Yerel 390 piksel Chrome örneğinde LCP 376 ms, CLS 0 ölçüldü. Bu ölçüm yerel önizlemeye aittir. INP ve alan verisi için yayın sonrası ölçüm gerekir.
- Schema Markup Validator, yeni profil kodunda yedi üst düzey öğe tespit etti. `ProfilePage` ve altı `CreativeWork` için toplam sıfır hata ve sıfır uyarı verdi. Google Rich Results Test, kod gönderiminden sonra giriş yapılmasını istediği için sonuç alınamadı. [Schema Markup Validator](https://validator.schema.org/), [Google Rich Results Test](https://search.google.com/test/rich-results)

## 19. Git ve değişen dosyalar

Teslim dalı `codex/kaan-karakas-geo`. Agent Hub görev kaydı `6a0b47ed-f59d-4eb8-b4aa-a9e26f6ea54f`.

- `docs/kaan-karakas-geo-raporu.md`
- `public/images/authors/kaan-karakas.jpg`
- `public/llms-full.txt`
- `public/llms.txt`
- `public/robots.txt`
- `public/sitemap.xml`
- `scripts/generate-ssg.js`
- `src/App.jsx`
- `src/components/Footer.jsx`
- `src/components/Navbar.jsx`
- `src/components/YoutubeShowcaseSection.jsx`
- `src/components/profile.css`
- `src/data/authors.js`
- `src/data/geoGuide.js`
- `src/data/kaanIdentity.js`
- `src/data/kaanProfile.js`
- `src/data/kaanProfileEn.js`
- `src/data/kaanProfileTr.js`
- `src/data/publicationSchema.js`
- `src/data/seoRoutes.js`
- `src/data/site.js`
- `src/data/youtubeVideos.js`
- `src/pages/About.jsx`
- `src/pages/GeoGuide.jsx`
- `src/pages/Home.jsx`
- `src/pages/KaanProfile.jsx`
- `src/pages/Medya.jsx`
- `src/pages/YayinDetay.jsx`
- `vercel.json`

## 20. Yayın sonrası ölçüm

Yayın sonrasında iki profil adresi ve GEO rehberi Search Console URL Denetimi’nde doğrulanabilir. Vercel’de 308 yönlendirmesinin tek adımda doğru içeriğe ulaştığı ve CDN’nin Googlebot ile OAI-SearchBot IP aralıklarına erişim verdiği ölçülebilir. Dizine eklenmenin ardından başlangıç sorguları yeniden çalıştırılarak doğru kişi ve kaynak eşleşmesi karşılaştırılabilir.
