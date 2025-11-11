"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      showSearch: false,
      searchText: ""
    };
  },
  methods: {
    onAddNewFriends() {
      common_vendor.index.navigateTo({
        url: "/pages/friend/friend-add"
      });
    },
    firstLetter(strText) {
      let pinyinOptions = {
        toneType: "none",
        // 无声调
        type: "normal"
        // 普通拼音
      };
      let pyText = common_vendor.pinyin(strText, pinyinOptions);
      return pyText[0];
    },
    isEnglish(character) {
      return /^[A-Za-z]+$/.test(character);
    }
  },
  computed: {
    friendGroupMap() {
      let groupMap = /* @__PURE__ */ new Map();
      this.friendStore.friends.forEach((f) => {
        if (f.deleted || this.searchText && !f.nickName.includes(this.searchText)) {
          return;
        }
        let letter = this.firstLetter(f.nickName).toUpperCase();
        if (!this.isEnglish(letter)) {
          letter = "#";
        }
        if (f.online) {
          letter = "*";
        }
        if (groupMap.has(letter)) {
          groupMap.get(letter).push(f);
        } else {
          groupMap.set(letter, [f]);
        }
      });
      let arrayObj = Array.from(groupMap);
      arrayObj.sort((a, b) => {
        if (a[0] == "#" || b[0] == "#") {
          return b[0].localeCompare(a[0]);
        }
        return a[0].localeCompare(b[0]);
      });
      groupMap = new Map(arrayObj.map((i) => [i[0], i[1]]));
      return groupMap;
    },
    friendIdx() {
      return Array.from(this.friendGroupMap.keys());
    },
    friendGroups() {
      return Array.from(this.friendGroupMap.values());
    },
    hasFriends() {
      return this.friendStore.friends.some((f) => !f.deleted);
    },
    customNavHeight() {
      let h = 50;
      common_vendor.index.__f__("log", "at pages/friend/friend.vue:111", "customNavHeight:", h);
      return h;
    }
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_up_index_anchor2 = common_vendor.resolveComponent("up-index-anchor");
  const _easycom_friend_item2 = common_vendor.resolveComponent("friend-item");
  const _easycom_up_index_item2 = common_vendor.resolveComponent("up-index-item");
  const _easycom_up_index_list2 = common_vendor.resolveComponent("up-index-list");
  (_easycom_nav_bar2 + _easycom_uni_search_bar2 + _easycom_up_index_anchor2 + _easycom_friend_item2 + _easycom_up_index_item2 + _easycom_up_index_list2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_up_index_anchor = () => "../../uni_modules/uview-plus/components/u-index-anchor/u-index-anchor.js";
const _easycom_friend_item = () => "../../components/friend-item/friend-item.js";
const _easycom_up_index_item = () => "../../uni_modules/uview-plus/components/u-index-item/u-index-item.js";
const _easycom_up_index_list = () => "../../uni_modules/uview-plus/components/u-index-list/u-index-list.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_uni_search_bar + _easycom_up_index_anchor + _easycom_friend_item + _easycom_up_index_item + _easycom_up_index_list)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.onAddNewFriends),
    b: common_vendor.o(($event) => $data.showSearch = !$data.showSearch),
    c: common_vendor.p({
      add: true,
      search: true
    }),
    d: $data.showSearch
  }, $data.showSearch ? {
    e: common_vendor.o(($event) => $data.searchText = $event),
    f: common_vendor.p({
      radius: "100",
      cancelButton: "none",
      placeholder: "点击搜索好友",
      modelValue: $data.searchText
    })
  } : {}, {
    g: !$options.hasFriends
  }, !$options.hasFriends ? {
    h: common_vendor.o((...args) => $options.onAddNewFriends && $options.onAddNewFriends(...args))
  } : {
    i: common_vendor.f($options.friendGroups, (friends, i, i0) => {
      return {
        a: "b7e6a9a8-4-" + i0 + "," + ("b7e6a9a8-3-" + i0),
        b: common_vendor.p({
          text: $options.friendIdx[i] == "*" ? "在线" : $options.friendIdx[i]
        }),
        c: common_vendor.f(friends, (friend, idx, i1) => {
          return {
            a: "b7e6a9a8-5-" + i0 + "-" + i1 + "," + ("b7e6a9a8-3-" + i0),
            b: common_vendor.p({
              friend
            }),
            c: idx
          };
        }),
        d: "b7e6a9a8-3-" + i0 + ",b7e6a9a8-2"
      };
    }),
    j: common_vendor.p({
      ["index-list"]: $options.friendIdx,
      sticky: false,
      ["custom-nav-height"]: $options.customNavHeight
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b7e6a9a8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/friend/friend.js.map
