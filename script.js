/* ============================================================
   OASIS landing page — language, navigation, motion and form.
   All content is static; nothing is sent to a server.
   ============================================================ */

const I18N = {
  en: {
    'misc.skip': 'Skip to content',
    'nav.home': 'Home', 'nav.about': 'About', 'nav.solutions': 'Solutions',
    'nav.technology': 'Technology', 'nav.sustainability': 'Sustainability',
    'nav.contact': 'Contact', 'nav.cta': 'Partner with us',

    'hero.eyebrow': 'IoT-based Smart Village Platform',
    'hero.title': 'Smarter Living,<br><span class="text-gradient">Sustainable Future.</span>',
    'hero.lede': 'One connected platform that brings home, water, mobility, waste, lighting, security and traffic together — to make communities more efficient, safer and greener.',
    'hero.primary': 'Explore our solutions', 'hero.secondary': 'Talk to our team',
    'hero.trust': 'Built around real sensors, real data and real community needs.',
    'hero.visualTitle': 'oasis / village-os',
    'hero.chip1': 'Sensors live', 'hero.chip2': 'AI insights', 'hero.chip3': '7 systems',
    'hero.stat1': 'connected systems', 'hero.stat2': 'lighting energy saved', 'hero.stat3': 'sensor accuracy',

    'about.kicker': 'About OASIS',
    'about.title': 'A village that thinks as one system.',
    'about.lead': 'OASIS is a smart-village model powered by IoT and AI. We connect the services people use every day so resources are used wisely and community management becomes simpler.',
    'about.p1': 'Most "smart" solutions work in isolation: a smart meter here, a camera there, a separate app for each. OASIS brings them onto one platform, where sensors, controllers and data work together instead of competing.',
    'about.p2': 'The result is a better quality of life, less waste of energy and water, and clearer information for the people who run the community.',
    'about.goal': 'Our goal: make sustainable living practical, measurable and affordable for real communities.',
    'about.challengeTitle': 'The challenges we address',
    'about.c1': 'Inefficient energy consumption',
    'about.c2': 'Water used without real data',
    'about.c3': 'Hard-to-manage waste collection',
    'about.c4': 'Gaps in security and facility monitoring',
    'about.c5': 'Services that do not talk to each other',
    'about.a1t': 'Sense', 'about.a1d': 'Sensors measure soil moisture, light, movement, fill levels and more, in real time.',
    'about.a2t': 'Connect', 'about.a2d': 'IoT controllers send every reading to one shared backend and one mobile app.',
    'about.a3t': 'Act', 'about.a3d': 'Automation and AI turn data into decisions: water only when needed, light only when useful.',

    'solutions.kicker': 'Our solutions',
    'solutions.title': 'Seven systems. One connected village.',
    'solutions.lede': 'Each system works on its own — and becomes more powerful when connected to the rest.',
    'solutions.s1n': 'Smart Home', 'solutions.s1d': 'Comfort and safety, automated and controlled from one app.', 'solutions.s1t': 'Lighting · Fans · Gas detection · Door control',
    'solutions.s2n': 'Smart Irrigation', 'solutions.s2d': 'Water goes where the soil actually needs it.', 'solutions.s2t': 'Soil moisture · Weather sensing · Auto irrigation',
    'solutions.s3n': 'Smart Parking', 'solutions.s3d': 'Know which spaces are free before you arrive.', 'solutions.s3t': 'Vehicle detection · Space monitoring · App view',
    'solutions.s4n': 'Smart Waste Management', 'solutions.s4d': 'Bins report their own fill level — no guesswork, no missed collections.', 'solutions.s4t': 'Fill-level sensors · Status tracking · Route planning',
    'solutions.s5n': 'Smart Lighting', 'solutions.s5d': 'Light responds to daylight and movement, cutting energy use.', 'solutions.s5t': 'Ambient sensor · Motion sensor · ~40% savings',
    'solutions.s6n': 'Smart Surveillance', 'solutions.s6d': 'Cameras, motion detection and access control for safer facilities.', 'solutions.s6t': 'IP cameras · Motion & sound · RFID access',
    'solutions.s7n': 'Smart Traffic', 'solutions.s7d': 'Controlled intersections and better visibility of village traffic.', 'solutions.s7t': 'Traffic lights · Controlled junctions · Village-wide view',

    'tech.kicker': 'AI & IoT integration',
    'tech.title': 'The technology behind the calm.',
    'tech.lede': 'A simple four-step loop turns physical signals into better decisions — automatically.',
    'tech.f1t': 'Sense', 'tech.f1d': 'Sensors collect light, moisture, motion, fill level and safety signals.',
    'tech.f2t': 'Connect', 'tech.f2d': 'ESP32 controllers publish data through lightweight device messaging.',
    'tech.f3t': 'Analyse', 'tech.f3d': 'AI and rules find patterns, predict needs and flag anomalies.',
    'tech.f4t': 'Act', 'tech.f4d': 'The app and automation layer respond in seconds — or notify an operator.',
    'tech.p1t': 'IoT, not gadgets', 'tech.p1d': 'One controller network, one data model and one app — so a sensor in the field means something to the lighting system too.',
    'tech.p2t': 'AI with a purpose', 'tech.p2d': 'Used where it helps: spotting usage patterns, optimising irrigation schedules and detecting unusual activity.',
    'tech.p3t': 'Built to scale', 'tech.p3d': 'Each subsystem can be deployed on its own, then added to the village platform as the community grows.',
    'tech.note': 'Prototype stack: ESP32 controllers, sensors and actuators, a mobile app, a .NET backend and MQTT device communication.',

    'sust.kicker': 'Sustainability',
    'sust.title': 'Less waste. More life.',
    'sust.lede': 'Every system is designed to use fewer resources and make the savings visible.',
    'sust.m1': 'less energy for street lighting in testing',
    'sust.m2': 'sensor accuracy reported in prototype testing',
    'sust.m3': 'systems sharing one platform',
    'sust.fine': 'Figures come from prototype testing; solar power is a planned next-phase addition.',
    'sust.i1t': 'Energy', 'sust.i1d': 'Lights and devices run only when they are actually needed.',
    'sust.i2t': 'Water', 'sust.i2d': 'Irrigation follows soil data instead of a fixed schedule.',
    'sust.i3t': 'Waste', 'sust.i3d': 'Full bins are spotted early, so collection routes make fewer trips.',

    'contact.kicker': 'Contact us',
    'contact.title': "Let's build the next smart community together.",
    'contact.lede': 'Looking for pilot villages, technical partners and collaborators who want to make connected living real.',
    'contact.emailLabel': 'Email', 'contact.whatsappLabel': 'WhatsApp',
    'contact.note': 'For partnerships, pilots or press — WhatsApp and email both work.',
    'contact.name': 'Your name', 'contact.email': 'Email address', 'contact.interest': "I'm interested as a…",
    'contact.opt1': 'Pilot village / municipality', 'contact.opt2': 'Technical partner',
    'contact.opt3': 'Investor', 'contact.opt4': 'Other / just curious',
    'contact.message': 'Message', 'contact.submit': 'Send message',
    'contact.formNote': 'Opens your email app with the message ready to send. No data is stored here.',
    'contact.sent': 'Your email app has been opened with your message ready to send.',
    'contact.phName': 'Ahmed Hassan', 'contact.phEmail': 'you@example.com',
    'contact.phMessage': 'Tell us a little about your community or idea...',

    'footer.tagline': 'Smarter Living, Sustainable Future.',
    'footer.explore': 'Explore', 'footer.connect': 'Connect',
    'footer.rights': '© 2026 OASIS-CleanTech. All rights reserved.',
    'footer.made': 'Designed for communities, built on connected intelligence.',

    'misc.switch': 'AR — Switch to Arabic',
    'title': 'OASIS — Smarter Living, Sustainable Future',
    'description': 'OASIS is an IoT and AI-powered smart village platform. Seven connected systems for smarter living and a sustainable future.'
  },

  ar: {
    'misc.skip': 'تخطَّ إلى المحتوى',
    'nav.home': 'الرئيسية', 'nav.about': 'عن أوسيس', 'nav.solutions': 'الحلول',
    'nav.technology': 'التقنية', 'nav.sustainability': 'الاستدامة',
    'nav.contact': 'تواصل معنا', 'nav.cta': 'كن شريكنا',

    'hero.eyebrow': 'منصة قرية ذكية تعتمد على إنترنت الأشياء',
    'hero.title': 'حياة أذكى،<br><span class="text-gradient">مستقبل مستدام.</span>',
    'hero.lede': 'منصة واحدة تجمع المنزل والمياه والتنقل والنفايات والإنارة والأمان والمرور في شبكة متكاملة، لجعل المجتمعات أكثر كفاءة وأمانًا وخضرة.',
    'hero.primary': 'اكتشف حلولنا', 'hero.secondary': 'تحدث مع فريقنا',
    'hero.trust': 'نبني على حساسات حقيقية وبيانات فعلية واحتياجات مجتمعات حقيقية.',
    'hero.visualTitle': 'oasis / village-os',
    'hero.chip1': 'الحساسات تعمل', 'hero.chip2': 'رؤى بالذكاء الاصطناعي', 'hero.chip3': '٧ أنظمة',
    'hero.stat1': 'أنظمة متكاملة', 'hero.stat2': 'توفير طاقة الإنارة', 'hero.stat3': 'دقة الحساسات',

    'about.kicker': 'عن أوسيس',
    'about.title': 'قرية تُفكّر كنظام واحد.',
    'about.lead': 'أوسيس نموذج قرية ذكية مدعوم بإنترنت الأشياء والذكاء الاصطناعي. نربط الخدمات التي يستخدمها الناس يوميًا، فتُستخدم الموارد بحكمة ويصبح إدارة المجتمع أبسط.',
    'about.p1': 'معظم الحلول «الذكية» تعمل بمعزل عن بعضها: عدّاد هنا، كاميرا هناك، وتطبيق منفصل لكل شيء. أوسيس يجمعها على منصة واحدة تعمل فيها الحساسات والمتحكمات والبيانات معًا.',
    'about.p2': 'النتيجة جودة حياة أفضل، وهدر أقل للطاقة والمياه، ومعلومات أوضح لمن يديرون المجتمع.',
    'about.goal': 'هدفنا: جعل الحياة المستدامة عملية وقابلة للقياس وميسورة التكلفة للمجتمعات الحقيقية.',
    'about.challengeTitle': 'التحديات التي نعالجها',
    'about.c1': 'استهلاك غير كفء للطاقة',
    'about.c2': 'استخدام المياه دون بيانات حقيقية',
    'about.c3': 'صعوبات في جمع المخلفات وإدارتها',
    'about.c4': 'فجوات في الأمان ومراقبة المرافق',
    'about.c5': 'خدمات لا تتواصل فيما بينها',
    'about.a1t': 'استشعار', 'about.a1d': 'تقيس الحساسات رطوبة التربة والضوء والحركة ومستوى الامتلاء ومؤشرات السلامة لحظة بلحظة.',
    'about.a2t': 'اتصال', 'about.a2d': 'متحكمات ESP32 ترسل كل قراءة إلى خلفية واحدة وتطبيق موبايل واحد.',
    'about.a3t': 'استجابة', 'about.a3d': 'الأتمتة والذكاء الاصطناعي يحولان البيانات إلى قرارات: ري عند الحاجة، وإضاءة عند اللزوم.',

    'solutions.kicker': 'حلولنا',
    'solutions.title': 'سبعة أنظمة. قرية واحدة متصلة.',
    'solutions.lede': 'كل نظام يعمل بمفرده — ويصبح أقوى حين يتصل ببقية الأنظمة.',
    'solutions.s1n': 'المنزل الذكي', 'solutions.s1d': 'راحة وأمان، بأتمتة وتحكم من تطبيق واحد.', 'solutions.s1t': 'إنارة · مراوح · كشف الغاز · تحكم بالأبواب',
    'solutions.s2n': 'الري الذكي', 'solutions.s2d': 'المياه تصل إلى حيث تحتاجها التربة فعلًا.', 'solutions.s2t': 'رطوبة التربة · قراءة الجو · ري تلقائي',
    'solutions.s3n': 'المواقف الذكية', 'solutions.s3d': 'اعرف الأماكن المتاحة قبل وصولك.', 'solutions.s3t': 'كشف المركبات · متابعة المواقف · عرض بالتطبيق',
    'solutions.s4n': 'إدارة النفايات الذكية', 'solutions.s4d': 'الحاويات تبلغ عن مستواها، بلا تخمين ولا تفويت لجولات الجمع.', 'solutions.s4t': 'حساسات المستوى · تتبع الحالة · تخطيط المسارات',
    'solutions.s5n': 'الإنارة الذكية', 'solutions.s5d': 'الإضاءة تستجيب لضوء النهار والحركة فتقلل استهلاك الطاقة.', 'solutions.s5t': 'حساس محيط · حساس حركة · توفير ~٤٠٪',
    'solutions.s6n': 'المراقبة الذكية', 'solutions.s6d': 'كاميرات وكشف حركة وتحكم بالدخول لمزيد من الأمان.', 'solutions.s6t': 'كاميرات IP · حركة وصوت · دخول RFID',
    'solutions.s7n': 'المرور الذكي', 'solutions.s7d': 'تقاطعات مُتحكَّم بها ورؤية أوضح لحركة المرور في القرية.', 'solutions.s7t': 'إشارات ذكية · تقاطعات منضبطة · رؤية شاملة',

    'tech.kicker': 'تكامل الذكاء الاصطناعي وإنترنت الأشياء',
    'tech.title': 'التقنية التي تقف خلف الهدوء.',
    'tech.lede': 'أربع خطوات بسيطة تحوّل الإشارات الفيزيائية إلى قرارات أفضل — تلقائيًا.',
    'tech.f1t': 'استشعار', 'tech.f1d': 'تجمع الحساسات بيانات الضوء والرطوبة والحركة ومستوى الامتلاء والسلامة.',
    'tech.f2t': 'اتصال', 'tech.f2d': 'متحكمات ESP32 ترسل البيانات عبر بروتوكول خفيف للأجهزة.',
    'tech.f3t': 'تحليل', 'tech.f3d': 'الذكاء الاصطناعي والقواعد يكشفان الأنماط ويتنبآن بالاحتياجات وينبهان للشذوذ.',
    'tech.f4t': 'تنفيذ', 'tech.f4d': 'التطبيق والأتمتة يستجيبان خلال ثوانٍ — أو ينبهان المشغّل.',
    'tech.p1t': 'إنترنت أشياء لا أجهزة مبعثرة', 'tech.p1d': 'شبكة متحكمات واحدة ونموذج بيانات واحد وتطبيق واحد، فتصبح قراءة الحساسات في الحقل ذات معنى لنظام الإنارة أيضًا.',
    'tech.p2t': 'ذكاء اصطناعي له هدف', 'tech.p2d': 'نستخدمه حيث يفيد: اكتشاف أنماط الاستخدام وتحسين جداول الري ورصد النشاط غير المعتاد.',
    'tech.p3t': 'مصمم للنمو', 'tech.p3d': 'كل نظام يمكن تركيب وحده، ثم إضافته إلى منصة القرية مع توسّع المجتمع.',
    'tech.note': 'منظومة النموذج الأولي: متحكمات ESP32 وحساسات ومشغّلات وتطبيق موبايل وخلفية .NET واتصال أجهزة عبر MQTT.',

    'sust.kicker': 'الاستدامة',
    'sust.title': 'هدر أقل. حياة أكثر.',
    'sust.lede': 'كل نظام مصمم ليستخدم موارد أقل ويجعل الوفر مرئيًا.',
    'sust.m1': 'طاقة أقل للإنارة في الاختبارات',
    'sust.m2': 'دقة الحساسات المسجلة في اختبارات النموذج',
    'sust.m3': 'أنظمة تتشارك منصة واحدة',
    'sust.fine': 'الأرقام من اختبارات النموذج الأولي؛ والطاقة الشمسية إضافة مخططة للمرحلة القادمة.',
    'sust.i1t': 'الطاقة', 'sust.i1d': 'الإنارة والأجهزة تعمل فقط عند الحاجة الفعلية.',
    'sust.i2t': 'المياه', 'sust.i2d': 'الري يتبع بيانات التربة بدل جدول ثابت.',
    'sust.i3t': 'النفايات', 'sust.i3d': 'رصد الحاويات الممتلئة مبكرًا يقلل رحلات الجمع.',

    'contact.kicker': 'تواصل معنا',
    'contact.title': 'لنبنِ مجتمعًا ذكيًا معًا.',
    'contact.lede': 'نبحث عن قرى تجريبية وشركاء تقنيين ومتعاونين لتحويل الحياة المتصلة إلى واقع.',
    'contact.emailLabel': 'البريد الإلكتروني', 'contact.whatsappLabel': 'واتساب',
    'contact.note': 'للشراكات والتجارب الميدانية والإعلام — يمكنك التواصل عبر واتساب أو البريد الإلكتروني.',
    'contact.name': 'اسمك', 'contact.email': 'البريد الإلكتروني', 'contact.interest': 'أنا مهتم بصفتي…',
    'contact.opt1': 'قرية تجريبية / بلدية', 'contact.opt2': 'شريك تقني',
    'contact.opt3': 'مستثمر', 'contact.opt4': 'أمر آخر / فضول فقط',
    'contact.message': 'رسالتك', 'contact.submit': 'إرسال الرسالة',
    'contact.formNote': 'يفتح التطبيق البريدي لديك برسالة جاهزة للإرسال. لا تُحفظ أي بيانات هنا.',
    'contact.sent': 'تم فتح تطبيق البريد الإلكتروني لديك برسالة جاهزة للإرسال.',
    'contact.phName': 'أحمد حسن', 'contact.phEmail': 'you@example.com',
    'contact.phMessage': 'أخبرنا قليلًا عن مجتمعك أو فكرتك...',

    'footer.tagline': 'حياة أذكى، مستقبل مستدام.',
    'footer.explore': 'استكشف', 'footer.connect': 'تواصل',
    'footer.rights': '© ٢٠٢٦ أوسيس - كليان تيك. جميع الحقوق محفوظة.',
    'footer.made': 'مصمم للمجتمعات، مبني على ذكاء متصل.',

    'misc.switch': 'EN — Switch to English',
    'title': 'أوسيس — حياة أذكى، مستقبل مستدام',
    'description': 'أوسيس منصة قرية ذكية تعتمد على إنترنت الأشياء والذكاء الاصطناعي، تضم سبعة أنظمة متكاملة لحياة أذكى ومستقبل مستدام.'
  }
};

