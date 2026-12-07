/* ==========================================================================
   Solartize Portfolio — Bilingual (EN/VI) Data & Interactive Controller
   Pure Vanilla JavaScript | Zero External Dependencies
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_LANG_KEY = 'solartize_portfolio_lang';
  const CONTACT_SNIPPET = 'Nguyễn Minh Tuấn Lâm (Solartize) | GitHub: https://github.com/solartize | Portfolio: https://solartize.github.io';

  /* ------------------------------------------------------------------------
     1. Internationalization Dictionary (EN default / VI toggle)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      pageTitle: 'Nguyễn Minh Tuấn Lâm (Solartize) — ECE & Automation Portfolio',
      a11y: {
        skip: 'Skip to main content',
        closeModal: 'Close technical details'
      },
      nav: {
        about: 'Core Focus',
        projects: 'Projects',
        contact: 'Contact'
      },
      hero: {
        badge: 'VGU ECE · 100% Merit Scholarship · Frankfurt Track',
        tagline: 'Electrical & Computer Engineering (ECE) Undergraduate @ Vietnamese-German University (VGU) | Aspiring Automation Engineer',
        bio: 'Electrical & Computer Engineering undergraduate (100% Freshman Merit Scholarship), specializing in Automation Technology and pursuing the double-degree exchange track in Frankfurt, Germany. Passionate about bridging embedded IoT hardware with modern web software engineering.',
        ctaProjects: 'Explore Projects',
        ctaGithub: 'GitHub Profile',
        ctaCopy: 'Copy Contact',
        ctaCopied: 'Copied!'
      },
      telemetry: {
        institutionKey: 'INSTITUTION',
        institutionVal: 'Vietnamese-German University (VGU)',
        majorKey: 'TRACK',
        majorVal: 'ECE → Automation Technology',
        destinationKey: 'EXCHANGE GOAL',
        destinationVal: 'Frankfurt UAS, Germany',
        languagesKey: 'LANGUAGES',
        stackKey: 'CORE STACK'
      },
      about: {
        kicker: '01 // CORE FOCUS',
        title: 'Engineering Discipline & Focus Areas',
        subtitle: 'Combining embedded hardware reliability with interactive web interfaces and international engineering readiness.',
        card1Title: 'Hardware & IoT Prototyping',
        card1Desc: 'Microcontroller circuit design (ESP32, industrial sensors), HTTP REST API telemetry pipelines, and Blynk IoT cloud integration.',
        card2Title: 'Frontend & AI-Assisted Engineering',
        card2Desc: 'Building interactive web applications (modular HTML/CSS/JS, Chart.js, KaTeX, HTML5 Canvas) integrated with AI-assisted development workflows.',
        card3Title: 'Multilingual & Academic Foundation',
        card3Desc: 'IELTS 7.5, actively studying German (A1.2) and self-studying Mandarin (HSK 3) to prepare for international engineering teams and exchange programs.'
      },
      projects: {
        kicker: '02 // FEATURED WORK',
        title: 'Selected Engineering & Web Projects',
        filterAll: 'All',
        filterIot: 'IoT & Engineering',
        filterEdtech: 'EdTech Web',
        liveDemo: 'Live Demo',
        sourceCode: 'Source Code',
        techDetails: 'Technical Details'
      },
      modal: {
        architecture: 'System Architecture',
        features: 'Key Highlights',
        lessons: 'Engineering Takeaways'
      },
      footer: {
        status: 'Open to Automation & Embedded Software Internships',
        built: 'Built with Pure HTML5, CSS3 & Vanilla JS',
        top: 'Top'
      },
      toast: {
        copied: 'Contact info copied to clipboard (GitHub & Portfolio).',
        copyFallback: 'Contact: github.com/solartize'
      }
    },
    vi: {
      pageTitle: 'Nguyễn Minh Tuấn Lâm (Solartize) — Hồ sơ Kỹ thuật Điện & Tự động hóa',
      a11y: {
        skip: 'Chuyển tới nội dung chính',
        closeModal: 'Đóng chi tiết kỹ thuật'
      },
      nav: {
        about: 'Định hướng',
        projects: 'Dự án',
        contact: 'Liên hệ'
      },
      hero: {
        badge: 'VGU ECE · Học bổng 100% Năm nhất · Lộ trình Frankfurt',
        tagline: 'Sinh viên Kỹ thuật Điện & Máy tính (ECE) @ Đại học Việt-Đức (VGU) | Định hướng Kỹ sư Tự động hóa',
        bio: 'Sinh viên ngành Kỹ thuật Điện & Máy tính (Học bổng 100% năm nhất), định hướng chuyên sâu về Công nghệ Tự động hóa (Automation Technology) và chương trình trao đổi/song bằng tại Frankfurt, Đức. Đam mê kết hợp phần cứng nhúng (Embedded/IoT) với phát triển phần mềm web hiện đại.',
        ctaProjects: 'Khám phá Dự án',
        ctaGithub: 'Hồ sơ GitHub',
        ctaCopy: 'Sao chép Liên hệ',
        ctaCopied: 'Đã sao chép!'
      },
      telemetry: {
        institutionKey: 'ĐẠI HỌC',
        institutionVal: 'Đại học Việt-Đức (VGU)',
        majorKey: 'CHUYÊN NGÀNH',
        majorVal: 'ECE → Công nghệ Tự động hóa',
        destinationKey: 'MỤC TIÊU TRAO ĐỔI',
        destinationVal: 'Frankfurt UAS, CHLB Đức',
        languagesKey: 'NGOẠI NGỮ',
        stackKey: 'CÔNG NGHỆ CỐT LÕI'
      },
      about: {
        kicker: '01 // ĐỊNH HƯỚNG CỐT LÕI',
        title: 'Nền tảng Kỹ thuật & Chuyên môn',
        subtitle: 'Kết hợp độ tin cậy của phần cứng nhúng với giao diện web tương tác và sự sẵn sàng cho môi trường kỹ thuật quốc tế.',
        card1Title: 'Phần cứng & Nguyên mẫu IoT',
        card1Desc: 'Thiết kế mạch vi điều khiển (ESP32, cảm biến công nghiệp), giao tiếp HTTP REST API và tích hợp nền tảng Blynk IoT.',
        card2Title: 'Frontend & Quy trình AI-Assisted',
        card2Desc: 'Xây dựng ứng dụng web tương tác (HTML/CSS/JS modular, Chart.js, KaTeX, HTML5 Canvas) kết hợp quy trình phát triển có hỗ trợ AI.',
        card3Title: 'Ngoại ngữ & Nền tảng Học thuật',
        card3Desc: 'IELTS 7.5, đang theo học Tiếng Đức (A1.2) và tự học Tiếng Trung (HSK 3) nhằm chuẩn bị cho môi trường kỹ thuật quốc tế.'
      },
      projects: {
        kicker: '02 // DỰ ÁN TIÊU BIỂU',
        title: 'Các Dự án Kỹ thuật & Ứng dụng Web',
        filterAll: 'Tất cả',
        filterIot: 'IoT & Kỹ thuật',
        filterEdtech: 'Web Giáo dục',
        liveDemo: 'Xem Demo',
        sourceCode: 'Mã nguồn',
        techDetails: 'Chi tiết Kỹ thuật'
      },
      modal: {
        architecture: 'Kiến trúc Hệ thống',
        features: 'Tính năng Nổi bật',
        lessons: 'Bài học Kỹ thuật Rút ra'
      },
      footer: {
        status: 'Sẵn sàng cho cơ hội Thực tập Tự động hóa & Phần mềm Nhúng',
        built: 'Xây dựng thuần HTML5, CSS3 & Vanilla JS',
        top: 'Đầu trang'
      },
      toast: {
        copied: 'Đã sao chép thông tin liên hệ (GitHub & Portfolio).',
        copyFallback: 'Liên hệ: github.com/solartize'
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. Lightweight Inline SVG Thumbnails (Zero External Image Requests)
     ------------------------------------------------------------------------ */
  const THUMBNAILS = {
    iot: `
      <svg class="project-thumb__svg" viewBox="0 0 420 150" fill="none" aria-hidden="true">
        <g stroke="rgba(56,189,248,0.12)" stroke-width="1">
          <line x1="20" y1="30" x2="400" y2="30"/>
          <line x1="20" y1="65" x2="400" y2="65"/>
          <line x1="20" y1="100" x2="400" y2="100"/>
          <line x1="20" y1="130" x2="400" y2="130"/>
        </g>
        <path d="M24 108 C72 95, 96 62, 140 68 C184 74, 206 44, 250 48 C294 52, 326 36, 396 42" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M24 118 C80 112, 118 92, 164 96 C210 100, 242 78, 290 82 C338 86, 362 72, 396 74" stroke="#818cf8" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
        <circle cx="250" cy="48" r="4.5" fill="#22d3ee"/>
        <circle cx="250" cy="48" r="9" fill="#22d3ee" fill-opacity="0.22"/>
        <rect x="296" y="16" width="102" height="44" rx="8" fill="rgba(9,13,22,0.78)" stroke="rgba(56,189,248,0.35)"/>
        <text x="308" y="34" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9">WQI // 25°C</text>
        <text x="308" y="51" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600">94.2 OK</text>
        <text x="24" y="142" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="9">TDS (ppm) · DS18B20 · BLYNK REST</text>
      </svg>
    `,
    stem: `
      <svg class="project-thumb__svg" viewBox="0 0 420 150" fill="none" aria-hidden="true">
        <g stroke="rgba(129,140,248,0.16)" stroke-width="1">
          <line x1="40" y1="15" x2="40" y2="135"/>
          <line x1="110" y1="15" x2="110" y2="135"/>
          <line x1="180" y1="15" x2="180" y2="135"/>
          <line x1="250" y1="15" x2="250" y2="135"/>
          <line x1="320" y1="15" x2="320" y2="135"/>
          <line x1="20" y1="120" x2="395" y2="120"/>
          <line x1="20" y1="75" x2="395" y2="75"/>
          <line x1="20" y1="30" x2="395" y2="30"/>
        </g>
        <!-- Riemann Bars -->
        <rect x="46" y="88" width="24" height="32" fill="rgba(34,211,238,0.18)" stroke="rgba(34,211,238,0.45)"/>
        <rect x="74" y="64" width="24" height="56" fill="rgba(34,211,238,0.22)" stroke="rgba(34,211,238,0.45)"/>
        <rect x="102" y="46" width="24" height="74" fill="rgba(34,211,238,0.26)" stroke="rgba(34,211,238,0.5)"/>
        <rect x="130" y="54" width="24" height="66" fill="rgba(34,211,238,0.2)" stroke="rgba(34,211,238,0.45)"/>
        <!-- Projectile Trajectory -->
        <path d="M40 120 Q 130 8, 225 120" stroke="#38bdf8" stroke-width="2.4" fill="none"/>
        <!-- 2D Eigenvector Arrows -->
        <line x1="280" y1="108" x2="364" y2="42" stroke="#818cf8" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="369,38 356,41 363,50" fill="#818cf8"/>
        <line x1="280" y1="108" x2="372" y2="96" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="378,95 367,91 368,101" fill="#34d399"/>
        <text x="274" y="28" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">Av = λv · ∫f(x)dx</text>
      </svg>
    `,
    deutsch: `
      <svg class="project-thumb__svg" viewBox="0 0 420 150" fill="none" aria-hidden="true">
        <!-- Color-coded Noun Gender Cards (der / die / das) -->
        <rect x="24" y="28" width="106" height="64" rx="10" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.48)"/>
        <text x="36" y="50" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">DER · MASK.</text>
        <text x="36" y="72" fill="#f1f5f9" font-family="Inter, sans-serif" font-size="12" font-weight="600">der Motor</text>

        <rect x="144" y="28" width="106" height="64" rx="10" fill="rgba(244,114,182,0.12)" stroke="rgba(244,114,182,0.42)"/>
        <text x="156" y="50" fill="#f472b6" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">DIE · FEM.</text>
        <text x="156" y="72" fill="#f1f5f9" font-family="Inter, sans-serif" font-size="12" font-weight="600">die Technik</text>

        <rect x="264" y="28" width="130" height="64" rx="10" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.42)"/>
        <text x="276" y="50" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">DAS · NEUT.</text>
        <text x="276" y="72" fill="#f1f5f9" font-family="Inter, sans-serif" font-size="12" font-weight="600">das System</text>

        <!-- Cloud Sync Strip -->
        <rect x="24" y="106" width="370" height="28" rx="7" fill="rgba(9,13,22,0.75)" stroke="rgba(148,163,184,0.22)"/>
        <circle cx="42" cy="120" r="4" fill="#34d399"/>
        <text x="54" y="124" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">Das Leben A1–A2 · 16 Einheiten · Gist Cloud Sync</text>
      </svg>
    `,
    hsk: `
      <svg class="project-thumb__svg" viewBox="0 0 420 150" fill="none" aria-hidden="true">
        <!-- Hanzi Practice Grid Box -->
        <rect x="34" y="24" width="96" height="96" rx="12" fill="rgba(9,13,22,0.72)" stroke="rgba(52,211,153,0.45)"/>
        <line x1="82" y1="24" x2="82" y2="120" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
        <line x1="34" y1="72" x2="130" y2="72" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
        <text x="82" y="88" text-anchor="middle" fill="#f1f5f9" font-family="Inter, sans-serif" font-size="44" font-weight="700">学</text>

        <!-- Quiz Progress & Mistake Tracker -->
        <rect x="152" y="26" width="234" height="42" rx="9" fill="rgba(15,23,42,0.78)" stroke="rgba(56,189,248,0.28)"/>
        <text x="166" y="44" fill="#22d3ee" font-family="JetBrains Mono, monospace" font-size="10">HSK TIMED QUIZ · 00:42</text>
        <rect x="166" y="53" width="204" height="6" rx="3" fill="rgba(148,163,184,0.18)"/>
        <rect x="166" y="53" width="152" height="6" rx="3" fill="#22d3ee"/>

        <rect x="152" y="80" width="234" height="40" rx="9" fill="rgba(15,23,42,0.78)" stroke="rgba(52,211,153,0.28)"/>
        <text x="166" y="104" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">MISTAKE REVIEW QUEUE: ACTIVE</text>
      </svg>
    `
  };

  /* ------------------------------------------------------------------------
     3. Featured Projects Dataset (Bilingual EN / VI)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'esp32-water-dashboard',
      categories: ['iot'],
      thumbClass: 'project-thumb--iot',
      thumbSvg: THUMBNAILS.iot,
      tech: ['ESP32', 'C++', 'Blynk REST API', 'JavaScript', 'Chart.js'],
      liveUrl: 'https://solartize.github.io/esp32-water-dashboard/',
      sourceUrl: 'https://github.com/solartize/esp32-water-dashboard',
      en: {
        status: 'Live · ECE2026',
        subtitle: 'IoT & SCADA Web',
        title: 'ESP32 Water Quality Monitoring Dashboard',
        description: 'Real-time water quality monitoring system for the ECE2026 engineering project using ESP32, a TDS sensor with 25°C temperature compensation, and a DS18B20 probe over Blynk HTTP REST API. Features a SCADA Dark Mode UI with WQI scoring, Dual Y-Axis Chart.js telemetry, threshold alert logs, and CSV export.',
        pipeline: '[TDS + DS18B20] → [ESP32 C++ 25°C Compensation] → [Blynk Cloud REST API] → [SCADA Web Dashboard + CSV]',
        architecture: 'An ESP32 node samples analog TDS voltage alongside 1-Wire DS18B20 water temperature, applies 25°C standard temperature compensation in firmware, and pushes readings to Blynk virtual pins. The static web SCADA client polls the Blynk HTTP REST API on a non-blocking interval, computes the Water Quality Index (WQI), updates a Dual Y-Axis Chart.js stream, and logs threshold violations locally for CSV reporting.',
        features: [
          'Firmware-level 25°C TDS temperature compensation algorithm paired with DS18B20 digital probe.',
          'Industrial SCADA Dark Mode dashboard with live WQI gauge and Dual Y-Axis Chart.js plots.',
          'Automated threshold warning log with timestamps and one-click CSV report export.',
          'Graceful offline/fallback telemetry handling to keep UI responsive during Wi-Fi drops.'
        ],
        lessons: [
          'Analog ADC readings on ESP32 require calibration and temperature compensation to prevent drift.',
          'Decoupling firmware telemetry from frontend visualization via REST APIs simplifies testing and deployment on GitHub Pages.',
          'Dual Y-Axis scaling and clear alert states dramatically improve SCADA operator readability.'
        ]
      },
      vi: {
        status: 'Hoạt động · ECE2026',
        subtitle: 'IoT & SCADA Web',
        title: 'ESP32 Water Quality Monitoring Dashboard',
        description: 'Hệ thống giám sát chất lượng nước thời gian thực cho đồ án ECE2026 sử dụng ESP32, cảm biến TDS (tích hợp thuật toán bù nhiệt chuẩn 25°C) và DS18B20 kết nối qua Blynk HTTP REST API. Giao diện SCADA Dark Mode hiển thị chỉ số WQI, biểu đồ Dual Y-Axis Chart.js, nhật ký cảnh báo ngưỡng và xuất báo cáo CSV.',
        pipeline: '[Cảm biến TDS + DS18B20] → [ESP32 C++ Bù nhiệt 25°C] → [Blynk Cloud REST API] → [SCADA Web + Xuất CSV]',
        architecture: 'Node vi điều khiển ESP32 đọc điện áp cảm biến TDS kết hợp nhiệt độ nước từ DS18B20 (1-Wire), thực hiện thuật toán bù nhiệt chuẩn 25°C ngay trên firmware rồi đẩy dữ liệu lên Blynk Virtual Pins. Giao diện SCADA Web tĩnh gọi Blynk HTTP REST API định kỳ, tính toán chỉ số chất lượng nước (WQI), vẽ biểu đồ Dual Y-Axis bằng Chart.js và lưu nhật ký cảnh báo để xuất CSV.',
        features: [
          'Thuật toán bù nhiệt chuẩn 25°C cho cảm biến TDS kết hợp cảm biến nhiệt độ số DS18B20.',
          'Giao diện SCADA Dark Mode trực quan hóa chỉ số WQI và biểu đồ Dual Y-Axis thời gian thực.',
          'Hệ thống nhật ký cảnh báo vượt ngưỡng kèm mốc thời gian và xuất báo cáo CSV nhanh.',
          'Cơ chế xử lý mất kết nối an toàn giúp giao diện luôn ổn định khi mạng Wi-Fi gián đoạn.'
        ],
        lessons: [
          'Tín hiệu ADC trên ESP32 cần lọc nhiễu và bù nhiệt chính xác để tránh sai số đo độ dẫn điện.',
          'Tách biệt tầng thu thập phần cứng và tầng hiển thị qua REST API giúp dễ kiểm thử và triển khai tĩnh trên GitHub Pages.',
          'Thiết kế biểu đồ hai trục tung (Dual Y-Axis) và phân cấp cảnh báo giúp theo dõi thông số kỹ thuật rõ ràng hơn.'
        ]
      }
    },
    {
      id: 'vgu-stem-studio',
      categories: ['iot', 'edtech'],
      thumbClass: 'project-thumb--stem',
      thumbSvg: THUMBNAILS.stem,
      tech: ['HTML5 Canvas', 'KaTeX', 'Vanilla JS (Modular)', 'JSON Schema'],
      liveUrl: 'https://solartize.github.io/vgu-stem-studio/',
      sourceUrl: 'https://github.com/solartize/vgu-stem-studio',
      en: {
        status: 'Live · VGU Hub',
        subtitle: 'Interactive Engineering Learning Hub',
        title: 'VGU STEM Studio',
        description: 'Interactive revision and visualization platform covering 4 foundational VGU engineering courses (Physics 1, Linear Algebra, Calculus 1, English for Engineering). Features real-time HTML5 Canvas simulations (projectile motion, 2D matrix transformations & eigenvectors, Riemann sums), KaTeX math rendering, and JSON-driven dynamic updates.',
        pipeline: '[Structured JSON Schema] → [Modular JS Store] → [HTML5 Canvas 60fps Engine + KaTeX Renderer]',
        architecture: 'Designed around a strict separation of curriculum content and rendering logic. Structured JSON datasets define formulas, problem sets, and interactive parameters, while modular ES/Vanilla JS controllers drive dedicated HTML5 Canvas physics/math canvases and instant KaTeX typesetting without requiring any backend build pipeline.',
        features: [
          'Real-time HTML5 Canvas simulations: projectile kinematics, 2D linear transformations & eigenvectors, and Riemann sum integration.',
          'Crisp mathematical typesetting powered by KaTeX across all 4 foundational VGU courses.',
          'Data-driven JSON schema architecture enabling rapid addition of new chapters and practice drills.',
          'Zero-framework modular codebase optimized for instant static hosting.'
        ],
        lessons: [
          'Visualizing abstract concepts like eigenvectors and Riemann sums interactively accelerates engineering intuition.',
          'Normalizing Canvas coordinate transforms and devicePixelRatio ensures razor-sharp graphics on HiDPI screens.',
          'Keeping course content in clean JSON schemas makes maintenance effortless as coursework evolves.'
        ]
      },
      vi: {
        status: 'Hoạt động · VGU Hub',
        subtitle: 'Nền tảng Học Kỹ thuật Tương tác',
        title: 'VGU STEM Studio',
        description: 'Nền tảng ôn tập và trực quan hóa kiến thức 4 môn nền tảng kỹ thuật tại VGU (Physics 1, Linear Algebra, Calculus 1, English for Engineering). Tích hợp mô phỏng HTML5 Canvas thời gian thực (quỹ đạo ném xiên, biến đổi ma trận 2D & vector riêng, tổng Riemann), render công thức KaTeX và hệ thống cập nhật dữ liệu động qua JSON.',
        pipeline: '[Dữ liệu JSON Schema] → [Modular JS Controller] → [Mô phỏng HTML5 Canvas 60fps + Render KaTeX]',
        architecture: 'Thiết kế tách biệt hoàn toàn giữa nội dung học thuật và tầng hiển thị. Các tệp JSON định nghĩa công thức, bài tập và tham số mô phỏng, trong khi các module Vanilla JavaScript điều khiển trực tiếp HTML5 Canvas cho bài toán vật lý/toán học và render công thức tức thì bằng KaTeX mà không cần backend.',
        features: [
          'Mô phỏng HTML5 Canvas thời gian thực: quỹ đạo ném xiên, biến đổi ma trận 2D & vector riêng, tổng Riemann.',
          'Hiển thị công thức toán học sắc nét bằng KaTeX cho trọn bộ 4 môn nền tảng VGU.',
          'Cấu trúc dữ liệu JSON linh hoạt giúp cập nhật nhanh kiến thức và bài tập mới.',
          'Kiến trúc JavaScript modular nhẹ, tải nhanh tức thì trên GitHub Pages.'
        ],
        lessons: [
          'Trực quan hóa các khái niệm trừu tượng như vector riêng hay tổng Riemann giúp hiểu bản chất kỹ thuật nhanh hơn nhiều.',
          'Chuẩn hóa hệ tọa độ Canvas và devicePixelRatio là yếu tố then chốt để đồ họa sắc nét trên màn hình độ phân giải cao.',
          'Tách dữ liệu bài học ra JSON Schema giúp bảo trì và mở rộng kho học liệu rất gọn gàng.'
        ]
      }
    },
    {
      id: 'deutsch-studio',
      categories: ['edtech'],
      thumbClass: 'project-thumb--deutsch',
      thumbSvg: THUMBNAILS.deutsch,
      tech: ['Modular JavaScript', 'GitHub Gist API', 'LocalStorage', 'Responsive CSS'],
      liveUrl: 'https://solartize.github.io/deutsch-studio/',
      sourceUrl: 'https://github.com/solartize/deutsch-studio',
      en: {
        status: 'Live · Cloud Sync',
        subtitle: 'German Self-Study App',
        title: 'Deutsch Studio — Das Leben A1–A2',
        description: 'Dedicated German self-study web app closely aligned with the Das Leben A1–A2 (Cornelsen) textbook across 16 Einheiten. Includes part-of-speech conjugation tables, color-coded vocabulary/grammar cards, written & listening fill-in-the-blank drills, and cross-device cloud sync via GitHub Gist API.',
        pipeline: '[LocalStorage Cache] ⇄ [Modular App State] ⇄ [GitHub Gist REST API Cloud Sync]',
        architecture: 'Built with an offline-first state manager backed by LocalStorage for instant zero-latency study sessions, paired with an optional GitHub Gist API synchronization layer so progress, custom notes, and vocabulary decks stay synchronized across desktop and mobile devices without a paid database.',
        features: [
          'Structured across all 16 Einheiten of Cornelsen Das Leben A1–A2.',
          'Color-coded noun gender & grammar cards plus quick-reference verb conjugation tables.',
          'Interactive written recall and listening fill-in-the-blank practice modes.',
          'Serverless cross-device backup & sync powered by the GitHub Gist API.'
        ],
        lessons: [
          'Using GitHub Gist API as a lightweight personal cloud backend unlocks cross-device sync for static web apps at zero cost.',
          'Color-coding grammatical gender (der/die/das) consistently builds strong visual memory cues.',
          'Offline-first LocalStorage caching keeps daily language review frictionless even on unstable connections.'
        ]
      },
      vi: {
        status: 'Hoạt động · Đồng bộ Cloud',
        subtitle: 'Ứng dụng Tự học Tiếng Đức',
        title: 'Deutsch Studio — Das Leben A1–A2',
        description: 'Ứng dụng web hỗ trợ tự học tiếng Đức bám sát giáo trình Das Leben A1–A2 (Cornelsen) gồm 16 Einheit. Hỗ trợ bảng chia từ loại, quản lý từ vựng/ngữ pháp theo thẻ màu, chế độ luyện tập tự luận & nghe điền từ, cùng tính năng đồng bộ dữ liệu đám mây qua GitHub Gist API.',
        pipeline: '[Bộ nhớ LocalStorage] ⇄ [Quản lý Trạng thái Modular] ⇄ [Đồng bộ Đám mây GitHub Gist API]',
        architecture: 'Xây dựng theo hướng offline-first với LocalStorage để thao tác học tập mượt mà không độ trễ, kết hợp lớp đồng bộ tùy chọn qua GitHub Gist REST API giúp giữ nguyên tiến độ học, ghi chú cá nhân và bộ từ vựng giữa máy tính và điện thoại mà không cần server cơ sở dữ liệu.',
        features: [
          'Bám sát toàn bộ 16 Einheit của giáo trình Das Leben A1–A2 (Cornelsen).',
          'Quản lý từ vựng và ngữ pháp theo thẻ màu phân biệt giống danh từ cùng bảng chia từ loại.',
          'Đa dạng chế độ ôn tập: tự luận ghi nhớ và nghe điền từ.',
          'Đồng bộ dữ liệu cá nhân đa thiết bị qua GitHub Gist API.'
        ],
        lessons: [
          'Tận dụng GitHub Gist API làm lớp lưu trữ đám mây giúp ứng dụng tĩnh có khả năng đồng bộ đa thiết bị hoàn toàn miễn phí.',
          'Quy ước màu sắc nhất quán cho giống danh từ (der/die/das) giúp ghi nhớ thị giác hiệu quả hơn.',
          'Thiết kế offline-first với LocalStorage đảm bảo việc ôn bài mỗi ngày luôn nhanh và không gián đoạn.'
        ]
      }
    },
    {
      id: 'hsk-mandarin-trainer',
      categories: ['edtech'],
      thumbClass: 'project-thumb--hsk',
      thumbSvg: THUMBNAILS.hsk,
      tech: ['HTML5', 'CSS3', 'Modular JavaScript'],
      liveUrl: 'https://solartize.github.io/hoc-tieng-trung/',
      sourceUrl: 'https://github.com/solartize/hoc-tieng-trung',
      en: {
        status: 'Live · HSK Trainer',
        subtitle: 'HSK Mandarin Trainer',
        title: 'Hán Tự & Ngữ Pháp — HSK Mandarin Trainer',
        description: 'Focused Mandarin vocabulary and grammar trainer for HSK learners featuring timed multiple-choice quizzes, an automated mistake-tracking and targeted review system, and topic-organized study banks.',
        pipeline: '[Topic Vocabulary Bank] → [Timed Quiz Engine] → [Mistake Tracker & Focused Review Queue]',
        architecture: 'A clean modular Vanilla JS quiz engine manages countdown timers, question shuffling, and scoring while automatically routing missed items into a persistent mistake-review queue so learners concentrate effort on weak Hanzi and grammar patterns.',
        features: [
          'Timed multiple-choice drill mode simulating real HSK exam pacing.',
          'Automated mistake tracking with dedicated review sessions for missed items.',
          'Topic-based vocabulary and grammar bank management for structured self-study.',
          'Clean, distraction-free dark interface optimized for Hanzi legibility.'
        ],
        lessons: [
          'Targeted mistake-queue repetition yields much higher retention than replaying already-mastered questions.',
          'Typography sizing and spacing are critical when rendering complex Hanzi characters alongside Pinyin and translations.',
          'Pure HTML/CSS/JS architecture keeps interaction latency imperceptible during rapid-fire timed drills.'
        ]
      },
      vi: {
        status: 'Hoạt động · Luyện thi HSK',
        subtitle: 'Ứng dụng Luyện Tiếng Trung HSK',
        title: 'Hán Tự & Ngữ Pháp — HSK Mandarin Trainer',
        description: 'Ứng dụng luyện tập từ vựng và cấu trúc ngữ pháp tiếng Trung trình độ HSK với chế độ trắc nghiệm tính giờ, hệ thống theo dõi & ôn tập chuyên sâu các câu làm sai, và quản lý kho dữ liệu theo chủ đề.',
        pipeline: '[Kho Từ vựng theo Chủ đề] → [Engine Trắc nghiệm Tính giờ] → [Bộ lọc & Ôn tập Câu sai]',
        architecture: 'Engine trắc nghiệm bằng Vanilla JS modular quản lý đồng hồ đếm ngược, trộn câu hỏi và chấm điểm tức thì, đồng thời tự động gom các câu trả lời sai vào hàng đợi ôn tập chuyên sâu để người học tập trung khắc phục điểm yếu.',
        features: [
          'Chế độ trắc nghiệm tính giờ rèn phản xạ làm bài theo nhịp độ thi HSK.',
          'Tự động ghi nhận và tạo phiên ôn tập riêng cho các câu làm sai.',
          'Quản lý kho từ vựng và ngữ pháp khoa học theo từng chủ đề.',
          'Giao diện tối gọn gàng giúp đọc chữ Hán rõ nét, hạn chế mỏi mắt.'
        ],
        lessons: [
          'Ôn tập tập trung vào danh sách câu làm sai giúp cải thiện tốc độ ghi nhớ vượt trội so với làm lại toàn bộ đề.',
          'Tỷ lệ chữ và khoảng cách dòng đóng vai trò quan trọng khi hiển thị đồng thời Hán tự, Pinyin và nghĩa tiếng Việt.',
          'Kiến trúc HTML/CSS/JS thuần mang lại phản hồi tức thì cho các bài luyện tập tính giờ tốc độ cao.'
        ]
      }
    }
  ];

  /* ------------------------------------------------------------------------
     4. Application State & DOM References
     ------------------------------------------------------------------------ */
  const state = {
    lang: 'en',
    filter: 'all',
    activeModalProjectId: null,
    lastFocusedElement: null
  };

  const dom = {
    progressBar: document.getElementById('readingProgressBar'),
    langButtons: document.querySelectorAll('.lang-switch__btn'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    projectsGrid: document.getElementById('projectsGrid'),
    copyBtn: document.getElementById('copyContactBtn'),
    copyLabel: document.getElementById('copyContactLabel'),
    toast: document.getElementById('toast'),
    modal: document.getElementById('projectModal'),
    modalPanel: document.querySelector('.modal-panel'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalStatus: document.getElementById('modalStatus'),
    modalSubtitle: document.getElementById('modalSubtitle'),
    modalTitle: document.getElementById('modalTitle'),
    modalStack: document.getElementById('modalStack'),
    modalPipeline: document.getElementById('modalPipeline'),
    modalArchitecture: document.getElementById('modalArchitecture'),
    modalFeatures: document.getElementById('modalFeatures'),
    modalLessons: document.getElementById('modalLessons'),
    modalLiveBtn: document.getElementById('modalLiveBtn'),
    modalSourceBtn: document.getElementById('modalSourceBtn')
  };

  let revealObserver = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     5. Helpers
     ------------------------------------------------------------------------ */
  function getTranslation(lang, keyPath) {
    return keyPath.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), I18N[lang]);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove('is-visible');
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     6. Intersection Observer for Subtle Scroll Reveals
     ------------------------------------------------------------------------ */
  function initRevealObserver() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
  }

  function observeNewRevealElements(container) {
    if (!container) return;
    const targets = container.querySelectorAll('.reveal');
    if (!revealObserver) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    targets.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Reading Progress Bar
     ------------------------------------------------------------------------ */
  function initReadingProgress() {
    if (!dom.progressBar) return;
    let ticking = false;

    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      dom.progressBar.style.width = `${pct.toFixed(2)}%`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateProgress();
  }

  /* ------------------------------------------------------------------------
     8. Language Switching (EN / VI)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    state.lang = lang === 'vi' ? 'vi' : 'en';
    document.documentElement.lang = state.lang;
    document.title = I18N[state.lang].pageTitle;

    try {
      localStorage.setItem(STORAGE_LANG_KEY, state.lang);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }

    // Update static elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = getTranslation(state.lang, key);
      if (value !== null) {
        el.textContent = value;
      }
    });

    // Update modal close aria-label
    if (dom.modalCloseBtn) {
      dom.modalCloseBtn.setAttribute('aria-label', I18N[state.lang].a11y.closeModal);
    }

    // Update active button states
    dom.langButtons.forEach((btn) => {
      const isCurrent = btn.dataset.lang === state.lang;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });

    // Re-render project cards and open modal if applicable
    renderProjects();
    if (state.activeModalProjectId) {
      populateModal(state.activeModalProjectId);
    }
  }

  /* ------------------------------------------------------------------------
     9. Project Rendering & Filtering
     ------------------------------------------------------------------------ */
  function updateFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      iot: PROJECTS.filter((p) => p.categories.includes('iot')).length,
      edtech: PROJECTS.filter((p) => p.categories.includes('edtech')).length
    };

    Object.entries(counts).forEach(([key, count]) => {
      const el = document.querySelector(`[data-count="${key}"]`);
      if (el) el.textContent = String(count);
    });
  }

  function renderProjects() {
    if (!dom.projectsGrid) return;

    const dict = I18N[state.lang].projects;
    const filtered = state.filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(state.filter));

    const cardsHtml = filtered
      .map((project) => {
        const content = project[state.lang];
        const techHtml = project.tech
          .map((tag) => `<span class="tech-tag mono">${escapeHtml(tag)}</span>`)
          .join('');

        return `
          <article class="project-card glass-card reveal" data-project-id="${escapeHtml(project.id)}">
            <div class="project-thumb ${escapeHtml(project.thumbClass)}">
              <div class="project-thumb__badge">
                <span class="badge badge--status mono">${escapeHtml(content.status)}</span>
              </div>
              ${project.thumbSvg}
            </div>

            <div class="project-body">
              <div class="project-meta mono">${escapeHtml(content.subtitle)}</div>
              <h3 class="project-title">${escapeHtml(content.title)}</h3>
              <p class="project-desc">${escapeHtml(content.description)}</p>
              <div class="project-stack">${techHtml}</div>

              <div class="project-actions">
                <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
                  <span>${escapeHtml(dict.liveDemo)}</span>
                  <svg class="btn__icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>

                <a href="${escapeHtml(project.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
                  <span>${escapeHtml(dict.sourceCode)}</span>
                </a>

                <button type="button" class="btn btn--ghost btn--sm btn--details" data-open-modal="${escapeHtml(project.id)}">
                  <span>${escapeHtml(dict.techDetails)}</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    dom.projectsGrid.innerHTML = cardsHtml;
    observeNewRevealElements(dom.projectsGrid);
  }

  function initFilters() {
    updateFilterCounts();
    dom.filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.dataset.filter || 'all';
        if (nextFilter === state.filter) return;
        state.filter = nextFilter;

        dom.filterButtons.forEach((b) => {
          const active = b.dataset.filter === state.filter;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        renderProjects();
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Interactive Project Technical Details Modal
     ------------------------------------------------------------------------ */
  function populateModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    const content = project[state.lang];
    dom.modalStatus.textContent = content.status;
    dom.modalSubtitle.textContent = content.subtitle;
    dom.modalTitle.textContent = content.title;

    dom.modalStack.innerHTML = project.tech
      .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
      .join('');

    dom.modalPipeline.textContent = content.pipeline;
    dom.modalArchitecture.textContent = content.architecture;

    dom.modalFeatures.innerHTML = content.features
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    dom.modalLessons.innerHTML = content.lessons
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    dom.modalLiveBtn.href = project.liveUrl;
    dom.modalSourceBtn.href = project.sourceUrl;
  }

  function openModal(projectId, triggerEl) {
    if (!dom.modal) return;
    state.activeModalProjectId = projectId;
    state.lastFocusedElement = triggerEl || document.activeElement;

    populateModal(projectId);
    dom.modal.hidden = false;
    document.body.classList.add('modal-open');

    // Trigger CSS transition on next frame
    window.requestAnimationFrame(() => {
      dom.modal.classList.add('is-open');
      if (dom.modalCloseBtn) dom.modalCloseBtn.focus();
    });
  }

  function closeModal() {
    if (!dom.modal || dom.modal.hidden) return;
    dom.modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    state.activeModalProjectId = null;

    setTimeout(() => {
      if (!state.activeModalProjectId) {
        dom.modal.hidden = true;
        if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
          state.lastFocusedElement.focus();
        }
      }
    }, 220);
  }

  function initModal() {
    if (!dom.projectsGrid || !dom.modal) return;

    // Event delegation for dynamically rendered "Technical Details" buttons
    dom.projectsGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-open-modal]');
      if (!btn) return;
      openModal(btn.dataset.openModal, btn);
    });

    if (dom.modalCloseBtn) {
      dom.modalCloseBtn.addEventListener('click', closeModal);
    }

    dom.modal.addEventListener('click', (event) => {
      if (event.target === dom.modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !dom.modal.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Quick Copy Contact Info
     ------------------------------------------------------------------------ */
  function initCopyContact() {
    if (!dom.copyBtn) return;
    let resetTimer = null;

    dom.copyBtn.addEventListener('click', async () => {
      const dict = I18N[state.lang];
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(CONTACT_SNIPPET);
          copied = true;
        } catch (_) {
          copied = false;
        }
      }

      if (!copied) {
        try {
          const ta = document.createElement('textarea');
          ta.value = CONTACT_SNIPPET;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          copied = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (_) {
          copied = false;
        }
      }

      if (copied) {
        if (dom.copyLabel) {
          dom.copyLabel.textContent = dict.hero.ctaCopied;
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            dom.copyLabel.textContent = I18N[state.lang].hero.ctaCopy;
          }, 2000);
        }
        showToast(dict.toast.copied);
      } else {
        showToast(dict.toast.copyFallback);
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    // Load saved language or default to international English ('en')
    let initialLang = 'en';
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'en' || saved === 'vi') {
        initialLang = saved;
      }
    } catch (_) {
      initialLang = 'en';
    }

    dom.langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetLang = btn.dataset.lang;
        if (targetLang && targetLang !== state.lang) {
          applyLanguage(targetLang);
        }
      });
    });

    initRevealObserver();
    initReadingProgress();
    initFilters();
    initModal();
    initCopyContact();
    applyLanguage(initialLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
