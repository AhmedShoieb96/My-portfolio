export type Lang = "ar" | "en";
export type Text = Record<Lang, string>;
const T = (ar: string, en: string): Text => ({ ar, en });

export const SITE = {
  url: "https://my-portfolio-eight-xi-75.vercel.app",
  whatsapp: "201027212082",
  phone: "+20 102 721 2082",
  email: "Ahmdshoiib@gmail.com",
  github: "https://github.com/AhmedShoieb96",
  linkedin: "https://www.linkedin.com/in/ahmed-shoieb-407909139",
};

export const UI = {
  name: T("أحمد شعيب", "Ahmed Shoieb"),
  title: T("أحمد شعيب | برمجة وديجيتال ماركتينج", "Ahmed Shoieb | Software and digital marketing"),
  metaDesc: T(
    "بنصمم ونبرمج مواقع وتطبيقات وأنظمة، وبنسوّقها: ميديا باينج، سوشيال ميديا، موديريشن، تصوير وSEO. اطلب عرض سعر على واتساب.",
    "We build websites, apps and business systems, then market them: media buying, social media, moderation, filming and SEO. Request a quote on WhatsApp.",
  ),
  navWork: T("أعمالنا", "Work"),
  navIndex: T("كل المشاريع", "All projects"),
  navBuild: T("البرمجة", "Software"),
  navGrow: T("الماركتينج", "Marketing"),
  navMedia: T("التصوير", "Production"),
  navAbout: T("مين إحنا", "About"),
  quote: T("اطلب عرض سعر", "Request a quote"),
  menu: T("القائمة", "Menu"),
  close: T("إغلاق", "Close"),
  heroA: T("من أول بيكسل", "From the first pixel"),
  heroB: T("لحد أول عميل.", "to the first customer."),
  heroText: T(
    "بنبرمج موقعك أو تطبيقك أو السيستم بتاعك، وبعدها بنجيبله الناس: إعلانات ممولة، سوشيال ميديا، وموديريتور بيرد على عملائك.",
    "We build your website, app or business system. Then we bring it people, with paid ads, social media, and moderators who answer your customers.",
  ),
  scrollHint: T("انزل، والبيكسل هيوريك", "Scroll. The pixel leads the way"),
  journey: [
    T("البيكسل بقى موقع شغّال.", "That pixel is now a live site."),
    T("إعلان يوصّله للناس.", "Ads bring people to it."),
    T("وأول عميل يكلّمك.", "And a customer writes to you."),
  ],
  msgFrom: T("عميل جديد", "New customer"),
  msgA: T("السلام عليكم، شفت إعلانكم. محتاج عرض سعر لحاوية.", "Hi, I saw your ad. I need a quote for one container."),
  msgB: T("أهلًا بيك، تحت أمرك. التوصيل لأنهي ميناء؟", "Welcome. Which port should we ship to?"),
  msgNote: T("محادثة توضيحية", "Sample conversation"),
  team: T("اشتغلت عليه ضمن فريق Creative Mind", "Worked on as part of the Creative Mind team"),
  indexTitle: T("ولسه في أكتر.", "And there's more."),
  nextUp: T("اللي بعده", "Next"),
  closing: T("البيكسل وصل. الدور عليك.", "The pixel made it. Your turn."),
  seeWork: T("شوف الشغل", "See the work"),
  workTitle: T("شغل حقيقي، شغّال قدامك.", "Real work, shown running."),
  workText: T(
    "كل صورة هنا متصورة من المشروع نفسه وهو شغّال.",
    "Every image here was captured from the project itself while it was running.",
  ),
  demoNote: T("البيانات اللي في الصورة تجريبية", "Screens show demo data"),
  visit: T("افتح الموقع", "Open the site"),
  buildTitle: T("بنبنيها صح من الأول.", "Built right the first time."),
  buildText: T(
    "من صفحة هبوط واحدة لحد نظام ERP كامل. كل خدمة جنبها مشروع اتعمل بيها.",
    "From a single landing page to a full ERP. Each service points to a project that used it.",
  ),
  seenIn: T("اتعمل في", "Used in"),
  growTitle: T("وبعدين نخلّي الناس توصلها.", "Then we get people to it."),
  growText: T(
    "الديجيتال ماركتينج عندنا أقسام، وكل قسم له شغله. جرّب كل واحد بنفسك.",
    "Our marketing work is split into disciplines. Try each one yourself.",
  ),
  youGet: T("بتستلم إيه", "What you get"),
  mediaTitle: T("وإحنا كمان اللي بنصوّر.", "We shoot it too."),
  mediaText: T(
    "ميديا برودكشن كاملة، من التصوير بالدرون والكاميرا لحد الإعلان الجاهز للنشر. اللقطات دي من تصوير محطة الوردة لوردة وتوبة.",
    "Full media production, from drone and camera work to an ad that's ready to run. This footage is from the Alwarda station shoot for Warda & Toba.",
  ),
  teamTitle: T("كل شغلانة ليها متخصص.", "A specialist for every job."),
  teamText: T(
    "معايا تيم جاهز ينفّذ التصميم والتصوير والمونتاج. كل واحد فيهم شغال في تخصصه، وإنت بتتعامل مع جهة واحدة.",
    "I work with a team that's ready to handle design, filming and editing. Each person sticks to their own craft, and you deal with one contact.",
  ),
  stepsTitle: T("الشغل بيمشي إزاي", "How a project runs"),
  aboutTitle: T("كود، وخبرة في التعامل مع العملاء.", "Code, plus years facing customers."),
  aboutText: T(
    "أنا أحمد شعيب، مطوّر برمجيات من القاهرة بخبرة أكتر من 3 سنين. قبل البرمجة اشتغلت في البنك التجاري الدولي CIB مع عملاء الشركات، فبفهم البيزنس قبل ما أكتب أول سطر كود. ومعايا تيم متخصص في التصميم والتصوير والمونتاج.",
    "I'm Ahmed Shoieb, a software developer in Cairo with more than 3 years of experience. Before software I worked with corporate clients at CIB, so I look at the business before writing the first line of code. A specialist team works with me on design, filming and editing.",
  ),
  copyright: T("تصميم وبرمجة أحمد شعيب", "Designed and built by Ahmed Shoieb"),
  other: T("English", "العربية"),
};

