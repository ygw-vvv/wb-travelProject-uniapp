"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {};
  },
  methods: {
    onModifyInfo() {
      common_vendor.index.navigateTo({
        url: "/pages/mine/mine-edit"
      });
    },
    onModifyPassword() {
      common_vendor.index.navigateTo({
        url: "/pages/mine/mine-password"
      });
    },
    onSettle() {
      common_vendor.index.navigateTo({
        url: "/pages/mine/settle"
      });
    },
    onCoupon() {
      common_vendor.index.navigateTo({
        url: "/pages/mine/coupon"
      });
    },
    onQuit() {
      common_vendor.index.showModal({
        title: "确认退出?",
        success: (res) => {
          if (res.confirm) {
            getApp().$vm.exit();
          }
        }
      });
    }
  },
  computed: {
    userInfo() {
      return this.userStore.userInfo;
    }
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_card2 = common_vendor.resolveComponent("uni-card");
  const _component_arrow_bar = common_vendor.resolveComponent("arrow-bar");
  const _component_bar_group = common_vendor.resolveComponent("bar-group");
  const _component_btn_bar = common_vendor.resolveComponent("btn-bar");
  (_easycom_nav_bar2 + _easycom_head_image2 + _easycom_uni_icons2 + _easycom_uni_card2 + _component_arrow_bar + _component_bar_group + _component_btn_bar)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_head_image = () => "../../components/head-image/head-image.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_card = () => "../../uni_modules/uni-card/components/uni-card/uni-card.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_head_image + _easycom_uni_icons + _easycom_uni_card)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      name: $options.userInfo.nickName,
      url: $options.userInfo.headImage,
      size: 160
    }),
    b: common_vendor.t($options.userInfo.nickName),
    c: $options.userInfo.sex == 0,
    d: $options.userInfo.sex == 1,
    e: common_vendor.t($options.userInfo.userName),
    f: common_vendor.t($options.userInfo.signature),
    g: common_vendor.p({
      type: "right",
      size: "16"
    }),
    h: common_vendor.o(($event) => $options.onModifyInfo()),
    i: common_vendor.p({
      ["is-shadow"]: false,
      ["is-full"]: true,
      border: false
    }),
    j: common_vendor.o(($event) => $options.onModifyPassword()),
    k: common_vendor.p({
      title: "修改密码",
      icon: "icon-modify-pwd"
    }),
    l: common_vendor.o(($event) => $options.onSettle()),
    m: common_vendor.p({
      title: "入驻",
      icon: "icon-settle"
    }),
    n: common_vendor.o(($event) => $options.onCoupon()),
    o: common_vendor.p({
      title: "优惠券",
      icon: "icon-coupon"
    }),
    p: common_vendor.o(($event) => $options.onQuit()),
    q: common_vendor.p({
      title: "退出登录",
      type: "danger"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-7c2ebfa5"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/mine.js.map
