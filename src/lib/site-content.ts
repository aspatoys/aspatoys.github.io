export type Locale = "zh" | "en";

export const LINKS = {
  orgGitHub: "https://github.com/aspatoys",
  orgCnb: "https://cnb.cool/aspatoys",
  toysWindowsRepo: "https://github.com/higashitaniyume/AstralParty.Toys",
  toysWindowsLatest:
    "https://github.com/higashitaniyume/AstralParty.Toys/releases/latest",
  toysWindowsCnbLatest:
    "https://cnb.cool/aspatoys/AstralParty.Toys/-/releases/latest",
  cesiumRepo: "https://github.com/higashitaniyume/CesiumLoader",
  cesiumLatest:
    "https://github.com/higashitaniyume/CesiumLoader/releases/latest",
  cesiumCnbLatest: "https://cnb.cool/aspatoys/CesiumLoader/-/releases/latest",
  cesiumSdkDocs:
    "https://github.com/higashitaniyume/CesiumLoader/blob/master/docs/SDK-Overview.md",
  androidRepo: "https://github.com/aspatoys/AstralParty.Toys.Android",
  androidLatest:
    "https://github.com/aspatoys/AstralParty.Toys.Android/releases/latest",
  androidCnbLatest:
    "https://cnb.cool/aspatoys/AstralParty.Toys.Android/-/releases/latest",
  workbenchRepo:
    "https://github.com/aspatoys/AstralParty.Toys.ContentPatcherWorkbench",
  spectatorRepo: "https://github.com/aspatoys/AstralPartySpectator",
  replayWebRepo: "https://github.com/aspatoys/replayweb",
  iosRepo: "https://github.com/aspatoys/AstralParty.Toys.iOS",
  linuxRepo: "https://github.com/ParticleG/AstralParty.Toys.Linux",
  forgeMarket: "https://forge.hiynet.com",
  replayWeb: "https://replay.astralparty.org",
  qqGroup1Url:
    "https://qm.qq.com/cgi-bin/qm/qr?k=tYrqev4U2Xr2PPAA4EkILA0NKmP3zgeU&jump_from=webapi&authKey=jHiIqsg0jEV53dBtQ9V3qXohKKHwLDGmfWprcrg7gueM9pU9iz+ST/QHR6d1j3wa",
  qqGroup2Url:
    "https://qm.qq.com/cgi-bin/qm/qr?k=hdNymhlWG6hpneJRaz_KQBWwhDUoDsTN&jump_from=webapi&authKey=Z0K81bVlJ0c0wN4pO2EKOmudeBnc+AC3aR1UiYY3UXObTHdfvrnJIxfE+KxDyfZX",
  qqChannelUrl: "https://pd.qq.com/s/0jt9c30c1p",
  discordUrl: "https://discord.gg/SZaYSwGX94",
  supportUrl:
    "https://github.com/higashitaniyume/higashitaniyume/blob/main/1234.jpg",
  email: "admin@hiynet.com",
} as const;

export type QuickRouteItem = {
  code: string;
  title: string;
  desc: string;
  href: string;
  external?: boolean;
  accent: "magenta" | "cyan";
  icon: "windows" | "android" | "cpu" | "store" | "replay";
};

export type HighlightBullet = {
  icon:
    | "replay"
    | "palette"
    | "mobile"
    | "zap"
    | "boxes"
    | "terminal"
    | "shield"
    | "store";
  keyword: string;
  detail: string;
};

export type CoreProjectItem = {
  id: "toys" | "cesium" | "android";
  roleTag: string;
  name: string;
  tagline: string;
  stackTags: string[];
  highlights: HighlightBullet[];
  commandLabel?: string;
  command?: string;
  primaryAction: string;
  secondaryAction: string;
  docsAction?: string;
  repoUrl: string;
  docsUrl?: string;
};

export type EcosystemRepoItem = {
  id: string;
  icon: "android" | "ios" | "linux" | "workbench" | "spectator" | "replay";
  name: string;
  platform: string;
  stackTags: string[];
  tagline: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  releaseKey?: "toysAndroid";
  badgeNote?: string;
};

export type OnlineServiceItem = {
  id: "forge" | "replay";
  code: string;
  name: string;
  domain: string;
  url: string;
  tagline: string;
  badges: string[];
  actionLabel: string;
};

