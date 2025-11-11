"use strict";
const common_vendor = require("../common/vendor.js");
const common_request = require("../common/request.js");
const useUserStore = common_vendor.defineStore("userStore", {
  state: () => {
    return {
      userInfo: {}
    };
  },
  actions: {
    setUserInfo(userInfo) {
      this.userInfo = userInfo;
    },
    clear() {
      this.userInfo = {};
    },
    loadUser() {
      return new Promise((resolve, reject) => {
        common_request.request({
          url: "/user/self",
          method: "GET"
        }).then((userInfo) => {
          this.setUserInfo(userInfo);
          resolve();
        }).catch((res) => {
          reject(res);
        });
      });
    }
  }
});
exports.useUserStore = useUserStore;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/userStore.js.map