export const WARDA = {
  name: T("وردة وتوبة", "Warda & Toba"),
  kind: T("برمجة + ماركتينج", "Software + marketing"),
  text: T(
    "مُصدّر حاصلات زراعية مصري. عملنا المنصة كاملة بأربع لغات، وصفحات هبوط للمستوردين، وتصميمات وفيديوهات الإعلانات اللي بتوصّل ليها.",
    "An Egyptian agricultural exporter. We built the full platform in four languages, landing pages for importers, and the ad designs and videos that lead to them.",
  ),
  url: "https://www.wardaandtoba.com",
  points: [
    T("عربي وإنجليزي وفرنساوي وإيطالي", "Arabic, English, French and Italian"),
    T("لوحة تحكم للمنتجات والطلبات والمقالات والـ SEO", "Admin for products, orders, articles and SEO"),
    T("صفحات هبوط بترتّب الطلب وتبعته واتساب", "Landing pages that send tidy requests to WhatsApp"),
    T("مساعد ذكي بيرد على أسئلة المشترين", "AI assistant that answers buyer questions"),
  ],
  tags: ["Next.js", "TypeScript", "Prisma", "Supabase", "Gemini", "Meta Ads"],
  site: T("الموقع", "Website"),
  ad: T("إعلان فيديو", "Video ad"),
  landing: T("صفحة هبوط", "Landing page"),
  designs: T("تصميمات الإعلانات", "Ad designs"),
  pages: [
    { shot: "warda-ar", t: T("النسخة العربي", "Arabic version") },
    { shot: "warda-product", t: T("صفحة منتج", "Product page") },
    { shot: "warda-blog", t: T("المدونة", "Blog") },
  ],
};

export type Case = {
  id: string; name: string; kind: Text; text: Text; points: Text[]; tags: string[];
  url?: string; demo?: boolean;
  view: "tilt" | "phones" | "app" | "wall"; shots: string[]; icon?: string; deck?: string[];
};