export type QuickStartStep = {
  code: string;
  role: string;
  icon: "windows" | "android" | "apple" | "dev";
  title: string;
  detail: string;
  actionLabel: string;
  actionHref: string;
  cnbActionLabel?: string;
  cnbActionHref?: string;
  external?: boolean;
};

export type SiteCopy = {
  meta: {
    title: string;
    description: string;
  };
  header: {
    brandSub: string;
    navLabel: string;
    menuLabel: string;
    navCore: string;
    navEcosystem: string;
    navServices: string;
    navQuickStart: string;
    navForge: string;
    navGitHub: string;
    langSwitchLabel: string;
  };
  hero: {
    title: string;
    description: string;
    copyAriaLabel: string;
    copiedText: string;
    copyFailedText: string;
    primaryCta: string;
    mobilePrimaryCta: string;
    mobileRequirementHint: string;
    cnbCta: string;
    cnbDesktopAriaLabel: string;
    cnbMobileAriaLabel: string;
    tertiaryCta: string;
    quickRoutes: QuickRouteItem[];
    androidQuickRoute: QuickRouteItem;
  };
  coreSection: {
    eyebrow: string;
    title: string;
    description: string;
    cnbAction: string;
    projects: CoreProjectItem[];
    androidProject: CoreProjectItem;
  };
  ecosystemSection: {
    eyebrow: string;
    title: string;
    description: string;
    viewRepo: string;
    downloadLatest: string;
    cnbDownload: string;
    repos: EcosystemRepoItem[];
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    description: string;
    services: OnlineServiceItem[];
  };
  quickStartSection: {
    eyebrow: string;
    title: string;
    description: string;
    steps: QuickStartStep[];
  };
  footer: {
    brandName: string;
    navLabel: string;
    contactEyebrow: string;
    qqGroupsLabel: string;
    qqChannelLabel: string;
    supportLabel: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    links: { label: string; href: string }[];
  };
};

