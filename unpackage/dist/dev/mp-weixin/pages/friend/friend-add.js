"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      searchText: "",
      users: []
    };
  },
  methods: {
    onCancel() {
      common_vendor.index.navigateBack();
    },
    onSearch() {
      this.$http({
        url: "/user/findByName?name=" + this.searchText,
        method: "GET"
      }).then((data) => {
        this.users = data;
      });
    },
    onAddFriend(user) {
      this.$http({
        url: "/friend/add?friendId=" + user.id,
        method: "POST"
      }).then((data) => {
        let friend = {
          id: user.id,
          nickName: user.nickName,
          headImage: user.headImageThumb,
          online: user.online,
          delete: false
        };
        this.friendStore.addFriend(friend);
        common_vendor.index.showToast({
          title: "添加成功，对方已成为您的好友",
          icon: "none"
        });
      });
    },
    onShowUserInfo(user) {
      common_vendor.index.navigateTo({
        url: "/pages/common/user-info?id=" + user.id
      });
    },
    isFriend(userId) {
      return this.friendStore.isFriend(userId);
    }
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  (_easycom_nav_bar2 + _easycom_uni_search_bar2 + _easycom_head_image2 + _easycom_uni_tag2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_head_image = () => "../../components/head-image/head-image.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_uni_search_bar + _easycom_head_image + _easycom_uni_tag)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.p({
      back: true
    }),
    b: common_vendor.o(($event) => $options.onSearch()),
    c: common_vendor.o(($event) => $options.onCancel()),
    d: common_vendor.o(($event) => $data.searchText = $event),
    e: common_vendor.p({
      radius: "100",
      focus: true,
      placeholder: "用户名/昵称",
      modelValue: $data.searchText
    }),
    f: common_vendor.f($data.users, (user, k0, i0) => {
      return common_vendor.e({
        a: user.id,
        b: "1b1267ec-2-" + i0,
        c: common_vendor.p({
          id: user.id,
          name: user.nickName,
          online: user.online,
          url: user.headImage
        }),
        d: common_vendor.t(user.nickName),
        e: user.status == 1
      }, user.status == 1 ? {
        f: "1b1267ec-3-" + i0,
        g: common_vendor.p({
          circle: true,
          type: "error",
          text: "已注销",
          size: "small"
        })
      } : {}, {
        h: common_vendor.t(`${user.userName}`),
        i: !$options.isFriend(user.id),
        j: common_vendor.o(($event) => $options.onAddFriend(user), user.id),
        k: $options.isFriend(user.id),
        l: user.id,
        m: user.id != _ctx.userStore.userInfo.id
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1b1267ec"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/friend/friend-add.js.map
