/* OASIS — Living Network interactions */
const I18N = {
  en: {
    'misc.skip': 'Skip to content',
    'misc.switchAr': 'AR — Switch to Arabic',
    'misc.switchEn': 'EN — Switch to English',
    'nav.home': 'Home', 'nav.about': 'About', 'nav.how': 'How It Works', 'nav.solutions': 'Solutions', 'nav.technology': 'Technology', 'nav.sustainability': 'Sustainability', 'nav.contact': 'Contact', 'nav.cta': 'Partner with us',
    'hero.eyebrow': 'IoT & AI Smart Village Platform',
    'hero.t1': 'Smarter Living,', 'hero.t2': 'Sustainable Future.',
    'hero.lede': 'OASIS connects seven intelligent systems into one living platform — turning villages into efficient, safe, and sustainable communities through IoT and AI.',
    'hero.cta1': 'Explore the systems', 'hero.cta2': 'Start a conversation',
    'hero.proof': 'Designed for real communities — from sensors in the field to decisions on your screen.',
    'hero.sceneLabel': 'OASIS / LIVE VILLAGE NETWORK', 'hero.live': 'Live', 'hero.scroll': 'Scroll',
    'hero.stat1': 'connected systems', 'hero.stat2': 'energy saved', 'hero.stat3': 'sensor accuracy',

    'about.kicker': 'About OASIS',
    'about.title': 'Not seven gadgets. <span class="text-accent">One living system.</span>',
    'about.lede': 'OASIS is a Smart Village model powered by IoT and AI — connecting everyday services into one integrated platform that improves quality of life, conserves resources, and simplifies community management.',
    'about.storyTitle': 'The idea behind OASIS',
    'about.p1': 'Most "smart" solutions work in isolation: a meter here, a camera there, a separate app for each. OASIS brings them together on one platform where sensors, controllers, and data cooperate — not compete.',
    'about.p2': 'The result is a better quality of life, less waste of energy and water, and clearer information for the people who manage the community.',
    'about.pil1t': 'Integrated', 'about.pil1d': 'One platform, seven systems',
    'about.pil2t': 'Intelligent', 'about.pil2d': 'AI turns data into decisions',
    'about.pil3t': 'Sustainable', 'about.pil3d': 'Every resource measured and optimized',
    'about.chTitle': 'Challenges we address',
    'about.c1': 'Inefficient energy consumption',
    'about.c2': 'Water used without real data',
    'about.c3': 'Hard-to-manage waste collection',
    'about.c4': 'Gaps in security and facility monitoring',
    'about.c5': 'Services that do not talk to each other',


    'how.kicker': 'How OASIS Works',
    'how.title': 'From sensors to <span class="text-accent">smart decisions.</span>',
    'how.lede': 'One connected flow turns real-world signals into insights, actions, and better community management.',
    'how.s1t': 'Data Collection', 'how.s1s': 'Sensors capture real-time signals',
    'how.s1d': 'Every system uses sensors suited to its role, collecting real-time data from the environment: temperature and humidity in homes, soil moisture for irrigation, light and motion, parking and waste fill levels, and surveillance and traffic data.',
    'how.s1tags': ['Temperature & humidity', 'Soil moisture', 'Light & motion', 'Parking & waste levels', 'Surveillance & traffic'],
    'how.s2t': 'Processing', 'how.s2s': 'ESP32-S3 handles and routes data',
    'how.s2d': 'The ESP32-S3 acts as a microcontroller that receives sensor readings, processes them, controls connected components, and sends the data to the central system.',
    'how.s2tags': ['ESP32-S3 microcontroller', 'Local processing', 'Device control', 'Data transmission'],
    'how.s3t': 'Connectivity', 'how.s3s': 'IoT platform unifies every system',
    'how.s3d': 'Systems communicate through an IoT architecture, where data is aggregated and made available for monitoring and control through the OASIS platform and application.',
    'how.s3tags': ['IoT architecture', 'Unified data flow', 'Platform integration', 'Real-time availability'],
    'how.s4t': 'AI Integration', 'how.s4s': 'Analysis supports smarter decisions',
    'how.s4d': 'AI analyzes data to support decision-making and improve system efficiency — for example, helping determine irrigation needs and identifying resource consumption patterns.',
    'how.s4tags': ['Data analysis', 'Decision support', 'Irrigation insights', 'Resource patterns'],
    'how.s4note': 'Some AI functions focus on analysis and decision support, not necessarily fully autonomous control in every system.',
    'how.s5t': 'Monitoring & Control', 'how.s5s': 'The Flutter app puts you in control',
    'how.s5d': 'Through the OASIS Flutter app, users can monitor system status, view data and alerts, and control the available functions for each system from one place.',
    'how.s5tags': ['Flutter app', 'Live monitoring', 'Alerts & insights', 'System control'],
    'sol.kicker': 'Our Solutions',
    'sol.title': 'Seven systems. <span class="text-accent">One intelligent village.</span>',
    'sol.lede': 'Explore the connected systems that make OASIS work. Select a system to see how it contributes to the village.',
    'sol.hubCore': 'OASIS Core', 'sol.detailKicker': 'System details', 'sol.integrated': 'Integrated with OASIS Core',

    'sys.home.name': 'Smart Home', 'sys.home.desc': 'Everyday comfort and safety, automated and controlled from one app.', 'sys.home.feat': ['Smart lighting', 'Automatic fans', 'Gas & smoke detection', 'Servo door control', 'App control'],
    'sys.irrigation.name': 'Smart Irrigation', 'sys.irrigation.desc': 'Water goes where the soil actually needs it, guided by real sensor data.', 'sys.irrigation.feat': ['Soil moisture sensing', 'Temperature & humidity', 'Automated irrigation', 'Water optimization'],
    'sys.parking.name': 'Smart Parking', 'sys.parking.desc': 'Know where every space is before you arrive, with real-time monitoring.', 'sys.parking.feat': ['Vehicle detection', 'Space monitoring', 'In-app visibility'],
    'sys.waste.name': 'Waste Management', 'sys.waste.desc': 'Bins report their own fill level — no guesswork, no missed collections.', 'sys.waste.feat': ['Ultrasonic fill sensing', 'Status tracking', 'Smarter collection routes'],
    'sys.lighting.name': 'Smart Lighting', 'sys.lighting.desc': 'Lights that respond to daylight and movement, proving real energy savings.', 'sys.lighting.feat': ['LDR ambient sensing', 'PIR motion detection', 'Automatic control', '~40% energy savings'],
    'sys.surveillance.name': 'Smart Surveillance', 'sys.surveillance.desc': 'Vision and access control across the village for safer facilities.', 'sys.surveillance.feat': ['ESP32 camera systems', 'Motion & sound detection', 'IP cameras', 'RFID / app access'],
    'sys.traffic.name': 'Smart Traffic', 'sys.traffic.desc': 'Controlled intersections designed as part of the village-wide traffic system.', 'sys.traffic.feat': ['Smart traffic lights', 'Controlled intersections', 'Village-wide management'],

    'tech.kicker': 'AI & IoT Integration',
    'tech.title': 'The intelligence behind <span class="text-accent">the calm.</span>',
    'tech.lede': 'A continuous loop — from physical signals to smart decisions — connects every system in the village.',
    'tech.f1t': 'Sense', 'tech.f1d': 'Sensors capture soil moisture, light, motion, fill levels, and safety signals in real time.',
    'tech.f2t': 'Connect', 'tech.f2d': 'ESP32 controllers and MQTT messaging deliver every reading to one shared platform.',
    'tech.f3t': 'Analyze', 'tech.f3d': 'AI and smart rules detect patterns, predict needs, and flag anomalies before they become problems.',
    'tech.f4t': 'Act', 'tech.f4d': 'Automation responds in seconds — irrigating, lighting, alerting, or notifying an operator through the app.',
    'tech.p1t': 'IoT, not gadgets', 'tech.p1d': 'One controller network, one data model, one app. A sensor in the field informs lighting, irrigation, and management together.',
    'tech.p2t': 'AI with purpose', 'tech.p2d': 'Used where it matters: spotting usage patterns, optimizing irrigation schedules, and detecting unusual activity.',
    'tech.p3t': 'Built to scale', 'tech.p3d': 'Each subsystem can deploy on its own, then join the full OASIS platform as the community grows.',
    'tech.stack': 'Prototype stack',

    'sus.kicker': 'Sustainability',
    'sus.title': 'Less waste. <span class="text-accent">More life.</span>',
    'sus.lede': 'Every OASIS system is designed to use fewer resources — and make the savings visible.',
    'sus.m1': 'Less energy for street lighting in prototype testing',
    'sus.m2': 'Sensor accuracy reported in prototype testing',
    'sus.m3': 'Systems sharing one intelligent platform',
    'sus.c1t': 'Energy', 'sus.c1d': 'Smart lighting and control run only when needed, cutting unnecessary consumption.',
    'sus.c2t': 'Water', 'sus.c2d': 'Irrigation follows soil and weather data instead of fixed schedules, reducing waste.',
    'sus.c3t': 'Waste', 'sus.c3d': 'Fill-level monitoring enables smarter collection routes and cleaner communities.',
    'sus.note': 'Figures come from prototype testing. Solar power integration is a planned next-phase addition.',

    'contact.kicker': 'Contact Us',
    'contact.title': 'Let\'s build the next <span class="text-accent">smart community.</span>',
    'contact.lede': 'Looking for pilot villages, technical partners, and collaborators who want to make connected living real.',
    'contact.whatsappLabel': 'WhatsApp', 'contact.emailLabel': 'Email',
    'contact.name': 'Your name', 'contact.email': 'Email address', 'contact.interest': "I'm interested as a...", 'contact.message': 'Message',
    'contact.opt1': 'Pilot village / municipality', 'contact.opt2': 'Technical partner', 'contact.opt3': 'Investor', 'contact.opt4': 'Other',
    'contact.send': 'Send message',
    'contact.note': 'Opens your email app with the message ready to send. No data is stored here.',
    'contact.phName': 'Ahmed Hassan', 'contact.phEmail': 'you@example.com', 'contact.phMsg': 'Tell us about your community or idea...',
    'contact.sent': 'Your email app has been opened with your message ready to send.',

    'footer.tag': 'Smarter Living, Sustainable Future.',
    'footer.desc': 'An IoT & AI platform building smarter, more sustainable communities.',
    'footer.explore': 'Explore', 'footer.connect': 'Connect', 'footer.rights': 'All rights reserved.', 'footer.made': 'Designed for communities, built on connected intelligence.'
  },
  ar: {
    'misc.skip': 'تخطَّ إلى المحتوى',
    'misc.switchAr': 'AR — Switch to Arabic',
    'misc.switchEn': 'EN — التبديل إلى الإنجليزية',
    'nav.home': 'الرئيسية', 'nav.about': 'عن أوسيس', 'nav.how': 'آلية العمل', 'nav.solutions': 'الحلول', 'nav.technology': 'التقنية', 'nav.sustainability': 'الاستدامة', 'nav.contact': 'تواصل معنا', 'nav.cta': 'كن شريكنا',
    'hero.eyebrow': 'منصة قرية ذكية مدعومة بإنترنت الأشياء والذكاء الاصطناعي',
    'hero.t1': 'حياة أذكى،', 'hero.t2': 'مستقبل مستدام.',
    'hero.lede': 'أوسيس تربط سبعة أنظمة ذكية في منصة حيّة واحدة — لتحويل القرى إلى مجتمعات أكثر كفاءة وأمانًا واستدامة عبر إنترنت الأشياء والذكاء الاصطناعي.',
    'hero.cta1': 'استكشف الأنظمة', 'hero.cta2': 'ابدأ المحادثة',
    'hero.proof': 'مصممة لمجتمعات حقيقية — من الحساسات في الميدان إلى القرارات على شاشتك.',
    'hero.sceneLabel': 'OASIS / شبكة القرية الحية', 'hero.live': 'مباشر', 'hero.scroll': 'مرّر',
    'hero.stat1': 'أنظمة متصلة', 'hero.stat2': 'توفير للطاقة', 'hero.stat3': 'دقة الحساسات',

    'about.kicker': 'عن أوسيس',
    'about.title': 'ليس سبعة أجهزة. <span class="text-accent">بل نظام حي واحد.</span>',
    'about.lede': 'أوسيس نموذج قرية ذكية مدعوم بإنترنت الأشياء والذكاء الاصطناعي — يربط الخدمات اليومية في منصة متكاملة واحدة لتحسين جودة الحياة وترشيد الموارد وتبسيط إدارة المجتمع.',
    'about.storyTitle': 'الفكرة وراء أوسيس',
    'about.p1': 'معظم الحلول "الذكية" تعمل بمعزل: عدّاد هنا، كاميرا هناك، وتطبيق منفصل لكل شيء. أوسيس تجمعها على منصة واحدة حيث تتعاون الحساسات والمتحكمات والبيانات بدل أن تتنافس.',
    'about.p2': 'النتيجة جودة حياة أفضل، وهدر أقل للطاقة والمياه، ومعلومات أوضح لمن يديرون المجتمع.',
    'about.pil1t': 'متكامل', 'about.pil1d': 'منصة واحدة، سبعة أنظمة',
    'about.pil2t': 'ذكي', 'about.pil2d': 'الذكاء الاصطناعي يحوّل البيانات لقرارات',
    'about.pil3t': 'مستدام', 'about.pil3d': 'كل مورد يُقاس ويُحسَّن',
    'about.chTitle': 'التحديات التي نعالجها',
    'about.c1': 'استهلاك غير كفء للطاقة',
    'about.c2': 'استخدام المياه دون بيانات حقيقية',
    'about.c3': 'صعوبة إدارة وجمع المخلفات',
    'about.c4': 'فجوات في الأمان ومراقبة المرافق',
    'about.c5': 'خدمات لا تتواصل فيما بينها',


    'how.kicker': 'آلية عمل أوسيس',
    'how.title': 'من الحساسات إلى <span class="text-accent">قرارات ذكية.</span>',
    'how.lede': 'تدفق واحد متصل يحوّل الإشارات الواقعية إلى رؤى وإجراءات وإدارة أفضل للمجتمع.',
    'how.s1t': 'جمع البيانات', 'how.s1s': 'الحساسات تلتقط الإشارات لحظيًا',
    'how.s1d': 'كل نظام يحتوي على حساسات مناسبة لوظيفته تجمع البيانات من البيئة المحيطة: درجة الحرارة والرطوبة داخل المنازل، رطوبة التربة لاحتياجات الري، بيانات الإضاءة والحركة، بيانات المواقف ومستوى امتلاء المخلفات، وبيانات المراقبة والمرور.',
    'how.s1tags': ['الحرارة والرطوبة', 'رطوبة التربة', 'الإضاءة والحركة', 'المواقف والمخلفات', 'المراقبة والمرور'],
    'how.s2t': 'معالجة البيانات', 'how.s2s': 'ESP32-S3 يستقبل ويعالج ويوجّه',
    'how.s2d': 'يعمل ESP32-S3 كمتحكم دقيق مسؤول عن استقبال قراءات الحساسات ومعالجتها والتحكم في المكونات المتصلة به، ثم إرسال البيانات إلى النظام المركزي.',
    'how.s2tags': ['متحكم ESP32-S3', 'معالجة محلية', 'التحكم بالمكونات', 'إرسال البيانات'],
    'how.s3t': 'الاتصال والتكامل', 'how.s3s': 'منصة IoT توحّد كل الأنظمة',
    'how.s3d': 'تتواصل الأنظمة عبر بنية إنترنت الأشياء، حيث يتم تجميع البيانات وإتاحتها للمتابعة والتحكم من خلال منصة وتطبيق أوسيس.',
    'how.s3tags': ['بنية IoT', 'تدفق بيانات موحّد', 'تكامل المنصة', 'إتاحة لحظية'],
    'how.s4t': 'تكامل الذكاء الاصطناعي', 'how.s4s': 'التحليل يدعم قرارات أذكى',
    'how.s4d': 'يحلل الذكاء الاصطناعي البيانات لدعم اتخاذ القرار وتحسين كفاءة الأنظمة — مثل المساعدة في تحديد احتياجات الري وتحليل أنماط استهلاك الموارد.',
    'how.s4tags': ['تحليل البيانات', 'دعم القرار', 'رؤى الري', 'أنماط الاستهلاك'],
    'how.s4note': 'بعض وظائف الذكاء الاصطناعي تركز على تحليل البيانات ودعم القرار، وليس بالضرورة تحكمًا ذاتيًا كاملًا في كل الأنظمة.',
    'how.s5t': 'المتابعة والتحكم', 'how.s5s': 'تطبيق Flutter يضعك في موقع التحكم',
    'how.s5d': 'من خلال تطبيق أوسيس المبني بـ Flutter، يمكن للمستخدم متابعة حالة الأنظمة، والاطلاع على البيانات والتنبيهات، والتحكم في الوظائف المتاحة لكل نظام من مكان واحد.',
    'how.s5tags': ['تطبيق Flutter', 'متابعة مباشرة', 'تنبيهات ورؤى', 'التحكم بالأنظمة'],
    'sol.kicker': 'حلولنا',
    'sol.title': 'سبعة أنظمة. <span class="text-accent">قرية ذكية واحدة.</span>',
    'sol.lede': 'استكشف الأنظمة المتصلة التي تجعل أوسيس تعمل. اختر نظامًا لمعرفة كيف يخدم القرية.',
    'sol.hubCore': 'قلب أوسيس', 'sol.detailKicker': 'تفاصيل النظام', 'sol.integrated': 'متكامل مع قلب أوسيس',

    'sys.home.name': 'المنزل الذكي', 'sys.home.desc': 'راحة وأمان يومي، بأتمتة وتحكم من تطبيق واحد.', 'sys.home.feat': ['إنارة ذكية', 'مراوح تلقائية', 'كشف الغاز والدخان', 'تحكم بالأبواب', 'تحكم بالتطبيق'],
    'sys.irrigation.name': 'الري الذكي', 'sys.irrigation.desc': 'المياه تصل حيث تحتاجها التربة فعلًا، بناءً على بيانات حساسات حقيقية.', 'sys.irrigation.feat': ['حساس رطوبة التربة', 'حرارة ورطوبة', 'ري تلقائي', 'ترشيد المياه'],
    'sys.parking.name': 'المواقف الذكية', 'sys.parking.desc': 'اعرف الأماكن المتاحة قبل وصولك، مع متابعة لحظية.', 'sys.parking.feat': ['كشف المركبات', 'متابعة الأماكن', 'رؤية عبر التطبيق'],
    'sys.waste.name': 'إدارة النفايات', 'sys.waste.desc': 'الحاويات تبلغ عن مستوى امتلائها — بلا تخمين ولا تفويت لجولات الجمع.', 'sys.waste.feat': ['حساسات امتلاء', 'تتبع الحالة', 'مسارات جمع أذكى'],
    'sys.lighting.name': 'الإنارة الذكية', 'sys.lighting.desc': 'إضاءة تستجيب لضوء النهار والحركة، وتحقق توفيرًا حقيقيًا للطاقة.', 'sys.lighting.feat': ['حساس إضاءة محيطة', 'كشف حركة PIR', 'تحكم تلقائي', 'توفير ~40% طاقة'],
    'sys.surveillance.name': 'المراقبة الذكية', 'sys.surveillance.desc': 'رؤية وتحكم في الدخول عبر القرية لمرافق أكثر أمانًا.', 'sys.surveillance.feat': ['كاميرات ESP32', 'كشف حركة وصوت', 'كاميرات IP', 'دخول RFID / تطبيق'],
    'sys.traffic.name': 'المرور الذكي', 'sys.traffic.desc': 'تقاطعات منضبطة كجزء من نظام مرور على مستوى القرية.', 'sys.traffic.feat': ['إشارات مرور ذكية', 'تقاطعات منضبطة', 'إدارة على مستوى القرية'],

    'tech.kicker': 'تكامل الذكاء الاصطناعي وإنترنت الأشياء',
    'tech.title': 'الذكاء الذي يقف خلف <span class="text-accent">الهدوء.</span>',
    'tech.lede': 'حلقة مستمرة — من الإشارات الفيزيائية إلى القرارات الذكية — تربط كل نظام في القرية.',
    'tech.f1t': 'استشعار', 'tech.f1d': 'تجمع الحساسات بيانات رطوبة التربة والضوء والحركة والامتلاء والسلامة لحظة بلحظة.',
    'tech.f2t': 'اتصال', 'tech.f2d': 'متحكمات ESP32 ورسائل MQTT تنقل كل قراءة إلى منصة مشتركة واحدة.',
    'tech.f3t': 'تحليل', 'tech.f3d': 'الذكاء الاصطناعي والقواعد الذكية تكشف الأنماط وتتنبأ بالاحتياجات وتنبه للشذوذ مبكرًا.',
    'tech.f4t': 'تنفيذ', 'tech.f4d': 'الأتمتة تستجيب خلال ثوانٍ — ري، إنارة، تنبيه، أو إشعار للمشغل عبر التطبيق.',
    'tech.p1t': 'إنترنت أشياء، لا أدوات مبعثرة', 'tech.p1d': 'شبكة متحكمات واحدة ونموذج بيانات واحد وتطبيق واحد. الحساس في الحقل يخدم الإنارة والري والإدارة معًا.',
    'tech.p2t': 'ذكاء اصطناعي بهدف', 'tech.p2d': 'نستخدمه حيث يهم: اكتشاف أنماط الاستخدام، تحسين جداول الري، ورصد النشاط غير المعتاد.',
    'tech.p3t': 'مصمم للنمو', 'tech.p3d': 'كل نظام يمكن نشره بمفرده، ثم ينضم إلى منصة أوسيس الكاملة مع توسع المجتمع.',
    'tech.stack': 'منظومة النموذج الأولي',

    'sus.kicker': 'الاستدامة',
    'sus.title': 'هدر أقل. <span class="text-accent">حياة أكثر.</span>',
    'sus.lede': 'كل نظام في أوسيس مصمم لاستخدام موارد أقل — وجعل الوفر مرئيًا.',
    'sus.m1': 'طاقة أقل لإنارة الشوارع في اختبارات النموذج الأولي',
    'sus.m2': 'دقة حساسات مسجلة في اختبارات النموذج الأولي',
    'sus.m3': 'أنظمة تتشارك منصة ذكية واحدة',
    'sus.c1t': 'الطاقة', 'sus.c1d': 'الإنارة والتحكم الذكي يعملان عند الحاجة فقط، مما يقلل الاستهلاك غير الضروري.',
    'sus.c2t': 'المياه', 'sus.c2d': 'الري يتبع بيانات التربة والطقس بدل الجداول الثابتة، فيقلل الهدر.',
    'sus.c3t': 'النفايات', 'sus.c3d': 'متابعة مستوى الامتلاء تتيح مسارات جمع أذكى ومجتمعات أنظف.',
    'sus.note': 'الأرقام من اختبارات النموذج الأولي. دمج الطاقة الشمسية إضافة مخططة للمرحلة القادمة.',

    'contact.kicker': 'تواصل معنا',
    'contact.title': 'لنبنِ المجتمع الذكي <span class="text-accent">التالي معًا.</span>',
    'contact.lede': 'نبحث عن قرى تجريبية وشركاء تقنيين ومتعاونين يرغبون في تحويل الحياة المتصلة إلى واقع.',
    'contact.whatsappLabel': 'واتساب', 'contact.emailLabel': 'البريد الإلكتروني',
    'contact.name': 'اسمك', 'contact.email': 'البريد الإلكتروني', 'contact.interest': 'أنا مهتم بصفتي...', 'contact.message': 'رسالتك',
    'contact.opt1': 'قرية تجريبية / بلدية', 'contact.opt2': 'شريك تقني', 'contact.opt3': 'مستثمر', 'contact.opt4': 'أخرى',
    'contact.send': 'إرسال الرسالة',
    'contact.note': 'يفتح تطبيق البريد برسالة جاهزة للإرسال. لا يتم حفظ أي بيانات هنا.',
    'contact.phName': 'أحمد حسن', 'contact.phEmail': 'you@example.com', 'contact.phMsg': 'أخبرنا عن مجتمعك أو فكرتك...',
    'contact.sent': 'تم فتح تطبيق البريد الإلكتروني برسالة جاهزة للإرسال.',

    'footer.tag': 'حياة أذكى، مستقبل مستدام.',
    'footer.desc': 'منصة إنترنت أشياء وذكاء اصطناعي لبناء مجتمعات أذكى وأكثر استدامة.',
    'footer.explore': 'استكشف', 'footer.connect': 'تواصل', 'footer.rights': 'جميع الحقوق محفوظة.', 'footer.made': 'مصمم للمجتمعات، ومبني على ذكاء متصل.'
  }
};

