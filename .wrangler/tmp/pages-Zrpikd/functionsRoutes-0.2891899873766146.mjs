import { onRequest as __api_tp___path___js_onRequest } from "D:\\Websites\\Bringonplane\\functions\\api\\tp\\[[path]].js"

export const routes = [
    {
      routePath: "/api/tp/:path*",
      mountPath: "/api/tp",
      method: "",
      middlewares: [],
      modules: [__api_tp___path___js_onRequest],
    },
  ]