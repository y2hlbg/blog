import { feedbackIntegration, init, replayIntegration } from "@sentry/astro";

init({
  // Sentry DSN - 需要在环境变量中设置
  dsn: import.meta.env.PUBLIC_SENTRY_DSN,

  // 环境配置
  environment: import.meta.env.MODE,

  // 发布版本
  release: import.meta.env.PUBLIC_APP_VERSION || "1.0.0",

  // 集成配置
  integrations: [
    // 用户会话重放（可选）
    replayIntegration({
      // @ts-expect-error - replayIntegration types are not up to date
      // 重放采样率
      replaysSessionSampleRate: 0.1,
      // 错误采样率
      replaysOnErrorSampleRate: 1.0,
    }),

    // 用户反馈组件（可选）
    feedbackIntegration({
      // 自动注入
      autoInject: false,
      // 颜色主题
      colorScheme: "system",
    }),
  ],

  // 性能监控采样率
  tracesSampleRate: import.meta.env.PROD ? 0.1 : 1.0,

  // 错误过滤
  beforeSend(event, hint) {
    // 开发环境输出详细信息
    if (import.meta.env.DEV) {
      console.group("🔍 Sentry Error Captured");
      console.log("Event:", event);
      console.log("Hint:", hint);
      console.groupEnd();
    }

    // 过滤掉一些不重要的错误
    const error = hint.originalException;

    // 跳过网络错误
    if (error instanceof Error) {
      if (error.message.includes("Network Error") || error.message.includes("Failed to fetch")) {
        return null;
      }

      // 跳过扩展程序错误
      if (error.stack?.includes("extension://") || error.stack?.includes("chrome-extension://")) {
        return null;
      }
    }

    return event;
  },

  // 设置用户上下文
  initialScope: {
    tags: {
      component: "web-ssg-astro-template",
    },
    user: {
      // 可以从认证系统获取用户信息
      id: "anonymous",
    },
    extra: {
      buildTime: new Date().toISOString(),
    },
  },
});
