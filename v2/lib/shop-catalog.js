// The catalogue is intentionally static: availability and prices are display-only.
// Each row has independent Persian/English labels and a matching original visual.
const p = (fa,en) => ({fa,en});
export const templatePrice = 15000000;
export const domainPrice = 1500000;
export const shopGroups = {
  all:p('همه قالب‌ها','All templates'),
  store:p('فروشگاهی','Online stores'),
  service:p('خدماتی','Services'),
  content:p('محتوا و آموزش','Content & education'),
  tech:p('فناوری','Technology'),
  community:p('اجتماعی','Community'),
};
const rows = [
  ['codroom','tech','Codroom','کدروم؛ مجله فناوری','Codroom technology magazine','دانش فناوری، از شبکه تا برنامه‌نویسی','Technology knowledge, from networking to coding','مجله دوزبانه با مقالات، دسته‌بندی و ابزارهای تخصصی.','A bilingual magazine with articles, topics and technical tools.','مقالات|ابزارهای IT|دسته‌بندی موضوعی','Articles|IT tools|Topic categories','#087e78','#e4f5f2',null,'codroom'],
  ['handicrafts','store','Goldooone','گلدونه؛ صنایع دستی و هنر','Goldooone · Arts & crafts','هنر دست، برای زندگی امروز','Handcrafted art for everyday life','ویترین محصولات هنری، سفال، منسوجات و هدایای دست‌ساز.','A collection of ceramics, textiles, artisan gifts and handmade work.','مجموعه آثار|معرفی هنرمندان|سفارش هدیه','Art collections|Meet the artists|Gift enquiries','#9a542b','#fbede0',0],
  ['veterinary','service','PawCare','دامپزشکی و خدمات حیوانات','Veterinary clinic & animal care','مراقبت مهربانانه از حیوانات','Compassionate care for animals','معرفی کلینیک، خدمات دامپزشکی، تیم درمانی و درخواست نوبت.','Clinic information, veterinary services, care team and appointment enquiries.','خدمات درمانی|معرفی دامپزشک|درخواست نوبت','Care services|Meet the vet|Appointments','#087d70','#dff5ed',1],
  ['beauty-salon','service','Lumière','آرایشگاه و سالن زیبایی','Hair & beauty salon','زیبایی با سبک مخصوص شما','Beauty in your own style','معرفی خدمات زیبایی، نمونه‌کار و فرم درخواست رزرو.','Showcase beauty services, portfolios and booking enquiries.','خدمات زیبایی|گالری نمونه‌کار|رزرو وقت','Beauty services|Portfolio|Booking enquiry','#9b526b','#fbe8ed',2],
  ['tailoring','service','Atelier','خیاطی و طراحی لباس','Tailoring & fashion atelier','دوخت حرفه‌ای برای هر سلیقه','Tailored to your style','معرفی دوخت سفارشی، مدل‌ها و مراحل ثبت سفارش.','Custom tailoring, designs and a clear commission process.','دوخت سفارشی|گالری مدل‌ها|درخواست مشاوره','Custom tailoring|Design gallery|Consultation','#805b3d','#f5eadb',3],
  ['cooking','content','Taste Studio','آشپزی و دستور غذا','Cooking & recipes','از آشپزخانه تا سفره','From kitchen to table','مجله آشپزی با دسته‌بندی دستور غذا، آموزش و نکته‌های کاربردی.','Recipe magazine with categories, tutorials and practical kitchen tips.','دستورهای غذا|آموزش آشپزی|دسته‌بندی مواد','Recipes|Cooking guides|Ingredient categories','#b45322','#fff1dc',4],
  ['hosting-domains','tech','DNS Club','دامنه، هاست و آموزش','Domains, hosting & education','خانه دیجیتال کسب‌وکار شما','A digital home for your business','معرفی میزبانی، دامنه، آموزش DNS و درخواست واگذاری دامنه.','Hosting plans, domain catalogue, DNS education and transfer enquiries.','خدمات هاست|آموزش DNS|معرفی دامنه‌ها','Hosting services|DNS guides|Domain catalogue','#2255a3','#e4edff',5],
  ['trading','tech','Market Lens','بازار ارز دیجیتال و ترید','Crypto & trading information','بازار را بهتر بشناسید','Understand the market','طرح اطلاعاتی برای تحلیل آموزشی، واچ‌لیست نمایشی و مدیریت ریسک؛ بدون معاملات واقعی.','An educational market interface, sample watchlist and risk awareness; no real trading.','آموزش بازار|واچ‌لیست نمونه|مدیریت ریسک','Market education|Sample watchlist|Risk awareness','#136c5e','#e3f3ee',6],
  ['cctv','service','SecureView','خدمات دوربین مداربسته','CCTV & installation services','راهکارهای نظارت برای محیط‌های مجاز','Monitoring for authorised spaces','معرفی دوربین، نصب و نگهداری و مشاوره برای محیط‌های دارای مجوز.','Camera catalogue, installation and maintenance enquiries for authorised spaces.','انواع دوربین|خدمات نصب|مشاوره پروژه','Camera catalogue|Installation|Project enquiry','#365997','#e7eefb',7],
  ['grocery','store','Fresh Basket','خواربار و اغذیه آنلاین','Online groceries & food','تازه، روزانه، دم در خانه','Fresh everyday essentials','ویترین میوه، سبزیجات، خواربار و دسته‌بندی محصولات غذایی.','Showcase fresh produce, pantry essentials and food categories.','میوه و سبزی|خواربار|دسته‌بندی کالا','Fresh produce|Pantry|Product categories','#3d761e','#eaf6dc',8],
  ['auto-parts','store','Motor Parts','لوازم یدکی خودرو','Auto parts store','قطعات مورد نیاز خودرو','Find the right car parts','کاتالوگ قطعات، دسته‌بندی براساس نوع خودرو و استعلام موجودی.','Parts catalogue, vehicle categories and availability enquiries.','قطعات خودرو|فیلتر بر اساس خودرو|استعلام کالا','Car parts|Vehicle filters|Availability enquiry','#a84432','#fae7e1',9],
  ['export-food','store','Persian Harvest','فروش اقلام صادراتی','Export food products','طعم اصیل، از ایران تا جهان','Authentic flavours beyond borders','معرفی زعفران، آجیل، آلو و خشکبار، بسته‌بندی و درخواست خرید عمده.','Showcase saffron, nuts, dried plums and fruits, packaging and wholesale enquiries.','زعفران|آجیل و خشکبار|سفارش عمده','Saffron|Nuts & dried fruit|Wholesale enquiry','#a45e13','#f9ecd1',10],
  ['woodcraft','store','Wood & Grain','فروشگاه لوازم چوبی','Wooden goods store','گرمای طبیعی چوب در خانه','Natural warmth for your home','کاتالوگ محصولات چوبی، دکور و سفارش ساخت.','Wooden homeware, decor collections and custom-made enquiries.','دکور چوبی|محصولات خانگی|سفارش ساخت','Wood decor|Homeware|Custom orders','#805033','#f4e8d9',11],
  ['fashion','store','Wear Studio','فروشگاه لباس و کفش','Clothing & footwear store','استایل روزمره خودتان را بسازید','Create your everyday style','ویترین پوشاک و کفش، مجموعه‌ها و راهنمای سایز.','Apparel and footwear collections, categories and size guides.','پوشاک|کفش|راهنمای سایز','Clothing|Shoes|Size guide','#55536d','#efedf8',12],
  ['fitness','service','Fit Studio','باشگاه ورزشی و مربیان','Gym & fitness coaches','با برنامه و تمرین پیش بروید','Build a consistent training routine','معرفی باشگاه، مربیان، برنامه کلاس‌های هوازی و قدرتی و درخواست عضویت.','Gym, coaches, aerobic and strength class schedules and membership enquiries.','تمرین هوازی|تمرین قدرتی|معرفی مربیان','Aerobic classes|Strength training|Coaches','#455c22','#eef3d9',13],
  ['mobile-accessories','store','Mobile Lab','تجهیزات و لوازم جانبی گوشی','Mobile accessories store','تجهیزات همراه برای هر روز','Everyday mobile essentials','ویترین قاب، شارژر، کابل، هدفون و سازگاری با مدل گوشی.','Cases, chargers, cables, earbuds and device compatibility.','قاب و محافظ|شارژر و کابل|هدفون','Cases & protection|Chargers & cables|Earbuds','#245aa4','#e5efff',14],
  ['electrical','store','PowerLine','تجهیزات و لوازم جانبی برق','Electrical accessories','برق‌رسانی کاربردی، طراحی مطمئن','Practical electrical accessories','کاتالوگ محافظ برق، دوشاخه، چندراهی و مشخصات فنی محصولات تولیدی.','Manufacturer catalogue for surge protectors, plugs, power strips and specifications.','محافظ برق|دوشاخه و چندراهی|مشخصات فنی','Surge protectors|Plugs & power strips|Specifications','#236780','#e5f3f7',15],
  ['takmiz','store','Takmiz','تک‌میز؛ فروشگاه میز و صندلی','Takmiz · Tables & chairs','میز، صندلی و تجهیزات کارگاهی','Tables, chairs and workshop furniture','نمونه واقعی سایت فروشگاهی تک‌میز با نمایش محصولات و تجهیزات کارگاهی.','A real Takmiz storefront showcasing furniture and workshop equipment.','محصولات|میز کار|مشاهده سایت','Products|Workbenches|Visit website','#b94f18','#fcebdc',null,'takmiz'],
  ['animal-support','community','Paw Haven','حمایت از حیوانات','Animal welfare & rescue','مهربانی، سرپناه و فرصت دوباره','Care, shelter and a second chance','طرح معرفی حیوانات نیازمند سرپرست، داوطلبی و گزارش فعالیت؛ بدون دریافت کمک مالی واقعی.','A concept for adoptable animals, volunteering and activity reports; no real donations.','سرپرستی حیوانات|داوطلبی|گزارش فعالیت','Adoption|Volunteering|Activity reports','#55782d','#edf4e1',16],
  ['pet-shop','store','Petstor','پت‌شاپ و فروشگاه حیوانات','Pet supplies store','همه چیز برای همراهان پشمالو','Essentials for furry companions','دموی فروشگاه غذای حیوانات، لوازم نگهداری و دسته‌بندی سگ و گربه.','A concept store for pet food, care accessories, dogs and cats.','غذای حیوانات|لوازم نگهداری|سگ و گربه','Pet food|Care accessories|Dogs & cats','#b0602e','#fff0de',17],
];
export const templateCatalog=rows.map(([slug,group,brand,fa,en,headlineFa,headlineEn,descFa,descEn,featuresFa,featuresEn,accent,tint,photo,actual])=>({
  slug,group,brand,name:p(fa,en),headline:p(headlineFa,headlineEn),description:p(descFa,descEn),
  features:p(featuresFa.split('|'),featuresEn.split('|')),accent,tint,photo,actual:actual||null,
}));
export const domains=[
  {name:'petstor.ir',slug:'pet-shop',sold:false},
  {name:'dnsclub.ir',slug:'hosting-domains',sold:false},
  {name:'codroom.ir',slug:'codroom',sold:false},
  {name:'goldooone.ir',slug:'handicrafts',sold:true},
  {name:'takmiz.ir',slug:'takmiz',sold:true},
];
export function formatPrice(value,locale){return new Intl.NumberFormat(locale==='fa'?'fa-IR':'en-US').format(value)}
export function templatePath(locale,slug){return `/${locale}/shop/${slug}`}
