"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
const _sfc_main = {
  name: "GuideHomepage",
  data() {
    return {
      // 轮播图数据
      swiperImages: [
        "/static/test/1.jpg",
        "/static/test/2.jpg",
        "/static/test/3.jpg"
      ],
      // 向导信息
      guide: {
        avatar: "https://example.com/images/avatar.jpg",
        name: "王小二",
        gender: "女",
        age: 30,
        height: 168,
        weight: 60,
        phone: "14725836999",
        introduction: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线路。我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线路。我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线路。",
        photos: [
          "/static/test/4.jpg",
          "/static/test/5.jpg",
          "/static/test/1.jpg",
          "/static/test/1.jpg",
          "/static/test/1.jpg",
          "/static/test/1.jpg",
          "/static/test/1.jpg",
          "/static/test/1.jpg",
          "/static/test/1.jpg"
        ]
      }
    };
  },
  methods: {
    previewPhoto(index) {
      common_vendor.index.previewImage({
        current: index,
        urls: this.guide.photos
      });
    },
    placeOrder() {
      common_vendor.index.showToast({
        title: "即将跳转到订单页面",
        icon: "success"
      });
    },
    navigateBack() {
      common_vendor.index.navigateBack({
        delta: 1
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$2,
    b: common_vendor.o((...args) => $options.navigateBack && $options.navigateBack(...args)),
    c: common_vendor.f($data.swiperImages, (item, index, i0) => {
      return {
        a: item,
        b: index
      };
    }),
    d: $data.guide.avatar,
    e: common_vendor.t($data.guide.name),
    f: common_vendor.t($data.guide.gender),
    g: common_vendor.t($data.guide.height),
    h: common_vendor.t($data.guide.phone),
    i: common_vendor.t($data.guide.age),
    j: common_vendor.t($data.guide.weight),
    k: common_vendor.t($data.guide.introduction),
    l: common_vendor.f($data.guide.photos, (photo, index, i0) => {
      return {
        a: index,
        b: photo,
        c: common_vendor.o(($event) => $options.previewPhoto(index), index)
      };
    }),
    m: common_vendor.o((...args) => $options.placeOrder && $options.placeOrder(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1ad9adaa"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/guide/pages/guideHomepage.js.map
