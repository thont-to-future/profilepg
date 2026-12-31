(function () {
  'use strict';

  const translations = {
    vi: {
      skipLink: 'Chuyển tới nội dung chính',
      navClaws: 'Ngũ Trảo',
      navExperience: 'Kinh nghiệm',
      navEducation: 'Học vấn',
      navContact: 'Liên hệ',
      heroMotif: 'Ngũ Trảo Kim Long, bản mệnh Kim tuổi Thìn',
      heroRole: 'Fullstack Java Developer',
      heroSummary:
        'Hơn 6 năm thiết kế và phát triển các hệ thống web doanh nghiệp từ nền tảng Java Spring ở backend đến TypeScript và Design System ở frontend. Tập trung vào kiến trúc bền vững, hiệu năng thực tế và trải nghiệm giao diện nhất quán.',
      ctaExperience: 'Xem kinh nghiệm',
      ctaContact: 'Liên hệ làm việc',
      factExpLabel: 'Thực chiến',
      factExpValue: 'Từ tháng 12/2020 tại Kinjiro Co., Ltd',
      factFocusLabel: 'Trọng tâm',
      factFocusValue: 'Java Spring, TypeScript, DDD, Design System',
      factLocationLabel: 'Nơi làm việc',
      factLocationValue: 'Vân Canh, Sơn Đồng, Hà Nội',
      dragonCaption:
        'Kéo trực tiếp để xoay Ngũ Trảo Kim Long 3D — năm móng vàng đại diện cho năm trụ cột kỹ thuật tôi rèn giũa mỗi ngày.',
      scrollHint: 'Cuộn xuống hoặc kéo rồng 3D để khám phá',
      scene2Kicker: 'Ngũ Trảo — Năm trụ cột kỹ thuật',
      scene2Title: 'Cân bằng giữa chiều sâu hệ thống và độ sắc nét giao diện',
      scene2Body:
        'Từ lõi Java Spring, PostgreSQL và MSSQL phía hậu phương đến TypeScript, Knockout.js và thư viện UI tái sử dụng — mỗi lớp kỹ thuật được rèn giũa để vận hành bền bỉ cùng nhau.',
      scene2Cta: 'Khám phá Ngũ Trảo',
      scene3Kicker: 'Kinjiro Co., Ltd — 12/2020 đến nay',
      scene3Title: 'Kiến trúc Domain Driven Design bốn tầng mạch lạc',
      scene3Body:
        'Phân tách rạch ròi Presentation, Application, Domain và Infrastructure để hệ thống doanh nghiệp dễ mở rộng, dễ kiểm thử và giúp cả đội kỹ sư phối hợp nhịp nhàng trong Agile Scrum.',
      scene3Cta: 'Đọc chi tiết hành trình',
      clawsTitle: 'Ngũ Trảo kỹ thuật',
      clawsLead:
        'Giống như thế đứng vững chãi của Kim Long năm móng, năng lực kỹ thuật của tôi được dựng trên năm trụ cột gắn kết giữa chiều sâu backend và độ sắc nét của giao diện.',
      claw1Index: 'Nhất Trảo',
      claw1Name: 'Hậu phương Java & Backend',
      claw1Desc:
        'Xây dựng và duy trì các ứng dụng doanh nghiệp quy mô lớn với Java Spring. Chú trọng cấu trúc dịch vụ sạch, giao tiếp API bảo mật, tốc độ phản hồi ổn định và khả năng chịu tải lâu dài.',
      claw2Index: 'Nhị Trảo',
      claw2Name: 'Kiến trúc & Miền nghiệp vụ',
      claw2Desc:
        'Áp dụng Domain Driven Design (DDD) để phân tách rõ ràng giữa nghiệp vụ cốt lõi và hạ tầng kỹ thuật. Nhờ đó mã nguồn dễ mở rộng, giảm xung đột khi nhiều kỹ sư cùng phát triển và dễ kiểm thử.',
      claw3Index: 'Tam Trảo',
      claw3Name: 'Giao diện & Design System',
      claw3Desc:
        'Phát triển các thành phần giao diện tái sử dụng và đóng góp trực tiếp vào Design System của công ty. Kết hợp tư duy kỹ sư với công cụ thiết kế để giữ trải nghiệm người dùng nhất quán và nâng cao năng suất cả đội.',
      claw4Index: 'Tứ Trảo',
      claw4Name: 'Dữ liệu & Hạ tầng triển khai',
      claw4Desc:
        'Thiết kế lược đồ cơ sở dữ liệu đảm bảo tính toàn vẹn và tối ưu hiệu năng truy vấn trên PostgreSQL và MSSQL. Vận hành quy trình đóng gói, tích hợp và triển khai ổn định qua Docker, WildFly và Jenkins.',
      claw5Index: 'Ngũ Trảo',
      claw5Name: 'Dẫn dắt & Quy trình kỹ thuật',
      claw5Desc:
        'Cộng tác chặt chẽ trong đội nhóm đa chức năng theo Agile Scrum: lập kế hoạch sprint, đánh giá chất lượng mã nguồn qua code review, quản trị rủi ro và phân tích vấn đề một cách có hệ thống.',
      specCore: 'Công nghệ cốt lõi',
      expTitle: 'Kinh nghiệm làm việc',
      expRole: 'Fullstack Java Developer',
      expTenure: 'Tháng 12/2020 – Hiện tại',
      dddTitle: 'Cấu trúc 4 tầng DDD đang áp dụng',
      dddPresentation: 'UI Components, Design System, API Gateway',
      dddApplication: 'Use Cases, điều phối luồng nghiệp vụ',
      dddDomain: 'Thực thể cốt lõi, quy tắc nghiệp vụ',
      dddInfra: 'PostgreSQL, MSSQL, dịch vụ tích hợp',
      exp1Title: 'Phát triển hệ thống doanh nghiệp toàn phần',
      exp1Body:
        'Phát triển và bảo trì các ứng dụng doanh nghiệp với Java (Spring) ở backend cùng JavaScript/TypeScript, HTML, CSS, Knockout.js và Lodash ở frontend, đảm bảo vận hành ổn định trên môi trường sản xuất.',
      exp2Title: 'Áp dụng kiến trúc Domain Driven Design',
      exp2Body:
        'Tổ chức mã nguồn theo bốn tầng Domain, Application, Infrastructure và Presentation, nâng cao khả năng mở rộng, giảm chi phí bảo trì và giúp các thành viên phối hợp mạch lạc hơn.',
      exp3Title: 'Xây dựng Design System & Thư viện giao diện',
      exp3Body:
        'Thiết kế và phát triển các thành phần UI tái sử dụng cho Design System nội bộ, cải thiện trải nghiệm người dùng cuối đồng thời tăng tốc độ phát triển tính năng mới của cả đội.',
      exp4Title: 'Tối ưu cơ sở dữ liệu & Thiết kế API',
      exp4Body:
        'Triển khai giải pháp cơ sở dữ liệu trên PostgreSQL và MSSQL đảm bảo tính nhất quán dữ liệu và hiệu năng truy vấn. Thiết kế các API theo chuẩn mực giúp giao tiếp giữa các dịch vụ an toàn và nhanh chóng.',
      exp5Title: 'Cộng tác Agile Scrum & Đảm bảo chất lượng',
      exp5Body:
        'Tham gia đầy đủ các nghi thức Agile Scrum từ lập kế hoạch sprint đến review và retrospective. Thực hiện code review, viết unit test và xử lý lỗi chuyên sâu để giữ độ tin cậy cho từng bản phát hành.',
      eduTitle: 'Học vấn',
      eduSchool: 'Đại học Kinh doanh và Công nghệ Hà Nội',
      eduPeriod: 'Tháng 08/2018 – Tháng 08/2022',
      eduMajor: 'Chuyên ngành: Công nghệ Thông tin',
      eduGpa: 'Điểm trung bình tích lũy: 3.32 / 4.0',
      goalTitle: 'Định hướng phát triển',
      goalStatement:
        'Mục tiêu dài hạn của tôi là đảm nhận vai trò Senior Fullstack Developer / Technical Lead — dẫn dắt đội ngũ kỹ thuật và đưa ra giải pháp trọn vẹn từ kiến trúc đến trải nghiệm sản phẩm.',
      goal1: 'Đào sâu kiến trúc hệ thống, tối ưu hiệu năng và tư duy thiết kế giao diện.',
      goal2: 'Xây dựng và duy trì Design System nhất quán cho các sản phẩm quy mô lớn.',
      goal3: 'Mở rộng chiều sâu về công nghệ điện toán đám mây, công cụ mới và văn hóa code review.',
      contactTitle: 'Kết nối cho dự án tiếp theo',
      contactLead:
        'Sẵn sàng trao đổi về các vị trí Senior Fullstack Java Developer, Technical Lead hoặc các bài toán kiến trúc hệ thống và Design System.',
      chopLabel: 'Ấn triện Ngũ Trảo Kim Long',
      phoneLabel: 'Điện thoại',
      locationLabel: 'Địa chỉ',
      copyAction: 'Sao chép',
      copiedAction: 'Đã chép',
      copiedStatus: 'Đã sao chép vào bộ nhớ tạm.',
      footerNote: 'Thọ Nguyễn, Hà Nội'
    },
    en: {
      skipLink: 'Skip to main content',
      navClaws: 'Five Claws',
      navExperience: 'Experience',
      navEducation: 'Education',
      navContact: 'Contact',
      heroMotif: 'Five-Clawed Golden Dragon, Metal Element',
      heroRole: 'Fullstack Java Developer',
      heroSummary:
        'Over 6 years building enterprise web applications from Java Spring backends to TypeScript frontends and Design Systems. Focused on durable system architecture, practical performance, and consistent user interfaces.',
      ctaExperience: 'View experience',
      ctaContact: 'Get in touch',
      factExpLabel: 'Experience',
      factExpValue: 'Since Dec 2020 at Kinjiro Co., Ltd',
      factFocusLabel: 'Core focus',
      factFocusValue: 'Java Spring, TypeScript, DDD, Design System',
      factLocationLabel: 'Location',
      factLocationValue: 'Van Canh, Son Dong, Ha Noi',
      dragonCaption:
        'Drag directly to rotate the 3D Five-Clawed Golden Dragon, representing five forged engineering pillars.',
      scrollHint: 'Scroll down or drag the 3D dragon to explore',
      scene2Kicker: 'Five Claws — Five engineering pillars',
      scene2Title: 'Balancing backend depth with interface precision',
      scene2Body:
        'From Java Spring, PostgreSQL, and MSSQL at the core to TypeScript, Knockout.js, and reusable UI libraries — every layer is crafted to work cleanly together.',
      scene2Cta: 'Explore Five Claws',
      scene3Kicker: 'Kinjiro Co., Ltd — Dec 2020 to present',
      scene3Title: 'Four-layer Domain Driven Design in practice',
      scene3Body:
        'Separating Presentation, Application, Domain, and Infrastructure so enterprise systems stay scalable, testable, and effortless for Agile Scrum teams to evolve.',
      scene3Cta: 'Read full experience',
      clawsTitle: 'The Five Claws of Craft',
      clawsLead:
        'Grounded in the poise of the Five-Clawed Golden Dragon, my engineering practice rests on five connected pillars bridging backend depth and interface precision.',
      claw1Index: 'First Claw',
      claw1Name: 'Java & Backend Core',
      claw1Desc:
        'Developing and maintaining enterprise applications with Java Spring. Focused on clean service boundaries, secure API communication, reliable response times, and long-term maintainability.',
      claw2Index: 'Second Claw',
      claw2Name: 'Architecture & Domain Design',
      claw2Desc:
        'Applying Domain Driven Design (DDD) to separate core business logic from technical infrastructure, keeping systems scalable, testable, and straightforward for teams to evolve.',
      claw3Index: 'Third Claw',
      claw3Name: 'Interface & Design System',
      claw3Desc:
        'Building reusable UI components and contributing directly to the company Design System. Pairing engineering discipline with design tools to keep interfaces cohesive and speed up delivery.',
      claw4Index: 'Fourth Claw',
      claw4Name: 'Data & Delivery Infrastructure',
      claw4Desc:
        'Designing PostgreSQL and MSSQL schemas for data consistency and query performance, supported by dependable packaging and deployment workflows with Docker, WildFly, and Jenkins.',
      claw5Index: 'Fifth Claw',
      claw5Name: 'Leadership & Engineering Process',
      claw5Desc:
        'Collaborating across Agile Scrum teams through sprint planning, code reviews, risk management, and structured problem solving to ship dependable releases.',
      specCore: 'Core capabilities',
      expTitle: 'Work experience',
      expRole: 'Fullstack Java Developer',
      expTenure: 'Dec 2020 – Present',
      dddTitle: '4-layer DDD structure in practice',
      dddPresentation: 'UI Components, Design System, API Gateway',
      dddApplication: 'Use Cases and workflow orchestration',
      dddDomain: 'Core entities and business rules',
      dddInfra: 'PostgreSQL, MSSQL, external integrations',
      exp1Title: 'End-to-end enterprise application development',
      exp1Body:
        'Developed and maintained enterprise applications using Java (Spring) for backend services and JavaScript/TypeScript, HTML, CSS, Knockout.js, and Lodash for frontend interfaces.',
      exp2Title: 'Domain Driven Design architecture',
      exp2Body:
        'Organized project codebases into Domain, Application, Infrastructure, and Presentation layers, improving scalability, maintainability, and cross-team collaboration.',
      exp3Title: 'Reusable UI & Design System ownership',
      exp3Body:
        'Built reusable UI components and contributed to the internal Design System, elevating UI/UX consistency and developer productivity across feature teams.',
      exp4Title: 'Database optimization & API design',
      exp4Body:
        'Designed and implemented PostgreSQL and MSSQL database solutions for consistency and speed, alongside secure, high-performance APIs connecting internal services.',
      exp5Title: 'Agile Scrum collaboration & code quality',
      exp5Body:
        'Worked closely with cross-functional teams in sprint planning, stand-ups, reviews, and retrospectives. Conducted code reviews, wrote unit tests, and resolved complex defects.',
      eduTitle: 'Education',
      eduSchool: 'Hanoi University of Business and Technology',
      eduPeriod: 'Aug 2018 – Aug 2022',
      eduMajor: 'Major: Information Technology',
      eduGpa: 'GPA: 3.32 / 4.0',
      goalTitle: 'Next horizon',
      goalStatement:
        'My long-term goal is to grow into a Senior Fullstack Developer / Technical Lead — guiding engineering teams and delivering end-to-end solutions for high-quality products.',
      goal1: 'Deepen expertise in system architecture, performance optimization, and interface design.',
      goal2: 'Build and maintain consistent Design Systems that scale with product teams.',
      goal3: 'Broaden cloud engineering depth, emerging tooling, and collaborative code review craft.',
      contactTitle: 'Start a conversation',
      contactLead:
        'Open to discussing Senior Fullstack Java Developer, Technical Lead opportunities, system architecture, and Design System initiatives.',
      chopLabel: 'Five-Clawed Golden Dragon personal seal',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      copyAction: 'Copy',
      copiedAction: 'Copied',
      copiedStatus: 'Copied to clipboard.',
      footerNote: 'Tho Nguyen, Ha Noi'
    }
  };

  let currentLang = 'vi';

  // 1. Five Claws Tab Navigation (with full keyboard support)
  const tabs = Array.from(document.querySelectorAll('.claw-tab'));
  const panels = Array.from(document.querySelectorAll('.claw-panel'));

  function activateTab(index) {
    tabs.forEach((tab, i) => {
      const isActive = i === index;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel, i) => {
      const isActive = i === index;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(index));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        const next = (index + 1) % tabs.length;
        activateTab(next);
        tabs[next].focus();
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = (index - 1 + tabs.length) % tabs.length;
        activateTab(prev);
        tabs[prev].focus();
      } else if (event.key === 'Home') {
        event.preventDefault();
        activateTab(0);
        tabs[0].focus();
      } else if (event.key === 'End') {
        event.preventDefault();
        activateTab(tabs.length - 1);
        tabs[tabs.length - 1].focus();
      }
    });
  });

  // 2. Bilingual Switcher (VI / EN)
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang && lang !== currentLang) {
        applyLanguage(lang);
      }
    });
  });

  // 3. Copy to Clipboard with Clear State Feedback
  const copyStatus = document.getElementById('copy-status');
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        const dict = translations[currentLang];
        btn.textContent = dict.copiedAction;
        if (copyStatus) copyStatus.textContent = dict.copiedStatus;
        window.setTimeout(() => {
          btn.textContent = translations[currentLang].copyAction;
          if (copyStatus) copyStatus.textContent = '';
        }, 2000);
      } catch {
        // Fallback if clipboard API is unavailable on file://
        const temp = document.createElement('input');
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        btn.textContent = translations[currentLang].copiedAction;
        window.setTimeout(() => {
          btn.textContent = translations[currentLang].copyAction;
        }, 2000);
      }
    });
  });

  // 4. Subtle Metallic Sheen on Dragon Centerpiece
  const dragonFrame = document.querySelector('.dragon-frame');
  if (dragonFrame && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dragonFrame.addEventListener('pointermove', (event) => {
      const rect = dragonFrame.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      dragonFrame.style.setProperty('--sheen-x', `${x.toFixed(1)}%`);
      dragonFrame.style.setProperty('--sheen-y', `${y.toFixed(1)}%`);
    });
  }
})();