const SYSTEM_ORDER = ['home', 'irrigation', 'parking', 'waste', 'lighting', 'surveillance', 'traffic'];
const SYSTEM_ICONS = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M9.5 20v-6h5v6"/></svg>',
  irrigation: '<svg viewBox="0 0 24 24"><path d="M12 3c3.2 4 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.8-7 6-11Z"/></svg>',
  parking: '<svg viewBox="0 0 24 24"><path d="M5 17H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-4h10l2 4h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/><path d="M9 17.5h6"/></svg>',
  waste: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V5h6v2M7 7l1 12h8l1-12"/></svg>',
  lighting: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg>',
  surveillance: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="14" height="11" rx="2"/><circle cx="10" cy="12.5" r="3"/><path d="M17 10.5 21 8v9l-4-2.5"/></svg>',
  traffic: '<svg viewBox="0 0 24 24"><rect x="8" y="3" width="8" height="14" rx="3"/><circle cx="12" cy="6.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="13.5" r="1.2" fill="currentColor" stroke="none"/><path d="M12 17v4"/></svg>'
};

let lang = localStorage.getItem('oasis-lang') || 'en';
let currentSystem = 'home';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const t = (k) => (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'أوسيس — حياة أذكى، مستقبل مستدام' : 'OASIS — Smarter Living, Sustainable Future';
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = lang === 'ar'
    ? 'أوسيس منصة قرية ذكية مدعومة بإنترنت الأشياء والذكاء الاصطناعي. سبعة أنظمة متصلة لحياة أذكى ومستقبل مستدام.'
    : 'OASIS is an IoT and AI-powered smart village platform. Seven connected systems for smarter living and a sustainable future.';

  $$('[data-i18n]').forEach(el => {
    const val = t(el.dataset.i18n);
    if (typeof val === 'string' && val.includes('<')) el.innerHTML = val;
    else el.textContent = val;
  });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('option[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });

  const toggle = $('#langToggle');
  toggle.textContent = lang === 'ar' ? 'EN' : 'AR';
  toggle.setAttribute('aria-label', lang === 'ar' ? t('misc.switchEn') : t('misc.switchAr'));
  $('#hubPrev').setAttribute('aria-label', lang === 'ar' ? 'النظام السابق' : 'Previous system');
  $('#hubNext').setAttribute('aria-label', lang === 'ar' ? 'النظام التالي' : 'Next system');
  updateHub(currentSystem, false);
  updateHowStep(howStep, false);
  updateNavIndicator();
}

/* HUB */
function updateHub(id, announce = true) {
  currentSystem = id;
  const idx = SYSTEM_ORDER.indexOf(id);
  $$('.hub-node').forEach(btn => {
    const active = btn.dataset.system === id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  $$('.hub-dots button').forEach((b, i) => b.classList.toggle('active', i === idx));
  $('#detailIcon').innerHTML = SYSTEM_ICONS[id] || '';
  $('#detailTitle').textContent = t(`sys.${id}.name`);
  $('#detailDesc').textContent = t(`sys.${id}.desc`);
  $('#detailIndex').textContent = `${String(idx + 1).padStart(2, '0')} / 07`;
  const feats = t(`sys.${id}.feat`);
  const featWrap = $('#detailFeatures');
  featWrap.innerHTML = '';
  (Array.isArray(feats) ? feats : []).forEach(f => {
    const s = document.createElement('span');
    s.className = 'feature-tag';
    s.textContent = f;
    featWrap.appendChild(s);
  });
  const meter = $('#detailMeter');
  meter.style.width = '0%';
  requestAnimationFrame(() => { meter.style.width = `${Math.round(((idx + 1) / 7) * 100)}%`; });

  // highlight hero scene node
  $$('.scene-node').forEach(n => n.classList.toggle('active', n.dataset.node === id));
}

function initHub() {
  const dotsWrap = $('#hubDots');
  SYSTEM_ORDER.forEach((id, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', t(`sys.${id}.name`));
    b.addEventListener('click', () => updateHub(id));
    dotsWrap.appendChild(b);
  });
  $$('.hub-node').forEach(btn => {
    btn.addEventListener('click', () => updateHub(btn.dataset.system));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); updateHub(btn.dataset.system); }
    });
  });
  $('#hubPrev').addEventListener('click', () => {
    const i = SYSTEM_ORDER.indexOf(currentSystem);
    updateHub(SYSTEM_ORDER[(i - 1 + SYSTEM_ORDER.length) % SYSTEM_ORDER.length]);
  });
  $('#hubNext').addEventListener('click', () => {
    const i = SYSTEM_ORDER.indexOf(currentSystem);
    updateHub(SYSTEM_ORDER[(i + 1) % SYSTEM_ORDER.length]);
  });
}


