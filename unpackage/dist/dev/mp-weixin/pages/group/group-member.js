"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      isModify: false,
      searchText: "",
      group: {},
      members: []
    };
  },
  methods: {
    onShowUserInfo(userId) {
      common_vendor.index.navigateTo({
        url: "/pages/common/user-info?id=" + userId
      });
    },
    loadGroupInfo(id) {
      this.$http({
        url: `/group/find/${id}`,
        method: "GET"
      }).then((group) => {
        this.group = group;
      });
    },
    loadGroupMembers(id) {
      this.$http({
        url: `/group/members/${id}`,
        method: "GET"
      }).then((members) => {
        this.members = members;
      });
    },
    isSelf(userId) {
      return this.userStore.userInfo.id == userId;
    }
  },
  computed: {
    isOwner() {
      return this.userStore.userInfo.id == this.group.ownerId;
    },
    showMembers() {
      return this.members.filter((m) => !m.quit && m.showNickName.includes(this.searchText));
    }
  },
  onLoad(options) {
    this.loadGroupInfo(options.id);
    this.loadGroupMembers(options.id);
  },
  onUnload() {
    if (this.isModify) {
      let pages = getCurrentPages();
      let prevPage = pages[pages.length - 2];
      prevPage.$vm.loadGroupMembers();
    }
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  const _easycom_virtual_scroller2 = common_vendor.resolveComponent("virtual-scroller");
  (_easycom_nav_bar2 + _easycom_uni_search_bar2 + _easycom_head_image2 + _easycom_uni_tag2 + _easycom_virtual_scroller2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_head_image = () => "../../components/head-image/head-image.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
const _easycom_virtual_scroller = () => "../../components/virtual-scroller/virtual-scroller.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_uni_search_bar + _easycom_head_image + _easycom_uni_tag + _easycom_virtual_scroller)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      back: true
    }),
    b: common_vendor.o(($event) => $data.searchText = $event),
    c: common_vendor.p({
      radius: "100",
      cancelButton: "none",
      placeholder: "输入昵称搜索",
      modelValue: $data.searchText
    }),
    d: common_vendor.w(({
      item
    }, s0, i0) => {
      return common_vendor.e({
        a: "8f3f7636-3-" + i0 + ",8f3f7636-2",
        b: common_vendor.p({
          name: item.showNickName,
          online: item.online,
          url: item.headImage
        }),
        c: common_vendor.t(item.showNickName),
        d: item.userId == $data.group.ownerId
      }, item.userId == $data.group.ownerId ? {
        e: "8f3f7636-4-" + i0 + ",8f3f7636-2",
        f: common_vendor.p({
          text: "群主",
          size: "small",
          circle: true,
          type: "error"
        })
      } : {}, {
        g: item.userId == _ctx.userStore.userInfo.id
      }, item.userId == _ctx.userStore.userInfo.id ? {
        h: "8f3f7636-5-" + i0 + ",8f3f7636-2",
        i: common_vendor.p({
          text: "我",
          size: "small",
          circle: true
        })
      } : {}, {
        j: common_vendor.o(($event) => $options.onShowUserInfo(item.userId)),
        k: i0,
        l: s0
      });
    }, {
      name: "d",
      path: "d",
      vueId: "8f3f7636-2"
    }),
    e: common_vendor.p({
      height: "100%",
      items: $options.showMembers
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-8f3f7636"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/group/group-member.js.map
