"use strict";
const common_vendor = require("../../common/vendor.js");
const _env = require("../../.env.js");
const _sfc_main = {
  data() {
    return {
      url: "",
      wv: "",
      mode: "video",
      isHost: true,
      friend: {}
    };
  },
  methods: {
    onMessage(e) {
      this.onWebviewMessage(e.detail.data[0]);
    },
    onWebviewMessage(event) {
      common_vendor.index.__f__("log", "at pages/chat/chat-private-video.vue:22", "来自webview的消息:" + JSON.stringify(event));
      switch (event.key) {
        case "WV_READY":
          this.initWebView();
          break;
        case "WV_CLOSE":
          common_vendor.index.navigateBack();
          break;
      }
    },
    sendMessageToWebView(key, message) {
      if (!this.wv) {
        setTimeout(() => this.sendMessageToWebView(key, message), 100);
        return;
      }
    },
    initWebView() {
    },
    initUrl() {
      this.url = "/hybrid/html/rtc-private/index.html";
      this.url += "?mode=" + this.mode;
      this.url += "&isHost=" + this.isHost;
      this.url += "&baseUrl=" + _env.UNI_APP.BASE_URL;
      this.url += "&loginInfo=" + JSON.stringify(common_vendor.index.getStorageSync("loginInfo"));
      this.url += "&userInfo=" + JSON.stringify(this.userStore.userInfo);
      this.url += "&friend=" + JSON.stringify(this.friend);
      this.url += "&config=" + JSON.stringify(this.configStore.webrtc);
    }
  },
  onBackPress() {
    this.sendMessageToWebView("NAV_BACK", {});
  },
  onLoad(options) {
    common_vendor.index.$on("WS_RTC_PRIVATE", (msg) => {
      this.sendMessageToWebView("RTC_MESSAGE", msg);
    });
    this.mode = options.mode;
    this.isHost = JSON.parse(options.isHost);
    this.friend = JSON.parse(decodeURIComponent(options.friend));
    this.initUrl();
  },
  onUnload() {
    common_vendor.index.$off("WS_RTC_PRIVATE");
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.onMessage && $options.onMessage(...args)),
    b: $data.url
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-fa1dc093"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/chat/chat-private-video.js.map
