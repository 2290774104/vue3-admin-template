import { createApp } from 'vue';

import App from './App.vue';
import router from './router';
import { setupStore } from './store';

import '@/styles/index.scss';
import SvgIcon from './icons'; // icon
import './permission'; // permission control

// 引入element-plus
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
// 引入二次封装的组件库
import xwCoomponents from 'vue3-xiaowei-components';
import 'vue3-xiaowei-components/dist/index.css';

const app = createApp(App);
setupStore(app);
app.use(router);
app.use(ElementPlus);
app.use(xwCoomponents);
app.component('svg-icon', SvgIcon);

app.mount('#app');
