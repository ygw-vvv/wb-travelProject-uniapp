"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      formData: {
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
      },
      rules: {
        oldPassword: {
          rules: [{
            required: true,
            errorMessage: "请输入原密码"
          }]
        },
        newPassword: {
          rules: [{
            required: true,
            errorMessage: "请输入新密码"
          }, {
            validateFunction: function(rule, value, data, callback) {
              if (data.confirmPassword != data.newPassword) {
                callback("两次输入的密码不一致");
              }
              if (data.newPassword == data.oldPassword) {
                callback("新密码不能和原密码一致");
              }
              return true;
            }
          }]
        },
        confirmPassword: {
          rules: [{
            required: true,
            errorMessage: "请输入确认密码"
          }, {
            validateFunction: function(rule, value, data, callback) {
              if (data.confirmPassword != data.newPassword) {
                callback("两次输入的密码不一致");
              }
              return true;
            }
          }]
        }
      }
    };
  },
  methods: {
    onSubmit() {
      this.$refs.form.validate().then((res) => {
        this.$http({
          url: "/modifyPwd",
          method: "PUT"
        }).then((res2) => {
          common_vendor.index.showToast({
            title: "修改密码成功",
            icon: "none"
          });
          setTimeout(() => {
            common_vendor.index.navigateBack();
          }, 1e3);
        });
      }).catch((err) => {
        common_vendor.index.__f__("log", "at pages/mine/mine-password.vue:88", "表单错误信息：", err);
      });
    }
  },
  onReady() {
    this.$refs.form.setRules(this.rules);
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  const _easycom_uni_card2 = common_vendor.resolveComponent("uni-card");
  (_easycom_nav_bar2 + _easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_forms2 + _easycom_uni_card2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_forms = () => "../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
const _easycom_uni_card = () => "../../uni_modules/uni-card/components/uni-card/uni-card.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_forms + _easycom_uni_card)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      back: true
    }),
    b: common_vendor.o(($event) => $data.formData.oldPassword = $event),
    c: common_vendor.p({
      type: "password",
      maxlength: "20",
      modelValue: $data.formData.oldPassword
    }),
    d: common_vendor.p({
      label: "原密码",
      name: "oldPassword"
    }),
    e: common_vendor.o(($event) => $data.formData.newPassword = $event),
    f: common_vendor.p({
      type: "password",
      maxlength: "20",
      modelValue: $data.formData.newPassword
    }),
    g: common_vendor.p({
      label: "新密码",
      name: "newPassword"
    }),
    h: common_vendor.o(($event) => $data.formData.confirmPassword = $event),
    i: common_vendor.p({
      type: "password",
      maxlength: "20",
      modelValue: $data.formData.confirmPassword
    }),
    j: common_vendor.p({
      label: "确认密码",
      name: "confirmPassword"
    }),
    k: common_vendor.sr("form", "8790dba2-2,8790dba2-1"),
    l: common_vendor.p({
      modelValue: $data.formData,
      ["label-position"]: "top",
      ["label-width"]: "100%"
    }),
    m: common_vendor.p({
      ["is-shadow"]: false,
      ["is-full"]: true,
      border: false
    }),
    n: common_vendor.o(($event) => $options.onSubmit())
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/mine-password.js.map
