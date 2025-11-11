"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      signTextAlign: "right",
      userInfo: {}
    };
  },
  methods: {
    onSexChange(e) {
      this.userInfo.sex = e.detail.value;
    },
    onUnloadImageSuccess(file, res) {
      this.userInfo.headImage = res.data.originUrl;
      this.userInfo.headImageThumb = res.data.thumbUrl;
    },
    onSubmit() {
      this.$http({
        url: "/user/update",
        method: "PUT",
        data: this.userInfo
      }).then(() => {
        this.userStore.setUserInfo(this.userInfo);
        common_vendor.index.showToast({
          title: "修改成功",
          icon: "none"
        });
      });
    },
    onLineChange(e) {
      this.signTextAlign = e.detail.lineCount > 1 ? "left" : "right";
    }
  },
  onLoad() {
    let mine = this.userStore.userInfo;
    this.userInfo = JSON.parse(JSON.stringify(mine));
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_image_upload2 = common_vendor.resolveComponent("image-upload");
  (_easycom_nav_bar2 + _easycom_image_upload2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_image_upload = () => "../../components/image-upload/image-upload.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_image_upload)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      back: true
    }),
    b: $data.userInfo.headImageThumb,
    c: common_vendor.p({
      isPermanent: true,
      thumbSize: 20,
      onSuccess: $options.onUnloadImageSuccess
    }),
    d: common_vendor.t($data.userInfo.userName),
    e: $data.userInfo.nickName,
    f: common_vendor.o(($event) => $data.userInfo.nickName = $event.detail.value),
    g: $data.userInfo.sex == 0,
    h: $data.userInfo.sex == 1,
    i: common_vendor.o((...args) => $options.onSexChange && $options.onSexChange(...args)),
    j: $data.signTextAlign,
    k: common_vendor.o((...args) => $options.onLineChange && $options.onLineChange(...args)),
    l: $data.userInfo.signature,
    m: common_vendor.o(($event) => $data.userInfo.signature = $event.detail.value),
    n: common_vendor.o(($event) => $options.onSubmit())
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-27f2e930"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/mine-edit.js.map