/* Reveal */
function initReveal() {
  const items = $$('.reveal');
  const show = (el) => el.classList.add('visible');
  if (!('IntersectionObserver' in window)) { items.forEach(show); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) show(el);
    else io.observe(el);
  });
}

/* Counters & rings */
function animateCount(el) {
  const target = +el.dataset.count || 0;
  const suffix = el.dataset.suffix || '';
  const dur = 1400;
  const start = performance.now();
  const from = 0;
  function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (target - from) * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function initCounters() {
  const counters = $$('[data-count]');
  const rings = $$('.ring-fill');
  const ringMap = { ring1: 40, ring2: 85, ring3: 100 }; // percent of circle
  const circumference = 2 * Math.PI * 52;
  rings.forEach(r => { r.style.strokeDasharray = circumference; r.style.strokeDashoffset = circumference; });

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCount);
    rings.forEach(r => { const pct = ringMap[r.id] || 70; r.style.strokeDashoffset = circumference - (pct / 100) * circumference; });
    return;
  }
  const seen = new WeakSet();
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting || seen.has(e.target)) return;
      seen.add(e.target);
      if (e.target.hasAttribute('data-count')) animateCount(e.target);
      if (e.target.classList.contains('ring-fill')) {
        const pct = ringMap[e.target.id] || 70;
        e.target.style.strokeDashoffset = circumference - (pct / 100) * circumference;
      }
      io.unobserve(e.target);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => io.observe(c));
  rings.forEach(r => io.observe(r));
}

