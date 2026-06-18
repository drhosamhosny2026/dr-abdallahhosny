export type Lang = 'en' | 'ar'

export const T = {
  en: {
    langToggle: 'ع',
    dir: 'ltr' as const,

    nav: {
      about: 'About Abdallah',
      journey: 'Journey',
      expertise: 'Expertise',
      contact: 'Contact',
      getInTouch: 'Get In Touch',
    },

    hero: {
      kicker: 'Project Controls Leader · Planning · Cost Control · Scheduling',
      h1: {
        pre: ['Project Controls Leader —', 'turning'],
        highlight: 'complex',
        post: ['projects into clear,', 'on-time, on-budget delivery.'],
      },
      subCopy:
        'PhD in Project Management · 13+ years across infrastructure & construction · Egypt & Saudi Arabia.',
      cta1: 'Download CV',
      cta1Href: '/cv.pdf',
      cta2: 'Get In Touch',
      credStrip: [
        'PhD in Project Management',
        'Primavera P6 & MSP',
        'FIDIC Contracts Practitioner',
        '13+ Years in Infrastructure',
      ],
      cardName: 'Abdallah Hosny',
      cardSubtitle: 'Project Controls & Planning Leader',
      openLabel: 'Open',
    },

    journey: {
      sectionLabel: 'Professional Journey',
      h2Line1: 'From site engineer',
      h2Line2: 'to project controls leader.',
      now: 'Now',
      inProgress: 'Current',
      items: [
        {
          id: '01',
          tag: 'Foundation',
          title: 'BSc Construction Engineering',
          period: '2012',
          desc: 'Graduated with Excellence in Construction Engineering (Project Management) from the Higher Institute of Engineering — the foundation of a career built on structure, precision and understanding how projects succeed or fail.',
        },
        {
          id: '02',
          tag: 'First Steps',
          title: 'Junior → Senior Planning Engineer',
          period: '2014 – 2018',
          desc: 'Began as a Junior Planning Engineer at Talaat Moustafa Group then moved to Senior Planning & Cost Control at AFD Consulting — developing deep expertise in baseline scheduling, earned value and technical office management.',
        },
        {
          id: '03',
          tag: 'Scale',
          title: 'Senior Planning — Arab Contractors',
          period: '2018 – 2021',
          desc: 'Joined Arab Contractors on major national infrastructure programmes — water, sanitation and irrigation networks across Egypt — while completing an MSc at Ain Shams University. The intersection of large-scale execution and academic rigour.',
        },
        {
          id: '04',
          tag: 'Leadership & Research',
          title: 'Planning Team Leader & PhD',
          period: '2021 – 2024',
          desc: 'Led planning and cost-control teams at Red Sea International (RSI) while completing a PhD in Project Management at Ain Shams University and publishing peer-reviewed research on interface management and multi-objective optimisation for mega projects.',
        },
        {
          id: '05',
          tag: 'Now',
          title: 'MBA · Planning Team Leader, Riyadh',
          period: '2025 – Present',
          desc: 'Currently leading planning teams at Al-Saloumi & Partners in Riyadh while completing an MBA at Brooklyn Business School — bringing 13+ years of infrastructure controls expertise to construction and maintenance projects across Saudi Arabia.',
        },
      ],
    },

    about: {
      sectionLabel: 'The Story',
      h2Line1: 'Good planning is not paperwork —',
      h2Line2: 'it keeps projects honest.',
      p1: "Abdallah Hosny began on construction sites and grew into one of the disciplines that quietly decides whether a project succeeds or fails: project controls. Over 13+ years he moved from site planning to leading planning and cost-control teams on some of the largest infrastructure programmes in Egypt — national drinking-water, sanitation and irrigation networks, and major projects with government and Armed Forces entities.",
      p2: "Before bringing that experience to construction and maintenance projects in Saudi Arabia, he earned a Master's and a PhD in Project Management and an MBA, and published peer-reviewed research on optimisation and interface management for mega projects. His philosophy: good planning is not paperwork — it is the system that keeps a project honest about time, cost and risk.",
      pullQuote:
        '"Good planning is not paperwork — it is the system that keeps a project honest about time, cost and risk."',
      chapters: [
        {
          id: '01',
          phase: 'BSc Construction Engineering — The Foundation',
          copy: 'A degree in Construction Engineering with a specialisation in Project Management — built on the understanding that projects succeed through structure, not chance. Graduated with Excellence from the Higher Institute of Engineering, establishing the technical base for everything that followed.',
        },
        {
          id: '02',
          phase: 'Talaat Moustafa Group & AFD Consulting — The Learning',
          copy: "The early years established the core disciplines: baseline scheduling, cost tracking, technical office management and the mechanics of how large programmes are planned and monitored. Moving from one of Egypt's largest developers to an international consultancy added commercial perspective to site-level experience.",
        },
        {
          id: '03',
          phase: 'Arab Contractors & MSc — The Scale',
          copy: 'Working on national infrastructure — drinking water networks, sanitation systems, irrigation — across Egypt with Arab Contractors showed what project controls looks like at genuine scale: thousands of activities, multiple interfaces, government and Armed Forces entities. Completing an MSc at Ain Shams formalised what practice had already shown.',
        },
        {
          id: '04',
          phase: 'Red Sea International & PhD — The Research',
          copy: 'Leading planning and cost-control teams at RSI while completing a PhD generated a rare combination: the ability to merge executive delivery with structured research. Published peer-reviewed work on interface management and multi-objective optimisation bridges the gap between academic frameworks and practical execution.',
        },
        {
          id: '05',
          phase: 'Al-Saloumi & Partners & MBA — The Present',
          copy: 'Al-Saloumi & Partners in Riyadh represents the current chapter: applying 13+ years of infrastructure controls expertise to construction and maintenance projects across Saudi Arabia, while an MBA at Brooklyn Business School adds commercial and strategic breadth to deep technical capability.',
        },
      ],
    },

    expertise: {
      sectionLabel: 'Core Expertise',
      h2: 'Integrated project controls. Built for delivery.',
      subCopy:
        'Planning without cost control is a wishlist. Cost control without delay analysis is reactive. Each capability reinforces the others to keep projects honest about time, budget and risk.',
      workWithMe: 'Work with me',
      cards: [
        {
          number: '01',
          title: 'Planning & Scheduling',
          domain: 'Baselines · Progress · Recovery',
          why: 'A schedule without discipline is decoration.',
          what: 'Baseline, detailed and recovery schedules built with Primavera P6 and Microsoft Project. Progress monitoring against plan, early deviation flagging and lookahead schedules that keep site teams honest about what is actually happening versus what was planned.',
          tags: ['Primavera P6', 'MS Project', 'Recovery Scheduling', 'Lookahead'],
        },
        {
          number: '02',
          title: 'Cost Control & EVM',
          domain: 'Forecasting · Value · Decisions',
          why: 'Budget overruns are always late discoveries of early problems.',
          what: 'Cost forecasting, Earned Value Management (EVM), KPI reporting and turning raw project data into clear decisions for senior management. CPI, SPI and S-curves translated into action, not just numbers on a dashboard.',
          tags: ['Earned Value (EVM)', 'Cost Forecasting', 'KPI Reporting', 'S-Curves'],
        },
        {
          number: '03',
          title: 'Delay Analysis & FIDIC',
          domain: 'Claims · EOT · Contracts',
          why: 'Delay costs money. Claiming it back requires evidence.',
          what: 'Delay analysis, Extension of Time (EOT) claims and FIDIC contract management — from principles and entitlement to dispute avoidance and resolution. FIDIC Contracts Practitioner with hands-on claims experience across infrastructure and construction.',
          tags: ['Delay Analysis', 'FIDIC Contracts', 'EOT Claims', 'Dispute Resolution'],
        },
        {
          number: '04',
          title: 'Data & BIM Integration',
          domain: 'Excel · Revit · Navisworks',
          why: 'A dashboard that does not drive decisions is just a chart.',
          what: 'Advanced Excel dashboards and data analysis for project reporting, plus BIM coordination using Revit and Navisworks for model-based project management. Turning complex project data into clear, actionable insight for every stakeholder.',
          tags: ['Advanced Excel', 'BIM (Revit)', 'Navisworks', 'Data Dashboards'],
        },
      ],
    },

    certs: {
      sectionLabel: 'Certifications & Research',
      h2Line1: 'Professional credentials,',
      h2Line2: 'publications and ongoing learning.',
      body: 'Professional certifications across project controls, procurement and contract management — alongside peer-reviewed academic research published at international conferences and journals. Certifications without download (pending clean copies): FIDIC Contracts Practitioner (FCP) · Engineers Syndicate Certificate · PMA Membership.',
      closingP:
        'Additional qualifications and courses: Primavera P6 · TILOS · Delay Analysis · BIM (Revit & Navisworks) · Advanced Excel & Dashboards · GIS · SAP2000/ETABS/SAFE · Full-Stack Web Development · Water/Sewer/Storm & Civil 3D · Roads & Bridges Design.',
      inDevelopment: 'Ongoing Learning',
      viewCert: 'View Certificate',
      cards: [
        {
          number: '01',
          title: 'Cost Control Workshop',
          domain: 'CCW · Certificate',
          why: 'Cost control is where projects succeed or fail financially.',
          what: 'Certificate covering cost tracking, budget management and financial performance monitoring for construction projects — translating raw expenditure data into meaningful project insight.',
          tags: ['Cost Control', 'Budgeting', 'Financial Management'],
          fileUrl: '/certs/ccw.pdf',
        },
        {
          number: '02',
          title: 'MEP Procurement',
          domain: 'MEP · Construction',
          why: 'MEP procurement sits on the critical path of every major build.',
          what: 'Certificate in MEP systems procurement for construction — specifications, tendering and contract management for mechanical, electrical and plumbing works on large-scale projects.',
          tags: ['MEP', 'Procurement', 'Construction'],
          fileUrl: '/certs/mep-procurement.pdf',
        },
        {
          number: '03',
          title: 'MEPCA MEP Coordination',
          domain: 'MEPCA · Coordination',
          why: 'Effective MEP coordination prevents costly on-site conflicts.',
          what: 'Certificate in MEP coordination and clash detection for large-scale construction projects — using BIM and coordination tools to resolve conflicts before they become field problems.',
          tags: ['MEP', 'BIM Coordination', 'Clash Detection'],
          fileUrl: '/certs/mepca.pdf',
        },
        {
          number: '04',
          title: 'Published Research — PES Journal',
          domain: 'Research · Publication',
          why: 'Peer-reviewed research turns practice into knowledge that scales.',
          what: 'Published author in the PES Journal (v7 n1, 2024) on Interface Management Systems for Mega Projects. Further papers at ICSGE (2024, Ain Shams) and ASAT conferences on multi-objective optimisation and time-cost trade-off.',
          tags: ['Research', 'Interface Management', 'Mega Projects'],
          fileUrl: '/certs/pes-author.pdf',
        },
      ],
    },

    credentials: {
      sectionLabel: 'Credentials',
      h2: 'Education, experience & certifications',
      educationLabel: 'Education',
      experienceLabel: 'Professional Experience',
      stats: [
        { value: '13+', label: 'Years in Project Controls & Infrastructure' },
        { value: 'PhD', label: 'Construction Engineering · Project Management' },
        { value: 'FIDIC', label: 'Contracts Practitioner · FCP 2026' },
        { value: '4+', label: 'Peer-Reviewed Publications' },
      ],
      education: [
        {
          degree: 'MBA',
          inst: 'Brooklyn Business School',
          year: '2025',
          tag: 'Business · Strategy · Finance',
        },
        {
          degree: 'PhD — Construction Engineering (Project Management)',
          inst: 'Ain Shams University',
          year: '2024',
          tag: 'Research · Interface Management · Optimisation',
        },
        {
          degree: 'MSc — Construction Engineering (Project Management)',
          inst: 'Ain Shams University',
          year: '2018',
          tag: 'Planning · Cost Control · Scheduling',
        },
        {
          degree: 'BSc — Construction Engineering (Project Management)',
          inst: 'Higher Institute of Engineering',
          year: '2012',
          tag: 'Excellent · Project Management specialisation',
        },
      ],
      roles: [
        {
          title: 'Planning Team Leader',
          org: 'Al-Saloumi & Partners, Riyadh',
          period: '2025 – Present',
          tag: 'Current Role',
        },
        {
          title: 'Planning & Cost Control Team Leader',
          org: 'Red Sea International (RSI)',
          period: '2021 – 2024',
          tag: 'Infrastructure · EPC',
        },
        {
          title: 'Senior Planning Engineer',
          org: 'Arab Contractors',
          period: '2018 – 2021',
          tag: 'National Infrastructure · Egypt',
        },
        {
          title: 'Senior Planning / Cost Control',
          org: 'AFD Consulting',
          period: '2015 – 2018',
          tag: 'Technical Office · Consulting',
        },
        {
          title: 'Junior Planning Engineer',
          org: 'Talaat Moustafa Group',
          period: '2014 – 2015',
          tag: 'Foundation',
        },
      ],
    },

    statsBar: {
      items: [
        { value: '13+', label: 'Years of Experience' },
        { value: 'PhD', label: 'Project Management' },
        { value: '7', label: 'Published Papers' },
        { value: 'FIDIC', label: 'Certified Practitioner (FCP)' },
      ],
    },

    trackRecord: {
      sectionLabel: 'Track Record',
      h2: 'Track Record',
      sub: 'Selected large-scale infrastructure and construction programmes.',
      cards: [
        {
          number: '01',
          title: 'National Drinking-Water & Sanitation Networks',
          scope: 'Hayat Karima programme — Assiut, Damietta, Qalyubia, Giza',
          scale: 'National Infrastructure · Egypt',
        },
        {
          number: '02',
          title: 'Armed Forces Infrastructure',
          scope: 'Waste-water lifting stations & treatment plants — Sohag, Dakahlia, Sharqiyah',
          scale: 'Government · EPC',
        },
        {
          number: '03',
          title: 'Jefera Project',
          scope: '100 core-and-shell residential units',
          scale: 'EGP 900 M',
        },
        {
          number: '04',
          title: 'Joules Project',
          scope: '4 phases × 60 finishing units',
          scale: 'EGP 700 M',
        },
        {
          number: '05',
          title: 'KSA Construction & Maintenance',
          scope: 'Sewage networks (Buqayq), road upgrades, marine site preparation',
          scale: 'Saudi Arabia · Multi-scope',
        },
        {
          number: '06',
          title: 'Agriculture & Land Development',
          scope: "Al-Dhaba'a axis and national sustainable-agriculture schemes",
          scale: 'National Development · Egypt',
        },
      ],
    },

    research: {
      sectionLabel: 'Research & Publications',
      h2: 'Research & Publications',
      sub: 'Peer-reviewed work on optimisation and interface management in construction.',
      viewPaper: 'View Paper',
      papers: [
        {
          number: '01',
          title: 'Full-Stack Web Development Interface Management System for Mega Projects',
          venue: 'PES Journal, Vol. 7 No. 1 (2024)',
          fileUrl: '/certs/pes-author.pdf',
        },
        {
          number: '02',
          title: 'Developing an Interface Management for Mega Projects',
          venue: '16th ICSGE, Ain Shams University (2024)',
          fileUrl: null,
        },
        {
          number: '03',
          title: 'Elitist Multi-Objective Genetic Algorithms for Time-Cost Trade-off in Construction',
          venue: '15th ICSGE, Ain Shams University',
          fileUrl: null,
        },
        {
          number: '04',
          title: 'Multi-Objective Genetic Algorithm Optimisation in Construction Management',
          venue: 'ASAT Conference (2017)',
          fileUrl: null,
        },
        {
          number: '05',
          title: 'Generalised Julia Algorithm in Construction Management Optimisation',
          venue: 'Technology Conference, San Francisco (2016)',
          fileUrl: null,
        },
        {
          number: '06',
          title: 'Simplified Genetic Time-Cost Optimisation for Construction Projects',
          venue: 'London (2016)',
          fileUrl: null,
        },
        {
          number: '07',
          title: 'Construction Management Optimisation',
          venue: 'Tanta University Conference (2019)',
          fileUrl: null,
        },
      ],
    },

    contact: {
      sectionLabel: 'Contact',
      h2: "Let's Build Something Right",
      subCopy:
        'Open to project controls, planning and cost-management roles and consulting in KSA and the region. Thoughtful conversations and professional collaborations welcome.',
      linkedin: { label: 'LinkedIn', sub: 'Connect professionally', cta: 'View Profile' },
      email: { label: 'Email', sub: 'Send a direct message', cta: 'Get In Touch' },
      cv: { label: 'Download CV', sub: 'View full credentials', cta: 'Download' },
      letConnect: {
        title: "LET'S CONNECT",
        sub: 'Project Controls · Planning · Delivery.',
      },
      availabilityNote:
        'Open to project controls, planning and consulting roles in KSA and the region.',
    },

    footer: {
      tagline: '© 2026 · Project Controls · Planning · Delivery',
      designedBy: 'Designed & Developed by',
      agencyTagline: 'Project Controls · Planning · Excellence',
      personName: 'Abdallah Hosny',
      agencyName: 'AH Portfolio',
      agencyUrl: '#',
      ascendraEyebrow: 'DESIGNED & DEVELOPED BY',
      ascendraWordmark: 'ASCENDRA',
      ascendraLinkLabel: 'ascendrabyhosam.com',
      ascendraLinkHref: 'https://ascendrabyhosam.com',
    },
  },

  // ─────────────────────────────────────────────
  // ARABIC — فصحى مهنية
  // ─────────────────────────────────────────────
  ar: {
    langToggle: 'EN',
    dir: 'rtl' as const,

    nav: {
      about: 'عن عبدالله',
      journey: 'المسيرة المهنية',
      expertise: 'مجالات الخبرة',
      contact: 'تواصل',
      getInTouch: 'تواصل معي',
    },

    hero: {
      kicker: 'قائد ضبط المشاريع · التخطيط · ضبط التكاليف · الجدولة',
      h1: {
        pre: ['قائد ضبط', 'المشاريع — تحويل'],
        highlight: 'المعقدة',
        post: ['مشاريع إلى تنفيذ واضح', 'في الوقت وداخل الميزانية.'],
      },
      subCopy:
        'دكتوراه في إدارة المشاريع · أكثر من ١٣ سنة في البنية التحتية والإنشاءات · مصر والسعودية.',
      cta1: 'تحميل السيرة الذاتية',
      cta1Href: '/cv.pdf',
      cta2: 'تواصل معي',
      credStrip: [
        'دكتوراه في إدارة المشاريع',
        'خبير Primavera P6',
        'ممارس عقود فيديك',
        'أكثر من ١٣ سنة في البنية التحتية',
      ],
      cardName: 'عبدالله حسني',
      cardSubtitle: 'قائد ضبط المشاريع والتخطيط',
      openLabel: 'متاح',
    },

    journey: {
      sectionLabel: 'المسيرة المهنية',
      h2Line1: 'من مهندس في الموقع',
      h2Line2: 'إلى قائد ضبط مشاريع.',
      now: 'الآن',
      inProgress: 'الحالي',
      items: [
        {
          id: '01',
          tag: 'الأساس',
          title: 'بكالوريوس هندسة إنشائية',
          period: '٢٠١٢',
          desc: 'تخرّج بتقدير امتياز في الهندسة الإنشائية (إدارة المشاريع) من المعهد العالي للهندسة — الأساس الذي بُنيت عليه مسيرة قائمة على الهيكل والدقة وفهم كيف تنجح المشاريع أو تُخفق.',
        },
        {
          id: '02',
          tag: 'الانطلاق',
          title: 'من مهندس مبتدئ إلى كبير مهندسي التخطيط',
          period: '٢٠١٤ – ٢٠١٨',
          desc: 'بدأ كمهندس تخطيط مبتدئ في مجموعة طلعت مصطفى، ثم انتقل إلى كبير مهندسي التخطيط وضبط التكاليف في AFD للاستشارات — بناء خبرة عميقة في الجدولة الأساسية والقيمة المكتسبة وإدارة المكتب الفني.',
        },
        {
          id: '03',
          tag: 'الحجم',
          title: 'كبير مهندسي التخطيط — المقاولون العرب',
          period: '٢٠١٨ – ٢٠٢١',
          desc: 'انضم إلى المقاولون العرب في مشاريع بنية تحتية وطنية كبرى — شبكات مياه الشرب والصرف الصحي والري في مصر — مع إتمام الماجستير في جامعة عين شمس. تقاطع التنفيذ على نطاق واسع مع الصرامة الأكاديمية.',
        },
        {
          id: '04',
          tag: 'القيادة والبحث',
          title: 'قائد فريق التخطيط والدكتوراه',
          period: '٢٠٢١ – ٢٠٢٤',
          desc: 'قاد فرق التخطيط وضبط التكاليف في Red Sea International (RSI) وأكمل الدكتوراه في إدارة المشاريع من جامعة عين شمس، ونشر أبحاثًا محكّمة في إدارة الواجهات والتحسين المتعدد الأهداف للمشاريع الضخمة.',
        },
        {
          id: '05',
          tag: 'الآن',
          title: 'ماجستير إدارة أعمال · قائد فريق تخطيط، الرياض',
          period: '٢٠٢٥ – الحاضر',
          desc: 'يقود حاليًا فرق التخطيط في السلومي وشركاه بالرياض، ويتابع ماجستير إدارة الأعمال من Brooklyn Business School — موظِّفًا أكثر من ١٣ سنة من خبرة ضبط البنية التحتية في مشاريع الإنشاء والصيانة عبر المملكة.',
        },
      ],
    },

    about: {
      sectionLabel: 'القصة',
      h2Line1: 'التخطيط الجيد ليس أوراقًا —',
      h2Line2: 'بل النظام الذي يُبقي المشروع صادقًا.',
      p1: 'بدأ عبدالله حسني من مواقع التنفيذ، وتدرّج في أحد أهم التخصصات التي تحدد بهدوء نجاح أو فشل أي مشروع: ضبط المشاريع. خلال أكثر من ١٣ عامًا انتقل من تخطيط المواقع إلى قيادة فرق التخطيط وضبط التكاليف في كبرى مشاريع البنية التحتية في مصر — شبكات مياه الشرب والصرف الصحي والري، ومشاريع كبرى مع جهات حكومية والقوات المسلحة.',
      p2: 'قبل أن ينقل هذه الخبرة إلى مشاريع الإنشاء والصيانة في المملكة العربية السعودية، حصل على الماجستير والدكتوراه في إدارة المشاريع وماجستير إدارة الأعمال، ونشر أبحاثًا محكّمة في تحسين الأداء وإدارة الواجهات للمشاريع الضخمة. فلسفته: التخطيط الجيد ليس أوراقًا — بل النظام الذي يُبقي المشروع صادقًا مع الوقت والتكلفة والمخاطر.',
      pullQuote:
        '«التخطيط الجيد ليس أوراقًا — بل النظام الذي يُبقي المشروع صادقًا مع الوقت والتكلفة والمخاطر.»',
      chapters: [
        {
          id: '01',
          phase: 'بكالوريوس الهندسة الإنشائية — الأساس',
          copy: 'درجة في الهندسة الإنشائية بتخصص إدارة المشاريع — مبنية على فهم أن المشاريع تنجح بالهيكل لا بالصدفة. تخرّج بتقدير امتياز من المعهد العالي للهندسة، واضعًا الأساس التقني لكل ما تلاه.',
        },
        {
          id: '02',
          phase: 'مجموعة طلعت مصطفى وAFD — التعلّم',
          copy: 'الأعوام الأولى أرست التخصصات الجوهرية: الجدولة الأساسية، ومتابعة التكاليف، وإدارة المكتب الفني. الانتقال من أحد أكبر المطورين في مصر إلى شركة استشارات دولية أضاف المنظور التجاري إلى خبرة الموقع.',
        },
        {
          id: '03',
          phase: 'المقاولون العرب والماجستير — الحجم',
          copy: 'العمل على بنية تحتية وطنية — شبكات مياه الشرب والصرف والري — في مصر أظهر ما يبدو عليه ضبط المشاريع على نطاق حقيقي: آلاف الأنشطة، وواجهات متعددة، وجهات حكومية وقوات مسلحة. والماجستير من عين شمس رسّخ ما أثبتته الممارسة.',
        },
        {
          id: '04',
          phase: 'RSI والدكتوراه — البحث',
          copy: 'قيادة فرق التخطيط في RSI مع إتمام الدكتوراه ونشر أبحاث محكّمة أفرز تركيبة نادرة: القدرة على الجمع بين التنفيذ التنفيذي والبحث المنهجي. الأبحاث في إدارة الواجهات والتحسين المتعدد الأهداف تجسّر الفجوة بين الأطر الأكاديمية والتنفيذ العملي.',
        },
        {
          id: '05',
          phase: 'السلومي وشركاه وماجستير الأعمال — الحاضر',
          copy: 'السلومي وشركاه في الرياض يمثّل الفصل الحالي: توظيف أكثر من ١٣ سنة من خبرة ضبط البنية التحتية في مشاريع الإنشاء والصيانة عبر المملكة، بينما يضيف ماجستير إدارة الأعمال الاتساع التجاري والاستراتيجي إلى العمق التقني.',
        },
      ],
    },

    expertise: {
      sectionLabel: 'محاور الخبرة الأساسية',
      h2: 'ضبط مشاريع متكامل. مُصمَّم للتسليم.',
      subCopy:
        'التخطيط بلا ضبط تكاليف قائمة أمنيات. وضبط التكاليف بلا تحليل تأخيرات ردة فعل. كل قدرة تعزز الأخرى للإبقاء على المشروع صادقًا مع الوقت والميزانية والمخاطر.',
      workWithMe: 'تعاون معي',
      cards: [
        {
          number: '01',
          title: 'التخطيط والجدولة',
          domain: 'الأساسيات · التقدم · الاسترداد',
          why: 'الجدول بلا انضباط مجرد ديكور.',
          what: 'جداول أساسية وتفصيلية وخطط استرداد بـ Primavera P6 و Microsoft Project. متابعة التقدم مقابل الخطة ورصد الانحرافات مبكرًا وجداول نظرة مستقبلية تُبقي فرق الموقع أمينة حيال ما يجري فعلًا.',
          tags: ['Primavera P6', 'MS Project', 'خطط الاسترداد', 'النظرة المستقبلية'],
        },
        {
          number: '02',
          title: 'ضبط التكاليف والقيمة المكتسبة',
          domain: 'التنبؤ · القيمة · القرارات',
          why: 'تجاوزات الميزانية دائمًا اكتشاف متأخر لمشاكل مبكرة.',
          what: 'التنبؤ بالتكاليف، وإدارة القيمة المكتسبة (EVM)، وتقارير مؤشرات الأداء، وتحويل بيانات المشروع إلى قرارات واضحة للإدارة العليا. CPI وSPI والمنحنيات S مترجمة إلى إجراء لا مجرد أرقام.',
          tags: ['القيمة المكتسبة (EVM)', 'التنبؤ بالتكاليف', 'تقارير KPI', 'منحنيات S'],
        },
        {
          number: '03',
          title: 'تحليل التأخيرات وعقود فيديك',
          domain: 'المطالبات · مد المدة · العقود',
          why: 'التأخير يكلّف مالًا. المطالبة باسترداده تتطلب دليلًا.',
          what: 'تحليل التأخيرات، ومطالبات مد المدة (EOT)، وإدارة عقود FIDIC — من المبادئ والاستحقاق إلى تفادي النزاعات وتسويتها. ممارس عقود فيديك (FCP) بخبرة عملية في مطالبات البنية التحتية والإنشاء.',
          tags: ['تحليل التأخيرات', 'عقود FIDIC', 'مطالبات EOT', 'تسوية النزاعات'],
        },
        {
          number: '04',
          title: 'البيانات وتكامل BIM',
          domain: 'Excel · Revit · Navisworks',
          why: 'لوحة البيانات التي لا تدفع قرارات مجرد رسم بياني.',
          what: 'لوحات بيانات Excel متقدمة وتحليل بيانات للتقارير، بالإضافة إلى تنسيق BIM بـ Revit و Navisworks لإدارة المشاريع القائمة على النموذج. تحويل بيانات المشروع المعقدة إلى معلومات واضحة قابلة للتنفيذ.',
          tags: ['Excel المتقدم', 'BIM (Revit)', 'Navisworks', 'لوحات البيانات'],
        },
      ],
    },

    certs: {
      sectionLabel: 'الشهادات والأبحاث',
      h2Line1: 'اعتمادات احترافية،',
      h2Line2: 'منشورات وتعلّم مستمر.',
      body: 'شهادات احترافية في ضبط المشاريع والمشتريات وإدارة العقود — إلى جانب أبحاث أكاديمية محكّمة نُشرت في مؤتمرات ومجلات دولية. شهادات بدون تنزيل (نسخ نظيفة قيد الاستكمال): ممارس عقود فيديك (FCP) · شهادة نقابة المهندسين · عضوية PMA.',
      closingP:
        'دورات وتأهيلات إضافية: Primavera P6 · TILOS · تحليل التأخيرات · BIM (Revit و Navisworks) · Excel المتقدم ولوحات البيانات · GIS · SAP2000/ETABS/SAFE · تطوير الويب · شبكات المياه والصرف والسيول و Civil 3D · تصميم الطرق والكباري.',
      inDevelopment: 'تعلّم مستمر',
      viewCert: 'عرض / تحميل',
      cards: [
        {
          number: '01',
          title: 'ورشة ضبط التكاليف (CCW)',
          domain: 'CCW · شهادة',
          why: 'ضبط التكاليف هو ما يُحدد نجاح المشروع ماليًا أو فشله.',
          what: 'شهادة تغطي متابعة التكاليف وإدارة الميزانية وقياس الأداء المالي لمشاريع الإنشاء — تحويل بيانات الإنفاق الخام إلى معلومات مشروع ذات معنى.',
          tags: ['ضبط التكاليف', 'الميزانية', 'الأداء المالي'],
          fileUrl: '/certs/ccw.pdf',
        },
        {
          number: '02',
          title: 'مشتريات MEP للإنشاء',
          domain: 'MEP · مشتريات',
          why: 'مشتريات MEP بند في المسار الحرج لكل مشروع إنشائي كبير.',
          what: 'شهادة في مشتريات أنظمة MEP للإنشاء — المواصفات والمناقصات وإدارة العقود للأعمال الميكانيكية والكهربائية والسباكة في المشاريع الكبرى.',
          tags: ['MEP', 'المشتريات', 'الإنشاء'],
          fileUrl: '/certs/mep-procurement.pdf',
        },
        {
          number: '03',
          title: 'تنسيق MEP — MEPCA',
          domain: 'MEPCA · التنسيق',
          why: 'التنسيق الفعّال لـ MEP يمنع التعارضات المكلفة في الموقع.',
          what: 'شهادة في تنسيق MEP واكتشاف التعارضات للمشاريع الإنشائية الكبيرة — باستخدام BIM وأدوات التنسيق لحل التعارضات قبل أن تصبح مشاكل ميدانية.',
          tags: ['MEP', 'تنسيق BIM', 'اكتشاف التعارضات'],
          fileUrl: '/certs/mepca.pdf',
        },
        {
          number: '04',
          title: 'بحث منشور — مجلة PES',
          domain: 'بحث · نشر',
          why: 'البحث المحكّم يُحوّل الممارسة إلى معرفة قابلة للتوسع.',
          what: 'مؤلف منشور في مجلة PES (م٧ ع١، ٢٠٢٤) حول نظام إدارة الواجهات للمشاريع الضخمة. أوراق بحثية في ICSGE (٢٠٢٤، عين شمس) وASAT حول التحسين المتعدد الأهداف والمفاضلة بين الوقت والتكلفة.',
          tags: ['البحث العلمي', 'إدارة الواجهات', 'المشاريع الضخمة'],
          fileUrl: '/certs/pes-author.pdf',
        },
      ],
    },

    credentials: {
      sectionLabel: 'الشهادات والخبرات',
      h2: 'التعليم والخبرة والاعتمادات',
      educationLabel: 'التعليم',
      experienceLabel: 'الخبرة المهنية',
      stats: [
        { value: '١٣+', label: 'سنوات في ضبط المشاريع والبنية التحتية' },
        { value: 'PhD', label: 'هندسة إنشائية · إدارة المشاريع' },
        { value: 'FIDIC', label: 'ممارس عقود · FCP 2026' },
        { value: '٤+', label: 'أبحاث محكّمة منشورة' },
      ],
      education: [
        {
          degree: 'ماجستير إدارة أعمال',
          inst: 'Brooklyn Business School',
          year: '٢٠٢٥',
          tag: 'الأعمال · الاستراتيجية · المالية',
        },
        {
          degree: 'دكتوراه — هندسة إنشائية (إدارة مشاريع)',
          inst: 'جامعة عين شمس',
          year: '٢٠٢٤',
          tag: 'البحث · إدارة الواجهات · التحسين',
        },
        {
          degree: 'ماجستير — هندسة إنشائية (إدارة مشاريع)',
          inst: 'جامعة عين شمس',
          year: '٢٠١٨',
          tag: 'التخطيط · ضبط التكاليف · الجدولة',
        },
        {
          degree: 'بكالوريوس — هندسة إنشائية (إدارة مشاريع)',
          inst: 'المعهد العالي للهندسة',
          year: '٢٠١٢',
          tag: 'امتياز · تخصص إدارة المشاريع',
        },
      ],
      roles: [
        {
          title: 'قائد فريق التخطيط',
          org: 'السلومي وشركاه، الرياض',
          period: '٢٠٢٥ – الحاضر',
          tag: 'الدور الحالي',
        },
        {
          title: 'قائد فريق التخطيط وضبط التكاليف',
          org: 'Red Sea International (RSI)',
          period: '٢٠٢١ – ٢٠٢٤',
          tag: 'البنية التحتية · EPC',
        },
        {
          title: 'كبير مهندسي التخطيط',
          org: 'المقاولون العرب',
          period: '٢٠١٨ – ٢٠٢١',
          tag: 'البنية التحتية الوطنية · مصر',
        },
        {
          title: 'كبير مهندسي التخطيط وضبط التكاليف',
          org: 'AFD للاستشارات',
          period: '٢٠١٥ – ٢٠١٨',
          tag: 'المكتب الفني · الاستشارات',
        },
        {
          title: 'مهندس تخطيط مبتدئ',
          org: 'مجموعة طلعت مصطفى',
          period: '٢٠١٤ – ٢٠١٥',
          tag: 'الأساس',
        },
      ],
    },

    statsBar: {
      items: [
        { value: '١٣+', label: 'سنة خبرة' },
        { value: 'PhD', label: 'دكتوراه إدارة مشاريع' },
        { value: '٧', label: 'أبحاث منشورة' },
        { value: 'FIDIC', label: 'ممارس عقود معتمد (FCP)' },
      ],
    },

    trackRecord: {
      sectionLabel: 'سجل المشاريع',
      h2: 'سجل المشاريع',
      sub: 'مختارات من مشاريع البنية التحتية والإنشاءات الكبرى.',
      cards: [
        {
          number: '٠١',
          title: 'شبكات مياه الشرب والصرف الصحي القومية',
          scope: 'برنامج حياة كريمة — أسيوط، دمياط، القليوبية، الجيزة',
          scale: 'بنية تحتية وطنية · مصر',
        },
        {
          number: '٠٢',
          title: 'بنية تحتية للقوات المسلحة',
          scope: 'محطات رفع ومعالجة مياه الصرف الصحي — سوهاج، الدقهلية، الشرقية',
          scale: 'حكومي · EPC',
        },
        {
          number: '٠٣',
          title: 'مشروع جيفيرا',
          scope: '١٠٠ وحدة سكنية بالهيكل الأساسي',
          scale: '٩٠٠ مليون جنيه',
        },
        {
          number: '٠٤',
          title: 'مشروع جولز',
          scope: '٤ مراحل × ٦٠ وحدة تشطيب',
          scale: '٧٠٠ مليون جنيه',
        },
        {
          number: '٠٥',
          title: 'إنشاء وصيانة بالمملكة العربية السعودية',
          scope: 'شبكات صرف (بقيق)، تطوير طرق، تجهيز مواقع بحرية',
          scale: 'المملكة العربية السعودية · متعدد النطاقات',
        },
        {
          number: '٠٦',
          title: 'التنمية الزراعية وتطوير الأراضي',
          scope: 'محور الضبعة ومشاريع الزراعة المستدامة الوطنية',
          scale: 'تنمية وطنية · مصر',
        },
      ],
    },

    research: {
      sectionLabel: 'الأبحاث والمنشورات',
      h2: 'الأبحاث والمنشورات',
      sub: 'أبحاث محكّمة في تحسين الأداء وإدارة الواجهات في الإنشاءات.',
      viewPaper: 'عرض البحث',
      papers: [
        {
          number: '٠١',
          title: 'Full-Stack Web Development Interface Management System for Mega Projects',
          venue: 'مجلة PES، م٧ ع١ (٢٠٢٤)',
          fileUrl: '/certs/pes-author.pdf',
        },
        {
          number: '٠٢',
          title: 'Developing an Interface Management for Mega Projects',
          venue: 'المؤتمر الدولي السادس عشر للهندسة الإنشائية، جامعة عين شمس (٢٠٢٤)',
          fileUrl: null,
        },
        {
          number: '٠٣',
          title: 'Elitist Multi-Objective Genetic Algorithms for Time-Cost Trade-off in Construction',
          venue: 'المؤتمر الدولي الخامس عشر للهندسة الإنشائية، جامعة عين شمس',
          fileUrl: null,
        },
        {
          number: '٠٤',
          title: 'Multi-Objective Genetic Algorithm Optimisation in Construction Management',
          venue: 'مؤتمر ASAT (٢٠١٧)',
          fileUrl: null,
        },
        {
          number: '٠٥',
          title: 'Generalised Julia Algorithm in Construction Management Optimisation',
          venue: 'مؤتمر التكنولوجيا، سان فرانسيسكو (٢٠١٦)',
          fileUrl: null,
        },
        {
          number: '٠٦',
          title: 'Simplified Genetic Time-Cost Optimisation for Construction Projects',
          venue: 'لندن (٢٠١٦)',
          fileUrl: null,
        },
        {
          number: '٠٧',
          title: 'Construction Management Optimisation',
          venue: 'مؤتمر جامعة طنطا (٢٠١٩)',
          fileUrl: null,
        },
      ],
    },

    contact: {
      sectionLabel: 'تواصل',
      h2: 'لنُنجز شيئًا صحيحًا',
      subCopy:
        'متاح لأدوار ضبط المشاريع والتخطيط وإدارة التكاليف والاستشارات في المملكة العربية السعودية والمنطقة. أرحّب بالمحادثات الجادة والتعاون المهني.',
      linkedin: { label: 'لينكدإن', sub: 'تواصل مهنيًا', cta: 'عرض الملف الشخصي' },
      email: { label: 'البريد الإلكتروني', sub: 'أرسل رسالة مباشرة', cta: 'تواصل معي' },
      cv: { label: 'تحميل السيرة الذاتية', sub: 'اطّلع على المؤهلات الكاملة', cta: 'تحميل' },
      letConnect: {
        title: 'لنتواصل',
        sub: 'ضبط المشاريع · التخطيط · التسليم.',
      },
      availabilityNote: 'متاح لأدوار ضبط المشاريع والتخطيط والاستشارات في السعودية والمنطقة.',
    },

    footer: {
      tagline: '© ٢٠٢٦ · ضبط المشاريع · التخطيط · التسليم',
      designedBy: 'تصميم وتطوير',
      agencyTagline: 'ضبط المشاريع · التخطيط · التميز',
      personName: 'عبدالله حسني',
      agencyName: 'AH Portfolio',
      agencyUrl: '#',
      ascendraEyebrow: 'DESIGNED & DEVELOPED BY',
      ascendraWordmark: 'ASCENDRA',
      ascendraLinkLabel: 'ascendrabyhosam.com',
      ascendraLinkHref: 'https://ascendrabyhosam.com',
    },
  },
} as const
