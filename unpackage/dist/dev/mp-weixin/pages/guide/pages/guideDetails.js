"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      pageTitle: "",
      guideList: [],
      loading: false
    };
  },
  onLoad(options) {
    this.pageTitle = options.title || "景点向导";
    this.guideList = [
      {
        avatar: "/static/test/1.jpg",
        wizardName: "王小二",
        description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
        id: 1
      },
      {
        avatar: "/static/test/2.jpg",
        wizardName: "王小二",
        description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
        id: 2
      },
      {
        avatar: "/static/test/3.jpg",
        wizardName: "王小二",
        description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
        id: 3
      },
      {
        avatar: "/static/test/4.jpg",
        wizardName: "王小二",
        description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
        id: 4
      },
      {
        avatar: "/static/test/5.jpg",
        wizardName: "王小二",
        description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
        id: 5
      },
      {
        avatar: "/static/test/1.jpg",
        wizardName: "王小二",
        description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
        id: 6
      }
    ];
  },
  methods: {
    handleSearch(value) {
      common_vendor.index.__f__("log", "at pages/guide/pages/guideDetails.vue:101", "搜索:", value);
    },
    handleOrder(item) {
      common_vendor.index.__f__("log", "at pages/guide/pages/guideDetails.vue:105", "下单:", item);
      common_vendor.index.navigateTo({
        url: `/pages/guide/pages/appointment?guideId=${item.id}&name=${item.wizardName}`
      });
    },
    // 点击向导项
    handleClick(item) {
      common_vendor.index.__f__("log", "at pages/guide/pages/guideDetails.vue:113", "点击:", item);
      common_vendor.index.navigateTo({
        url: `/pages/guide/pages/guideHomepage?guideId=${item.id}&name=${item.wizardName}`
      });
    },
    // 返回上一页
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
    c: common_vendor.t($data.pageTitle),
    d: common_vendor.f($data.guideList, (item, index, i0) => {
      return {
        a: item.avatar,
        b: common_vendor.t(item.wizardName),
        c: common_vendor.t(item.description),
        d: common_vendor.o(($event) => $options.handleOrder(item), index),
        e: index,
        f: common_vendor.o(($event) => $options.handleClick(item), index)
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/guide/pages/guideDetails.js.map