const html = document.documentElement;
const langToggle = document.getElementById('langToggle');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const siteHeader = document.getElementById('siteHeader');
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

let lang = 'en';
try { lang = localStorage.getItem('oasis-lang') === 'ar' ? 'ar' : 'en'; } catch (e) { /* storage blocked */ }

const t = (key) => (I18N[lang] && I18N[lang][key]) || (I18N.en[key]) || key;
const displayNumber = (n) => lang === 'ar' ? n.toLocaleString('ar-EG') : String(n);

function applyLanguage(nextLang) {
  lang = nextLang === 'ar' ? 'ar' : 'en';
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title');

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = t('description');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });

  langToggle.textContent = lang === 'ar' ? 'EN' : 'AR';
  langToggle.setAttribute('aria-label', t('misc.switch'));

  document.querySelectorAll('[data-count]').forEach((el) => {
    if (el.dataset.counted === 'true') {
      el.textContent = displayNumber(Number(el.dataset.count)) + (el.dataset.suffix || '');
    }
  });

  formNote.classList.remove('success');
  formNote.textContent = t('contact.formNote');

  try { localStorage.setItem('oasis-lang', lang); } catch (e) { /* storage blocked */ }
}

langToggle.addEventListener('click', () => applyLanguage(lang === 'en' ? 'ar' : 'en'));

