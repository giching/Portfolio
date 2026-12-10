import iconUiux from '@/assets/img/figma/icon-uiux.svg'
import iconGraphic from '@/assets/img/figma/icon-graphic.svg'
import iconWeb from '@/assets/img/figma/icon-web.svg'
import iconMotion from '@/assets/img/figma/icon-motion.svg'
import projectMacbook from '@/assets/img/figma/project-macbook.webp'
import projectDoodle from '@/assets/img/figma/project-doodle-mockup.webp'
import projectWispo from '@/assets/img/figma/project-wispo-mockup.webp'
import projectTablet from '@/assets/img/figma/project-tablet.webp'
import projectDms from '@/assets/img/figma/project-dms.webp'
import projectLearning from '@/assets/img/figma/project-learning-mockup.webp'

function loadDetailSlides(modules) {
  return Object.keys(modules)
    .sort()
    .map((key) => modules[key])
}

const milkWebDetailSlides = loadDetailSlides(
  import.meta.glob('../assets/img/showcase/milk-web/*.webp', {
    eager: true,
    import: 'default'
  })
)

const doodleWorldDetailSlides = loadDetailSlides(
  import.meta.glob('../assets/img/showcase/doodle-world/*.webp', {
    eager: true,
    import: 'default'
  })
)

const wispoDetailSlides = loadDetailSlides(
  import.meta.glob('../assets/img/showcase/wispo/*.webp', {
    eager: true,
    import: 'default'
  })
)

const schoolBoardDetailSlides = loadDetailSlides(
  import.meta.glob('../assets/img/showcase/school-board/*.webp', {
    eager: true,
    import: 'default'
  })
)

const dmsDetailSlides = loadDetailSlides(
  import.meta.glob('../assets/img/showcase/dms/*.webp', {
    eager: true,
    import: 'default'
  })
)

export const contactEmail = 'wendy57372@gmail.com'

