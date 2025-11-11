"use strict";
const common_vendor = require("../../common/vendor.js");
const _env = require("../../.env.js");
const _sfc_main = {
  data() {
    return {
      url: "",
      wv: "",
      isHost: false,
      groupId: null,
      inviterId: null,
      userInfos: []
    };
  },
  methods: {
    onMessage(e) {
      this.onWebviewMessage(e.detail.data[0]);
    },
    onInsertMessage(msgInfo) {
    },
    onWebviewMessage(event) {
      common_vendor.index.__f__("log", "at pages/chat/chat-group-video.vue:26", "来自webview的消息:" + JSON.stringify(event));
      switch (event.key) {
        case "WV_READY":
          this.initWebView();
          break;
        case "WV_CLOSE":
          common_vendor.index.navigateBack();
          break;
        case "INSERT_MESSAGE":
          this.onInsertMessage(event.data);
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
      this.url = "/hybrid/html/rtc-group/index.html?";
      this.url += "baseUrl=" + _env.UNI_APP.BASE_URL;
      this.url += "&groupId=" + this.groupId;
      this.url += "&userId=" + this.userStore.userInfo.id;
      this.url += "&inviterId=" + this.inviterId;
      this.url += "&isHost=" + this.isHost;
      this.url += "&loginInfo=" + JSON.stringify(common_vendor.index.getStorageSync("loginInfo"));
      this.url += "&userInfos=" + JSON.stringify(this.userInfos);
      this.url += "&config=" + JSON.stringify(this.configStore.webrtc);
    }
  },
  onBackPress() {
    this.sendMessageToWebView("NAV_BACK", {});
  },
  onLoad(options) {
    common_vendor.index.$on("WS_RTC_GROUP", (msg) => {
      this.sendMessageToWebView("RTC_MESSAGE", msg);
    });
    this.isHost = JSON.parse(options.isHost);
    this.inviterId = options.inviterId;
    this.groupId = options.groupId;
    this.userInfos = JSON.parse(decodeURIComponent(options.userInfos));
    this.initUrl();
  },
  onUnload() {
    common_vendor.index.$off("WS_RTC_GROUP");
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.onMessage && $options.onMessage(...args)),
    b: $data.url
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d085553c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/chat/chat-group-video.js.map