/* ---------- Mobile menu ---------- */
function closeMenu() {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', lang === 'ar' ? 'فتح القائمة' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen
    ? (lang === 'ar' ? 'إغلاق القائمة' : 'Close menu')
    : (lang === 'ar' ? 'فتح القائمة' : 'Open menu'));
});

navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
});
window.addEventListener('resize', () => { if (window.innerWidth > 900) closeMenu(); });

/* ---------- Header shadow on scroll ---------- */
const onScroll = () => siteHeader.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Reveal on scroll + counters ---------- */
function runCounter(el) {
  if (el.dataset.counted === 'true') return;
  el.dataset.counted = 'true';
  const target = Number(el.dataset.count) || 0;
  const suffix = el.dataset.suffix || '';
  const duration = 1200;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = displayNumber(value) + (progress === 1 ? suffix : (el.dataset.suffix || ''));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.querySelectorAll('[data-count]').forEach(runCounter);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
  document.querySelectorAll('[data-count]').forEach(runCounter);
}
document.querySelectorAll('[data-count]').forEach((el) => {
  if (!el.closest('.reveal')) runCounter(el);
});

/* ---------- Active navigation link ---------- */
const sections = [...document.querySelectorAll('main section[id]')];
const navAnchors = [...navLinks.querySelectorAll('a[href^="#"]')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));
}

/* ---------- Contact form -> email client ---------- */
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const interest = String(data.get('interest') || '').trim();
  const message = String(data.get('message') || '').trim();

  const subject = lang === 'ar'
    ? `رسالة من موقع أوسيس — ${name}`
    : `OASIS contact form message — ${name}`;
  const body = [
    lang === 'ar' ? `الاسم: ${name}` : `Name: ${name}`,
    lang === 'ar' ? `البريد: ${email}` : `Email: ${email}`,
    lang === 'ar' ? `الاهتمام: ${interest}` : `Interest: ${interest}`,
    '',
    message
  ].join('\n');

  window.location.href = `mailto:info@oasiscleantech.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formNote.textContent = t('contact.sent');
  formNote.classList.add('success');
});

applyLanguage(lang);
