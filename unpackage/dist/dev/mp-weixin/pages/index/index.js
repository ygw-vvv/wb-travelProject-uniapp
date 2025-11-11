"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      searchText: "",
      currentIndex: 0,
      showIndicator: false,
      indicatorDots: [],
      bannerList: [],
      // 分类列表
      categoryList: [
        {
          name: "景点向导",
          icon: "/static/icon/entertainment.png"
        },
        {
          name: "娱乐向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "美食向导",
          icon: "/static/icon/delicacy.png"
        },
        {
          name: "美食向导",
          icon: "/static/icon/delicacy.png"
        },
        {
          name: "美食向导",
          icon: "/static/icon/delicacy.png"
        },
        {
          name: "美食向导",
          icon: "/static/icon/delicacy.png"
        },
        {
          name: "美食向导",
          icon: "/static/icon/delicacy.png"
        },
        {
          name: "美食向导",
          icon: "/static/icon/delicacy.png"
        },
        {
          name: "娱乐向导",
          icon: "/static/icon/entertainment.png"
        },
        {
          name: "美食向导",
          icon: "/static/icon/delicacy.png"
        },
        {
          name: "娱乐向导",
          icon: "/static/icon/entertainment.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        },
        {
          name: "景点向导",
          icon: "/static/icon/attraction.png"
        }
      ],
      // Tab数据
      tabs: [
        { name: "为你推荐" },
        { name: "排行榜" }
      ],
      activeTab: 0,
      // 推荐列表数据
      recommendList: [
        {
          avatar: "/static/test/1.jpg",
          wizardName: "王小二",
          description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
          wizardType: "景点向导"
        },
        {
          avatar: "/static/test/1.jpg",
          wizardName: "王小二",
          description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
          wizardType: "美食向导"
        },
        {
          avatar: "/static/test/1.jpg",
          wizardName: "王小二",
          description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
          wizardType: "娱乐向导"
        },
        {
          avatar: "/static/test/1.jpg",
          wizardName: "王小二",
          description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
          wizardType: "景点向导"
        }
      ],
      // 排行榜数据
      rankingList: [
        {
          avatar: "/static/test/1.jpg",
          wizardName: "王小二",
          description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
          wizardType: "景点向导"
        },
        {
          avatar: "/static/test/1.jpg",
          wizardName: "王小二",
          description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
          wizardType: "美食向导"
        },
        {
          avatar: "/static/test/1.jpg",
          wizardName: "王小二",
          description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
          wizardType: "娱乐向导"
        },
        {
          avatar: "/static/test/1.jpg",
          wizardName: "王小二",
          description: "我是一名具有丰富导游经验的专业导游，熟悉各种旅游景点和旅游线...",
          wizardType: "景点向导"
        }
      ]
    };
  },
  computed: {
    categoryRows() {
      const rows = [[], []];
      this.categoryList.forEach((item, index) => {
        rows[index % 2].push(item);
      });
      return rows;
    },
    currentItems() {
      return this.activeTab === 0 ? this.recommendList : this.rankingList;
    }
  },
  mounted() {
    this.initIndicator();
    this.getBanner();
    this.getRecommend();
  },
  methods: {
    getBanner() {
      common_vendor.index.__f__("log", "at pages/index/index.vue:300", "获取banner数据", this.userStore.userInfo.id);
      this.$http({
        url: "/index/banner/list",
        method: "POST"
      }).then((res) => {
        this.bannerList = res;
      });
    },
    getRecommend() {
      common_vendor.index.__f__("log", "at pages/index/index.vue:309", "获取热门推荐向导", this.userStore.userInfo.id);
      this.$http({
        url: "/index/guide/list",
        method: "GET"
      }).then((res) => {
        this.recommendList = res;
      });
    },
    handleSearch(value) {
      common_vendor.index.__f__("log", "at pages/index/index.vue:318", value);
    },
    onCategoryScroll(e) {
      const scrollLeft = e.detail.scrollLeft;
      this.currentIndex = Math.round(scrollLeft / 100);
    },
    initIndicator() {
      const dotCount = Math.ceil(this.categoryList.length / 5);
      this.indicatorDots = Array(dotCount).fill(0);
      this.showIndicator = dotCount > 1;
    },
    scrollToIndicator(index) {
      this.currentIndex = index;
    },
    switchTab(index) {
      this.activeTab = index;
    },
    goToCategory(item) {
      common_vendor.index.__f__("log", "at pages/index/index.vue:336", "跳转到", item.name);
      let type = "";
      switch (item.name) {
        case "景点向导":
          type = "1";
          break;
        case "美食向导":
          type = "2";
          break;
        case "娱乐向导":
          type = "3";
          break;
        default:
          type = "other";
      }
      common_vendor.index.navigateTo({
        url: `/pages/guide/pages/guideDetails?title=${item.name}&type=${type}`
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  _easycom_uni_search_bar2();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
if (!Math) {
  _easycom_uni_search_bar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.handleSearch),
    b: common_vendor.p({
      radius: "12",
      placeholder: "请输入搜索内容",
      clearButton: "auto",
      cancelButton: "none",
      background: "#fff"
    }),
    c: common_vendor.f($data.bannerList, (item, index, i0) => {
      return {
        a: item.imageUrlReal,
        b: index
      };
    }),
    d: common_vendor.f($options.categoryRows, (row, rowIndex, i0) => {
      return {
        a: common_vendor.f(row, (item, index, i1) => {
          return {
            a: item.icon,
            b: common_vendor.t(item.name),
            c: index,
            d: common_vendor.o(($event) => $options.goToCategory(item), index)
          };
        }),
        b: rowIndex
      };
    }),
    e: common_vendor.o((...args) => $options.onCategoryScroll && $options.onCategoryScroll(...args)),
    f: $data.showIndicator
  }, $data.showIndicator ? {
    g: common_vendor.f($data.indicatorDots, (dot, index, i0) => {
      return {
        a: $data.currentIndex === index ? 1 : "",
        b: index,
        c: common_vendor.o(($event) => $options.scrollToIndicator(index), index)
      };
    })
  } : {}, {
    h: common_assets._imports_0,
    i: common_vendor.f($data.tabs, (tab, index, i0) => {
      return {
        a: common_vendor.t(tab.name),
        b: index,
        c: $data.activeTab === index ? 1 : "",
        d: common_vendor.o(($event) => $options.switchTab(index), index)
      };
    }),
    j: common_vendor.f($options.currentItems, (item, index, i0) => {
      return {
        a: item.avatar,
        b: common_vendor.t(item.wizardName),
        c: common_vendor.t(item.description),
        d: common_vendor.t(item.wizardType),
        e: index
      };
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
