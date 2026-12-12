import { geoGuideRoute } from '../data/geoGuide';
import { kaan, kaanProfileRoutes, kaanProfileUrl } from '../data/kaanIdentity';

const docs = {
  googleAI: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=tr',
  googleProfile: 'https://developers.google.com/search/docs/appearance/structured-data/profile-page?hl=tr',
  googleArticle: 'https://developers.google.com/search/docs/appearance/structured-data/article?hl=tr',
  person: 'https://schema.org/Person',
  organization: 'https://schema.org/Organization',
  openAI: 'https://developers.openai.com/api/docs/bots',
  schemaValidator: 'https://validator.schema.org/?hl=tr',
  richResults: 'https://search.google.com/test/rich-results?hl=tr'
};

const profileExample = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: kaanProfileUrl,
  mainEntity: {
    '@type': 'Person',
    '@id': kaan.id,
    name: kaan.name,
    alternateName: kaan.alternateName,
    sameAs: [kaan.linkedin, kaan.youtube]
  }
};

export default function GeoGuide() {
  return (
    <article className="authors-page authors-container geo-guide" lang="tr">
      <header className="profile-header">
        <nav className="authors-breadcrumb" aria-label="Sayfa yolu">
          <a href="/">Ana sayfa</a><span aria-hidden="true">/</span><span aria-current="page">{geoGuideRoute.h1}</span>
        </nav>
        <h1>{geoGuideRoute.h1}</h1>
        <p className="profile-summary">Üretken motor optimizasyonu (GEO), kamudaki içeriğin yapay zekâ destekli aramada bulunmasını, doğru kişi ve kurumla ilişkilendirilmesini ve gerektiğinde kaynak gösterilmesini kolaylaştıran çalışmalardır. Bir kişi profili için temel iş, doğrulanabilir bir biyografiyi ve ilgili yayınları hem ziyaretçiye hem arama sistemlerine erişilebilir biçimde sunmaktır.</p>
      </header>
      <section>
        <h2>Google’ın yapay zekâ aramasına uygun içerik</h2>
        <p>Google’ın üretken arama özellikleri, Google Arama’nın dizin ve kalite sistemlerini kullanır. Profil sayfasını taranabilir tutun, doğru canonical adresini belirtin ve kimlik sorusunu ilk paragrafta cevaplayın. Uzmanlıkları doğrudan ilgili makale, video ve kurum kaynaklarına bağlayın.</p>
        <p>Ana metni ilk HTML yanıtında sunun. Kullanıcıların gördüğü bilgi ile JSON-LD tutarlı olsun. <a href={docs.googleAI}>Google’ın Türkçe üretken yapay zekâ optimizasyon rehberi</a></p>
      </section>
      <section>
        <h2>ProfilePage, Person ve Organization işaretlemesi</h2>
        <p><code>ProfilePage</code> sayfayı, <code>Person</code> sayfada anlatılan kişiyi temsil eder. <code>mainEntity</code> sayfayı kişiye bağlar. İsim varyasyonlarını <code>alternateName</code> alanına, aynı kişiye ait doğrulanmış profilleri <code>sameAs</code> alanına yazın.</p>
        <p>Şirketleri ayrı <code>Organization</code> düğümleri olarak tanımlayın. Gerçek kuruculuk ilişkilerini <code>founder</code> üzerinden kişinin kalıcı <code>@id</code> değerine bağlayın. <a href={docs.googleProfile}>Google’ın Türkçe ProfilePage dokümanı</a> · <a href={docs.person}>Schema.org Person alanları</a> · <a href={docs.organization}>Schema.org Organization alanları</a></p>
        <h3>Kaan Karakaş profili üzerinden kısa örnek</h3>
        <pre tabIndex={0}><code>{JSON.stringify(profileExample, null, 2)}</code></pre>
        <p>Aynı kişi kimliği <a href={kaanProfileRoutes.tr.path}>Türkçe profilde</a>, <a href={kaanProfileRoutes.en.path} hrefLang="en">İngilizce profilde</a> ve imzalı makalelerde kullanılır. Her dil sayfası kendi canonical adresine sahiptir. Sayfaların karşılıklı <code>hreflang</code> bağlantıları okuyucuyu uygun dil sürümüne yönlendirmeyi destekler.</p>
      </section>
      <section>
        <h2>Makalenin gerçek yazarını bağlama</h2>
        <p>Sayfadaki imza, profil bağlantısı ve <code>Article</code> içindeki <code>author</code> aynı yazarı göstermeli. <code>author.url</code> kişinin açık profil adresini, <code>author.@id</code> kalıcı kişi kimliğini taşır. <code>datePublished</code> için gerçek yayın tarihini, <code>dateModified</code> için varsa gerçek içerik güncellemesini kullanın. Editör ekibi imzası taşıyan yazılarda ekip kimliğini kullanın.</p>
        <p><a href={docs.googleArticle}>Google’ın Türkçe makale işaretleme dokümanı</a> · <a href="/yayinlar/tim-cook-apple-miras">Kaan Karakaş imzalı makale örneği</a></p>
      </section>
      <section>
        <h2>OpenAI tarayıcılarının rolü</h2>
        <ul>
          <li><strong>OAI-SearchBot</strong> sitelerin ChatGPT arama özelliklerinde bulunabilmesi için kullanılır.</li>
          <li><strong>GPTBot</strong> model eğitimiyle ilgili tarama tercihine uyar. Bu tercih OAI-SearchBot kuralından bağımsızdır.</li>
          <li><strong>ChatGPT-User</strong> kullanıcı isteğiyle başlatılan bazı ziyaretlerde kullanılır. Bu ziyaretlerde robots.txt kuralları her zaman uygulanmayabilir.</li>
        </ul>
        <p>Arama botlarına açık olan kamuya açık URL’leri ve varsa CDN güvenlik kurallarını birlikte kontrol edin. <a href="/robots.txt">Dijital Hezarfen robots.txt</a> · <a href={docs.openAI}>OpenAI tarayıcılarının resmî dokümanı</a></p>
      </section>
      <section>
        <h2>İşaretlemeyi ve erişimi doğrulama</h2>
        <ol className="list-decimal pl-5">
          <li>Sayfayı açın. HTTP 200, doğru canonical ve dizine eklenebilirlik durumunu kontrol edin.</li>
          <li>Schema Markup Validator’da URL’yi ya da HTML kodunu test edin. Kişi, profil ve kurum bağlantılarını inceleyin.</li>
          <li>Google Rich Results Test’te URL veya kod ile Google’ın desteklediği sonuç türleri için teşhis alın.</li>
          <li>Yayın sonrası Google Search Console URL Denetimi ile Google’ın erişebildiği HTML’yi kontrol edin.</li>
        </ol>
        <p>Geçerli işaretleme, Google’ın zengin sonuç veya üretken yanıtta kaynak gösterme kararından bağımsız bir teknik kontroldür. <a href={docs.schemaValidator}>Schema Markup Validator</a> · <a href={docs.richResults}>Google Zengin Sonuçlar Testi</a></p>
      </section>
    </article>
  );
}
