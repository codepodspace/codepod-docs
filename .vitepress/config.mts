import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "docs",

  title: "WorkPod Docs",
  description: "WorkPod Docs",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "首页", link: "/" },
      { text: "业务分析", link: "/business/" },
      { text: "需求分析", link: "/requirement/" },
      { text: "领域设计", link: "/domain/" },
      { text: "架构设计", link: "/architecture/" },
    ],

    lastUpdated: true,

    search: {
      provider: "local",
    },

    footer: {
      copyright:
        "<span>Copyright &copy; 2024-2025. by workpod. All Rights Reserved.</span><a href='https://beian.miit.gov.cn/' target='_blank'>苏ICP备2024122438号-1</a> 技术交流<a href='mailto:codepod@126.com'>codepod@126.com</a>",
    },

    sidebar: [
      {
        text: "项目介绍",
        items: [{ text: "简介", link: "/" }],
      },
      {
        text: "业务分析",
        items: [{ text: "业务分析", link: "/business/" }],
      },
      {
        text: "需求分析",
        items: [{ text: "需求分析", link: "/requirement/" }],
      },
      {
        text: "领域设计",
        items: [{ text: "领域设计", link: "/domain/" }],
      },
      {
        text: "架构设计",
        items: [{ text: "架构设计", link: "/architecture/" }],
      },
      {
        text: "用户指南",
        items: [
          { text: "用户手册", link: "/userguide/" },
          { text: "服务条款", link: "/userguide/terms_of_service/" },
          { text: "隐私政策", link: "/userguide/privacy_policy/" },
        ],
      },
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/vuejs/vitepress" },
    ],
  },
  vite: {
    server: {
      allowedHosts: ["tata4000.mine.codepark.space"],
      host: true,
    },
  },
});
