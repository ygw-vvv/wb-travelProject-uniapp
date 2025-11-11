"use strict";
const common_vendor = require("../common/vendor.js");
const common_request = require("../common/request.js");
const useConfigStore = common_vendor.defineStore("configStore", {
  state: () => {
    return {
      appInit: false,
      webrtc: {}
    };
  },
  actions: {
    setConfig(config) {
      this.webrtc = config.webrtc;
    },
    setAppInit(appInit) {
      this.appInit = appInit;
    },
    clear() {
      this.webrtc = {};
    },
    loadConfig() {
      return new Promise((resolve, reject) => {
        common_request.request({
          url: "/system/config",
          method: "GET"
        }).then((config) => {
          common_vendor.index.__f__("log", "at store/configStore.js:27", "系统配置", config);
          this.setConfig(config);
          resolve();
        }).catch((res) => {
          reject(res);
        });
      });
    }
  }
});
exports.useConfigStore = useConfigStore;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/configStore.js.map
