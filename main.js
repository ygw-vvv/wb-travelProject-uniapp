/*
 * @Author: 仙人板板你站到 1802607417@qq.com
 * @Date: 2025-11-15 09:22:17
 * @LastEditors: 仙人板板你站到 1802607417@qq.com
 * @LastEditTime: 2025-12-03 15:51:54
 * @FilePath: \im-uniapp\main.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import App from './App'
import request from './common/request';
import emotion from './common/emotion.js';
import url from './common/url.js';
import str from './common/str.js';
import * as enums from './common/enums.js';
import * as date from './common/date';
import * as socketApi from './common/wssocket';
import * as messageType from './common/messageType';
import { createSSRApp } from 'vue'
import uviewPlus from '@/uni_modules/uview-plus'
import * as pinia from 'pinia';
import useChatStore from '@/store/chatStore.js'
import useFriendStore from '@/store/friendStore.js'
import useGroupStore from '@/store/groupStore.js'
import useConfigStore from '@/store/configStore.js'
import useUserStore from '@/store/userStore.js'
import barGroup from '@/components/bar/bar-group'
import arrowBar from '@/components/bar/arrow-bar'
import btnBar from '@/components/bar/btn-bar'
import switchBar from '@/components/bar/switch-bar'
import loading from "@/components/loading/loading.vue";
// #ifdef H5
import * as recorder from './common/recorder-h5';
import ImageResize from "quill-image-resize-mp";
import Quill from "quill";
// 以下组件用于兼容部分手机聊天边框无法输入的问题
window.Quill = Quill;
window.ImageResize = { default: ImageResize };
// 调试器
// import VConsole from 'vconsole'
// new VConsole();
// #endif
// #ifndef H5
import * as recorder from './common/recorder-app';
// #endif
export function createApp() {
	const app = createSSRApp(App)
	app.use(uviewPlus);
	app.use(pinia.createPinia());
	app.component('bar-group', barGroup);
	app.component('arrow-bar', arrowBar);
	app.component('btn-bar', btnBar);
	app.component('switch-bar', switchBar);
	app.component('loading', loading);
	// 移除全局loading组件注册
	app.config.globalProperties.$http = request;
	app.config.globalProperties.$wsApi = socketApi;
	app.config.globalProperties.$msgType = messageType;
	app.config.globalProperties.$emo = emotion;
	app.config.globalProperties.$url = url;
	app.config.globalProperties.$str = str;
	app.config.globalProperties.$enums = enums;
	app.config.globalProperties.$date = date;
	app.config.globalProperties.$rc = recorder;

	// 初始化时再挂载store对象
	app.config.globalProperties.$mountStore = () => {
		app.config.globalProperties.chatStore = useChatStore();
		app.config.globalProperties.friendStore = useFriendStore();
		app.config.globalProperties.groupStore = useGroupStore();
		app.config.globalProperties.configStore = useConfigStore();
		app.config.globalProperties.userStore = useUserStore();
	}
	return {
		app,
		pinia
	}
}