/* Scroll progress & header */
function initScroll() {
  const bar = $('#scrollProgress');
  const header = $('#siteHeader');
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = p + '%';
    header.classList.toggle('scrolled', h.scrollTop > 20);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Nav indicator & scrollspy */
function updateNavIndicator() {
  const indicator = $('#navIndicator');
  const active = $('.nav-links a.active') || $('.nav-links a');
  if (!active || window.innerWidth <= 920) { indicator.style.opacity = '0'; return; }
  const parentRect = $('#navLinks').getBoundingClientRect();
  const rect = active.getBoundingClientRect();
  const isRtl = document.documentElement.dir === 'rtl';
  const left = rect.left - parentRect.left;
  indicator.style.width = rect.width + 'px';
  indicator.style.transform = `translateX(${left}px)`;
  indicator.style.opacity = '1';
}
function initNav() {
  const links = $$('.nav-links a[data-nav]');
  const sections = $$('section[data-section]');
  const setActive = (id) => {
    links.forEach(a => a.classList.toggle('active', a.dataset.nav === id));
    updateNavIndicator();
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.dataset.section); });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    sections.forEach(s => io.observe(s));
  }
  links.forEach(a => a.addEventListener('click', () => {
    $('#navLinks').classList.remove('open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  }));
  window.addEventListener('resize', updateNavIndicator);
}

/* Mobile menu */
function initMenu() {
  const toggle = $('#menuToggle');
  const nav = $('#navLinks');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('open')) return;
    if (nav.contains(e.target) || toggle.contains(e.target)) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
}


/* Hero particles */
function initParticles() {
  const c = $('#heroParticles');
  if (!c) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = c.getContext('2d');
  let w, h, pts, raf;
  function resize() {
    const r = c.parentElement.getBoundingClientRect();
    w = c.width = r.width; h = c.height = r.height;
    const count = Math.min(60, Math.floor((w * h) / 18000));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.5 + 0.15
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(94,234,212,${p.a})`; ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = dx * dx + dy * dy;
        if (d < 12000) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(94,234,212,${0.08 * (1 - d / 12000)})`; ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  }
  resize();
  if (!reduce) draw();
  else { draw(); cancelAnimationFrame(raf); }
  window.addEventListener('resize', () => { resize(); if (reduce) { cancelAnimationFrame(raf); draw(); cancelAnimationFrame(raf); } });
}

/* Scene tooltip & parallax */
function initScene() {
  const scene = $('#villageScene');
  const tooltip = $('#sceneTooltip');
  const shell = $('#sceneShell');
  if (!scene) return;
  const labels = { home: 'sys.home.name', irrigation: 'sys.irrigation.name', parking: 'sys.parking.name', waste: 'sys.waste.name', lighting: 'sys.lighting.name', surveillance: 'sys.surveillance.name', traffic: 'sys.traffic.name' };
  $$('.scene-node').forEach(node => {
    const id = node.dataset.node;
    node.addEventListener('mouseenter', (e) => { tooltip.textContent = t(labels[id] || id); tooltip.classList.add('show'); });
    node.addEventListener('mousemove', (e) => {
      const r = scene.getBoundingClientRect();
      tooltip.style.left = (e.clientX - r.left + 12) + 'px';
      tooltip.style.top = (e.clientY - r.top - 10) + 'px';
    });
    node.addEventListener('mouseleave', () => tooltip.classList.remove('show'));
    node.addEventListener('click', () => {
      updateHub(id);
      document.getElementById('solutions').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && shell) {
    const hero = $('.hero');
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      shell.style.transform = `perspective(1200px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    hero.addEventListener('mouseleave', () => { shell.style.transform = ''; });
  }
}

/* Contact form */
function initForm() {
  const form = $('#contactForm');
  const note = $('#formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name') || '';
    const email = fd.get('email') || '';
    const interest = form.querySelector('#interest').selectedOptions[0]?.textContent || fd.get('interest') || '';
    const message = fd.get('message') || '';
    const subject = encodeURIComponent(`OASIS website inquiry — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\n${message}`);
    window.location.href = `mailto:info@oasiscleantech.com?subject=${subject}&body=${body}`;
    note.textContent = t('contact.sent');
    note.classList.add('success');
  });
}

/* How It Works */
let howStep = 0;
let howTimer = null;
function updateHowStep(idx, manual = false) {
  howStep = idx;
  const steps = $$('.how-step');
  steps.forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  const panel = $('#howPanel');
  if (panel) panel.setAttribute('aria-labelledby', `howTab${idx}`);
  const n = idx + 1;
  $('#howDetailTitle').textContent = t(`how.s${n}t`);
  $('#howDetailDesc').textContent = t(`how.s${n}d`);
  const tags = t(`how.s${n}tags`);
  const tagsWrap = $('#howDetailTags');
  tagsWrap.innerHTML = '';
  (Array.isArray(tags) ? tags : []).forEach(tag => {
    const sEl = document.createElement('span');
    sEl.className = 'feature-tag';
    sEl.textContent = tag;
    tagsWrap.appendChild(sEl);
  });
  const note = t(`how.s${n}note`);
  const noteEl = $('#howDetailNote');
  noteEl.textContent = (note && note !== `how.s${n}note`) ? note : '';
  noteEl.style.display = noteEl.textContent ? 'block' : 'none';
  $$('.how-stage').forEach(g => g.classList.toggle('active', +g.dataset.stage === idx));
  $$('.how-packets .pkt').forEach(p => p.style.opacity = '0.15');
  $$('.how-packets .pkt' + n).forEach(p => p.style.opacity = '1');
  const bar = $('#howProgressBar');
  if (bar) bar.style.width = ((n / 5) * 100) + '%';
  if (manual) resetHowAutoplay();
}
function resetHowAutoplay() {
  clearInterval(howTimer);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  howTimer = setInterval(() => { updateHowStep((howStep + 1) % 5); }, 4200);
}
function initHow() {
  $$('.how-step').forEach(btn => {
    btn.addEventListener('click', () => updateHowStep(+btn.dataset.step, true));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); updateHowStep(+btn.dataset.step, true); }
    });
  });
  const wrap = $('.how-layout');
  if (wrap) {
    wrap.addEventListener('mouseenter', () => clearInterval(howTimer));
    wrap.addEventListener('mouseleave', resetHowAutoplay);
    wrap.addEventListener('focusin', () => clearInterval(howTimer));
    wrap.addEventListener('focusout', resetHowAutoplay);
  }
  updateHowStep(0, false);
  // start autoplay when visible
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) resetHowAutoplay(); else clearInterval(howTimer); });
    }, { threshold: 0.2 });
    const sec = $('#how-it-works');
    if (sec) io.observe(sec);
  } else { resetHowAutoplay(); }
}

/* Init */
document.addEventListener('DOMContentLoaded', () => {
  initHub();
  initHow();
  applyLang();
  $('#langToggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'ar' : 'en';
    localStorage.setItem('oasis-lang', lang);
    applyLang();
  });
  initReveal();
  initCounters();
  initScroll();
  initNav();
  initMenu();
  initParticles();
  initScene();
  initForm();
  // sync counters when they become visible - already handled, but ensure hub initial meter
  updateHub('home', false);
  updateHowStep(0, false);
});
