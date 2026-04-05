import { init } from "@sentry/astro";

init({
  // Sentry DSN - 需要在环境变量中设置
  dsn: process.env.SENTRY_DSN,

  // 环境配置
  environment: process.env.NODE_ENV || "development",

  // 发布版本
  release: process.env.APP_VERSION || "1.0.0",

  // 性能监控采样率
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,

  // 服务器端错误处理
  beforeSend(event, hint) {
    // 开发环境输出详细信息
    if (process.env.NODE_ENV === "development") {
      console.group("🔍 Sentry Server Error Captured");
      console.log("Event:", event);
      console.log("Hint:", hint);
      console.groupEnd();
    }

    return event;
  },

  // 设置服务器上下文
  initialScope: {
    tags: {
      component: "web-ssg-astro-template-server",
      runtime: "node",
    },
    extra: {
      buildTime: new Date().toISOString(),
      nodeVersion: process.version,
    },
  },
});