export const CASES: Case[] = [
  {
    id: "vista-hub", name: "Vista Hub", icon: "vista-icon", kind: T("تطبيق سياحة + لوحة تحكم", "Travel app + admin dashboard"),
    text: T(
      "تطبيق للمسافر مع جروبه: يترجم كلامه، ويكلّم الجايد والمجموعة، ويتابع رحلته ومستنداته من مكان واحد. ووراه لوحة تحكم تدير كل ده.",
      "An app for people travelling in a group: translate a conversation, message the guide and the group, and keep the trip and its documents in one place. An admin dashboard runs it all.",
    ),
    points: [
      T("ترجمة نص وصوت وصورة ومحادثة كاملة", "Text, voice, photo and live conversation translation"),
      T("شات للجروب والجايد بترجمة تلقائية", "Group and guide chat with automatic translation"),
      T("مستندات المسافرين: تأشيرات وبطاقات", "Travel documents: visas and ID cards"),
      T("تفاصيل الرحلة وجدول كل يوم", "Trip details and a daily schedule"),
      T("ريلز لذكريات السفر", "Reels for travel memories"),
      T("لوحة تحكم للرحلات والمرشدين والبلاغات", "Dashboard for trips, guides and reports"),
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    demo: true, view: "app", shots: ["vista-home", "vista-translate", "vista-chat", "vista-docs"], deck: ["vistahub-home", "vistahub-trips", "vistahub-users"],
  },
  {
    id: "operixos", name: "operixOS", kind: T("نظام إدارة شركات", "Business operating system"),
    text: T(
      "نظام واحد بيجمع المبيعات والمخازن والحسابات والتصنيع والموارد البشرية، ومعاه مساعد ذكاء اصطناعي.",
      "One system for sales, inventory, accounting, manufacturing and HR, with an AI assistant built in.",
    ),
    points: [T("CRM ونقطة بيع POS", "CRM and point of sale"), T("مخازن وتصنيع", "Warehouse and manufacturing"), T("عقود وفواتير ومرتبات", "Contracts, invoices and payroll"), T("عربي وإنجليزي", "Arabic and English")],
    tags: ["Next.js", "Python", "FastAPI", "PostgreSQL", "Supabase", "Gemini"],
     demo: true, view: "tilt", shots: ["operix", "operix-erp", "operix-pos"],
  },
  {
    id: "narinos", name: "Narino's", kind: T("تطبيق موبايل لكافيه", "Coffee shop mobile app"),
    text: T(
      "تطبيق طلبات وولاء لكافيه Narino's على iOS وأندرويد: منيو، تخصيص المشروب، نقاط ومكافآت، استلام أو توصيل.",
      "An ordering and loyalty app for Narino's café on iOS and Android: menu, drink options, points and rewards, pickup or delivery.",
    ),
    points: [T("13 شاشة كاملة", "13 complete screens"), T("برنامج نقاط ومكافآت", "Points and rewards"), T("تخصيص الطلب", "Custom orders"), T("دفع كارت أو محفظة أو كاش", "Card, wallet or cash checkout")],
    tags: ["React Native", "Expo"],
     demo: true, view: "phones", shots: ["narinos-rewards", "narinos-home", "narinos-detail"],
  },
  {
    id: "design-hub", name: "Design Hub", kind: T("موقع مكتب تصميم داخلي", "Interior design studio site"),
    text: T(
      "موقع لمكتب معماري وديكور في طنطا، بمعرض مشاريع كبير ولوحة تحكم بيعدّل منها كل حاجة في الموقع.",
      "A site for an architecture and interiors studio in Tanta, with a large project gallery and an admin to edit everything on it.",
    ),
    points: [T("معرض مشاريع بالصور والفيديو", "Photo and video project gallery"), T("لوحة تحكم كاملة للمحتوى", "Full content admin"), T("عربي وإنجليزي", "Arabic and English"), T("صفحات مجهزة لجوجل", "Pages prepared for Google")],
    tags: ["React 19", "Vite", "Supabase"], url: "https://designhub.uno/",
     view: "wall", shots: ["designhub-long", "designhub-work", "designhub-m"],
  },
];

export const INDEX: { name: string | Text; shot: string; text?: Text; url?: string; demo?: boolean; team?: boolean }[] = [
  { name: "Golden Host", shot: "goldenhost", team: true, url: "https://goldenhost.co/", text: T("بوابة التأشيرات، ولوحة الأدمن والموردين، ودفع بـ Tamara وApple Pay وWalaaOne.", "Visa portal, admin and vendor dashboard, and payments with Tamara, Apple Pay and WalaaOne.") },
  { name: "Golden Ticket", shot: "golden4tic", team: true, url: "https://golden4tic.com/", text: T("محفظة الموردين، ولوحة التحكم، ودفع بـ Apple Pay وMyFatoorah والراجحي.", "Vendor wallet, dashboard, and payments with Apple Pay, MyFatoorah and Al Rajhi.") },
  { name: "TikEvent", shot: "tikevent", team: true, url: "https://v2.tikevent.com/", text: T("نظام الدخول، والصفحة الرئيسية، وحساب المستخدم، وتذاكر الدعم.", "Sign-in, home page, user accounts and support tickets.") },
  { name: "Vista Tech", shot: "vista-tech", text: T("موقع شركة برمجيات بالعربي والإنجليزي، ومعاه صفحة لمنتج Vista SaaS.", "A bilingual software company site, with a page for its Vista SaaS product.") },
  { name: "Ahram Dev", shot: "ahram-dev", text: T("موقع شركة تطوير، بصفحة لكل خدمة وصور مشاركة بتتولّد لوحدها.", "A development company site with a page per service and share images generated automatically.") },
  { name: "TaskFlow", shot: "taskflow", text: T("إدارة مهام بالسحب والإفلات، ومعاها 24 اختبار تلقائي وتشغيل بـ Docker.", "Drag and drop task management, with 24 automated tests and Docker setup."), demo: true },
  { name: T("العربي تكس", "El Araby"), shot: "a-elaraby", url: "https://ahmedshoieb96.github.io/company-landing-1/" },
  { name: T("Kasper", "Kasper"), shot: "a-kasper", url: "https://ahmedshoieb96.github.io/MySocendProject/" },
  { name: T("DevFolio", "DevFolio"), shot: "a-devfolio", url: "https://ahmedshoieb96.github.io/DefFolio-Template/" },
  { name: T("Leon", "Leon"), shot: "a-leon", url: "https://ahmedshoieb96.github.io/myFirstProject/" },
  { name: T("نظام بنكي", "Bank system"), shot: "a-bank", url: "https://ahmedshoieb96.github.io/Banking-system/" },
  { name: T("إدارة منتجات", "Product CRUD"), shot: "a-crud", url: "https://ahmedshoieb96.github.io/Crud-App/" },
];

export const BUILD = [
  { t: T("مواقع شركات وصفحات هبوط", "Company sites and landing pages"), d: T("موقع سريع بأكتر من لغة، أو صفحة واحدة هدفها الزائر يطلب.", "A fast multilingual site, or a single page with one goal: the visitor makes a request."), in: "Warda & Toba", href: "#warda", tech: "Next.js, React, TypeScript" },
  { t: T("تطبيقات موبايل", "Mobile apps"), d: T("كود واحد لـ iOS وأندرويد، بتصميم ماشي مع هوية البراند.", "One codebase for iOS and Android, designed around the brand."), in: "Narino's", href: "#narinos", tech: "React Native, Expo" },
  { t: T("أنظمة ERP وCRM", "ERP and CRM systems"), d: T("مبيعات ومخازن وحسابات وموظفين في مكان واحد، بصلاحيات لكل دور.", "Sales, stock, accounts and staff in one place, with access by role."), in: "operixOS", href: "#operixos", tech: "FastAPI, PostgreSQL, Supabase" },
  { t: T("لوحات تحكم", "Admin dashboards"), d: T("شاشة تدير منها المحتوى والمستخدمين والطلبات من غير ما تكلم مبرمج.", "One screen to manage content, users and orders without calling a developer."), in: "Vista Hub", href: "#vista-hub", tech: "Next.js, REST APIs" },
  { t: T("متاجر وبوابات دفع", "Stores and payments"), d: T("Apple Pay وTamara وMyFatoorah والراجحي وفيزا وماستركارد.", "Apple Pay, Tamara, MyFatoorah, Al Rajhi, Visa and Mastercard."), in: "Golden Ticket", href: "#index", tech: "Payment gateways, wallets" },
  { t: T("ذكاء اصطناعي وأتمتة", "AI and automation"), d: T("مساعد بيرد من بيانات شركتك، وربط بين الأدوات اللي بتستخدمها.", "An assistant that answers from your company's data, and links between the tools you use."), in: "Warda & Toba", href: "#warda", tech: "Gemini, APIs" },
];

export type DemoId = "buying" | "social" | "moderation" | "creative" | "tracking" | "seo";
export const GROW: { id: DemoId; t: Text; d: Text; get: Text[] }[] = [
  { id: "buying", t: T("ميديا باينج", "Media buying"), d: T("إدارة الإعلانات الممولة على فيسبوك وإنستجرام وتيك توك وجوجل: جمهور، ميزانية، اختبار، وبعدين تكبير اللي شغّال.", "Paid ads on Facebook, Instagram, TikTok and Google: audience, budget, testing, then scaling what works."),
    get: [T("خطة حملات وميزانية", "Campaign and budget plan"), T("تقسيم جماهير وإعادة استهداف", "Audience segments and retargeting"), T("اختبار أكتر من إعلان", "Several ads tested side by side"), T("تقرير بالأرقام", "A report with the numbers")] },
  { id: "social", t: T("سوشيال ميديا", "Social media"), d: T("خطة محتوى شهرية، كتابة ونشر، وكل بوست له هدف واضح.", "A monthly content plan, writing and publishing, with a clear goal for every post."),
    get: [T("خطة محتوى شهرية", "Monthly content plan"), T("كتابة وتصميم البوستات", "Post copy and design"), T("جدولة ونشر", "Scheduling and publishing"), T("متابعة التفاعل", "Engagement follow-up")] },
  { id: "moderation", t: T("موديريتور", "Moderation"), d: T("ناس بترد على الكومنتات والرسايل بسرعة وبأسلوب البراند، وبتحوّل السؤال لطلب.", "People who answer comments and messages quickly, in your brand's voice, and turn questions into orders."),
    get: [T("رد على الرسايل والكومنتات", "Replies to messages and comments"), T("تسجيل بيانات العملاء والطلبات", "Customer and order details logged"), T("إخفاء السبام والإساءة", "Spam and abuse hidden"), T("ملخص بأهم الأسئلة والشكاوى", "Summary of top questions and complaints")] },
  { id: "creative", t: T("تصميم وفيديو", "Design and video"), d: T("تصميمات إعلانات وريلز وموشن. دي إعلانات عملناها لوردة وتوبة.", "Ad designs, reels and motion. These are ads we made for Warda & Toba."),
    get: [T("تصميم بمقاسات كل منصة", "Designs sized for each platform"), T("مونتاج ريلز وفيديو إعلاني", "Reels and video ad editing"), T("موشن جرافيك", "Motion graphics"), T("هوية بصرية ثابتة", "A consistent visual identity")] },
  { id: "tracking", t: T("تتبع وتحليل", "Tracking and analytics"), d: T("من غير تتبع مش هتعرف أنهي إعلان جاب العميل. الشاشة دي بتعرض حركتك إنت في الصفحة دلوقتي.", "Without tracking you can't tell which ad brought the customer. This screen shows your own activity on this page right now."),
    get: [T("تركيب Meta Pixel وGoogle Analytics", "Meta Pixel and Google Analytics setup"), T("تعريف أحداث الشراء والطلب", "Purchase and lead events"), T("ربط الإعلان بالنتيجة", "Ads linked to results"), T("قراءة الأرقام بلغة بسيطة", "Numbers explained in plain language")] },
  { id: "seo", t: T("SEO", "SEO"), d: T("تظهر في جوجل لما حد يدوّر على خدمتك، من غير ما تدفع في كل ضغطة.", "Show up on Google when someone looks for your service, without paying for each click."),
    get: [T("بحث كلمات مفتاحية", "Keyword research"), T("سرعة وبنية صفحات سليمة", "Speed and sound page structure"), T("مقالات بلغة جمهورك", "Articles in your audience's language"), T("بيانات منظمة لجوجل", "Structured data for Google")] },
];

export const MEDIA = {
  clips: [
    { src: "film", w: 1280, h: 720, t: T("فيلم تعريفي للشركة", "Company film") },
    { src: "reel-line", w: 404, h: 720, t: T("مقابلة وريلز", "Interview and reels") },
    { src: "reel-stock", w: 404, h: 720, t: T("تصوير منتج", "Product footage") },
  ],
  drone: T("لقطات درون للمحطة والأراضي حواليها", "Drone footage of the station and the fields around it"),
  ai: {
    t: T("الإعلان ده معمول بالـ AI.", "This ad was made with AI."),
    d: T("إعلان 10 ثواني لوردة وتوبة. المصنع والناس اللي فيه مشاهد مولّدة، من غير يوم تصوير.", "A 10-second ad for Warda & Toba. The factory and the people in it are generated scenes, with no filming day."),
  },
  team: [
    { t: T("تصميم", "Design"), d: T("هوية، وإعلانات، وبوستات بمقاس كل منصة.", "Identity, ads and posts sized for each platform.") },
    { t: T("تصوير", "Filming"), d: T("كاميرا ودرون في موقع شغلك.", "Camera and drone work at your location.") },
    { t: T("مونتاج", "Editing"), d: T("تقطيع وألوان وموشن، لحد النسخة الجاهزة للنشر.", "Cutting, colour and motion, up to the version you publish.") },
  ],
  services: [
    { t: T("تصوير بالدرون", "Drone filming"), d: T("لقطات جوية توضّح حجم المكان وموقعه.", "Aerial shots that show the size of a place and where it stands.") },
    { t: T("أفلام شركات ومقابلات", "Company films and interviews"), d: T("صاحب الشغل يحكي، والكاميرا تورّي الشغل نفسه.", "The owner tells the story while the camera shows the work.") },
    { t: T("ريلز", "Reels"), d: T("تصوير ومونتاج بالطول، مقاس الموبايل.", "Shot and edited vertically, sized for phones.") },
    { t: T("فيديوهات بالـ AI", "AI videos"), d: T("مشاهد تتعمل من غير موقع تصوير.", "Scenes made without a filming location.") },
    { t: T("إعلانات بالـ AI", "AI ads"), d: T("أكتر من نسخة للإعلان الواحد، عشان نختبر أنهي أحسن.", "Several versions of one ad, so we can test which works best.") },
  ],
};

export const STEPS = [
  { t: T("نفهم", "Understand"), d: T("مكالمة عن نشاطك وعملائك وهدفك.", "A call about your business, customers and goal.") },
  { t: T("نصمم", "Design"), d: T("تشوف الشكل وتعدّل قبل الكود.", "You see and adjust the look before any code.") },
  { t: T("نبرمج", "Build"), d: T("نسخة شغّالة تتابعها أول بأول.", "A working version you can follow as it grows.") },
  { t: T("نطلق", "Launch"), d: T("الموقع أونلاين والتتبع متركّب.", "The site goes online with tracking in place.") },
  { t: T("نكبّر", "Grow"), d: T("إعلانات ومحتوى وتحسين بالأرقام.", "Ads, content and improvements based on numbers.") },
];

export const PATH = [
  { y: T("2024 – 2026", "2024 – 2026"), t: T("مطوّر برمجيات، Creative Mind", "Software Developer, Creative Mind") },
  { y: T("2024 – 2025", "2024 – 2025"), t: T("مطوّر واجهات، ITC طنطا", "Front-End Developer, ITC Tanta") },
  { y: T("2020 – 2025", "2020 – 2025"), t: T("البنك التجاري الدولي CIB: تيلر أول، ثم Growth Banker", "CIB: Senior Teller, then Growth Banker") },
  { y: T("2024", "2024"), t: T("مبادرة رواد مصر الرقمية DEPI", "Digital Egypt Pioneers Initiative (DEPI)") },
  { y: T("2018", "2018"), t: T("Oracle SQL وPL/SQL، الأكاديمية العربية", "Oracle SQL and PL/SQL, Arab Academy") },
  { y: T("2014 – 2018", "2014 – 2018"), t: T("بكالوريوس نظم معلومات الأعمال، جامعة طنطا", "BSc Business Information Systems, Tanta University") },
];

export const SKILLS = ["Next.js", "React", "React Native", "TypeScript", "JavaScript", "Vue.js", "Angular", "Tailwind CSS", "Redux Toolkit", "Node.js", "PostgreSQL", "MongoDB", "Supabase", "Oracle SQL", "REST APIs", "Git"];

export const FORM = {
  title: T("قولّنا محتاج إيه.", "Tell us what you need."),
  text: T("اختار وامْلَى، والرسالة بتترتب قدامك. لما تضغط إرسال هيفتح واتساب والرسالة جاهزة.", "Pick and fill in, and watch the message take shape. When you press send, WhatsApp opens with it ready."),
  step1: T("الخدمات", "Services"),
  step2: T("التفاصيل", "Details"),
  step3: T("بياناتك", "About you"),
  services: [
    T("موقع أو صفحة هبوط", "Website or landing page"), T("تطبيق موبايل", "Mobile app"), T("نظام ERP أو لوحة تحكم", "ERP or dashboard"), T("متجر إلكتروني", "Online store"),
    T("ميديا باينج", "Media buying"), T("إدارة سوشيال ميديا", "Social media management"), T("موديريتور", "Moderation"), T("تصميم وفيديو", "Design and video"), T("تصوير وميديا برودكشن", "Filming and media production"), T("فيديو أو إعلان بالـ AI", "AI video or ad"), T("SEO وتتبع", "SEO and tracking"),
  ],
  budgetQ: T("الميزانية التقريبية", "Rough budget"),
  budgets: [T("أقل من 10 آلاف جنيه", "Under EGP 10,000"), T("10 – 30 ألف", "EGP 10,000 – 30,000"), T("30 – 75 ألف", "EGP 30,000 – 75,000"), T("أكتر من 75 ألف", "Over EGP 75,000"), T("لسه مش محددة", "Not decided yet")],
  timeQ: T("عايز تبدأ إمتى؟", "When do you want to start?"),
  times: [T("فورًا", "Right away"), T("خلال شهر", "Within a month"), T("بستكشف بس", "Just exploring")],
  notes: T("احكيلنا عن المشروع", "Tell us about the project"),
  notesPh: T("مثال: عندي محل ملابس وعايز متجر وإعلانات على فيسبوك", "Example: I have a clothing shop and want a store plus Facebook ads"),
  name: T("الاسم", "Name"),
  phone: T("رقم الموبايل", "Mobile number"),
  company: T("اسم النشاط (اختياري)", "Business name (optional)"),
  next: T("التالي", "Next"),
  back: T("رجوع", "Back"),
  send: T("ابعت على واتساب", "Send on WhatsApp"),
  errService: T("اختار خدمة واحدة على الأقل.", "Pick at least one service."),
  errName: T("اكتب اسمك.", "Enter your name."),
  errPhone: T("اكتب رقم موبايل صحيح، 8 أرقام على الأقل.", "Enter a valid mobile number, at least 8 digits."),
  doneT: T("الرسالة جاهزة في واتساب", "Your message is ready in WhatsApp"),
  doneD: T("اضغط إرسال جوه واتساب عشان توصلنا. لو ما فتحش، استخدم الزرار ده.", "Press send inside WhatsApp so it reaches us. If it didn't open, use this button."),
  open: T("افتح واتساب", "Open WhatsApp"),
  again: T("طلب جديد", "New request"),
  preview: T("معاينة الرسالة", "Message preview"),
  msgHead: T("طلب عرض سعر جديد", "New quote request"),
  mServices: T("الخدمات", "Services"), mBudget: T("الميزانية", "Budget"), mTime: T("البداية", "Start"),
  mNotes: T("التفاصيل", "Details"), mName: T("الاسم", "Name"), mPhone: T("الموبايل", "Mobile"), mCompany: T("النشاط", "Business"),
};
