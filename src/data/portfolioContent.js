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

const learningLibraryDetailSlides = loadDetailSlides(
  import.meta.glob('../assets/img/showcase/learning-library/*.webp', {
    eager: true,
    import: 'default'
  })
)

export const contactEmail = 'wendy57372@gmail.com'

export const portfolioContent = {
  zh: {
    bio: '具備設計與前端開發背景的 UI/UX 設計師，善於運用 AI 加速原型製作與前端開發，並透過設計優化視覺呈現與互動體驗。\n目前負責 UI 設計、互動規劃及前端實作，熟悉 Figma 元件化設計、Web / App 跨平台介面設計，以及 HTML、CSS、JavaScript 等前端技術，擁有從設計到實作的完整工作經驗。',
    contactBtn: '聯絡我',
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
          '負責介面設計、互動原型製作及前端切版，涵蓋從設計到實作的完整流程。善用 AI 工具加速原型製作與前端開發，並持續優化介面視覺與互動細節。導入 Figma 元件化設計，整合 Web 與 App 跨平台設計需求，並運用 HTML、CSS 搭配 Angular 框架進行前端開發。',
        learnings: [
          '運用 AI 工具建立可擴充的 UI 元件規範，提升版面一致性，並縮減設計與開發之間的落差。',
          '完成 20+ 網頁改版專案及 20+ 跨平台功能模組設計。',
          '交付 5 個以上符合 WCAG 2.0 AA 級無障礙標準的網站。',
          '使用 HTML、CSS 與 Angular 將 UI 設計稿實作為響應式網頁。',
          '主導設計工具從 Adobe XD 轉換至 Figma，將設計協作效率提升超過 30%。',
          '製作 DM、海報及 2D 動畫等，透過視覺與動態設計優化產品體驗。'
        ]
      }
    ],
    projects: [
      {
        id: 'milk-web',
        name: '生生好骨力官方網站',
        category: 'Web UI/UX',
        shortDesc: '專為學生喝鮮乳的補助計畫設計的網站，整合了政策相關資訊。',
        image: projectMacbook,
        detailImages: milkWebDetailSlides,
        gridClass: 'project-card--span2 project-card--tall',
        frameType: 'macbook'
      },
      {
        id: 'doodle-world',
        name: 'Doodle World',
        category: 'Mobile App UI/UX',
        shortDesc: '專為幼童與家長打造的繪畫App入口介面。運用手繪插畫、畫筆與調色盤等元素，營造活潑的童趣氛圍。',
        image: projectDoodle,
        detailImages: doodleWorldDetailSlides,
        gridClass: 'project-card--span1 project-card--tall',
        frameType: 'cover'
      },
      {
        id: 'wispo',
        name: 'Wispo',
        category: 'Mobile App UI/UX',
        shortDesc: '針對學童設計的學習點數獎勵系統，以「點數金幣」作為核心視覺元素，在進入 App 時快速傳達累積點數兌換禮品的樂趣。',
        image: projectWispo,
        detailImages: wispoDetailSlides,
        gridClass: 'project-card--span1 project-card--tall',
        frameType: 'cover'
      },
      {
        id: 'school-board',
        name: '會議簽到系統',
        category: 'Tablet / Dashboard UI',
        shortDesc: '整合會議資訊的系統，提供電子簽到退功能。',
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
        shortDesc: '協助使用者透過手機即可完成設備監控、遠端控制與日常管理工作，提升整體管理效率與使用體驗。',
        image: projectDms,
        detailImages: dmsDetailSlides,
        gridClass: 'project-card--span2 project-card--short',
        frameType: 'cover'
      },
      {
        id: 'learning-library',
        name: '學習智慧庫',
        category: 'Mobile App UI/UX',
        shortDesc: '整合雲端知識管理、數位學習資源與AI智慧助理，建立個人化的數位學習空間',
        image: projectLearning,
        detailImages: learningLibraryDetailSlides,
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
          'Lead end-to-end UI design, interactive prototyping, and front-end markup from concept to production. Leverage AI tools to accelerate prototyping and front-end development while continuously refining visual craft and interaction details. Introduced Figma component-based design to unify cross-platform Web and App needs and build front-end interfaces with HTML, CSS, and Angular.',
        learnings: [
          'Established scalable UI component guidelines with AI tools to improve layout consistency and bridge the gap between design and engineering.',
          'Completed 20+ website redesign projects and designed 20+ cross-platform feature modules.',
          'Delivered 5+ websites compliant with WCAG 2.0 AA accessibility standards.',
          'Translated UI designs into responsive web pages using HTML, CSS, and Angular.',
          'Led the migration from Adobe XD to Figma, boosting design collaboration efficiency by over 30%.',
          'Created DMs, posters, and 2D motion graphics to elevate product experience through visual and motion design.'
        ]
      }
    ],
    projects: [
      {
        id: 'milk-web',
        name: 'Student Fresh Milk Subsidy Official Website',
        category: 'Web UI/UX',
        shortDesc: 'An official website designed for the student fresh milk subsidy program, consolidating key policy information.',
        image: projectMacbook,
        detailImages: milkWebDetailSlides,
        gridClass: 'project-card--span2 project-card--tall',
        frameType: 'macbook'
      },
      {
        id: 'doodle-world',
        name: 'Doodle World',
        category: 'Mobile App UI/UX',
        shortDesc: 'A drawing app onboarding interface crafted for young children and parents, using hand-drawn illustrations, brushes, and palettes to create a lively, playful atmosphere.',
        image: projectDoodle,
        detailImages: doodleWorldDetailSlides,
        gridClass: 'project-card--span1 project-card--tall',
        frameType: 'cover'
      },
      {
        id: 'wispo',
        name: 'Wispo',
        category: 'Mobile App UI/UX',
        shortDesc: 'A learning points reward system designed for students, featuring reward coins as the core visual element to instantly convey the fun of collecting points and redeeming gifts upon launch.',
        image: projectWispo,
        detailImages: wispoDetailSlides,
        gridClass: 'project-card--span1 project-card--tall',
        frameType: 'cover'
      },
      {
        id: 'school-board',
        name: 'Meeting Check-In System',
        category: 'Tablet / Dashboard UI',
        shortDesc: 'A system that consolidates meeting information and provides digital check-in and check-out functionality.',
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
        shortDesc: 'Enables users to handle device monitoring, remote control, and daily management right from their phone, improving overall management efficiency and user experience.',
        image: projectDms,
        detailImages: dmsDetailSlides,
        gridClass: 'project-card--span2 project-card--short',
        frameType: 'cover'
      },
      {
        id: 'learning-library',
        name: 'Learning Library',
        category: 'Mobile App UI/UX',
        shortDesc: 'Integrates cloud knowledge management, digital learning resources, and an AI assistant to build a personalized digital learning space.',
        image: projectLearning,
        detailImages: learningLibraryDetailSlides,
        gridClass: 'project-card--span1 project-card--short',
        frameType: 'cover'
      }
    ]
  }
}
