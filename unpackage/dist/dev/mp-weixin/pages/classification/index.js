"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      activeTab: 0,
      tabs: [
        { name: "景点向导" },
        { name: "娱乐向导" },
        { name: "美食向导" }
      ],
      guideList: [],
      page: 1,
      pageSize: 4,
      loading: false,
      hasMore: true
    };
  },
  onLoad() {
    this.loadMockData();
  },
  methods: {
    switchTab(index) {
      this.activeTab = index;
      this.page = 1;
      this.guideList = [];
      this.hasMore = true;
      this.loadMockData();
    },
    loadMockData() {
      if (this.loading)
        return;
      this.loading = true;
      const mockData = [
        {
          avatar: "https://picsum.photos/seed/1/300/200",
          wizardName: "王小二",
          price: 128,
          type: "景点向导"
        },
        {
          avatar: "https://picsum.photos/seed/2/300/200",
          wizardName: "李大锤",
          price: 150,
          type: "娱乐向导"
        },
        {
          avatar: "https://picsum.photos/seed/3/300/200",
          wizardName: "张三丰",
          price: 130,
          type: "美食向导"
        },
        {
          avatar: "https://picsum.photos/seed/4/300/200",
          wizardName: "赵四",
          price: 110,
          type: "景点向导"
        },
        {
          avatar: "https://picsum.photos/seed/5/300/200",
          wizardName: "钱五",
          price: 160,
          type: "娱乐向导"
        },
        {
          avatar: "https://picsum.photos/seed/6/300/200",
          wizardName: "孙六",
          price: 140,
          type: "美食向导"
        },
        {
          avatar: "https://picsum.photos/seed/7/300/200",
          wizardName: "周七",
          price: 120,
          type: "景点向导"
        },
        {
          avatar: "https://picsum.photos/seed/8/300/200",
          wizardName: "吴八",
          price: 170,
          type: "娱乐向导"
        }
      ];
      const filtered = mockData.filter((item) => item.type === this.tabs[this.activeTab].name);
      const newData = filtered.slice((this.page - 1) * this.pageSize, this.page * this.pageSize);
      if (newData.length === 0) {
        this.hasMore = false;
      } else {
        this.guideList.push(...newData);
        this.page++;
      }
      this.loading = false;
    },
    loadMore() {
      if (!this.hasMore || this.loading)
        return;
      this.loadMockData();
    },
    navigateToDetail(item) {
      common_vendor.index.navigateTo({
        url: "/pages/guide/guideHomepage?wizardName=" + item.wizardName
      });
    },
    navigateToOrder(item) {
      common_vendor.index.navigateTo({
        url: "/pages/guide/appointment?wizardName=" + item.wizardName
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.tabs, (tab, index, i0) => {
      return {
        a: common_vendor.t(tab.name),
        b: index,
        c: $data.activeTab === index ? 1 : "",
        d: common_vendor.o(($event) => $options.switchTab(index), index)
      };
    }),
    b: common_vendor.f($data.guideList, (item, index, i0) => {
      return {
        a: item.avatar,
        b: common_vendor.t(item.wizardName),
        c: common_vendor.t(item.price),
        d: common_vendor.o(($event) => $options.navigateToOrder(item), index),
        e: index,
        f: common_vendor.o(($event) => $options.navigateToDetail(item), index)
      };
    }),
    c: $data.loading
  }, $data.loading ? {} : $data.hasMore ? {} : {}, {
    d: $data.hasMore,
    e: common_vendor.o((...args) => $options.loadMore && $options.loadMore(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/classification/index.js.map