export const SITE_COPY: Record<Locale, SiteCopy> = {
  zh: {
    meta: {
      title: "Astral Party Toys · 吉星派对开源工具箱与模组生态",
      description:
        "《吉星派对 / Astral Party》跨平台开源工具箱、CesiumLoader 模组加载器与社区生态，覆盖 Windows、Android、iOS、Linux 与 Web。",
    },
    header: {
      brandSub: "ASTRAL PARTY ECOSYSTEM",
      navLabel: "主导航",
      menuLabel: "菜单",
      navCore: "核心项目",
      navEcosystem: "多端生态",
      navServices: "在线服务",
      navQuickStart: "快速上手",
      navForge: "Forge 市场",
      navGitHub: "GitHub",
      langSwitchLabel: "切换语言",
    },
    hero: {
      title: "Astral Party Toys",
      description:
        "《吉星派对》开源工具箱与 CesiumLoader 模组生态——集成回放复盘、内容包创作、多端部署与在线工坊。",
      copyAriaLabel: "复制 WinGet 安装命令",
      copiedText: "已复制",
      copyFailedText: "复制失败",
      primaryCta: "下载 Windows 版",
      mobilePrimaryCta: "下载 Android 版",
      mobileRequirementHint: "Android 9+ · 配合 Shizuku 或 Root 使用",
      cnbCta: "CNB 国内下载",
      cnbDesktopAriaLabel: "CNB 国内下载 Windows 版",
      cnbMobileAriaLabel: "CNB 国内下载 Android 版",
      tertiaryCta: "Forge 市场",
      androidQuickRoute: {
        code: "01",
        title: "Android 工具箱",
        desc: "Shizuku · 模组 · 资源市场",
        href: "#core",
        accent: "magenta",
        icon: "android",
      },
      quickRoutes: [
        {
          code: "01",
          title: "Windows 工具箱",
          desc: "复盘 · 内容包 · 多开",
          href: "#core",
          accent: "magenta",
          icon: "windows",
        },
        {
          code: "02",
          title: "CesiumLoader",
          desc: "模组引导 · 内置插件 · SDK",
          href: "#core",
          accent: "cyan",
          icon: "cpu",
        },
        {
          code: "03",
          title: "Forge 资源市场",
          desc: "在线检索 · 协议一键装",
          href: LINKS.forgeMarket,
          external: true,
          accent: "magenta",
          icon: "store",
        },
        {
          code: "04",
          title: "在线回放复盘",
          desc: "免安装 · 浏览器直接看",
          href: LINKS.replayWeb,
          external: true,
          accent: "cyan",
          icon: "replay",
        },
      ],
    },
    coreSection: {
      eyebrow: "01 // CORE",
      title: "核心项目",
      description: "桌面端玩家工具与底层模组加载框架。",
      cnbAction: "CNB 国内源",
      androidProject: {
        id: "android",
        roleTag: "安卓移动端",
        name: "AstralParty.Toys.Android",
        tagline: "安卓端吉星派对工具箱，覆盖加载器部署、模组与资源市场。",
        stackTags: ["Android 9+", "Kotlin", "Jetpack Compose", "Shizuku"],
        highlights: [
          {
            icon: "shield",
            keyword: "免破坏签名部署",
            detail: "Shizuku / Root 就地注入",
          },
          {
            icon: "palette",
            keyword: "模组与内容包管理",
            detail: "启停、热重载与旧皮肤迁移",
          },
          {
            icon: "store",
            keyword: "内置 Forge 市场",
            detail: "多线程断点续传与在线更新",
          },
        ],
        primaryAction: "下载最新 APK",
        secondaryAction: "GitHub",
        repoUrl: LINKS.androidRepo,
      },
      projects: [
        {
          id: "toys",
          roleTag: "玩家桌面工具",
          name: "AstralParty.Toys",
          tagline: "Windows 一站式回放复盘、内容包与模组管理工具箱。",
          stackTags: ["Windows x64", ".NET 8", "WPF", "React 19"],
          highlights: [
            {
              icon: "replay",
              keyword: "帧级回放复盘",
              detail: "筹码与商店完整恢复",
            },
            {
              icon: "palette",
              keyword: "内容包工作台",
              detail: "卡面 / 角色 / .usm 动效",
            },
            {
              icon: "mobile",
              keyword: "多开与移动部署",
              detail: "直连安装安卓与免越狱 iOS",
            },
          ],
          commandLabel: "WINGET",
          command: "winget install Hiynet.AstralParty.Toys",
          primaryAction: "下载最新版",
          secondaryAction: "GitHub",
          repoUrl: LINKS.toysWindowsRepo,
        },
        {
          id: "cesium",
          roleTag: "模组框架 · SDK",
          name: "CesiumLoader",
          tagline: "面向 IL2CPP + HybridCLR 的跨平台模组加载器与 SDK。",
          stackTags: ["Win / Mobile", "C++", ".NET Std 2.0", "HybridCLR"],
          highlights: [
            {
              icon: "zap",
              keyword: "启动门即就绪",
              detail: "配置热重载与多语注释",
            },
            {
              icon: "boxes",
              keyword: "内置实用模组",
              detail: "含胜率助手、PVE 面板等",
            },
            {
              icon: "terminal",
              keyword: "完整开发工具链",
              detail: "apcsm CLI 与离线测试套件",
            },
          ],
          commandLabel: "CLI",
          command: "dotnet tool install -g apcsm",
          primaryAction: "下载加载器",
          secondaryAction: "GitHub",
          docsAction: "SDK 文档",
          repoUrl: LINKS.cesiumRepo,
          docsUrl: LINKS.cesiumSdkDocs,
        },
      ],
    },
    ecosystemSection: {
      eyebrow: "02 // ECOSYSTEM",
      title: "多端客户端与生态仓库",
      description: "覆盖移动端、专业创作 IDE、观战服务端与社区移植。",
      viewRepo: "仓库",
      downloadLatest: "下载",
      cnbDownload: "CNB",
      repos: [
        {
          id: "android",
          icon: "android",
          name: "AstralParty.Toys.Android",
          platform: "Android 9+",
          stackTags: ["Kotlin", "Compose", "Shizuku"],
          tagline: "安卓端工具箱，支持加载器安装、内容包与资源市场。",
          repoUrl: LINKS.androidRepo,
          releaseKey: "toysAndroid",
        },
        {
          id: "ios",
          icon: "ios",
          name: "AstralParty.Toys.iOS",
          platform: "iOS",
          stackTags: ["Python", "house_arrest"],
          tagline: "免越狱、免重签名 iOS 模组加载原理实现参考。",
          repoUrl: LINKS.iosRepo,
          badgeNote: "REFERENCE",
        },
        {
          id: "linux",
          icon: "linux",
          name: "AstralParty.Toys.Linux",
          platform: "Linux",
          stackTags: ["Proton", "Community"],
          tagline: "社区原生 Linux 客户端，支持 Proton 启动与加载器管理。",
          repoUrl: LINKS.linuxRepo,
          badgeNote: "COMMUNITY",
        },
        {
          id: "workbench",
          icon: "workbench",
          name: "ContentPatcherWorkbench",
          platform: "Windows",
          stackTags: [".NET 10", "WPF", "MSVC C++"],
          tagline: "高性能内容包创作 IDE，支持图集打包、演艺与音频试听。",
          repoUrl: LINKS.workbenchRepo,
          badgeNote: "NATIVE IDE",
        },
        {
          id: "spectator",
          icon: "spectator",
          name: "AstralPartySpectator",
          platform: "Docker",
          stackTags: [".NET 10", "Next.js 16"],
          tagline: "独立 PVE 观战查手牌服务，兼容 HandViewerMod 接口。",
          repoUrl: LINKS.spectatorRepo,
          badgeNote: "SELF-HOST",
        },
        {
          id: "replayweb",
          icon: "replay",
          name: "replayweb",
          platform: "Web",
          stackTags: ["Next.js", "Workers"],
          tagline: "replay.astralparty.org 在线回放复盘站前端源码。",
          repoUrl: LINKS.replayWebRepo,
          liveUrl: LINKS.replayWeb,
          liveLabel: "打开网站",
        },
      ],
    },
    servicesSection: {
      eyebrow: "03 // ONLINE SERVICES",
      title: "在线服务",
      description: "打开浏览器即用，与桌面端及安卓端工具箱原生打通。",
      services: [
        {
          id: "forge",
          code: "SVC 01",
          name: "Forge Hiynet 模组与资源市场",
          domain: "forge.hiynet.com",
          url: LINKS.forgeMarket,
          tagline: "检索社区功能模组与皮肤内容包，支持协议一键唤起安装。",
          badges: ["网页直达", "SHA-256 校验", "aspatoys:// 唤起"],
          actionLabel: "进入 Forge 市场",
        },
        {
          id: "replay",
          code: "SVC 02",
          name: "在线回放复盘分析站",
          domain: "replay.astralparty.org",
          url: LINKS.replayWeb,
          tagline: "拖入回放文件即可在浏览器查看回合曲线与筹码统计。",
          badges: ["免安装", "网页直达", "回合曲线与筹码"],
          actionLabel: "打开在线复盘",
        },
      ],
    },
    quickStartSection: {
      eyebrow: "04 // QUICK START",
      title: "快速上手",
      description: "按设备或角色选择入口，3 分钟完成部署。",
      steps: [
        {
          code: "01",
          role: "PC 玩家",
          icon: "windows",
          title: "Windows 桌面安装",
          detail: "运行 WinGet 命令或下载自包含安装包，已内置 CesiumLoader。",
          actionLabel: "前往 Releases",
          actionHref: LINKS.toysWindowsLatest,
          cnbActionLabel: "CNB 国内源",
          cnbActionHref: LINKS.toysWindowsCnbLatest,
          external: true,
        },
        {
          code: "02",
          role: "安卓玩家",
          icon: "android",
          title: "Android 端部署",
          detail: "安装 APK 并配合 Shizuku / Root，即可管理模组与资源包。",
          actionLabel: "下载 APK",
          actionHref: LINKS.androidLatest,
          cnbActionLabel: "CNB 国内源",
          cnbActionHref: LINKS.androidCnbLatest,
          external: true,
        },
        {
          code: "03",
          role: "iOS 玩家",
          icon: "apple",
          title: "iOS 免越狱部署",
          detail: "USB 连接电脑后，通过 Windows 版「移动设备」一键安装。",
          actionLabel: "查看原理",
          actionHref: LINKS.iosRepo,
          external: true,
        },
        {
          code: "04",
          role: "模组开发者",
          icon: "dev",
          title: "SDK 开发入门",
          detail: "安装 apcsm CLI 并按 SDK 文档创建、调试与打包模组。",
          actionLabel: "阅读 SDK 文档",
          actionHref: LINKS.cesiumSdkDocs,
          external: true,
        },
      ],
    },
    footer: {
      brandName: "Astral Party Toys",
      navLabel: "页脚导航",
      contactEyebrow: "CONTACT // 联系方式",
      qqGroupsLabel: "QQ 群",
      qqChannelLabel: "QQ 频道",
      supportLabel: "支持我们",
      disclaimerTitle: "免责声明与许可协议：",
      disclaimerBody:
        "Astral Party Toys 为非官方开源社区项目，与《吉星派对 / Astral Party》官方及其开发/发行商无任何隶属关系。各仓库许可协议以对应根目录 LICENSE 为准（核心工具箱与加载器采用 AGPL-3.0，CesiumLoader.SDK 采用 MIT）。",
      links: [
        { label: "AstralParty.Toys", href: LINKS.toysWindowsRepo },
        { label: "CesiumLoader", href: LINKS.cesiumRepo },
        { label: "Forge 市场", href: LINKS.forgeMarket },
        { label: "在线复盘", href: LINKS.replayWeb },
        { label: "CNB 镜像", href: LINKS.orgCnb },
        { label: "GitHub 组织", href: LINKS.orgGitHub },
      ],
    },
  },
  en: {
    meta: {
      title: "Astral Party Toys · Open-Source Toolkit & Mod Ecosystem",
      description:
        "Cross-platform open-source toolkit, CesiumLoader mod loader, and community ecosystem for Astral Party across Windows, Android, iOS, Linux, and Web.",
    },
    header: {
      brandSub: "ASTRAL PARTY ECOSYSTEM",
      navLabel: "Primary navigation",
      menuLabel: "Menu",
      navCore: "Core",
      navEcosystem: "Ecosystem",
      navServices: "Services",
      navQuickStart: "Quick Start",
      navForge: "Forge Market",
      navGitHub: "GitHub",
      langSwitchLabel: "Switch language",
    },
    hero: {
      title: "Astral Party Toys",
      description:
        "Open-source toolkit and CesiumLoader ecosystem for Astral Party — replay inspection, content packs, mobile deploy, and community workshop.",
      copyAriaLabel: "Copy WinGet install command",
      copiedText: "Copied",
      copyFailedText: "Copy failed",
      primaryCta: "Download for Windows",
      mobilePrimaryCta: "Download for Android",
      mobileRequirementHint: "Android 9+ · Requires Shizuku or Root",
      cnbCta: "CNB Mirror",
      cnbDesktopAriaLabel: "CNB Mirror — Download for Windows",
      cnbMobileAriaLabel: "CNB Mirror — Download for Android",
      tertiaryCta: "Forge Market",
      androidQuickRoute: {
        code: "01",
        title: "Android App",
        desc: "Shizuku · Mods · Market",
        href: "#core",
        accent: "magenta",
        icon: "android",
      },
      quickRoutes: [
        {
          code: "01",
          title: "Windows Toolkit",
          desc: "Replays · Packs · Profiles",
          href: "#core",
          accent: "magenta",
          icon: "windows",
        },
        {
          code: "02",
          title: "CesiumLoader",
          desc: "Loader · Built-in Mods · SDK",
          href: "#core",
          accent: "cyan",
          icon: "cpu",
        },
        {
          code: "03",
          title: "Forge Marketplace",
          desc: "Browse & 1-click install",
          href: LINKS.forgeMarket,
          external: true,
          accent: "magenta",
          icon: "store",
        },
        {
          code: "04",
          title: "Online Replay Web",
          desc: "Zero-install browser analysis",
          href: LINKS.replayWeb,
          external: true,
          accent: "cyan",
          icon: "replay",
        },
      ],
    },
    coreSection: {
      eyebrow: "01 // CORE",
      title: "Core Projects",
      description: "Flagship desktop companion and underlying mod framework.",
      cnbAction: "CNB Mirror",
      androidProject: {
        id: "android",
        roleTag: "ANDROID APP",
        name: "AstralParty.Toys.Android",
        tagline:
          "Android companion for loader install, mod configs, and Forge market.",
        stackTags: ["Android 9+", "Kotlin", "Jetpack Compose", "Shizuku"],
        highlights: [
          {
            icon: "shield",
            keyword: "Signature-safe deploy",
            detail: "In-place patch via Shizuku / Root",
          },
          {
            icon: "palette",
            keyword: "Mods & content packs",
            detail: "Hot-reload configs & skin migration",
          },
          {
            icon: "store",
            keyword: "Built-in Forge market",
            detail: "Resumable downloads & updates",
          },
        ],
        primaryAction: "Download APK",
        secondaryAction: "GitHub",
        repoUrl: LINKS.androidRepo,
      },
      projects: [
        {
          id: "toys",
          roleTag: "DESKTOP TOOLKIT",
          name: "AstralParty.Toys",
          tagline:
            "All-in-one Windows hub for replays, content packs, and mods.",
          stackTags: ["Windows x64", ".NET 8", "WPF", "React 19"],
          highlights: [
            {
              icon: "replay",
              keyword: "Frame-level replays",
              detail: "Full chip & shop recovery",
            },
            {
              icon: "palette",
              keyword: "Content Patcher studio",
              detail: "Cards, sprites & .usm video",
            },
            {
              icon: "mobile",
              keyword: "Multi-profile & mobile",
              detail: "Deploy to Android & iOS via USB",
            },
          ],
          commandLabel: "WINGET",
          command: "winget install Hiynet.AstralParty.Toys",
          primaryAction: "Download Latest",
          secondaryAction: "GitHub",
          repoUrl: LINKS.toysWindowsRepo,
        },
        {
          id: "cesium",
          roleTag: "MOD FRAMEWORK · SDK",
          name: "CesiumLoader",
          tagline:
            "Cross-platform mod loader and SDK for IL2CPP + HybridCLR.",
          stackTags: ["Win / Mobile", "C++", ".NET Std 2.0", "HybridCLR"],
          highlights: [
            {
              icon: "zap",
              keyword: "Boot-gate loading",
              detail: "Hot-reload multilingual configs",
            },
            {
              icon: "boxes",
              keyword: "Built-in mod suite",
              detail: "CombatOdds, PVE panel & QoL",
            },
            {
              icon: "terminal",
              keyword: "Developer toolchain",
              detail: "apcsm CLI & offline test SDK",
            },
          ],
          commandLabel: "CLI",
          command: "dotnet tool install -g apcsm",
          primaryAction: "Download Loader",
          secondaryAction: "GitHub",
          docsAction: "SDK Docs",
          repoUrl: LINKS.cesiumRepo,
          docsUrl: LINKS.cesiumSdkDocs,
        },
      ],
    },
    ecosystemSection: {
      eyebrow: "02 // ECOSYSTEM",
      title: "Multi-Platform & Ecosystem Repositories",
      description:
        "Mobile clients, native authoring IDE, PVE spectator server, and community ports.",
      viewRepo: "Repo",
      downloadLatest: "Download",
      cnbDownload: "CNB",
      repos: [
        {
          id: "android",
          icon: "android",
          name: "AstralParty.Toys.Android",
          platform: "Android 9+",
          stackTags: ["Kotlin", "Compose", "Shizuku"],
          tagline:
            "Android app for loader setup, mod configs, and marketplace downloads.",
          repoUrl: LINKS.androidRepo,
          releaseKey: "toysAndroid",
        },
        {
          id: "ios",
          icon: "ios",
          name: "AstralParty.Toys.iOS",
          platform: "iOS",
          stackTags: ["Python", "house_arrest"],
          tagline:
            "Reference implementation for jailbreak-free, no-re-signing iOS mod loading.",
          repoUrl: LINKS.iosRepo,
          badgeNote: "REFERENCE",
        },
        {
          id: "linux",
          icon: "linux",
          name: "AstralParty.Toys.Linux",
          platform: "Linux",
          stackTags: ["Proton", "Community"],
          tagline:
            "Community Linux client with Steam / Proton launch and loader management.",
          repoUrl: LINKS.linuxRepo,
          badgeNote: "COMMUNITY",
        },
        {
          id: "workbench",
          icon: "workbench",
          name: "ContentPatcherWorkbench",
          platform: "Windows",
          stackTags: [".NET 10", "WPF", "MSVC C++"],
          tagline:
            "Native high-performance IDE for sprite atlases, cut-ins, and Wwise audio.",
          repoUrl: LINKS.workbenchRepo,
          badgeNote: "NATIVE IDE",
        },
        {
          id: "spectator",
          icon: "spectator",
          name: "AstralPartySpectator",
          platform: "Docker",
          stackTags: [".NET 10", "Next.js 16"],
          tagline:
            "Self-hosted PVE spectator hand-lookup service compatible with HandViewerMod.",
          repoUrl: LINKS.spectatorRepo,
          badgeNote: "SELF-HOST",
        },
        {
          id: "replayweb",
          icon: "replay",
          name: "replayweb",
          platform: "Web",
          stackTags: ["Next.js", "Workers"],
          tagline:
            "Frontend source for the online replay inspector at replay.astralparty.org.",
          repoUrl: LINKS.replayWebRepo,
          liveUrl: LINKS.replayWeb,
          liveLabel: "Open Site",
        },
      ],
    },
    servicesSection: {
      eyebrow: "03 // ONLINE SERVICES",
      title: "Online Services",
      description:
        "Ready in any browser and natively integrated with desktop and Android apps.",
      services: [
        {
          id: "forge",
          code: "SVC 01",
          name: "Forge Hiynet Marketplace",
          domain: "forge.hiynet.com",
          url: LINKS.forgeMarket,
          tagline:
            "Browse community DLL mods and skin packs with 1-click desktop deep-links.",
          badges: ["Web Direct", "SHA-256 Verified", "aspatoys://"],
          actionLabel: "Visit Forge Market",
        },
        {
          id: "replay",
          code: "SVC 02",
          name: "Online Replay Inspector",
          domain: "replay.astralparty.org",
          url: LINKS.replayWeb,
          tagline:
            "Drop a replay file in your browser to inspect turn timelines and chip stats.",
          badges: ["Zero Install", "Web Direct", "Timeline & Chips"],
          actionLabel: "Open Replay Web",
        },
      ],
    },
    quickStartSection: {
      eyebrow: "04 // QUICK START",
      title: "Quick Start",
      description: "Pick your platform or role to get running in minutes.",
      steps: [
        {
          code: "01",
          role: "PC PLAYER",
          icon: "windows",
          title: "Windows Desktop",
          detail:
            "Run WinGet or grab the self-contained installer — CesiumLoader included.",
          actionLabel: "Open Releases",
          actionHref: LINKS.toysWindowsLatest,
          cnbActionLabel: "CNB Mirror",
          cnbActionHref: LINKS.toysWindowsCnbLatest,
          external: true,
        },
        {
          code: "02",
          role: "ANDROID",
          icon: "android",
          title: "Android App",
          detail:
            "Install the APK with Shizuku or Root to manage mobile mods and packs.",
          actionLabel: "Download APK",
          actionHref: LINKS.androidLatest,
          cnbActionLabel: "CNB Mirror",
          cnbActionHref: LINKS.androidCnbLatest,
          external: true,
        },
        {
          code: "03",
          role: "IOS",
          icon: "apple",
          title: "Jailbreak-Free iOS",
          detail:
            "Connect via USB and deploy directly from Windows Toys → Mobile Devices.",
          actionLabel: "View Reference",
          actionHref: LINKS.iosRepo,
          external: true,
        },
        {
          code: "04",
          role: "MOD DEV",
          icon: "dev",
          title: "Mod Development",
          detail:
            "Install apcsm CLI and follow the SDK guide to build and package mods.",
          actionLabel: "Read SDK Docs",
          actionHref: LINKS.cesiumSdkDocs,
          external: true,
        },
      ],
    },
    footer: {
      brandName: "Astral Party Toys",
      navLabel: "Footer navigation",
      contactEyebrow: "CONTACT",
      qqGroupsLabel: "QQ Groups",
      qqChannelLabel: "QQ Channel",
      supportLabel: "Support Us",
      disclaimerTitle: "License & Disclaimer: ",
      disclaimerBody:
        "Astral Party Toys is an unofficial open-source community project and is not affiliated with or endorsed by the developers or publishers of Astral Party. Refer to each repository's LICENSE file for exact terms (core apps and loader use AGPL-3.0; CesiumLoader.SDK uses MIT).",
      links: [
        { label: "AstralParty.Toys", href: LINKS.toysWindowsRepo },
        { label: "CesiumLoader", href: LINKS.cesiumRepo },
        { label: "Forge Market", href: LINKS.forgeMarket },
        { label: "Replay Web", href: LINKS.replayWeb },
        { label: "CNB Mirror", href: LINKS.orgCnb },
        { label: "GitHub Org", href: LINKS.orgGitHub },
      ],
    },
  },
};
