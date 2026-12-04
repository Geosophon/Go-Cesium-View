/// <reference types="vite/client" />

interface ImportMetaEnv {
  // 标题
  VITE_GLOB_APP_TITLE: string;
  // 端口
  VITE_DEV_PORT: string;
  // 开发地址
  VITE_DEV_PATH: string
  // 生产地址
  VITE_PRO_PATH: string
  // 高德地图 Key（写在 .env.local，不要提交）
  VITE_AMAP_KEY: string
  // Cesium ion Token（写在 .env.local，不要提交）
  VITE_CESIUM_ION_TOKEN: string
}