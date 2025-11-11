"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../.env.js");
const _sfc_main = {
  data() {
    return {
      isShowPwd: false,
      isShowConfirmPwd: false,
      userNameFocused: false,
      nickNameFocused: false,
      passwordFocused: false,
      confirmPasswordFocused: false,
      dataForm: {
        userName: "",
        nickName: "",
        password: "",
        confirmPassword: ""
      }
    };
  },
  methods: {
    onSwitchShowPwd() {
      this.isShowPwd = !this.isShowPwd;
    },
    onSwitchShowConfirmPwd() {
      this.isShowConfirmPwd = !this.isShowConfirmPwd;
    },
    submit() {
      if (!this.dataForm.userName) {
        return common_vendor.index.showToast({
          title: "请输入用户名",
          icon: "none"
        });
      }
      if (!this.dataForm.password) {
        return common_vendor.index.showToast({
          title: "请输入密码",
          icon: "none"
        });
      }
      if (!this.dataForm.confirmPassword) {
        return common_vendor.index.showToast({
          title: "请输入确认密码",
          icon: "none"
        });
      }
      if (this.dataForm.confirmPassword != this.dataForm.password) {
        return common_vendor.index.showToast({
          title: "两次密码输入不一致",
          icon: "none"
        });
      }
      this.$http({
        url: "/register",
        data: this.dataForm,
        method: "POST"
      }).then(() => {
        let appName = common_vendor.index.getSystemInfoSync().appName;
        common_vendor.index.showToast({
          title: `注册成功,您已成为${appName}的用户`,
          icon: "none"
        });
        this.login();
      });
    },
    login() {
      const loginForm = {
        terminal: this.$enums.TERMINAL_TYPE.APP,
        userName: this.dataForm.userName,
        password: this.dataForm.password
      };
      this.$http({
        url: "/login",
        data: loginForm,
        method: "POST"
      }).then((loginInfo) => {
        common_vendor.index.__f__("log", "at pages/register/register.vue:153", "登录成功,自动跳转到聊天页面...");
        common_vendor.index.setStorageSync("userName", loginForm.userName);
        common_vendor.index.setStorageSync("password", loginForm.password);
        common_vendor.index.setStorageSync("loginInfo", loginInfo);
        getApp().init();
        common_vendor.index.switchTab({
          url: "/pages/chat/chat"
        });
      });
      getApp().$vm.unloadStore();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => _ctx.onLongPressHeader()),
    b: common_vendor.o(($event) => $data.userNameFocused = true),
    c: common_vendor.o(($event) => $data.userNameFocused = false),
    d: $data.dataForm.userName,
    e: common_vendor.o(($event) => $data.dataForm.userName = $event.detail.value),
    f: $data.userNameFocused ? 1 : "",
    g: common_vendor.o(($event) => $data.nickNameFocused = true),
    h: common_vendor.o(($event) => $data.nickNameFocused = false),
    i: $data.dataForm.nickName,
    j: common_vendor.o(($event) => $data.dataForm.nickName = $event.detail.value),
    k: $data.nickNameFocused ? 1 : "",
    l: $data.isShowPwd ? "text" : "password",
    m: common_vendor.o(($event) => $data.passwordFocused = true),
    n: common_vendor.o(($event) => $data.passwordFocused = false),
    o: $data.dataForm.password,
    p: common_vendor.o(($event) => $data.dataForm.password = $event.detail.value),
    q: common_vendor.n($data.isShowPwd ? "icon-pwd-show" : "icon-pwd-hide"),
    r: common_vendor.o((...args) => $options.onSwitchShowPwd && $options.onSwitchShowPwd(...args)),
    s: $data.passwordFocused ? 1 : "",
    t: $data.isShowConfirmPwd ? "text" : "password",
    v: common_vendor.o(($event) => $data.confirmPasswordFocused = true),
    w: common_vendor.o(($event) => $data.confirmPasswordFocused = false),
    x: $data.dataForm.confirmPassword,
    y: common_vendor.o(($event) => $data.dataForm.confirmPassword = $event.detail.value),
    z: common_vendor.n($data.isShowConfirmPwd ? "icon-pwd-show" : "icon-pwd-hide"),
    A: common_vendor.o((...args) => $options.onSwitchShowConfirmPwd && $options.onSwitchShowConfirmPwd(...args)),
    B: $data.confirmPasswordFocused ? 1 : "",
    C: common_vendor.o((...args) => $options.submit && $options.submit(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-bac4a35d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/register/register.js.map
