import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Virgil Blog',
  description: 'A tech-style personal blog powered by VitePress',
  lang: 'zh-CN',
  
  // GitHub Pages base path (change if using custom domain)
  base: '/virgilblog/',
  
  // Clean URLs
  cleanUrls: true,
  
  // Theme configuration
  themeConfig: {
    // Navigation
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Blog', link: '/posts/' },
      { text: 'About', link: '/about' }
    ],
    
    // Sidebar for blog posts
    sidebar: {
      '/posts/': [
        {
          text: 'Blog Posts',
          items: [
            { text: 'All Posts', link: '/posts/' }
          ]
        },
        {
          text: '2026',
          collapsed: false,
          items: [
            { text: '2026 年下半年，AI 眼中的我', link: '/posts/2026/ai-review-of-me-2026-h2' },
            { text: 'Computer History 摘要归档到 Obsidian', link: '/posts/2026/computer-history-obsidian-archive' },
            { text: 'Sites：把产品方案做成可交互原型', link: '/posts/2026/sites-product-design-workbench' },
            { text: 'Computer History：找回工作上下文', link: '/posts/2026/computer-history-work-assistant' },
            { text: '这周，我开始把一整件工作交给 Codex', link: '/posts/2026/codex-took-over-my-work-week' },
            { text: '产品经理到构建者：用 Codex 跑通 Agent Runtime', link: '/posts/2026/product-manager-to-builder-with-codex' },
            { text: 'Codex 长期记忆：Obsidian + 插件实践', link: '/posts/2026/codex-obsidian-memory-plugin' },
            { text: 'TKE Agent 网络：CNI + ZeroProxy Demo', link: '/posts/2026/tke-agent-network-cni-zeroproxy' },
            { text: '个人规划 OS：把习惯做成 Codex 插件', link: '/posts/2026/codex-personal-planning-os' },
            { text: 'Workshop Agent-First 重构：Codex 协作复盘', link: '/posts/2026/tke-workshop-astro-agent-factory-practice' },
            { text: '用 CLI 重写产品文档：让文档可编译', link: '/posts/2026/agent-native-cli-and-docs-as-code' },
            { text: 'Changelog 文档守门人', link: '/posts/2026/changelog-multica-doc-guardrail' },
            { text: '竞品采集→自动研发：Agent 流水线', link: '/posts/2026/competitive-to-dev-agent-pipeline' },
            { text: 'Multica 文档自动化流水线实践', link: '/posts/2026/multica-workspace-agent-practice' },
            { text: 'OpenCLI 浏览器 AI 提效实验', link: '/posts/2026/opencli-browser-ai-productivity' },
            { text: 'AI 时代还会有 PPT 吗？', link: '/posts/2026/ppt-future-in-ai-era' },
            { text: 'PPT 工厂：从空文件夹到自动生产线', link: '/posts/2026/ppt-station-build-practice' },
            { text: 'HTML 原型 Skill：AI 替代 PPT 做汇报', link: '/posts/2026/html-prototype-skill-practice' },
            { text: '知识库会"腐烂"：文档净化机制', link: '/posts/2026/workstation-doc-purification' },
            { text: '两天给 Agent Memory 画产品地图', link: '/posts/2026/agent-memory-research-and-design' },
            { text: '绿色循环圈Day3：从能跑到能维护', link: '/posts/2026/green-circle-td-day3-refactor' },
            { text: '绿色循环圈Day2：方法论升级', link: '/posts/2026/green-circle-td-day2-method' },
            { text: '零经验用AI复刻绿色循环圈', link: '/posts/2026/green-circle-td-web-remake' },
            { text: 'Human-on-the-Loop：工作站的下一步', link: '/posts/2026/workstation-human-on-the-loop' },
            { text: 'Karpathy 知识库 → 工作站三件事', link: '/posts/2026/workstation-karpathy-upgrade' },
            { text: '工作站大升级：3 个场景到 6 个', link: '/posts/2026/workstation-major-upgrade' },
            { text: '给工作站装上竞品雷达', link: '/posts/2026/competitive-researcher-agent-build' },
            { text: 'AI 策划工作站实战', link: '/posts/2026/ai-product-planning-tcr-skills-part2' },
            { text: '让 AI 学产品写策划稿', link: '/posts/2026/ai-product-planning-tcr-skills' },
            { text: '用 Skill 让 AI 管理 TKE', link: '/posts/2026/tke-skill-ai-copilot-practice' },
            { text: '搭建产品策划工作站', link: '/posts/2026/codebuddy-product-workstation' },
            { text: 'TKE 在 AI 时代的可能性', link: '/posts/2026/cli-for-ai-agents-tke-opportunity' },
            { text: '从调研到Demo落地', link: '/posts/2026/openclaw-k8s-from-research-to-demo' },
            { text: 'OpenClaw + K8s 结合机会', link: '/posts/2026/openclaw-kubernetes-opportunity' },
            { text: '三个 AI Agent 跑完整开发流程', link: '/posts/2026/digital-employees-agents-practice' },
            { text: '当"智能溢价"归零', link: '/posts/2026/intelligence-premium-crisis' },
            { text: 'OpenClaw 协作实践', link: '/posts/2026/openclaw-collaboration-practice' },
            { text: '用 AI 设计手机控制工具', link: '/posts/2026/codebuddy-mobile-remote' },
            { text: '用 AI 搭建工作流自动化工具', link: '/posts/2026/openclaw-skills-practice' },
            { text: '用 AI 分析 2800 条需求', link: '/posts/2026/ai-requirements-analysis' },
            { text: '重构 TKE Workshop', link: '/posts/2026/tke-workshop-refactor' },
            { text: '欢迎来到我的博客', link: '/posts/2026/welcome' }
          ]
        }
      ]
    },
    
    // Social links
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wenjiehs' }
    ],
    
    // Footer
    footer: {
      message: 'Built with VitePress',
      copyright: 'Copyright © 2026 Wenjie'
    },
    
    // Search
    search: {
      provider: 'local',
      options: {
        placeholder: 'Search...',
        translations: {
          button: {
            buttonText: 'Search',
            buttonAriaLabel: 'Search'
          },
          modal: {
            displayDetails: 'Display details',
            resetButtonTitle: 'Reset search',
            backButtonTitle: 'Close search',
            noResultsText: 'No results for',
            footer: {
              selectText: 'to select',
              selectKeyAriaLabel: 'enter',
              navigateText: 'to navigate',
              navigateUpKeyAriaLabel: 'up arrow',
              navigateDownKeyAriaLabel: 'down arrow',
              closeText: 'to close',
              closeKeyAriaLabel: 'escape'
            }
          }
        }
      }
    },
    
    // Edit link
    editLink: {
      pattern: 'https://github.com/wenjiehs/virgilblog/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    
    // Last updated
    lastUpdated: {
      text: 'Last updated',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    }
  },
  
  // Markdown configuration
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    lineNumbers: true
  },
  
  // Head tags
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#646cff' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:locale', content: 'zh-CN' }],
    ['meta', { name: 'og:site_name', content: 'Virgil Blog' }],
    ['script', { defer: '', src: 'https://cloud.umami.is/script.js', 'data-website-id': '9b2f9438-ae75-4d24-b19e-c4466654d993' }]
  ]
})
