'use client';
import Link from 'next/link';
import {useState} from 'react';
import {templateCatalog,shopGroups,domains,templatePrice,domainPrice,formatPrice,templatePath} from '../lib/shop-catalog';

const local=(locale,fa,en)=>locale==='fa'?fa:en;
const price=(locale,value)=>formatPrice(value,locale)+' '+local(locale,'تومان','toman');
const liveUrl=(item,locale)=>item.actual==='codroom'?'/'+locale:item.actual==='takmiz'?'https://takmiz.ir/':null;
const demoStyle=item=>({'--demo-accent':item.accent,'--demo-tint':item.tint});

// Each generated sheet is a 3x3 grid. A 16:9 viewport displays exactly one cell.
function ConceptPhoto({item,locale,className=''}) {
  const index=item.photo%9;
  return <div role="img" aria-label={item.name[locale]} className={'shop-concept-photo '+className}
    style={{backgroundImage:`url('/shop-concepts-${Math.floor(item.photo/9)+1}.webp')`,backgroundPosition:`${(index%3)*50}% ${Math.floor(index/3)*50}%`}}/>;
}
function Visual({item,locale}) {
  const fa=locale==='fa';
  return <div className="shop-visual" style={demoStyle(item)}>
    <div className="shop-browser-bar" aria-hidden="true"><i/><i/><i/><span>{item.brand}</span></div>
    {item.actual?<img className="shop-real-shot" src={'/shop-'+item.actual+'.webp'} alt={local(locale,'تصویر صفحه اصلی '+item.brand,'Homepage screenshot of '+item.brand)} loading="lazy" width="1000" height="687"/>:
      <div className={'shop-mockup mock-'+item.group} aria-hidden="true">
        <div className="mock-nav"><strong>{item.brand}<b>.</b></strong><span>{fa?'خانه　خدمات　درباره ما':'Home　 Explore　 About'}</span></div>
        <div className="mock-hero"><div className="mock-copy"><strong>{item.headline[locale]}</strong><span className="mock-line"/><span className="mock-line short"/><span className="mock-button">{fa?'مشاهده بیشتر':'Explore more'} ↗</span></div><ConceptPhoto item={item} locale={locale}/></div>
        <div className="mock-features">{item.features[locale].map(feature=><span key={feature}>{feature}</span>)}</div>
      </div>}
  </div>
}
function Status({item,locale}) {
  return <span className={'shop-status '+(item.actual?'real':'concept')}>{item.actual?local(locale,'نمونه واقعی','Live example'):local(locale,'طرح مفهومی','Concept demo')}</span>
}
export function ShopCatalog({locale}) {
  const fa=locale==='fa',[group,setGroup]=useState('all'),[query,setQuery]=useState('');
  const term=query.trim().toLocaleLowerCase(),filtered=templateCatalog.filter(item=>(group==='all'||item.group===group)&&(!term||[item.brand,item.slug,item.name.fa,item.name.en,item.description[locale],...domains.filter(d=>d.slug===item.slug).map(d=>d.name)].some(s=>s.toLocaleLowerCase().includes(term))));
  return <div className="shop-catalog">
    <section className="shop-banner"><div><p className="shop-eyebrow">{fa?'ویترین طراحی وب کدروم':'CODROOM WEB DESIGN'}</p><h2>{fa?'وب‌سایت مناسب کسب‌وکار شما':'Find the website for your business'}</h2><p>{fa?'۲۰ طرح اختصاصی برای کسب‌وکارهای مختلف؛ از فروشگاه تا خدمات و آموزش. طرح‌های مفهومی پیش‌نمایش هستند و برای پیاده‌سازی، قابل سفارش‌اند.':'20 curated designs across stores, services and education. Concept demos are previews available for custom implementation.'}</p><div className="shop-banner-actions"><a href="#templates" className="btn primary">{fa?'مشاهده قالب‌ها':'Browse templates'}</a><a href="#domains" className="btn outline">{fa?'دامنه‌های موجود':'Available domains'}</a></div></div><div className="shop-banner-info"><span>{fa?'۲۰ طرح وب‌سایت':'20 website designs'}</span><strong>{price(locale,templatePrice)}</strong><small>{fa?'قیمت پیشنهادی هر قالب؛ جزئیات پیاده‌سازی با توافق':'Indicative template price; implementation scope by agreement'}</small><span className="shop-divider"/><strong>{price(locale,domainPrice)}</strong><small>{fa?'دامنه موجود / یک‌سال':'Available domain / one year'}</small></div></section>
    <section id="templates" className="shop-section"><div className="shop-section-head"><div><h2>{fa?'قالب‌ها و نمونه وب‌سایت‌ها':'Templates & website examples'}</h2><p>{fa?'روی هر طرح کلیک کنید تا دموی مستقل آن را ببینید.':'Open any design to view its individual demo.'}</p></div><span className="shop-count" aria-live="polite">{formatPrice(filtered.length,locale)} {fa?'طرح':'designs'}</span></div>
      <div className="shop-controls"><div className="shop-filters" aria-label={fa?'فیلتر نوع وب‌سایت':'Filter by website type'}>{Object.entries(shopGroups).map(([key,name])=><button type="button" key={key} aria-pressed={group===key} onClick={()=>setGroup(key)}>{name[locale]}</button>)}</div><input className="shop-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={fa?'جستجوی طرح یا دامنه…':'Search designs or domains…'} aria-label={fa?'جستجوی طرح':'Search designs'}/></div>
      {filtered.length?<div className="shop-grid">{filtered.map(item=><article className="shop-card" key={item.slug}><Link href={templatePath(locale,item.slug)} className="shop-preview-link" aria-label={local(locale,'پیش‌نمایش '+item.name.fa,'Preview '+item.name.en)}><Visual item={item} locale={locale}/></Link><div className="shop-card-content"><div className="shop-card-top"><Status item={item} locale={locale}/><span>{shopGroups[item.group][locale]}</span></div><h3><Link href={templatePath(locale,item.slug)}>{item.name[locale]}</Link></h3><p>{item.description[locale]}</p>{domains.some(d=>d.slug===item.slug)&&<span className="shop-card-domain" dir="ltr">{domains.find(d=>d.slug===item.slug).name}</span>}<div className="shop-card-bottom"><div><small>{fa?'قیمت پیشنهادی طرح':'Indicative design price'}</small><strong>{price(locale,templatePrice)}</strong></div><Link className="shop-demo-button" href={templatePath(locale,item.slug)}>{fa?'پیش‌نمایش':'Preview'} <span aria-hidden="true">↗</span></Link></div></div></article>)}</div>:<div className="empty">{fa?'طرحی مطابق جستجو پیدا نشد.':'No matching designs.'} <button className="btn secondary" onClick={()=>{setGroup('all');setQuery('')}}>{fa?'پاک کردن فیلتر':'Reset filters'}</button></div>}
    </section>
    <section id="domains" className="shop-section"><div className="shop-section-head"><div><h2>{fa?'دامنه‌های موجود و واگذارشده':'Available & sold domains'}</h2><p>{fa?'قیمت‌ها برای یک سال است. برای واگذاری یا تمدید، ابتدا استعلام بگیرید.':'Annual indicative prices. Contact us to confirm transfer or renewal details.'}</p></div></div><div className="shop-domain-list">{domains.map(d=><div className="shop-domain-row" key={d.name}><div><strong dir="ltr" className="shop-domain-name">{d.name}</strong><Link className="shop-domain-preview" href={templatePath(locale,d.slug)}>{fa?'مشاهده طرح مرتبط':'View related design'} ↗</Link></div><span className={'shop-status '+(d.sold?'sold':'available')}>{d.sold?local(locale,'فروخته شد','Sold'):local(locale,'موجود','Available')}</span><div className="shop-domain-price">{d.sold?'—':<><strong>{price(locale,domainPrice)}</strong><small>{fa?'یک‌ساله':'per year'}</small></>}</div>{d.sold?<span className="shop-sold-label">{fa?'واگذارشده':'Transferred'}</span>:<Link className="btn secondary" href={'/'+locale+'/contact'}>{fa?'استعلام واگذاری':'Enquire'} ↗</Link>}</div>)}</div></section>
    <div className="shop-contact"><div><h2>{fa?'طرح مورد نظر شما را به یک سایت کامل تبدیل کنیم؟':'Ready to turn a design into a complete website?'}</h2><p>{fa?'نام طرح مورد نظر را هنگام تماس بنویسید. در این مرحله خرید و پرداخت آنلاین فعال نیست.':'Mention the design name when contacting us. Online checkout is not enabled at this stage.'}</p></div><Link className="btn primary" href={'/'+locale+'/contact'}>{fa?'درخواست طراحی وب':'Request web design'} ↗</Link></div>
  </div>
}
export function TemplatePreview({item,locale}) {
  const fa=locale==='fa',url=liveUrl(item,locale),domain=domains.find(d=>d.slug===item.slug),related=templateCatalog.filter(x=>x.slug!==item.slug&&x.group===item.group).slice(0,3);
  return <div className="shop-detail"><div className="shop-detail-top"><Link className="shop-back" href={'/'+locale+'/shop#templates'}>{fa?'← بازگشت به ویترین':'← Back to templates'}</Link><Status item={item} locale={locale}/></div>
    <p className="shop-detail-note">{item.actual?local(locale,'نمونه واقعی و تصویر ثبت‌شده از صفحه اصلی؛ با دکمه زیر به وب‌سایت زنده بروید.','A real website example with a captured homepage. Follow the button to visit the live website.'):local(locale,'این پیش‌نمایش نمادین و صرفاً برای نمایش طراحی است؛ خدمات، موجودی، رزرو و پرداخت واقعی ندارد.','This symbolic design is a preview only; it provides no real services, stock, bookings or payments.')}</p>
    <div className="demo-showcase" style={demoStyle(item)}>
      <div className="shop-browser-bar"><i/><i/><i/><span>{item.brand} · {fa?'پیش‌نمایش':'Preview'}</span></div>
      {item.actual?<div className="demo-real"><img src={'/shop-'+item.actual+'.webp'} alt={local(locale,'پیش‌نمایش واقعی '+item.brand,'Actual homepage preview of '+item.brand)} width="1000" height="687"/></div>:<><div className="demo-nav"><strong>{item.brand}<b>.</b></strong><span>{fa?'خانه':'Home'} <a href="#demo-features">{fa?'بخش‌ها':'Sections'}</a></span></div><div className={'demo-hero demo-'+item.group}><div className="demo-copy"><span>{shopGroups[item.group][locale]}</span><h2>{item.headline[locale]}</h2><p>{item.description[locale]}</p><a href="#demo-features" className="demo-cta">{fa?'بخش‌های پیشنهادی':'Explore sections'} ↗</a></div><ConceptPhoto item={item} locale={locale}/></div><div id="demo-features" className="demo-features">{item.features[locale].map((feature,i)=><div key={feature}><span aria-hidden="true">{['◈','✦','◎'][i]}</span><h3>{feature}</h3><p>{fa?'بخش پیشنهادی برای توسعه وب‌سایت':'Proposed website section'}</p></div>)}</div></>}
    </div>
    <section className="shop-order"><div><h2>{item.name[locale]}</h2><p>{item.description[locale]}</p>{domain&&<p className="shop-detail-domain"><b dir="ltr">{domain.name}</b> · {domain.sold?local(locale,'دامنه فروخته شده','Domain sold'):local(locale,'دامنه موجود','Available domain')}</p>}{item.slug==='handicrafts'&&<p>{fa?'طرح پیشنهادی برای گلدونه؛ تصویر، نمای واقعی سایت فعلی نیست.':'Proposed design for Goldooone; not a screenshot of the existing website.'}</p>}</div><div><small>{fa?'قیمت پیشنهادی قالب':'Indicative template price'}</small><strong>{price(locale,templatePrice)}</strong><Link href={'/'+locale+'/contact'} className="btn primary">{fa?'درخواست طراحی':'Request design'} ↗</Link>{url&&(url.startsWith('/')?<Link href={url} className="btn secondary">{fa?'مشاهده سایت واقعی':'Visit live website'} ↗</Link>:<a href={url} target="_blank" rel="noopener noreferrer" className="btn secondary">{fa?'مشاهده سایت واقعی':'Visit live website'} ↗</a>)}</div></section>
    {related.length>0&&<section className="shop-section"><h2>{fa?'طرح‌های مرتبط':'Related designs'}</h2><div className="shop-related">{related.map(x=><Link key={x.slug} href={templatePath(locale,x.slug)}><Visual item={x} locale={locale}/><strong>{x.name[locale]} ↗</strong></Link>)}</div></section>}
  </div>
}
