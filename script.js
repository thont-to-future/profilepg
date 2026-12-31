(function () {
  'use strict';

  const translations = {
    vi: {
      skipLink: 'Chuyển tới nội dung chính',
      navClaws: 'Ngũ Trảo',
      navExperience: 'Kinh nghiệm',
      navProjects: 'Dự án',
      navEducation: 'Học vấn',
      navContact: 'Liên hệ',
      heroMotif: 'Ngũ Trảo Kim Long, bản mệnh Kim tuổi Thìn',
      heroRole: 'Fullstack Java Developer · AI-Driven Development',
      heroSummary:
        'Hơn 4 năm phát triển hệ thống web doanh nghiệp cho sản phẩm quản lý nhân sự – chấm công, từ Java Spring ở backend đến TypeScript, Vue và Design System ở frontend. Hiện phát triển chức năng theo quy trình AI-DLC và tự xây công cụ AI giúp cả đội review tài liệu, quản lý ticket nhanh hơn.',
      ctaExperience: 'Xem kinh nghiệm',
      ctaContact: 'Liên hệ làm việc',
      factExpLabel: 'Thực chiến',
      factExpValue: 'Kinjiro Co., Ltd từ 09/2022 (chính thức 12/2022)',
      factFocusLabel: 'Trọng tâm',
      factFocusValue: 'Java Spring · TypeScript/Vue · DDD · AI-DLC',
      factLocationLabel: 'Nơi làm việc',
      factLocationValue: 'Vân Canh, Sơn Đồng, Hà Nội',
      scrollHint: 'Cuộn xuống hoặc kéo rồng 3D để xoay 360°',
      scene2Kicker: 'Ngũ Trảo — Năm trụ cột kỹ thuật',
      scene2Title: 'Chiều sâu hệ thống, độ sắc nét giao diện và sức bật của AI',
      scene2Body:
        'Từ lõi Java Spring và cơ sở dữ liệu doanh nghiệp, qua TypeScript, Vue và thư viện UI dùng chung, đến các công cụ AI tự động hóa việc lặp lại — mỗi lớp kỹ thuật được rèn giũa để vận hành bền bỉ cùng nhau.',
      scene2Cta: 'Khám phá Ngũ Trảo',
      scene3Kicker: 'Kinjiro Co., Ltd — 09/2022 đến nay',
      scene3Title: 'Kiến trúc DDD vững chắc, tăng tốc bằng AI-DLC',
      scene3Body:
        'Giữ kỷ luật bốn tầng Presentation, Application, Domain, Infrastructure, đồng thời đưa AI vào từng bước thiết kế, sinh code và kiểm thử — làm nhanh hơn mà chất lượng vẫn truy vết được.',
      scene3Cta: 'Đọc chi tiết hành trình',
      clawsTitle: 'Ngũ Trảo kỹ thuật',
      clawsLead:
        'Năm móng của Kim Long là năm trụ cột kỹ thuật tôi dùng hằng ngày. Mỗi trụ cột chỉ liệt kê những công nghệ đã dùng trong dự án thực tế.',
      claw1Index: 'Nhất Trảo',
      claw1Name: 'Hậu phương Java & Backend',
      claw1Desc:
        'Phát triển nghiệp vụ phía server cho hệ thống doanh nghiệp với Java Spring: command/query handler, web service, gửi mail và thông báo hàng loạt. Chú trọng kiểm soát đầu vào và bảo mật, ví dụ trung hòa thẻ HTML trong nội dung mail để chống chèn mã.',
      claw2Index: 'Nhị Trảo',
      claw2Name: 'Kiến trúc & Miền nghiệp vụ',
      claw2Desc:
        'Tổ chức mã nguồn theo Domain Driven Design bốn tầng, tách nghiệp vụ cốt lõi khỏi hạ tầng để dễ kiểm thử và nhiều người cùng phát triển. Nắm nghiệp vụ nhân sự và chấm công của dòng sản phẩm Kinjirou Enterprise.',
      claw2Domain: 'Nghiệp vụ Nhân sự & Chấm công',
      claw3Index: 'Tam Trảo',
      claw3Name: 'Giao diện & Design System',
      claw3Desc:
        'Xây màn hình nghiệp vụ và thành phần dùng chung trên nền TypeScript, Vue và Knockout.js. Tham gia đưa bộ Common Controls v2 (Design System nội bộ) vào phân hệ Nhân sự qua layout master dùng chung. Ngoài công việc, tự dựng trang hồ sơ 3D này bằng three.js.',
      claw4Index: 'Tứ Trảo',
      claw4Name: 'Phát triển với AI',
      claw4Desc:
        'Phát triển chức năng theo quy trình AI-DLC với Claude Code, từ thiết kế chức năng, sinh code, thiết kế unit test đến test tích hợp, có tài liệu và audit cho từng vòng. Tự viết skill, prompt và pipeline gọi Claude chạy tự động (headless) để xây công cụ nội bộ cho cả đội.',
      claw5Index: 'Ngũ Trảo',
      claw5Name: 'Dữ liệu, Hạ tầng & Quy trình',
      claw5Desc:
        'Làm việc với PostgreSQL và MSSQL, triển khai trên WildFly, Docker và Jenkins. Làm việc theo Agile Scrum cùng đội phát triển Nhật Bản: đọc thiết kế tiếng Nhật, Q&A spec, self-test theo checksheet và review code của đồng đội.',
      specCore: 'Công nghệ cốt lõi',
      expTitle: 'Kinh nghiệm làm việc',
      expRole: 'Fullstack Java Developer',
      expTenure: '09/2022 (thử việc) · Chính thức 12/2022 – Hiện tại',
      dddTitle: 'Cấu trúc 4 tầng DDD đang áp dụng',
      dddPresentation: 'Controller, Web Service, UI Components',
      dddApplication: 'Command / Query Handler, điều phối luồng nghiệp vụ',
      dddDomain: 'Thực thể cốt lõi, quy tắc nghiệp vụ',
      dddInfra: 'Repository, PostgreSQL, MSSQL, gửi mail',
      exp1Title: 'Phân hệ Nhân sự — Bài kiểm tra năng lực',
      exp1Body:
        'Phát triển trọn luồng end-to-end: gửi yêu cầu làm bài cho ứng viên và nhân viên, nhắc nhở định kỳ, thông báo qua mail và portal, theo dõi tiến độ, báo kết quả gửi theo từng kênh. Backend Java Spring, frontend TypeScript, có bước trung hòa thẻ HTML trong nội dung mail để chống chèn mã.',
      exp2Title: 'Phát triển theo quy trình AI-DLC',
      exp2Body:
        'Thực hiện chức năng qua các vòng AI-DLC với Claude Code: thiết kế chức năng (FD), sinh code, thiết kế unit test, test tự do và test tích hợp, kèm kế hoạch, tổng kết và audit cho từng vòng theo bộ quy tắc chuẩn của nhóm.',
      exp3Title: 'Design System — Common Controls v2',
      exp3Body:
        'Dựng layout master (base / dialog) để phân hệ Nhân sự dùng chung bộ Common Controls v2 với các phân hệ khác; tùy biến component bảng dữ liệu dùng chung như đơn vị đếm ở tiêu đề, giữ lựa chọn khi tìm kiếm.',
      exp4Title: 'Màn hình nghiệp vụ trên Vue',
      exp4Body:
        'Phát triển và sửa lỗi các màn hình Vue + SCSS: trạng thái đồng bộ, định dạng tiền tệ, xử lý lỗi upload tệp đính kèm không làm mất dữ liệu đã nhập, chuẩn hóa thông báo lỗi.',
      exp5Title: 'Chất lượng & cộng tác với đội Nhật Bản',
      exp5Body:
        'Làm việc theo Agile Scrum với đội phát triển Nhật Bản: đọc thiết kế tiếng Nhật (có hỗ trợ công cụ), gom Q&A spec sớm, self-test theo checksheet trước khi bàn giao, viết unit test và review code của đồng đội.',
      projTitle: 'Dự án & công cụ nổi bật',
      projLead:
        'Những công cụ tôi tự khởi xướng để giải quyết việc lặp lại của đội. Hai công cụ đầu là công cụ nội bộ, không công khai mã nguồn.',
      proj1Title: 'Design Review Tool — review thiết kế bằng AI',
      proj1Body:
        'Biến bộ thiết kế màn hình và checksheet Excel (có file hơn 100MB vì evidence) thành web viewer hiển thị giống Excel: đọc trực tiếp XML để giữ shape, tự tính công thức tham chiếu chéo, kèm giải thích tiếng Việt do Claude viết cho từng khối, thống kê kết quả test, ghép evidence theo case và đối chiếu bộ quy tắc chuẩn. Chạy trên server nội bộ: dán đường dẫn là tự review.',
      proj2Title: 'Redmine Flow — quản lý ticket theo quy trình đội',
      proj2Body:
        'Ứng dụng web gọi Redmine REST API: đổi trạng thái theo đúng bước của quy trình, lọc và lưu tab, đính kèm ảnh, sinh textResource từ file định nghĩa văn bản, gửi thông báo Mattermost. Cả đội dùng chung qua server nội bộ.',
      proj3Title: 'Hồ sơ 3D Ngũ Trảo Kim Long',
      proj3Body:
        'Chính trang này: mô hình rồng 3D (GLTF + DRACO) chuyển động theo thanh cuộn, song ngữ VI/EN, điều hướng được bằng bàn phím.',
      eduTitle: 'Học vấn',
      eduSchool: 'Đại học Kinh doanh và Công nghệ Hà Nội',
      eduPeriod: 'Tháng 08/2018 – Tháng 08/2022',
      eduMajor: 'Chuyên ngành: Công nghệ Thông tin',
      eduGpa: 'Điểm trung bình tích lũy: 3.32 / 4.0',
      goalTitle: 'Định hướng phát triển',
      goalStatement:
        'Mục tiêu dài hạn là trở thành Senior Fullstack Developer / Technical Lead: người vừa giữ chất lượng kiến trúc, vừa đưa AI vào quy trình để cả đội làm nhanh hơn mà vẫn chắc chắn.',
      goal1:
        '2027: hoàn thành các khóa Anthropic Academy và thi chứng chỉ Claude; đưa AI agent tự tìm mâu thuẫn giữa thiết kế và test vào sử dụng trong đội.',
      goal2: 'Mở rộng phạm vi từ lập trình sang thiết kế và kiểm thử nghiệm thu.',
      goal3:
        'Đào sâu kiến trúc hệ thống, Design System và học tiếng Nhật để làm việc trực tiếp với đội Nhật Bản.',
      contactTitle: 'Kết nối cho dự án tiếp theo',
      contactLead:
        'Sẵn sàng trao đổi về các vị trí Senior Fullstack Java Developer, Technical Lead, hoặc các bài toán ứng dụng AI vào quy trình phát triển phần mềm.',
      chopLabel: 'Ấn triện Ngũ Trảo Kim Long',
      phoneLabel: 'Điện thoại',
      locationLabel: 'Địa chỉ',
      copyAction: 'Sao chép',
      copiedAction: 'Đã chép',
      copiedStatus: 'Đã sao chép vào bộ nhớ tạm.',
      footerNote: 'Nguyễn Tiến Thọ, Hà Nội'
    },
    en: {
      skipLink: 'Skip to main content',
      navClaws: 'Five Claws',
      navExperience: 'Experience',
      navProjects: 'Projects',
      navEducation: 'Education',
      navContact: 'Contact',
      heroMotif: 'Five-Clawed Golden Dragon, Metal Element',
      heroRole: 'Fullstack Java Developer · AI-Driven Development',
      heroSummary:
        'Over 4 years building enterprise web applications for HR and attendance management — from Java Spring on the backend to TypeScript, Vue, and Design Systems on the frontend. Currently delivering features via AI-DLC and building internal AI tools that speed up design reviews and ticket workflows.',
      ctaExperience: 'View experience',
      ctaContact: 'Get in touch',
      factExpLabel: 'Experience',
      factExpValue: 'Kinjiro Co., Ltd since Sep 2022 (full-time Dec 2022)',
      factFocusLabel: 'Core focus',
      factFocusValue: 'Java Spring · TypeScript/Vue · DDD · AI-DLC',
      factLocationLabel: 'Location',
      factLocationValue: 'Van Canh, Son Dong, Ha Noi',
      scrollHint: 'Scroll down or drag the 3D dragon to rotate 360°',
      scene2Kicker: 'Five Claws — Five engineering pillars',
      scene2Title: 'System depth, interface precision, and AI leverage',
      scene2Body:
        'From Java Spring and enterprise databases, through TypeScript, Vue, and shared UI libraries, to internal AI tools automating repetitive team workflows — every layer is crafted to work cleanly together.',
      scene2Cta: 'Explore Five Claws',
      scene3Kicker: 'Kinjiro Co., Ltd — Sep 2022 to present',
      scene3Title: 'Solid DDD architecture, accelerated with AI-DLC',
      scene3Body:
        'Keeping strict four-layer discipline across Presentation, Application, Domain, and Infrastructure while weaving AI into design, coding, and testing — shipping faster with traceable quality.',
      scene3Cta: 'Read full experience',
      clawsTitle: 'The Five Claws of Craft',
      clawsLead:
        'The five claws of the Golden Dragon represent the five technical pillars I rely on daily. Every item listed reflects hands-on production experience.',
      claw1Index: 'First Claw',
      claw1Name: 'Java & Backend Core',
      claw1Desc:
        'Building enterprise server-side features with Java Spring: command/query handlers, web services, email delivery, and batch notifications. Strong focus on input control and security, including HTML tag sanitization in email payloads to prevent injection.',
      claw2Index: 'Second Claw',
      claw2Name: 'Architecture & Domain Design',
      claw2Desc:
        'Structuring codebases around four-layer Domain Driven Design to decouple core business rules from infrastructure for testability and parallel team development. Deep domain knowledge in HR and time-attendance across Kinjirou Enterprise.',
      claw2Domain: 'HR & Attendance Domain',
      claw3Index: 'Third Claw',
      claw3Name: 'Interface & Design System',
      claw3Desc:
        'Building business screens and shared components with TypeScript, Vue, and Knockout.js. Contributed to adopting Common Controls v2 (internal Design System) in the HR module via shared master layouts. Built this 3D profile page with three.js.',
      claw4Index: 'Fourth Claw',
      claw4Name: 'AI-Driven Development',
      claw4Desc:
        'Delivering features through AI-DLC cycles with Claude Code — from functional design, code generation, and unit test design to integration testing with documented audits per cycle. Authoring custom skills, prompts, and headless Claude pipelines for internal team tooling.',
      claw5Index: 'Fifth Claw',
      claw5Name: 'Data, Infra & Delivery Process',
      claw5Desc:
        'Working with PostgreSQL and MSSQL, deploying on WildFly, Docker, and Jenkins. Collaborating in Agile Scrum with Japanese engineering teams: reading Japanese design specs, raising early Q&As, running checksheet self-tests, and reviewing peer code.',
      specCore: 'Core capabilities',
      expTitle: 'Work experience',
      expRole: 'Fullstack Java Developer',
      expTenure: 'Sep 2022 (probation) · Full-time Dec 2022 – Present',
      dddTitle: '4-layer DDD structure in practice',
      dddPresentation: 'Controllers, Web Services, UI Components',
      dddApplication: 'Command / Query Handlers, workflow orchestration',
      dddDomain: 'Core entities and business rules',
      dddInfra: 'Repositories, PostgreSQL, MSSQL, mail delivery',
      exp1Title: 'HR Module — Competency Assessment Flow',
      exp1Body:
        'Delivered the end-to-end workflow: sending test invitations to candidates and employees, scheduled reminders, email and portal notifications, progress tracking, and per-channel delivery reports. Java Spring backend and TypeScript frontend with HTML sanitization on mail content.',
      exp2Title: 'AI-DLC Feature Delivery',
      exp2Body:
        'Executed feature cycles with Claude Code under AI-DLC: functional design (FD), code generation, unit test design, exploratory and integration testing — complete with plans, summaries, and per-cycle audits following team standards.',
      exp3Title: 'Design System — Common Controls v2',
      exp3Body:
        'Built shared master layouts (base / dialog) enabling the HR module to adopt Common Controls v2 alongside other product modules; customized shared data-table components including header count units and selection persistence across searches.',
      exp4Title: 'Business Screens with Vue',
      exp4Body:
        'Developed and debugged Vue + SCSS screens: sync state handling, currency formatting, resilient file-upload error handling without losing entered form data, and standardized validation messages.',
      exp5Title: 'Quality & Collaboration with Japan Teams',
      exp5Body:
        'Worked in Agile Scrum with Japanese development teams: reviewing Japanese design specs (with tooling support), clarifying edge cases early via Q&A, running checksheet self-tests before handoff, writing unit tests, and conducting code reviews.',
      projTitle: 'Selected projects & internal tools',
      projLead:
        'Tools I initiated to eliminate repetitive team work. The first two are internal company tools and are not open-sourced.',
      proj1Title: 'Design Review Tool — AI-assisted spec & checksheet reviewer',
      proj1Body:
        'Turns screen design specs and Excel checksheets (some over 100MB due to embedded evidence) into an Excel-like web viewer: parses raw XML to preserve shapes, evaluates cross-sheet formulas, adds Claude-written Vietnamese explanations per block, summarizes test stats, maps evidence by case, and checks team rules. Hosted internally: paste a path to run an automated review.',
      proj2Title: 'Redmine Flow — team workflow ticket manager',
      proj2Body:
        'Web app powered by the Redmine REST API: enforces valid workflow state transitions, saved filter tabs, image attachments, textResource generation from definition files, and Mattermost notifications. Shared by the whole team on an internal server.',
      proj3Title: 'Ngũ Trảo Kim Long 3D Profile',
      proj3Body:
        'This page itself: a scroll-choreographed 3D dragon model (GLTF + DRACO) with bilingual VI/EN switching and full keyboard navigation.',
      eduTitle: 'Education',
      eduSchool: 'Hanoi University of Business and Technology',
      eduPeriod: 'Aug 2018 – Aug 2022',
      eduMajor: 'Major: Information Technology',
      eduGpa: 'GPA: 3.32 / 4.0',
      goalTitle: 'Next horizon',
      goalStatement:
        'Long-term goal: grow into a Senior Fullstack Developer / Technical Lead who safeguards architectural quality while integrating AI into engineering workflows so teams ship faster with confidence.',
      goal1:
        '2027: complete Anthropic Academy courses and earn Claude certification; roll out an internal AI agent that detects contradictions between design specs and test cases.',
      goal2: 'Expand scope beyond implementation into system design and acceptance testing.',
      goal3:
        'Deepen system architecture and Design System expertise while learning Japanese to collaborate directly with Japanese teams.',
      contactTitle: 'Start a conversation',
      contactLead:
        'Open to discussing Senior Fullstack Java Developer, Technical Lead roles, or practical ways to integrate AI into software delivery workflows.',
      chopLabel: 'Five-Clawed Golden Dragon personal seal',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      copyAction: 'Copy',
      copiedAction: 'Copied',
      copiedStatus: 'Copied to clipboard.',
      footerNote: 'Nguyen Tien Tho, Ha Noi'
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
    tab.addEventListener('click', () => {
      activateTab(index);
      window.dispatchEvent(new CustomEvent('dragon:pulse'));
    });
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

  // 4. GPU-Composited Scroll Progress Bar & Sticky Header Depth
  const progressBar = document.getElementById('scroll-progress-bar');
  const siteHeader = document.getElementById('site-header');

  function updateHeaderProgress() {
    const scrollY = window.scrollY;
    const total = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const ratio = Math.max(0, Math.min(1, scrollY / total));
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 24);
    }
  }
  window.addEventListener('scroll', updateHeaderProgress, { passive: true });
  window.addEventListener('resize', updateHeaderProgress, { passive: true });
  updateHeaderProgress();

  // 5. Active Navigation Highlighting by Visible Section
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-current', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  // 6. Staggered Scroll Reveals (GPU transform/opacity only, respects reduced motion)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = Array.from(
    document.querySelectorAll(
      '.section-intro, .pillar-card, .claw-tab, .claws-stage, .ledger-aside, .ledger-item, .ddd-layers li, .horizon-col, .footer-intro, .contact-row'
    )
  );

  if (!reducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => {
      el.classList.add('reveal-item');
      // Subtle stagger for sibling lists (DDD layers, ledger items, claw tabs, contact rows)
      const parent = el.parentElement;
      if (parent && (parent.matches('.ddd-layers, .claws-tablist, .ledger-entries, .contact-list'))) {
        const idx = Array.from(parent.children).indexOf(el);
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 65, 260)}ms`);
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // 7. Pointer-Tracking Metallic Spotlight on Ngũ Trảo Specification Stage
  const clawsStage = document.querySelector('.claws-stage');
  if (clawsStage && !reducedMotion) {
    clawsStage.addEventListener('pointermove', (e) => {
      const rect = clawsStage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
      clawsStage.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
      clawsStage.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
    });
  }

  // 8. Mythic RPG Click Spark Ring on Interactive Actions
  if (!reducedMotion) {
    window.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('button, a, .pillar-card, .fact-item, .spec-list li')) return;
      const spark = document.createElement('span');
      spark.className = 'click-spark';
      spark.style.left = `${e.clientX}px`;
      spark.style.top = `${e.clientY}px`;
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 580);
    });
  }
})();
