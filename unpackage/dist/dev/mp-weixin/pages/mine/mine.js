"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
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
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _component_btn_bar = common_vendor.resolveComponent("btn-bar");
  const _component_bar_group = common_vendor.resolveComponent("bar-group");
  (_easycom_head_image2 + _easycom_uni_icons2 + _component_btn_bar + _component_bar_group)();
}
const _easycom_head_image = () => "../../components/head-image/head-image.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_head_image + _easycom_uni_icons)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      name: $options.userInfo.nickName,
      url: $options.userInfo.headImage,
      size: 120
    }),
    b: common_vendor.t($options.userInfo.nickName),
    c: common_vendor.t($options.userInfo.userName),
    d: common_vendor.o(($event) => $options.onModifyInfo()),
    e: common_vendor.t($options.userInfo.balance),
    f: common_assets._imports_0$1,
    g: common_assets._imports_1,
    h: common_assets._imports_2,
    i: common_assets._imports_3,
    j: common_assets._imports_4,
    k: common_vendor.p({
      type: "right",
      size: "16"
    }),
    l: common_assets._imports_5,
    m: common_vendor.p({
      type: "right",
      size: "16"
    }),
    n: common_assets._imports_6,
    o: common_vendor.p({
      type: "right",
      size: "16"
    }),
    p: common_assets._imports_7,
    q: common_vendor.p({
      type: "right",
      size: "16"
    }),
    r: common_assets._imports_8,
    s: common_vendor.p({
      type: "right",
      size: "16"
    }),
    t: common_assets._imports_9,
    v: common_vendor.p({
      type: "right",
      size: "16"
    }),
    w: common_vendor.o(($event) => $options.onQuit()),
    x: common_vendor.p({
      title: "退出登录",
      type: "danger"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-7c2ebfa5"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/mine.js.map
