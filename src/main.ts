import { createSSRApp } from "vue";
import App from "./App.vue";

// 引入 tdesign-miniprogram 样式
import '@tdesign/uniapp/theme.css';
import './global.scss';

export function createApp() {
  const app = createSSRApp(App);
  return {
    app,
  };
}