export const portfolioContent = {
  zh: {
    bio: '具備設計與前端開發背景的 UI/UX 設計師，善於運用 AI 加速原型製作與前端開發，並透過設計優化視覺呈現與互動體驗。\n目前負責 UI 設計、互動規劃及前端實作，熟悉 Figma 元件化設計、Web / App 跨平台介面設計，以及 HTML、CSS、JavaScript 等前端技術，擁有從設計到實作的完整工作經驗。',
    contactBtn: 'Contact me',
    // 成就統計資料：直接修改 value / suffix / label / sub（選填）或新增項目即可
    stats: [
      {
        id: 'projects',
        value: 20,
        suffix: '+',
        label: '網站專案'
      },
      {
        id: 'mobile-projects',
        value: 10,
        suffix: '+',
        label: '行動裝置專案'
      },
      {
        id: 'accessibility',
        value: 5,
        suffix: '+',
        label: '無障礙網頁'
        // sub: '(WCAG 2.1 AA)'
      }
    ],
    skills: [
      {
        name: 'UIUX',
        icon: iconUiux,
        inset: true,
        intro:
          '使用 Figma 進行 Web 與 Mobile App 介面設計，負責公司設計系統的建立與維護。熟悉 Auto Layout、Variants 等功能，能依照不同產品需求建立可重複使用的元件，方便不同專案沿用與維護。'
      },
      {
        name: 'Graphic Design',
        icon: iconGraphic,
        inset: false,
        intro:
          '熟悉 Illustrator 與 Photoshop，主要負責視覺素材設計，包含 Banner、卡片及各類平面文宣品。了解印前作業流程，也有與印刷廠溝通及對稿的經驗，能獨立完成從設計到完稿的作業。'
      },
      {
        name: 'Web Develop',
        icon: iconWeb,
        inset: false,
        intro:
          '具有網頁切版經驗，能獨立完成網頁版面開發。熟悉 HTML、CSS 與 SCSS，運用變數及模組化方式整理樣式，並依照不同裝置需求進行響應式設計。'
      },
      {
        name: 'Motion Graphic',
        icon: iconMotion,
        inset: false,
        intro:
          '使用 After Effects 製作動態視覺，包含產品宣傳影片及系統操作演示。也了解 Lottie 動畫技術，能將動態效果應用於介面設計上，增加畫面的互動性與豐富度。'
      }
    ],
    experiences: [
      {
        year: '2023',
        company: '鼎新電腦',
        title: '服務顧問師',
        content:
          '負責ERP軟體（Tiptop、T100）的故障排除，包括解決操作異常和修正報表列印錯誤。定期進行軟體維護及系統整合，以確保高效穩定運行。運用SQL和4GL語言進行數據分析和系統定制，提升系統性能及用戶體驗。在維運系統期間，我意識到「強大的功能」若缺乏「直覺的體驗」，將大幅增加企業的溝通成本與操作錯誤率。這份對企業運作邏輯的深刻理解，成為我轉向 UI/UX 領域的基石。',
        learnings: [
          '協助5家客戶進行瀏覽器方案包，將軟體升級到能與Edge相容，並正常運作。',
          '協助3家客戶整合內部其他相關軟體，如Tiptop與EasyFlow整合。',
          '協助2家客戶更新T100軟體、整合T100軟體與其他軟體。',
          '協助5家以上客戶更新T100單支程式，如採購單、銷售單等程式模組。'
        ]
      },
      {
        year: '2023.12',
        company: '產業新尖兵-前端工程師培訓',
        title: '受訓學員',
        content:
          '完成為期4個月的全端工程師課程，從零開始構建具備前後端串接功能的 Web。負責從系統架構規劃、資料庫設計到前後端全端開發。在最終專題中擔任小組長，統籌 5 人開發團隊，於 4 週內從零到一完成具備高度商業邏輯之系統。',
        learnings: [
          '開發 20 頁以上系統介面與 90 項以上功能模組。',
          '完成 12 個以上實作小專案，包含高還原度切版至具備複雜邏輯的網頁。',
          '能將 Figma 設計稿 100% 精準還原為 HTML/SCSS 網頁，並確保跨瀏覽器相容性。'
        ]
      },
      {
        year: '2024.6 – Now',
        isCurrent: true,
        company: '全誼/新誼資訊',
        title: 'UIUX網頁設計師',
        content:
          '負責介面設計、互動原型製作及前端切版，涵蓋從設計到實作的完整流程。善用 AI 工具加速原型製作與前端開發，並持續優化介面視覺與互動細節。後續導入 Figma 元件化設計，整合 Web 與 App 跨平台設計需求，並運用 HTML、CSS 搭配 Angular 框架進行前端開發。此外，也負責平面設計及 2D 教學動畫製作。',
        learnings: [
          '完成 20+ 網頁改版專案及 20+ 跨平台功能模組設計。',
          '設計與實作 5+ 符合 WCAG AA 級無障礙標準的網站。',
          '負責設計稿至前端頁面的完整實作，包含 RWD 響應式網頁開發',
          '導入 Figma 協作規範，提升設計與研發端 30% 以上溝通效率。'
        ]
      }
    ],
    projects: [
      {
        id: 'milk-web',
        name: '生生喝鮮乳 活動官方網站',
        category: 'Web UI/UX · RWD',
        shortDesc: '鮮乳補助計畫專屬網站設計，整合活潑插畫與清晰資訊架構。',
        fullDesc:
          '為校園鮮乳補助計畫打造的官方網站介面，結合親切插畫視覺與高可讀性的版面配置，兼顧無障礙瀏覽體驗與跨裝置響應式呈現。',
        bg: '#7babda',
        image: projectMacbook,
        detailImages: milkWebDetailSlides,
        gridClass: 'project-card--span2 project-card--tall',
        frameType: 'macbook'
      },
      {
        id: 'doodle-world',
        name: 'Doodle World',
        category: 'Mobile App UI/UX',
        shortDesc: '專為兒童打造的趣味繪畫互動 App 介面與視覺系統。',
        fullDesc:
          '以童趣色彩與大按鈕互動設計為核心的兒童繪畫學習 App，包含登入流程、畫作展示與趣味任務介面，降低孩童操作門檻。',
        bg: '#e8dcc4',
        image: projectDoodle,
        detailImages: doodleWorldDetailSlides,
        gridClass: 'project-card--span1 project-card--tall',
        frameType: 'cover'
      },
      {
        id: 'wispo',
        name: 'Wispo',
        category: 'Mobile App UI/UX',
        shortDesc: '現代感運動社群 App，打造俐落流暢的登入與個人體驗。',
        fullDesc:
          '結合明亮薄荷綠與漸層紫主視覺的行動應用程式設計，建立一致的元件庫與直覺的操作動線，提升使用者日常互動黏著度。',
        bg: '#d9d4f7',
        image: projectWispo,
        detailImages: wispoDetailSlides,
        gridClass: 'project-card--span1 project-card--tall',
        frameType: 'cover'
      },
      {
        id: 'school-board',
        name: '校園數位公告看板系統',
        category: 'Tablet / Dashboard UI',
        shortDesc: '深色模式校園資訊整合看板，兼顧遠距易讀性與即時訊息推播。',
        fullDesc:
          '針對校園大螢幕與平板裝置規劃的深色介面電子看板，清晰分區呈現公告列表、時間資訊、QR Code 與活動影音內容。',
        bg: '#5f5f5f',
        image: projectTablet,
        detailImages: schoolBoardDetailSlides,
        gridClass: 'project-card--span2 project-card--tall',
        frameType: 'tablet'
      },
      {
        id: 'dms-system',
        name: 'DMS 管理系統',
        category: 'Enterprise App UI/UX',
        shortDesc: '企業文件與流程管理行動端介面，簡化複雜查詢與簽核體驗。',
        fullDesc:
          '專為企業內部人員設計的 DMS 行動管理系統，將繁雜的表單列表與權限流程重新梳理，提供專業清爽的藍白色調操作介面。',
        bg: '#7babda',
        image: projectDms,
        detailImages: dmsDetailSlides,
        gridClass: 'project-card--span2 project-card--short',
        frameType: 'dms'
      },
      {
        id: 'learning-library',
        name: '學習智慧庫 App',
        category: 'Mobile App UI/UX',
        shortDesc: '結合雲端知識意象的數位學習平台，打造清晰直覺的行動閱讀與探索體驗。',
        fullDesc:
          '以柔和藍天白雲與知識連線視覺打造的「學習智慧庫 Learning Library」行動應用程式，提供友善親切的啟動體驗與清晰的數位學習資源架構。',
        bg: '#eceef0',
        image: projectLearning,
        gridClass: 'project-card--span1 project-card--short',
        frameType: 'cover'
      }
    ]
  },
  en: {
    bio: 'UI/UX Designer with a background in both design and front-end development, skilled at leveraging AI to accelerate prototyping and front-end builds while elevating visual craft and interactive experiences.\nCurrently focused on UI design, interaction planning, and front-end implementation—proficient in Figma component-based design, cross-platform Web / App interfaces, and HTML, CSS, and JavaScript, with end-to-end experience from design to production.',
    contactBtn: 'Contact me',
    stats: [
      {
        id: 'projects',
        value: 20,
        suffix: '+',
        label: 'Web Projects'
      },
      {
        id: 'mobile-projects',
        value: 10,
        suffix: '+',
        label: 'Mobile App Projects'
      },
      {
        id: 'accessibility',
        value: 5,
        suffix: '+',
        label: 'Accessible Websites'
        // sub: '(WCAG 2.1 AA)'
      }
    ],
    skills: [
      {
        name: 'UIUX',
        icon: iconUiux,
        inset: true,
        intro:
          'Design Web and Mobile App interfaces in Figma and lead the creation and maintenance of our company design system. Proficient in Auto Layout and Variants, building reusable components tailored to product needs for seamless adoption and maintenance across projects.'
      },
      {
        name: 'Graphic Design',
        icon: iconGraphic,
        inset: false,
        intro:
          'Proficient in Illustrator and Photoshop for visual asset production, including banners, cards, and print collateral. Well-versed in prepress workflows and collaborating directly with print vendors on proofs, independently owning projects from concept to final print-ready delivery.'
      },
      {
        name: 'Web Develop',
        icon: iconWeb,
        inset: false,
        intro:
          'Experienced in front-end markup and independently building web layouts from scratch. Skilled in HTML, CSS, and SCSS, structuring maintainable stylesheets with variables and modular architecture while delivering responsive designs tailored to every device.'
      },
      {
        name: 'Motion Graphic',
        icon: iconMotion,
        inset: false,
        intro:
          'Create motion visuals in After Effects, including product promo videos and interactive system walkthroughs. Familiar with Lottie animations to bring lightweight motion into UI design, enhancing interactivity and visual richness.'
      }
    ],
    experiences: [
      {
        year: '2023',
        company: 'Digiwin Software',
        title: 'Service Consultant',
        content:
          'Handled troubleshooting, system maintenance, and reporting fixes for enterprise ERP platforms (Tiptop & T100). Utilized SQL and 4GL for data analysis and customization to improve system performance and user experience. Seeing how powerful functionality still creates friction without intuitive UX gave me a deep understanding of enterprise workflows and became the foundation for my transition into UI/UX design.',
        learnings: [
          'Upgraded browser compatibility packages for 5 enterprise clients to run smoothly on Edge.',
          'Integrated internal workflows such as Tiptop and EasyFlow across 3 clients.',
          'Managed T100 upgrades and third-party software integrations for 2 clients.',
          'Updated individual T100 modules (purchasing, sales) for 5+ enterprise accounts.'
        ]
      },
      {
        year: '2023.12',
        company: 'Front-End Engineer Bootcamp',
        title: 'Trainee / Team Lead',
        content:
          'Completed an intensive 4-month full-stack web program covering system architecture, database design, and full-stack development. Led a 5-person capstone team to deliver a full-featured business web application from scratch within 4 weeks.',
        learnings: [
          'Built 20+ system screens and over 90 interactive functional modules.',
          'Completed 12+ hands-on projects from high-fidelity layout clones to logic-heavy web apps.',
          'Translated Figma mockups into cross-browser HTML/SCSS with 100% visual fidelity.'
        ]
      },
      {
        year: '2024.6 – Now',
        isCurrent: true,
        company: 'ChuanYi / XinYi Info',
        title: 'UI/UX Web Designer',
        content:
          'Lead end-to-end UI design, interactive prototyping, and front-end markup from concept to production. Leverage AI tools to accelerate prototyping and front-end development while continuously refining visual craft and interaction details. Introduced Figma component-based design to unify cross-platform Web and App needs, build front-end interfaces with HTML, CSS, and Angular, and produce graphic assets alongside 2D instructional animations.',
        learnings: [
          'Completed 20+ website redesign projects and designed 20+ cross-platform feature modules.',
          'Designed and implemented 5+ websites certified to WCAG 2.1 AA accessibility standards.',
          'Own full design-to-code implementation, including responsive web (RWD) development.',
          'Introduced Figma collaboration workflows, improving design-to-engineering efficiency by 30%+.'
        ]
      }
    ],
    projects: [
      {
        id: 'milk-web',
        name: 'Campus Fresh Milk Portal',
        category: 'Web UI/UX · RWD',
        shortDesc: 'Playful illustrated campaign portal with clear information architecture.',
        fullDesc:
          'Official campaign website designed for the student fresh milk program, pairing warm custom illustrations with an accessible, responsive layout.',
        bg: '#7babda',
        image: projectMacbook,
        detailImages: milkWebDetailSlides,
        gridClass: 'project-card--span2 project-card--tall',
        frameType: 'macbook'
      },
      {
        id: 'doodle-world',
        name: 'Doodle World',
        category: 'Mobile App UI/UX',
        shortDesc: 'Playful drawing & creative learning mobile app designed for kids.',
        fullDesc:
          'An approachable children’s drawing app featuring bright visual hierarchy, friendly character graphics, and intuitive touch targets.',
        bg: '#e8dcc4',
        image: projectDoodle,
        detailImages: doodleWorldDetailSlides,
        gridClass: 'project-card--span1 project-card--tall',
        frameType: 'cover'
      },
      {
        id: 'wispo',
        name: 'Wispo',
        category: 'Mobile App UI/UX',
        shortDesc: 'Modern sports community mobile app with fresh mint-and-violet styling.',
        fullDesc:
          'Mobile interface and onboarding system designed for a sports social platform, built on a reusable Figma component library.',
        bg: '#d9d4f7',
        image: projectWispo,
        detailImages: wispoDetailSlides,
        gridClass: 'project-card--span1 project-card--tall',
        frameType: 'cover'
      },
      {
        id: 'school-board',
        name: 'Smart Campus Digital Signage',
        category: 'Tablet / Dashboard UI',
        shortDesc: 'High-contrast dark-mode digital bulletin board for campus displays.',
        fullDesc:
          'Dark-mode tablet and hallway signage interface organizing live announcements, schedules, QR check-in, and campus event highlights.',
        bg: '#5f5f5f',
        image: projectTablet,
        detailImages: schoolBoardDetailSlides,
        gridClass: 'project-card--span2 project-card--tall',
        frameType: 'tablet'
      },
      {
        id: 'dms-system',
        name: 'DMS Management System',
        category: 'Enterprise App UI/UX',
        shortDesc: 'Enterprise document management app streamlining mobile workflows.',
        fullDesc:
          'Mobile enterprise DMS interface simplifying complex record lookup, approval statuses, and account management into a crisp visual system.',
        bg: '#7babda',
        image: projectDms,
        detailImages: dmsDetailSlides,
        gridClass: 'project-card--span2 project-card--short',
        frameType: 'dms'
      },
      {
        id: 'learning-library',
        name: 'Learning Library App',
        category: 'Mobile App UI/UX',
        shortDesc: 'Cloud-inspired mobile learning platform designed for intuitive reading and knowledge discovery.',
        fullDesc:
          'Mobile UI/UX for Learning Library, combining calming sky-and-cloud brand visuals with a clear, approachable learning resource architecture.',
        bg: '#eceef0',
        image: projectLearning,
        gridClass: 'project-card--span1 project-card--short',
        frameType: 'cover'
      }
    ]
  }
}
