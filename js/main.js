document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    
    // Sticky Nav on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Hamburger Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Language Selector Toggle
    const langSelector = document.getElementById('lang-selector');
    const langCurrent = langSelector.querySelector('.lang-current');
    const langOptions = langSelector.querySelectorAll('.lang-option');

    // Translation Dictionary
    const translations = {
        en: {
            home: "Home",
            gallery: "Product Gallery",
            about: "About Us",
            promotions: "Sales & Promotions",
            contact: "Contact Us",
            consultation: "Request Consultation",
            heroTitle: "We bring the showroom to your home",
            heroSubtitle: "Experience the ultimate convenience with our mobile showroom. Premium window treatments curated specifically for your space.",
            requestBtn: "Request a Consultation",
            galleryTitle: "Our Products",
            gallerySubtitle: "Exceptional quality and style for every window.",
            shutters: "Plantation Shutters",
            shades: "Custom Shades",
            blinds: "Premium Blinds",
            drapes: "Custom Drapes",
            learnMore: "Learn More",
            aboutTitle: "Who We Are",
            aboutP1: "Palm Beach Shutters and Shades is a family-owned business dedicated to providing the finest window treatments in South Florida. With over 20 years of experience, we pride ourselves on our craftsmanship and personalized service.",
            aboutP2: "We understand that your home is your sanctuary. That's why we bring our entire showroom to you, allowing you to see fabrics and materials in your own light and space.",
            contactTitle: "Get in Touch",
            nameAttr: "Name",
            phoneAttr: "Phone",
            emailAttr: "Email",
            subjectAttr: "Subject",
            messageAttr: "Message",
            send: "Send Message",
            footerSitemap: "Sitemap",
            footerLocations: "Locations",
            footerText: "Bringing top quality products, service and installation to your home.",
            statHours: "Hours Service Turnaround",
            statProjects: "Active Projects",
            promoTitle: "Exclusive Offers",
            promoSubtitle: "Save on premium window treatments with our seasonal promotions.",
            pricingTitle: "Limited Time Pricing",
            pricingSubtitle: "Ready for a quote? Fill out the form below and our specialists will contact you with custom pricing.",
            zipAttr: "Zip Code",
            windowsAttr: "Number of Windows",
            interestAttr: "Product of Interest",
            motorized: "Motorized?",
            yes: "Yes",
            no: "No",
            getPricing: "Get Pricing",
            promoHeroTitle: "Exclusive Sales & Promotions",
            promoHeroSubtitle: "Modern luxury at unbeatable value. Claim your savings today.",
            promoSectionTitle: "Current Specials",
            promoTag1: "From $90", promoTag2: "From $220", promoTag3: "From $375", promoTag4: "From $375",
            promoName1: "Cordless Faux Wood Blinds",
            promoName2: "Zebra & Banded Shades",
            promoName3: "Plantation Shutters",
            promoName4: "Roman & Honeycomb Shades",
            promoDesc1: "Timeless classic style with modern cordless safety. Includes professional measurement and installation.",
            promoDesc2: "Dual-layered beauty for perfect light control and privacy. Elegant modern patterns available.",
            promoDesc3: "Premium hardwood or durable composite shutters. Add lasting architectural value to your home.",
            promoDesc4: "Luxurious fabric textures and energy-efficient designs. Tailored specifically for your windows.",
            checkPricing: "Check Pricing",
            expectTitle: "What To Expect From Us",
            expectP1: "We bring the showroom directly to your home, offering a wide variety of quality products from custom-cut roller, solar, banded, and roman shades to plantation shutters and beautiful drapes.",
            expectP2: "Speak directly with the owner and expert installers. We stand behind all our work and ensure your complete satisfaction.",
            callToday: "Call Today",
            serving: "Serving all of South Florida and the Treasure Coast.",
            fullName: "Full Name *",
            zipCode: "Zip Code *",
            numWindows: "Number of Windows *",
            selectQty: "Select quantity",
            phone: "Phone *",
            email: "Email *",
            shadesTitle: "Custom Shades",
            shadesSubtitle: "Elegance meets functionality with our premium shade collections.",
            shadesDetailTitle: "Premium Custom Shades",
            shadesDetailP: "Our custom shades are designed to provide the perfect balance of light control, privacy, and style. Whether you are looking for modern roller shades, textured Roman shades, or energy-efficient cellular shades, we have the ideal solution for every room in your home.",
            blindsTitle: "Custom Blinds",
            blindsSubtitle: "Sophisticated window treatments for the modern home.",
            blindsDetailTitle: "Premium Custom Blinds",
            blindsDetailP: "Our blinds collection offers superior durability and style. From the warm look of real wood to the practicality of faux wood, we provide treatments that are as beautiful as they are functional.",
            shuttersTitle: "Custom Shutters",
            shuttersSubtitle: "Add permanent value and timeless beauty to your home.",
            shuttersDetailTitle: "Premium Plantation Shutters",
            shuttersDetailP: "Plantation shutters are a classic investment that enhances your home's architectural beauty. Available in premium hardwood or moisture-resistant composite, they provide unmatched light control and insulation.",
            drapesTitle: "Custom Drapes",
            drapesSubtitle: "Luxurious fabrics tailored specifically for your windows.",
            drapesDetailTitle: "Bespoke Custom Drapes",
            drapesDetailP: "Drapes add a layer of luxury and softness to any space. Our custom drapery service includes professional measurement and a vast selection of premium fabrics to match your unique vision.",
            shadesList1: "Roller Shades: Clean, modern lines with hundreds of fabric choices.",
            shadesList2: "Solar Shades: Protect your interiors from UV rays while maintaining your view.",
            shadesList3: "Banded Shades: Combine the benefits of a blind and a shade in one elegant design.",
            shadesList4: "Roman Shades: Timeless elegance with soft, folded fabrics.",
            blindsList1: "Wood Blinds: Crafted from premium hardwoods for a rich, natural look.",
            blindsList2: "Faux Wood Blinds: Perfect for high-humidity areas like bathrooms and kitchens.",
            blindsList3: "Aluminum Blinds: Sleek and durable, ideal for a modern or industrial aesthetic.",
            blindsList4: "Vertical Blinds: Great for large windows and sliding glass doors.",
            shuttersList1: "Hardwood Shutters: Classic beauty with limitless stain and paint options.",
            shuttersList2: "Composite Shutters: The look of wood with superior durability in moisture-prone areas.",
            shuttersList3: "Custom Shapes: We can fit shutters to arches, circles, and other unique window shapes.",
            shuttersList4: "Energy Efficiency: Shutters provide an extra layer of insulation for your home.",
            drapesList1: "Drapery Panels: Classic styles including pinch pleat, grommet, and ripple fold.",
            drapesList2: "Sheer Curtains: Add soft, diffused light and privacy to your living areas.",
            drapesList3: "Blackout Drapes: Perfect for bedrooms and media rooms to block out all external light.",
            drapesList4: "Hardware & Accessories: Complete the look with custom rods, finials, and tiebacks.",
            getQuote: "Get a Free Quote"
        },
        ar: {
            home: "الرئيسية",
            gallery: "معرض المنتجات",
            about: "من نحن",
            promotions: "العروض والخصومات",
            contact: "اتصل بنا",
            consultation: "طلب استشارة",
            heroTitle: "نأتي بصالة العرض إلى منزلك",
            heroSubtitle: "استمتع براحة تامة مع صالة عرضنا المتنقلة. ستائر فاخرة مصممة خصيصاً لمساحتك.",
            requestBtn: "طلب استشارة",
            galleryTitle: "منتجاتنا",
            gallerySubtitle: "جودة استثنائية وأناقة لكل نافذة.",
            shutters: "شيش حصيرة خشبي",
            shades: "ستائر مخصصة",
            blinds: "ستائر معدنية فاخرة",
            drapes: "ستائر قماشية",
            learnMore: "اقرأ المزيد",
            aboutTitle: "من نحن",
            aboutP1: "بالم بيتش للستائر هو عمل عائلي مخصص لتقديم أرقى أنواع ستائر النوافذ في جنوب فلوريدا. مع أكثر من 20 عاماً من الخبرة، نفخر بحرفيتنا وخدمتنا الشخصية.",
            aboutP2: "نحن ندرك أن منزلك هو ملاذك. لهذا السبب نأتي بصالة عرضنا بالكامل إليك، مما يتيح لك رؤية الأقمشة والمواد في إضاءة ومساحة منزلك الخاصة.",
            contactTitle: "تواصل معنا",
            nameAttr: "الاسم",
            phoneAttr: "الهاتف",
            emailAttr: "البريد الإلكتروني",
            subjectAttr: "الموضوع",
            messageAttr: "الرسالة",
            send: "إرسال الرسالة",
            footerSitemap: "خريطة الموقع",
            footerLocations: "المواقع",
            footerText: "تقديم منتجات وخدمات وتركيبات عالية الجودة لمنزلك.",
            statHours: "ساعة وقت الخدمة",
            statProjects: "مشروع نشط",
            promoTitle: "عروض حصرية",
            promoSubtitle: "وفر في ستائر النوافذ الفاخرة مع عروضنا الموسمية.",
            pricingTitle: "أسعار لفترة محدودة",
            pricingSubtitle: "جاهز للحصول على عرض سعر؟ املأ النموذج أدناه وسيتواصل معك مختصونا بأسعار مخصصة.",
            zipAttr: "الرمز البريدي",
            windowsAttr: "عدد النوافذ",
            interestAttr: "المنتج المطلوب",
            motorized: "هل تريدها بمحرك؟",
            yes: "نعم",
            no: "لا",
            getPricing: "احصل على السعر",
            promoHeroTitle: "عروض وتصفيات حصرية",
            promoHeroSubtitle: "فخامة عصرية بقيمة لا تضاهى. احصل على توفيرك اليوم.",
            promoSectionTitle: "العروض الحالية",
            promoTag1: "من 90$", promoTag2: "من 220$", promoTag3: "من 375$", promoTag4: "من 375$",
            promoName1: "ستائر خشبية صناعية لاسلكية",
            promoName2: "ستائر زيبرا ومخططة",
            promoName3: "شيش حصيرة بلانتيشن",
            promoName4: "ستائر رومان وهانيكوم",
            promoDesc1: "طراز كلاسيكي خالد مع أمان لاسلكي حديث. يشمل القياس والتركيب الاحترافي.",
            promoDesc2: "جمال مزدوج الطبقات للتحكم المثالي في الضوء والخصوصية. متوفرة بأنماط حديثة وأنيقة.",
            promoDesc3: "شيش من الخشب الصلب الفاخر أو المركب المتين. أضف قيمة معمارية دائمة لمنزلك.",
            promoDesc4: "أنسجة قماشية فاخرة وتصاميم موفرة للطاقة. مصممة خصيصاً لنوافذك.",
            checkPricing: "تحقق من السعر",
            expectTitle: "ماذا تتوقع منا",
            expectP1: "نحضر صالة العرض مباشرة إلى منزلك، ونقدم مجموعة واسعة من المنتجات عالية الجودة من الستائر الدوارة والشمسية والمخططة والرومانية إلى شيش بلانتيشن والستائر القماشية الجميلة.",
            expectP2: "تحدث مباشرة مع المالك والمثبتين الخبراء. نحن ندعم جميع أعمالنا ونضمن رضاك التام.",
            callToday: "اتصل اليوم",
            serving: "نخدم جميع مناطق جنوب فلوريدا وساحل تريجر.",
            fullName: "الاسم الكامل *",
            zipCode: "الرمز البريدي *",
            numWindows: "عدد النوافذ *",
            selectQty: "اختر الكمية",
            phone: "الهاتف *",
            email: "البريد الإلكتروني *",
            shadesTitle: "ستائر مخصصة",
            shadesSubtitle: "الأناقة تلتقي مع الوظيفة مع مجموعات الستائر الفاخرة لدينا.",
            shadesDetailTitle: "ستائر مخصصة ممتازة",
            shadesDetailP: "تم تصميم ستائرنا المخصصة لتوفير التوازن المثالي بين التحكم في الضوء والخصوصية والأسلوب. سواء كنت تبحث عن ستائر دوارة حديثة، أو ستائر رومانية محكمة، أو ستائر خلوية موفرة للطاقة، فلدينا الحل الأمثل لكل غرفة في منزلك.",
            blindsTitle: "ستائر معدنية وخشبية مخصصة",
            blindsSubtitle: "تجهيزات نوافذ متطورة للمنزل الحديث.",
            blindsDetailTitle: "ستائر ممتازة مخصصة",
            blindsDetailP: "توفر مجموعة الستائر لدينا متانة وأسلوباً فائقين. من المظهر الدافئ للخشب الحقيقي إلى العملية للخشب الصناعي، نقدم تجهيزات جميلة وعملية في آن واحد.",
            shuttersTitle: "شيش حصيرة مخصص",
            shuttersSubtitle: "أضف قيمة دائمة وجمالاً خالداً لمنزلك.",
            shuttersDetailTitle: "شيش بلانتيشن ممتاز",
            shuttersDetailP: "شيش بلانتيشن هو استثمار كلاسيكي يعزز الجمال المعماري لمنزلك. متوفر في الخشب الصلب الفاخر أو المركب المقاوم للرطوبة، مما يوفر تحكماً لا مثيل له في الضوء والعزل.",
            drapesTitle: "ستائر قماشية مخصصة",
            drapesSubtitle: "أقمشة فاخرة مصممة خصيصاً لنوافذك.",
            drapesDetailTitle: "ستائر قماشية مخصصة حسب الطلب",
            drapesDetailP: "تضيف الستائر القماشية طبقة من الفخامة والنعومة إلى أي مساحة. تشمل خدمة الستائر المخصصة لدينا قياساً احترافياً وتشكيلة واسعة من الأقمشة الفاخرة لتناسب رؤيتك الفريدة.",
            shadesList1: "ستائر الرول: خطوط نظيفة وحديثة مع مئات من خيارات الأقمشة.",
            shadesList2: "الستائر الشمسية: احمِ داخلك من الأشعة فوق البنفسجية مع الحفاظ على الرؤية.",
            shadesList3: "الستائر المخططة: تجمع بين مزايا الساتر والستارة في تصميم واحد أنيق.",
            shadesList4: "الستائر الرومانية: أناقة خالدة مع أقمشة ناعمة ومطوية.",
            blindsList1: "ستائر خشبية: مصنوعة من خشب صلب فاخر لمظهر طبيعي غني.",
            blindsList2: "ستائر خشب صناعي: مثالية للمناطق عالية الرطوبة مثل الحمامات والمطابخ.",
            blindsList3: "ستائر ألمنيوم: أنيقة ومتينة، مثالية للمظاهر الحديثة أو الصناعية.",
            blindsList4: "ستائر رأسية: رائعة للنوافذ الكبيرة والأبواب الزجاجية المنزلقة.",
            shuttersList1: "شيش خشب صلب: جمال كلاسيكي مع خيارات لا حدود لها من الألوان والدهانات.",
            shuttersList2: "شيش مركب: مظهر الخشب مع متانة فائقة في المناطق المعرضة للرطوبة.",
            shuttersList3: "أشكال مخصصة: يمكننا تركيب الشيش على الأقواس والدوائر والأشكال الفريدة للنوافذ.",
            shuttersList4: "كفاءة الطاقة: يوفر الشيش طبقة إضافية من العزل لمنزلك.",
            drapesList1: "لوحات الستائر: أنماط كلاسيكية تشمل الطيات والتشكيلات المتنوعة.",
            drapesList2: "ستائر شفافة: تضيف ضوءاً ناعماً وخصوصية لمناطق المعيشة الخاصة بك.",
            drapesList3: "ستائر التعتيم (Blackout): مثالية لغرف النوم وغرف المعيشة لحجب الضوء الخارجي تماماً.",
            drapesList4: "الأجهزة والإكسسوارات: أكمل المظهر مع القضبان والتيجان المخصصة.",
            getQuote: "احصل على عرض سعر مجاني"
        },
        zh: {
            home: "首页",
            gallery: "产品展厅",
            about: "关于我们",
            promotions: "销售与促销",
            contact: "联系我们",
            consultation: "预约咨询",
            heroTitle: "我们将展厅带到您的家中",
            heroSubtitle: "通过我们的移动展厅体验极致便利。为您量身定制的高级窗饰。",
            requestBtn: "预约咨询",
            galleryTitle: "我们的产品",
            gallerySubtitle: "为每扇窗户提供卓越的品质和风格。",
            shutters: "木质百叶窗",
            shades: "定制遮阳帘",
            blinds: "高级百百叶帘",
            drapes: "定制布艺帘",
            learnMore: "了解更多",
            aboutTitle: "我们是谁",
            aboutP1: "Palm Beach Shutters and Shades 是一家家族经营的企业，致力于在南佛罗里达州提供最优质的窗饰。拥有20多年的经验，我们为我们的工艺和个性化服务感到自豪。",
            aboutP2: "我们明白家是您的避风港。这就是为什么我们将整个展厅带到您面前，让您在自己的光线和空间中看到面料和材料。",
            contactTitle: "联系我们",
            nameAttr: "姓名",
            phoneAttr: "电话",
            emailAttr: "电子邮件",
            subjectAttr: "主题",
            messageAttr: "信息",
            send: "发送信息",
            footerSitemap: "网站地图",
            footerLocations: "地址",
            footerText: "为您的家提供高品质的产品、服务和安装。",
            statHours: "小时服务周期",
            statProjects: "活跃项目",
            promoTitle: "独家优惠",
            promoSubtitle: "通过我们的季节性促销活动节省高级窗饰费用。",
            pricingTitle: "限时定价",
            pricingSubtitle: "准备好报价了吗？填写下面的表格，我们的专家将为您提供定制报价。",
            zipAttr: "邮政编码",
            windowsAttr: "窗户数量",
            interestAttr: "感兴趣的产品",
            motorized: "是否电动？",
            yes: "是",
            no: "否",
            getPricing: "获取价格",
            promoHeroTitle: "独家促销与优惠",
            promoHeroSubtitle: "无与伦比的现代奢华价值。立即领取您的优惠。",
            promoSectionTitle: "当前特惠",
            promoTag1: "$90起", promoTag2: "$220起", promoTag3: "$375起", promoTag4: "$375起",
            promoName1: "无线仿真木百叶窗",
            promoName2: "斑马帘与条纹帘",
            promoName3: "透气窗",
            promoName4: "罗马帘与蜂巢帘",
            promoDesc1: "永恒的经典风格与现代无线安全。包括专业测量和安装。",
            promoDesc2: "双层美感，提供完美的光线控制和隐私。可选优雅的现代图案。",
            promoDesc3: "优质实木或耐用复合透气窗。为您的家增添持久的建筑价值。",
            promoDesc4: "奢华的面料质感和节能设计。专为您的窗户量身定制。",
            checkPricing: "查看价格",
            expectTitle: "我们的服务承诺",
            expectP1: "我们将展示厅直接带到您家，提供各种优质产品，从定制切割的卷帘、遮阳帘、条纹帘和罗马帘，到透气窗和美丽的窗帘。",
            expectP2: "直接与业主和专家安装人员对话。我们支持所有的工作并确保您的完全满意。",
            callToday: "立即致电",
            serving: "服务于南佛罗里达州及宝藏海岸地区。",
            fullName: "全名 *",
            zipCode: "邮政编码 *",
            numWindows: "窗户数量 *",
            selectQty: "选择数量",
            phone: "电话 *",
            email: "电子邮件 *",
            shadesTitle: "定制遮阳帘",
            shadesSubtitle: "我们的优质遮阳帘系列完美融合了优雅与功能。",
            shadesDetailTitle: "高级定制遮阳帘",
            shadesDetailP: "我们的定制遮阳帘旨在提供光线控制、隐私和风格的完美平衡。无论您是在寻找现代卷帘、有质感的罗马帘还是节能蜂巢帘，我们都能为您家中的每个房间提供理想的解决方案。",
            shadesList1: "卷帘：简洁现代的线条，数百种面料选择。",
            shadesList2: "透景帘：保护您的内饰免受紫外线伤害，同时保持视野。",
            shadesList3: "斑马帘：在一种优雅的设计中结合了百叶窗和遮阳帘的优点。",
            shadesList4: "罗马帘：柔软折叠面料的永恒优雅。",
            blindsTitle: "定制百叶窗",
            blindsSubtitle: "适用于现代家庭的多功能且耐用的窗饰。",
            blindsDetailTitle: "高级定制百叶窗",
            blindsDetailP: "百叶窗提供卓越的光线控制和耐用性。我们提供广泛的材料和装饰，以补充任何室内设计，从实木的自然温馨到仿真木的防潮性。",
            blindsList1: "木百叶窗：由优质硬木制成，呈现浓郁自然的外观。",
            blindsList2: "仿真木百叶窗：非常适合浴室和厨房等高湿度区域。",
            blindsList3: "铝百叶窗：时尚耐用，是现代或工业审美的理想选择。",
            blindsList4: "垂直百叶窗：非常适合大窗户和滑动玻璃门。",
            shuttersTitle: "定制透气窗",
            shuttersSubtitle: "为您的家增添永久价值和永恒美感。",
            shuttersDetailTitle: "高级透气窗",
            shuttersDetailP: "透气窗不仅仅是窗饰；它们是提升您家建筑美感的建筑投资。我们专注于由实木或耐用复合材料制成的高品质透气窗。",
            shuttersList1: "硬木透气窗：具有无限染色和油漆选项的经典之美。",
            shuttersList2: "复合透气窗：具有卓越耐用性的木质外观，适用于潮湿区域。",
            shuttersList3: "定制形状：我们可以将透气窗安装在拱形、圆形和其他独特的窗户形状上。",
            shuttersList4: "节能性：透气窗为您的家提供额外的一层绝缘。",
            drapesTitle: "定制窗帘",
            drapesSubtitle: "专为您的窗户量身定制的奢华面料。",
            drapesDetailTitle: "定制布艺窗帘",
            drapesDetailP: "窗帘为任何空间增添了一层精致和温馨。我们的定制窗帘服务包括专业测量和大量的优质面料选择，以匹配您的独特视觉。",
            drapesList1: "窗帘板：经典款式，包括褶皱、金属环和波纹褶皱。",
            drapesList2: "薄纱帘：为您的起居室增加柔和的漫射光和隐私。",
            drapesList3: "遮光帘：非常适合卧室和影音室，完全阻挡外界光线。",
            drapesList4: "五金与配件：配有定制杆、装饰头和绑带来完善外观。",
            getQuote: "获取免费报价"
        },
        fr: {
            home: "Accueil",
            gallery: "Galerie de produits",
            about: "À propos",
            promotions: "Ventes & Promotions",
            contact: "Contactez-nous",
            consultation: "Demander une consultation",
            heroTitle: "Nous apportons le showroom chez vous",
            heroSubtitle: "Vivez le confort ultime avec notre showroom mobile. Habillages de fenêtres premium conçus spécifiquement pour votre espace.",
            requestBtn: "Demander une consultation",
            galleryTitle: "Nos Produits",
            gallerySubtitle: "Qualité et style exceptionnels pour chaque fenêtre.",
            shutters: "Volets de plantation",
            shades: "Stores sur mesure",
            blinds: "Stores premium",
            drapes: "Rideaux personnalisés",
            learnMore: "En savoir plus",
            aboutTitle: "Qui sommes-nous",
            aboutP1: "Palm Beach Shutters and Shades est une entreprise familiale dédiée à fournir les meilleurs habillages de fenêtres du sud de la Floride. Avec plus de 20 ans d'expérience, nous sommes fiers de notre savoir-faire et de notre service personnalisé.",
            aboutP2: "Nous comprenons que votre maison est votre sanctuaire. C'est pourquoi nous vous apportons tout notre showroom, vous permettant de voir les tissus et les matériaux dans votre propre lumière et espace.",
            contactTitle: "Contactez-nous",
            nameAttr: "Nom",
            phoneAttr: "Téléphone",
            emailAttr: "E-mail",
            subjectAttr: "Sujet",
            messageAttr: "Message",
            send: "Envoyer le message",
            footerSitemap: "Plan du site",
            footerLocations: "Emplacements",
            footerText: "Apporter des produits, des services et une installation de qualité supérieure à votre domicile.",
            statHours: "Heures délai de service",
            statProjects: "Projets actifs",
            promoTitle: "Offres exclusives",
            promoSubtitle: "Économisez sur les habillages de fenêtres premium avec nos promotions saisonnières.",
            pricingTitle: "Tarifs pour une durée limitée",
            pricingSubtitle: "Prêt pour un devis ? Remplissez le formulaire ci-dessous et nos spécialistes vous contacteront avec des tarifs personnalisés.",
            zipAttr: "Code postal",
            windowsAttr: "Nombre de fenêtres",
            interestAttr: "Produit d'intérêt",
            motorized: "Motorisé ?",
            yes: "Oui",
            no: "Non",
            getPricing: "Obtenir les tarifs",
            promoHeroTitle: "Ventes et promotions exclusives",
            promoHeroSubtitle: "Le luxe moderne à une valeur imbattable. Réclamez vos économies dès aujourd'hui.",
            promoSectionTitle: "Spéciaux actuels",
            promoTag1: "À partir de 90$", promoTag2: "À partir de 220$", promoTag3: "À partir de 375$", promoTag4: "À partir de 375$",
            promoName1: "Stores en faux bois sans cordon",
            promoName2: "Stores Zebra et à bandes",
            promoName3: "Volets de plantation",
            promoName4: "Stores Romains et en nid d'abeille",
            promoDesc1: "Un style classique intemporel avec une sécurité sans cordon moderne. Comprend la mesure et l'installation professionnelles.",
            promoDesc2: "Une beauté à double couche pour un contrôle parfait de la lumière et de l'intimité. Motifs modernes et élégants disponibles.",
            promoDesc3: "Volets en bois dur de qualité supérieure ou en composite durable. Ajoutez une valeur architecturale durable à votre maison.",
            promoDesc4: "Textures de tissus luxueuses et designs économes en énergie. Adaptés spécifiquement à vos fenêtres.",
            checkPricing: "Vérifier les tarifs",
            expectTitle: "Ce que vous pouvez attendre de nous",
            expectP1: "Nous apportons le showroom directement chez vous, offrant une grande variété de produits de qualité, des stores à rouleau, solaires, à bandes et romains aux volets de plantation et aux drapes magnifiques.",
            expectP2: "Parlez directement avec le propriétaire et les installateurs experts. Nous garantissons tout notre travail et assurons votre entière satisfaction.",
            callToday: "Appelez aujourd'hui",
            serving: "Desservant tout le sud de la Floride et la Treasure Coast.",
            fullName: "Nom complet *",
            zipCode: "Code postal *",
            numWindows: "Nombre de fenêtres *",
            selectQty: "Sélectionner la quantité",
            phone: "Téléphone *",
            email: "E-mail *",
            shadesTitle: "Stores sur mesure",
            shadesSubtitle: "L'élégance rencontre la fonctionnalité avec nos collections de stores premium.",
            shadesDetailTitle: "Stores sur mesure de qualité supérieure",
            shadesDetailP: "Nos stores sur mesure sont conçus pour offrir l'équilibre parfait entre le contrôle de la lumière, l'intimité et le style. Que vous recherchiez des stores à rouleau modernes, des stores romains texturés ou des stores cellulaires économes en énergie, nous avons la solution idéale pour chaque pièce de votre maison.",
            shadesList1: "Stores à rouleau : Lignes propres et modernes avec des centaines de choix de tissus.",
            shadesList2: "Stores solaires : Protégez vos intérieurs des rayons UV tout en conservant votre vue.",
            shadesList3: "Stores à bandes : Combinez les avantages d'un store et d'une toile dans un design élégant.",
            shadesList4: "Stores romains : Élégance intemporelle avec des tissus doux et pliés.",
            blindsTitle: "Stores horizontaux sur mesure",
            blindsSubtitle: "Traitements de fenêtre polyvalents et durables pour chaque pièce.",
            blindsDetailTitle: "Stores premium sur mesure",
            blindsDetailP: "Les stores offrent un excellent contrôle de la lumière et une grande durabilité. Nous proposons une large gamme de matériaux et de finitions pour compléter tout design intérieur.",
            blindsList1: "Stores en bois : Fabriqués à partir de bois dur de qualité supérieure pour un look naturel riche.",
            blindsList2: "Stores en faux bois : Parfaits pour les zones à forte humidité comme les salles de bains et les cuisines.",
            blindsList3: "Stores en aluminium : Élégants et durables, idéaux pour une esthétique moderne ou industrielle.",
            blindsList4: "Stores verticaux : Idéals pour les grandes fenêtres et les portes coulissantes en verre.",
            shuttersTitle: "Volets sur mesure",
            shuttersSubtitle: "Ajoutez une valeur permanente et une beauté intemporelle à votre maison.",
            shuttersDetailTitle: "Volets de plantation premium",
            shuttersDetailP: "Les volets de plantation sont un investissement architectural classique qui améliore la beauté de votre maison. Disponibles en bois dur ou en composite résistant à l'humidité.",
            shuttersList1: "Volets en bois dur : Beauté classique avec des options de teinture et de peinture illimitées.",
            shuttersList2: "Volets en composite : Look du bois avec une durabilité supérieure dans les zones humides.",
            shuttersList3: "Formes personnalisées : Nous pouvons adapter des volets aux arches, cercles et autres formes uniques.",
            shuttersList4: "Efficacité énergétique : Les volets fournissent une couche supplémentaire d'isolation pour votre maison.",
            drapesTitle: "Rideaux sur mesure",
            drapesSubtitle: "Tissus luxueux adaptés spécifiquement à vos fenêtres.",
            drapesDetailTitle: "Confection de rideaux sur mesure",
            drapesDetailP: "Les rideaux ajoutent une couche de sophistication et de chaleur à n'importe quel espace. Notre service de draperie sur mesure comprend une mesure professionnelle et un vaste choix de tissus.",
            drapesList1: "Panneaux de rideaux : Styles classiques incluant les plis pincés et les œillets.",
            drapesList2: "Voilages : Ajoutez une lumière douce et diffuse et de l'intimité à vos espaces de vie.",
            drapesList3: "Rideaux occultants : Parfaits pour les chambres à coucher pour bloquer toute lumière extérieure.",
            drapesList4: "Quincaillerie et accessoires : Complétez le look avec des tringles et des embouts personnalisés.",
            getQuote: "Obtenir un devis gratuit"
        },
        de: {
            home: "Startseite",
            gallery: "Produktgalerie",
            about: "Über uns",
            promotions: "Angebote & Aktionen",
            contact: "Kontakt",
            consultation: "Beratung anfordern",
            heroTitle: "Wir bringen den Ausstellungsraum zu Ihnen nach Hause",
            heroSubtitle: "Erleben Sie ultimativen Komfort mit unserem mobilen Showroom. Erstklassige Fensterdekorationen, die speziell für Ihre Räume zusammengestellt wurden.",
            requestBtn: "Beratung anfordern",
            galleryTitle: "Unsere Produkte",
            gallerySubtitle: "Außergewöhnliche Qualität und Stil für jedes Fenster.",
            shutters: "Plantagen-Fensterläden",
            shades: "Maßgefertigte Rollos",
            blinds: "Premium-Jalousien",
            drapes: "Individuelle Vorhänge",
            learnMore: "Mehr erfahren",
            aboutTitle: "Wer wir sind",
            aboutP1: "Palm Beach Shutters and Shades ist ein Familienunternehmen, das sich der Bereitstellung der feinsten Fensterdekorationen in Südflorida verschrieben hat. Mit über 20 Jahren Erfahrung sind wir stolz auf unsere Handwerkskunst und unseren persönlichen Service.",
            aboutP2: "Wir wissen, dass Ihr Zuhause Ihr Rückzugsort ist. Deshalb bringen wir unseren gesamten Ausstellungsraum zu Ihnen, damit Sie die Stoffe und Materialien in Ihrem eigenen Licht und Raum sehen können.",
            contactTitle: "Treten Sie mit uns in Kontakt",
            nameAttr: "Name",
            phoneAttr: "Telefon",
            emailAttr: "E-Mail",
            subjectAttr: "Betreff",
            messageAttr: "Nachricht",
            send: "Nachricht senden",
            footerSitemap: "Sitemap",
            footerLocations: "Standorte",
            footerText: "Holen Sie sich erstklassige Produkte, Service und Installation in Ihr Zuhause.",
            statHours: "Stunden Service-Abwicklung",
            statProjects: "Aktive Projekte",
            promoTitle: "Exklusive Angebote",
            promoSubtitle: "Sparen Sie bei erstklassigen Fensterdekorationen mit unseren saisonalen Aktionen.",
            pricingTitle: "Befristetes Preisangebot",
            pricingSubtitle: "Bereit für ein Angebot? Füllen Sie das Formular aus und unsere Spezialisten kontaktieren Sie mit einer individuellen Preisgestaltung.",
            zipAttr: "Postleitzahl",
            windowsAttr: "Anzahl der Fenster",
            interestAttr: "Gewünschtes Produkt",
            motorized: "Motorisiert?",
            yes: "Ja",
            no: "Nein",
            getPricing: "Preis anfordern",
            promoHeroTitle: "Exklusive Angebote & Aktionen",
            promoHeroSubtitle: "Moderner Luxus zum unschlagbaren Preis. Sichern Sie sich noch heute Ihren Rabatt.",
            promoSectionTitle: "Aktuelle Angebote",
            promoTag1: "Ab $90", promoTag2: "Ab $220", promoTag3: "Ab $375", promoTag4: "Ab $375",
            promoName1: "Schnurlose Faux-Wood Jalousien",
            promoName2: "Zebra- & Doppelrollos",
            promoName3: "Plantation Shutters",
            promoName4: "Römische & Wabenplissees",
            promoDesc1: "Zeitloser klassischer Stil mit moderner schnurloser Sicherheit. Inklusive professionellem Aufmaas und Montage.",
            promoDesc2: "Dopellagige Schönheit für perfekte Lichtkontrolle und Privatsphäre. Elegante moderne Muster verfügbar.",
            promoDesc3: "Hochwertige Echtholz- oder langlebige Verbund-Fensterläden. Fügen Sie Ihrem Zuhause dauerhaften architektonischen Wert hinzu.",
            promoDesc4: "Luxuriöse Stofftexturen und energieeffiziente Designs. Speziell auf Ihre Fenster zugeschnitten.",
            checkPricing: "Preise prüfen",
            expectTitle: "Was Sie von uns erwarten können",
            expectP1: "Wir bringen den Showroom direkt zu Ihnen nach Hause und bieten eine große Auswahl an Qualitätsprodukten von Rollos, Solarrollos bis hin zu Shutters und wunderschönen Vorhängen.",
            expectP2: "Sprechen Sie direkt mit dem Inhaber und den Fachinstallateuren. Wir stehen hinter all unserer Arbeit und garantieren Ihre vollste Zufriedenheit.",
            callToday: "Heute anrufen",
            serving: "Wir bedienen ganz Südflorida und die Treasure Coast.",
            fullName: "Vollständiger Name *",
            zipCode: "Postleitzahl *",
            numWindows: "Anzahl der Fenster *",
            selectQty: "Menge auswählen",
            phone: "Telefon *",
            email: "E-Mail *",
            shadesTitle: "Maßgefertigte Rollos",
            shadesSubtitle: "Eleganz trifft Funktionalität mit unseren Premium-Rollo-Kollektionen.",
            shadesDetailTitle: "Premium-Rollos nach Maß",
            shadesDetailP: "Unsere maßgefertigten Rollos bieten die perfekte Balance zwischen Lichtkontrolle, Privatsphäre und Stil. Ob moderne Rollos oder energieeffiziente Wabenplissees - wir haben die ideale Lösung.",
            shadesList1: "Rollos: Klare, moderne Linien mit Hunderten von Stoffauswahlmöglichkeiten.",
            shadesList2: "Sonnenschutzrollos: Schützen Sie Ihr Interieur vor UV-Strahlen und behalten Sie die Aussicht.",
            shadesList3: "Doppelrollos: Kombinieren Sie die Vorteile von Jalousie und Rollo in einem eleganten Design.",
            shadesList4: "Raffrollos: Zeitlose Eleganz mit weichen, gefalteten Stoffen.",
            blindsTitle: "Maßgefertigte Jalousien",
            blindsSubtitle: "Vielseitige und langlebige Fensterdekorationen für jeden Raum.",
            blindsDetailTitle: "Erstklassige Jalousien",
            blindsDetailP: "Jalousien bieten exzellente Lichtkontrolle. Wir bieten eine breite Palette an Materialien, von der Wärme von Echtholz bis zur Feuchtigkeitsbeständigkeit von Faux-Wood.",
            blindsList1: "Holzjalousien: Gefertigt aus hochwertigen Hölzern für einen natürlichen Look.",
            blindsList2: "Faux-Wood Jalousien: Perfekt für Feuchträume wie Bäder und Küchen.",
            blindsList3: "Aluminium-Jalousien: Schlank und langlebig, ideal für moderne Ästhetik.",
            blindsList4: "Vertikal-Jalousien: Ideal für große Fenster und Glasschiebetüren.",
            shuttersTitle: "Individuelle Fensterläden",
            shuttersSubtitle: "Fügen Sie Ihrem Zuhause bleibenden Wert und zeitlose Schönheit hinzu.",
            shuttersDetailTitle: "Exklusive Plantation Shutters",
            shuttersDetailP: "Plantation Shutters sind architektonische Investitionen, die den Charakter Ihres Hauses unterstreichen. Erhältlich in Echtholz oder langlebigem Verbundmaterial.",
            shuttersList1: "Echtholz-Shutters: Klassische Schönheit mit grenzenlosen Farboptionen.",
            shuttersList2: "Verbund-Shutters: Holzoptik mit überlegener Haltbarkeit in Feuchtbereichen.",
            shuttersList3: "Sonderformen: Wir passen Shutters an Bögen, Kreise und andere Formen an.",
            shuttersList4: "Energieeffizienz: Shutters bieten eine zusätzliche Isolationsschicht.",
            drapesTitle: "Individuelle Vorhänge",
            drapesSubtitle: "Luxuriöse Stoffe, die speziell auf Ihre Fenster zugeschnitten sind.",
            drapesDetailTitle: "Maßgeschneiderte Vorhänge",
            drapesDetailP: "Vorhänge verleihen jedem Raum Raffinesse und Wärme. Unser Service umfasst professionelles Aufmaas und eine riesige Stoffauswahl.",
            drapesList1: "Vorhangschals: Klassische Stile wie Falten- oder Ösenvorhänge.",
            drapesList2: "Gardinen: Bringen Sie weiches Licht und Privatsphäre in Ihre Wohnbereiche.",
            drapesList3: "Verdunkelungsvorhänge: Ideal für Schlafzimmer, um alles Licht auszusperren.",
            drapesList4: "Zubehör: Runden Sie den Look mit maßgefertigten Stangen und Endstücken ab.",
            getQuote: "Kostenloses Angebot anfordern"
        },
        el: {
            home: "Αρχική",
            gallery: "Γκαλερί Προϊόντων",
            about: "Σχετικά με εμάς",
            promotions: "Προσφορές",
            contact: "Επικοινωνία",
            consultation: "Ζητήστε Συμβουλή",
            heroTitle: "Φέρνουμε την έκθεση στο σπίτι σας",
            heroSubtitle: "Ζήστε την απόλυτη άνεση με την κινητή έκθεση μας. Κορυφαίες λύσεις σκίασης ειδικά για τον χώρο σας.",
            requestBtn: "Ζητήστε Συμβουλή",
            galleryTitle: "Τα Προϊόντα μας",
            gallerySubtitle: "Εξαιρετική ποιότητα και στυλ για κάθε παράθυρο.",
            shutters: "Ξύλινα Παραθυρόφυλλα",
            shades: "Ειδικές Σκιάσεις",
            blinds: "Ποιοτικά Στόρια",
            drapes: "Προσαρμοσμένες Κουρτίνες",
            learnMore: "Μάθετε περισσότερα",
            aboutTitle: "Ποιοι Είμαστε",
            aboutP1: "Η Palm Beach Shutters and Shades είναι μια οικογενειακή επιχείρηση αφιερωμένη στην παροχή των καλύτερων λύσεων σκίασης στη Νότια Φλόριντα. Με πάνω από 20 χρόνια εμπειρίας, είμαστε περήφανοι για την τεχνογνωσία και την προσωπική μας εξυπηρέτηση.",
            aboutP2: "Κατανοούμε ότι το σπίτι σας είναι το καταφύγιό σας. Γι' αυτό φέρνουμε ολόκληρη την έκθεση σε εσάς, επιτρέποντάς σας να δείτε τα υφάσματα και τα υλικά στο δικό σας φως και χώρο.",
            contactTitle: "Επικοινωνήστε μαζί μας",
            nameAttr: "Όνομα",
            phoneAttr: "Τηλέφωνο",
            emailAttr: "Email",
            subjectAttr: "Θέμα",
            messageAttr: "Μήνυμα",
            send: "Αποστολή Μηνύματος",
            footerSitemap: "Χάρτης Ιστότοπου",
            footerLocations: "Τοποθεσίες",
            footerText: "Φέρνοντας προϊόντα, υπηρεσίες και εγκατάσταση κορυφαίας ποιότητας στο σπίτι σας.",
            statHours: "Ώρες Χρόνος Εξυπηρέτησης",
            statProjects: "Ενεργά Έργα",
            promoTitle: "Αποκλειστικές Προσφορές",
            promoSubtitle: "Εξοικονομήστε στις κορυφαίες λύσεις σκίασης με τις εποχιακές μας προσφορές.",
            pricingTitle: "Τιμές Περιορισμένου Χρόνου",
            pricingSubtitle: "Έτοιμοι για προσφορά; Συμπληρώστε την παρακάτω φόρμα και οι ειδικοί μας θα επικοινωνήσουν μαζί σας.",
            zipAttr: "Ταχυδρομικός Κώδικας",
            windowsAttr: "Αριθμός Παραθύρων",
            interestAttr: "Προϊόν Ενδιαφέροντος",
            motorized: "Ηλεκτροκίνητο;",
            yes: "Ναι",
            no: "Όχι",
            getPricing: "Λήψη Τιμής"
        },
        it: {
            home: "Home",
            gallery: "Galleria Prodotti",
            about: "Chi Siamo",
            promotions: "Vendite & Promozioni",
            contact: "Contattaci",
            consultation: "Richiedi Consulenza",
            heroTitle: "Portiamo lo showroom a casa tua",
            heroSubtitle: "Prova la massima comodità con il nostro showroom mobile. Trattamenti per finestre premium curati specificamente per il tuo spazio.",
            requestBtn: "Richiedi una Consulenza",
            galleryTitle: "I Nostri Prodotti",
            gallerySubtitle: "Qualità e stile eccezionali per ogni finestra.",
            shutters: "Persiane in Legno",
            shades: "Tende a Rullo su Misura",
            blinds: "Veneziane Premium",
            drapes: "Drappeggi Personalizzati",
            learnMore: "Scopri di più",
            aboutTitle: "Chi Siamo",
            aboutP1: "Palm Beach Shutters and Shades è un'azienda a conduzione familiare dedicata a fornire i migliori trattamenti per finestre nel sud della Florida. Con oltre 20 anni di esperienza, siamo orgogliosi della nostra artigianalità e del servizio personalizzato.",
            aboutP2: "Capiamo che la tua casa è il tuo santuario. Ecco perché ti portiamo l'intero showroom, permettendoti di vedere tessuti e materiali nella tua luce e nel tuo spazio.",
            contactTitle: "Entra in Contatto",
            nameAttr: "Nome",
            phoneAttr: "Telefono",
            emailAttr: "Email",
            subjectAttr: "Oggetto",
            messageAttr: "Messaggio",
            send: "Invia Messaggio",
            footerSitemap: "Mappa del sito",
            footerLocations: "Sedi",
            footerText: "Porta prodotti, servizi e installazione di alta qualità a casa tua.",
            statHours: "Ore Tempo di Servizio",
            statProjects: "Progetti Attivi",
            promoTitle: "Offerte Esclusive",
            promoSubtitle: "Risparmia sui trattamenti per finestre premium con le nostre promozioni stagionali.",
            pricingTitle: "Prezzi per un periodo limitato",
            pricingSubtitle: "Pronto per un preventivo? Compila il modulo sottostante e i nostri specialisti ti contatteranno.",
            zipAttr: "Codice Postale",
            windowsAttr: "Numero di Finestre",
            interestAttr: "Prodotto di interesse",
            motorized: "Motorizzato?",
            yes: "Sì",
            no: "No",
            getPricing: "Ottieni Prezzo",
            promoHeroTitle: "Vendite e promozioni esclusive",
            promoHeroSubtitle: "Lusso moderno a un valore imbattibile. Approfitta dei risparmi oggi stesso.",
            promoSectionTitle: "Speciali del momento",
            promoTag1: "Da $90", promoTag2: "Da $220", promoTag3: "Da $375", promoTag4: "Da $375",
            promoName1: "Veneziane in finto legno senza fili",
            promoName2: "Tende Zebra e a bande",
            promoName3: "Persiane in legno",
            promoName4: "Tende a pacchetto e a nido d'ape",
            promoDesc1: "Stile classico intramontabile con moderna sicurezza senza fili. Include misurazione e installazione professionali.",
            promoDesc2: "Bellezza a doppio strato per un perfetto controllo della luce e della privacy. Disponibili eleganti motivi moderni.",
            promoDesc3: "Persiane in legno pregiato o composito durevole. Aggiungi valore architettonico duraturo alla tua casa.",
            promoDesc4: "Tessuti lussuosi e design a risparmio energetico. Realizzati su misura per le tue finestre.",
            checkPricing: "Controlla i prezzi",
            expectTitle: "Cosa aspettarsi da noi",
            expectP1: "Portiamo lo showroom direttamente a casa tua, offrendo un'ampia varietà di prodotti di qualità dalle tende a rullo alle persiane e ai drappeggi.",
            expectP2: "Parla direttamente con il proprietario e gli installatori esperti. Garantiamo tutto il nostro lavoro.",
            callToday: "Chiama oggi",
            serving: "Serviamo tutto il sud della Florida e la Treasure Coast.",
            fullName: "Nome completo *",
            zipCode: "Codice Postale *",
            numWindows: "Numero di Finestre *",
            selectQty: "Seleziona quantità",
            phone: "Telefono *",
            email: "Email *",
            shadesTitle: "Tende a Rullo su Misura",
            shadesSubtitle: "L'eleganza incontra la funzionalità con le nostre collezioni premium.",
            shadesDetailTitle: "Tende su Misura Premium",
            shadesDetailP: "Le nostre tende sono progettate per offrire il perfetto equilibrio tra luce, privacy e stile.",
            shadesList1: "Tende a Rullo: Linee pulite e moderne con centinaia di scelte di tessuti.",
            shadesList2: "Tende Solari: Proteggi gli interni dai raggi UV mantenendo la vista.",
            shadesList3: "Tende a Bande: Uniscono i vantaggi di una veneziana e di una tenda in un design unico.",
            shadesList4: "Tende a Pacchetto: Eleganza senza tempo con tessuti morbidi e pieghevoli.",
            blindsTitle: "Veneziane su Misura",
            blindsSubtitle: "Trattamenti versatili e durevoli per ogni stanza.",
            blindsDetailTitle: "Veneziane Premium",
            blindsDetailP: "Le veneziane offrono un eccellente controllo della luce. Proponiamo materiali dal legno naturale al finto legno.",
            blindsList1: "Veneziane in Legno: Realizzate in legni pregiati per un look naturale.",
            blindsList2: "In Finto Legno: Perfette per aree umide come bagni e cucine.",
            blindsList3: "In Alluminio: Sottili e resistenti, ideali per un'estetica moderna.",
            blindsList4: "Verticali: Ottime per grandi finestre e porte scorrevoli.",
            shuttersTitle: "Persiane in Legno su Misura",
            shuttersSubtitle: "Aggiungi valore permanente e bellezza alla tua casa.",
            shuttersDetailTitle: "Persiane Premium",
            shuttersDetailP: "Le persiane sono un investimento che esalta la bellezza architettonica della casa.",
            shuttersList1: "Legno Massiccio: Bellezza classica con infinite opzioni di colore.",
            shuttersList2: "In Composito: Look del legno con durata superiore in aree umide.",
            shuttersList3: "Forme Speciali: Possiamo adattarle ad archi, cerchi e forme uniche.",
            shuttersList4: "Efficienza Energetica: Forniscono uno strato extra di isolamento.",
            drapesTitle: "Drappeggi su Misura",
            drapesSubtitle: "Tessuti lussuosi realizzati specificamente per le tue finestre.",
            drapesDetailTitle: "Drappeggi Personalizzati",
            drapesDetailP: "I drappeggi aggiungono raffinatezza e calore a ogni spazio.",
            drapesList1: "Pannelli: Stili classici inclusi pieghe e occhielli.",
            drapesList2: "Tende a Velo: Aggiungono luce soffusa e privacy.",
            drapesList3: "Oscuranti: Perfetti per le camere da letto per bloccare la luce.",
            drapesList4: "Accessori: Completa il look con bastoni e finali su misura.",
            getQuote: "Ottieni un preventivo gratuito"
        }
    };

    function applyLanguage(lang) {
        localStorage.setItem('selectedLang', lang);
        document.documentElement.lang = lang;
        
        if (lang === 'ar') {
            document.documentElement.dir = 'rtl';
            document.body.classList.add('rtl');
        } else {
            document.documentElement.dir = 'ltr';
            document.body.classList.remove('rtl');
        }

        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else {
                    el.textContent = translations[lang][key];
                }
            }
        });

        // Update selector display
        const selectedOption = Array.from(langOptions).find(opt => {
            const flagSrc = opt.querySelector('.flag').src;
            if (lang === 'en' && flagSrc.includes('us.png')) return true;
            if (lang === 'ar' && flagSrc.includes('sa.png')) return true;
            if (lang === 'zh' && flagSrc.includes('cn.png')) return true;
            if (lang === 'fr' && flagSrc.includes('fr.png')) return true;
            if (lang === 'de' && flagSrc.includes('de.png')) return true;
            if (lang === 'el' && flagSrc.includes('gr.png')) return true;
            if (lang === 'it' && flagSrc.includes('it.png')) return true;
            return false;
        });

        if (selectedOption) {
            langCurrent.querySelector('.flag').src = selectedOption.querySelector('.flag').src;
            langCurrent.querySelector('span').innerText = selectedOption.querySelector('span').innerText;
        }

        langSelector.classList.remove('active');
    }

    langSelector.addEventListener('click', (e) => {
        e.stopPropagation();
        langSelector.classList.toggle('active');
    });

    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const langName = option.querySelector('span').innerText.trim();
            
            let langCode = 'en';
            if (langName === 'Arabic') langCode = 'ar';
            if (langName === 'Chinese') langCode = 'zh';
            if (langName === 'French') langCode = 'fr';
            if (langName === 'German') langCode = 'de';
            if (langName === 'Greek') langCode = 'el';
            if (langName === 'Italian') langCode = 'it';
            
            applyLanguage(langCode);
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        langSelector.classList.remove('active');
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });

    // Initial language load
    const savedLang = localStorage.getItem('selectedLang') || 'en';
    applyLanguage(savedLang);

    // Hero Slideshow
    const slides = document.querySelectorAll('.hero-slide');
    const heroContent = document.querySelector('.hero-content');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 0) {
        // Initial activation
        setTimeout(() => {
            heroContent.classList.add('active');
        }, 500);
        
        // Cycle slides every 6 seconds
        setInterval(nextSlide, 6000);
    }

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                
                // If it's a stagger container, find all children with reveal-init
                if (entry.target.classList.contains('stagger-container')) {
                    const children = entry.target.querySelectorAll('.reveal-init');
                    children.forEach(child => child.classList.add('reveal'));
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-init, .stagger-container').forEach(el => {
        observer.observe(el);
    });

    // Subtle Parallax on Hero and About
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        // Parallax about image
        const aboutImg = document.querySelector('.about-image img');
        if (aboutImg && window.innerWidth > 992) {
            const rect = aboutImg.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.1;
                const yPos = -(scrolled * speed);
                aboutImg.style.transform = `translateY(${yPos}px)`;
            }
        }
    });
});
