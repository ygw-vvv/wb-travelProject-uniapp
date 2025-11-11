"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../.env.js");
const _sfc_main = {
  data() {
    return {
      isShowPwd: false,
      userNameFocused: false,
      passwordFocused: false,
      dataForm: {
        terminal: 1,
        // APP终端
        userName: "",
        password: ""
      }
    };
  },
  methods: {
    submit() {
      if (!this.dataForm.userName) {
        return common_vendor.index.showToast({
          title: "请输入您的账号",
          icon: "none"
        });
      }
      if (!this.dataForm.password) {
        return common_vendor.index.showToast({
          title: "请输入您的密码",
          icon: "none"
        });
      }
      this.$http({
        url: "/login",
        data: this.dataForm,
        method: "POST"
      }).then((loginInfo) => {
        common_vendor.index.__f__("log", "at pages/login/login.vue:87", "登录成功,自动跳转到聊天页面...");
        common_vendor.index.setStorageSync("userName", this.dataForm.userName);
        common_vendor.index.setStorageSync("password", this.dataForm.password);
        common_vendor.index.setStorageSync("isAgree", this.isAgree);
        common_vendor.index.setStorageSync("loginInfo", loginInfo);
        getApp().$vm.init();
        common_vendor.index.switchTab({
          url: "/pages/chat/chat"
        });
      }).catch((e) => {
        common_vendor.index.__f__("log", "at pages/login/login.vue:99", "登录失败：", e);
      });
      getApp().$vm.unloadStore();
    },
    onSwitchShowPwd() {
      this.isShowPwd = !this.isShowPwd;
    }
  },
  onLoad() {
    this.dataForm.userName = common_vendor.index.getStorageSync("userName");
    this.dataForm.password = common_vendor.index.getStorageSync("password");
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $data.userNameFocused = true),
    b: common_vendor.o(($event) => $data.userNameFocused = false),
    c: $data.dataForm.userName,
    d: common_vendor.o(($event) => $data.dataForm.userName = $event.detail.value),
    e: $data.userNameFocused ? 1 : "",
    f: $data.isShowPwd ? "text" : "password",
    g: common_vendor.o(($event) => $data.passwordFocused = true),
    h: common_vendor.o(($event) => $data.passwordFocused = false),
    i: $data.dataForm.password,
    j: common_vendor.o(($event) => $data.dataForm.password = $event.detail.value),
    k: common_vendor.n($data.isShowPwd ? "icon-pwd-show" : "icon-pwd-hide"),
    l: common_vendor.o((...args) => $options.onSwitchShowPwd && $options.onSwitchShowPwd(...args)),
    m: $data.passwordFocused ? 1 : "",
    n: common_vendor.o((...args) => $options.submit && $options.submit(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4e4508d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map
