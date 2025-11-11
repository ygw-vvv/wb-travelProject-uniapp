"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      group: {},
      rules: {
        name: {
          rules: [{
            required: true,
            errorMessage: "请输入群聊名称"
          }]
        }
      }
    };
  },
  methods: {
    submit() {
      if (this.group.id) {
        this.modifyGroup();
      } else {
        this.createNewGroup();
      }
    },
    onUnloadImageSuccess(file, res) {
      this.group.headImage = res.data.originUrl;
      this.group.headImageThumb = res.data.thumbUrl;
    },
    modifyGroup() {
      this.$http({
        url: "/group/modify",
        method: "PUT",
        data: this.group
      }).then((group) => {
        this.groupStore.updateGroup(group);
        common_vendor.index.showToast({
          title: "修改群聊信息成功",
          icon: "none"
        });
        setTimeout(() => {
          let pages = getCurrentPages();
          let prevPage = pages[pages.length - 2];
          prevPage.$vm.loadGroupInfo();
          common_vendor.index.navigateBack();
        }, 1e3);
      });
    },
    createNewGroup() {
      this.$http({
        url: "/group/create",
        method: "POST",
        data: this.group
      }).then((group) => {
        this.groupStore.addGroup(group);
        common_vendor.index.showToast({
          title: `群聊创建成功，快邀请小伙伴进群吧`,
          icon: "none",
          duration: 1500
        });
        setTimeout(() => {
          common_vendor.index.navigateTo({
            url: "/pages/group/group-info?id=" + group.id
          });
        }, 1500);
      });
    },
    loadGroupInfo(id) {
      this.$http({
        url: `/group/find/${id}`,
        method: "GET"
      }).then((group) => {
        this.group = group;
        this.chatStore.updateChatFromGroup(group);
        this.groupStore.updateGroup(group);
      });
    },
    initNewGroup() {
      let userInfo = this.userStore.userInfo;
      this.group = {
        name: `${userInfo.userName}创建的群聊`,
        headImage: userInfo.headImage,
        headImageThumb: userInfo.headImageThumb,
        ownerId: this.userStore.userInfo.id
      };
    }
  },
  computed: {
    isOwner() {
      return this.userStore.userInfo.id == this.group.ownerId;
    }
  },
  onLoad(options) {
    if (options.id) {
      this.loadGroupInfo(options.id);
    } else {
      this.initNewGroup();
    }
  }
};
if (!Array) {
  const _easycom_nav_bar2 = common_vendor.resolveComponent("nav-bar");
  const _easycom_image_upload2 = common_vendor.resolveComponent("image-upload");
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  (_easycom_nav_bar2 + _easycom_image_upload2 + _easycom_head_image2)();
}
const _easycom_nav_bar = () => "../../components/nav-bar/nav-bar.js";
const _easycom_image_upload = () => "../../components/image-upload/image-upload.js";
const _easycom_head_image = () => "../../components/head-image/head-image.js";
if (!Math) {
  (_easycom_nav_bar + _easycom_image_upload + _easycom_head_image)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.p({
      back: true
    }),
    b: $options.isOwner
  }, $options.isOwner ? {
    c: $data.group.headImageThumb,
    d: common_vendor.p({
      isPermanent: true,
      thumbSize: 20,
      onSuccess: $options.onUnloadImageSuccess
    })
  } : {
    e: common_vendor.p({
      name: $data.group.showGroupName,
      url: $data.group.headImageThumb,
      size: 120
    })
  }, {
    f: common_vendor.n($options.isOwner ? "" : "disable"),
    g: !$options.isOwner,
    h: $data.group.name,
    i: common_vendor.o(($event) => $data.group.name = $event.detail.value),
    j: $data.group.name,
    k: $data.group.remarkGroupName,
    l: common_vendor.o(($event) => $data.group.remarkGroupName = $event.detail.value),
    m: _ctx.userStore.userInfo.nickName,
    n: $data.group.remarkNickName,
    o: common_vendor.o(($event) => $data.group.remarkNickName = $event.detail.value),
    p: common_vendor.n($options.isOwner ? "" : "disable"),
    q: !$options.isOwner,
    r: $options.isOwner ? "请输入群公告" : "",
    s: $data.group.notice,
    t: common_vendor.o(($event) => $data.group.notice = $event.detail.value),
    v: common_vendor.o(($event) => $options.submit())
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2de297f5"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/group/group-edit.js.map
