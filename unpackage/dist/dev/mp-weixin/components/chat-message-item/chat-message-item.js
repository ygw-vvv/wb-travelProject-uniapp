"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "chat-message-item",
  props: {
    headImage: {
      type: String,
      required: true
    },
    showName: {
      type: String,
      required: true
    },
    msgInfo: {
      type: Object,
      required: true
    },
    groupMembers: {
      type: Array
    }
  },
  data() {
    return {
      audioPlayState: "STOP",
      innerAudioContext: null,
      menu: {
        show: false,
        style: ""
      }
    };
  },
  methods: {
    onSendFail() {
      this.$emit("resend", this.msgInfo);
    },
    onPlayAudio() {
      if (!this.innerAudioContext) {
        this.innerAudioContext = common_vendor.index.createInnerAudioContext();
        let url = this.contentData.url;
        this.innerAudioContext.src = url;
        this.innerAudioContext.onEnded((e) => {
          common_vendor.index.__f__("log", "at components/chat-message-item/chat-message-item.vue:130", "停止");
          this.audioPlayState = "STOP";
          this.emit();
        });
        this.innerAudioContext.onError((e) => {
          this.audioPlayState = "STOP";
          common_vendor.index.__f__("log", "at components/chat-message-item/chat-message-item.vue:136", "播放音频出错");
          common_vendor.index.__f__("log", "at components/chat-message-item/chat-message-item.vue:137", e);
          this.emit();
        });
      }
      if (this.audioPlayState == "STOP") {
        this.innerAudioContext.play();
        this.audioPlayState = "PLAYING";
      } else if (this.audioPlayState == "PLAYING") {
        this.innerAudioContext.pause();
        this.audioPlayState = "PAUSE";
      } else if (this.audioPlayState == "PAUSE") {
        this.innerAudioContext.play();
        this.audioPlayState = "PLAYING";
      }
      this.emit();
    },
    onSelectMenu(item) {
      this.$emit(item.key.toLowerCase(), this.msgInfo);
      this.menu.show = false;
    },
    onShowFullImage() {
      let imageUrl = this.contentData.originUrl;
      common_vendor.index.previewImage({
        urls: [imageUrl]
      });
    },
    onShowReadedBox() {
      this.$refs.chatGroupReaded.open();
    },
    emit() {
      this.$emit("audioStateChange", this.audioPlayState, this.msgInfo);
    },
    stopPlayAudio() {
      if (this.innerAudioContext) {
        this.innerAudioContext.stop();
        this.innerAudioContext = null;
        this.audioPlayState = "STOP";
      }
    }
  },
  computed: {
    sending() {
      return this.msgInfo.status == this.$enums.MESSAGE_STATUS.SENDING;
    },
    sendFail() {
      return this.msgInfo.status == this.$enums.MESSAGE_STATUS.FAILED;
    },
    contentData() {
      return JSON.parse(this.msgInfo.content);
    },
    fileSize() {
      let size = this.contentData.size;
      if (size > 1024 * 1024) {
        return Math.round(size / 1024 / 1024) + "M";
      }
      if (size > 1024) {
        return Math.round(size / 1024) + "KB";
      }
      return size + "B";
    },
    menuItems() {
      let items = [];
      if (this.msgInfo.type == this.$enums.MESSAGE_TYPE.TEXT) {
        items.push({
          key: "COPY",
          name: "复制",
          icon: "bars"
        });
      }
      if (this.msgInfo.selfSend && this.msgInfo.id > 0) {
        items.push({
          key: "RECALL",
          name: "撤回",
          icon: "refreshempty"
        });
      }
      items.push({
        key: "DELETE",
        name: "删除",
        icon: "trash",
        color: "#e64e4e"
      });
      if (this.msgInfo.type == this.$enums.MESSAGE_TYPE.FILE) {
        items.push({
          key: "DOWNLOAD",
          name: "下载并打开",
          icon: "download"
        });
      }
      return items;
    },
    isTextMessage() {
      return this.msgInfo.type == this.$enums.MESSAGE_TYPE.TEXT;
    },
    isAction() {
      return this.$msgType.isAction(this.msgInfo.type);
    },
    isNormal() {
      const type = this.msgInfo.type;
      return this.$msgType.isNormal(type) || this.$msgType.isAction(type);
    },
    nodesText() {
      let color = this.msgInfo.selfSend ? "white" : "";
      let text = this.$str.html2Escape(this.msgInfo.content);
      text = this.$url.replaceURLWithHTMLLinks(text, color);
      return this.$emo.transform(text, "emoji-normal");
    },
    imageStyle() {
      common_vendor.index.__f__("log", "at components/chat-message-item/chat-message-item.vue:245", common_vendor.index.getSystemInfo());
      let maxSize = common_vendor.index.getSystemInfoSync().windowWidth * 0.6;
      let minSize = common_vendor.index.getSystemInfoSync().windowWidth * 0.2;
      let width = this.contentData.width;
      let height = this.contentData.height;
      if (width && height) {
        let ratio = Math.min(width, height) / Math.max(width, height);
        let w = Math.max(width > height ? maxSize : ratio * maxSize, minSize);
        let h = Math.max(width > height ? ratio * maxSize : maxSize, minSize);
        return `width: ${w}px;height:${h}px;`;
      } else {
        return `max-width: ${maxSize}px;min-width:100px;max-height: ${maxSize}px;min-height:100px;`;
      }
    }
  }
};
if (!Array) {
  const _easycom_head_image2 = common_vendor.resolveComponent("head-image");
  const _easycom_up_parse2 = common_vendor.resolveComponent("up-parse");
  const _easycom_long_press_menu2 = common_vendor.resolveComponent("long-press-menu");
  const _easycom_loading2 = common_vendor.resolveComponent("loading");
  const _easycom_uni_link2 = common_vendor.resolveComponent("uni-link");
  const _easycom_chat_group_readed2 = common_vendor.resolveComponent("chat-group-readed");
  (_easycom_head_image2 + _easycom_up_parse2 + _easycom_long_press_menu2 + _easycom_loading2 + _easycom_uni_link2 + _easycom_chat_group_readed2)();
}
const _easycom_head_image = () => "../head-image/head-image.js";
const _easycom_up_parse = () => "../../uni_modules/uview-plus/components/u-parse/u-parse.js";
const _easycom_long_press_menu = () => "../long-press-menu/long-press-menu.js";
const _easycom_loading = () => "../loading/loading.js";
const _easycom_uni_link = () => "../../uni_modules/uni-link/components/uni-link/uni-link.js";
const _easycom_chat_group_readed = () => "../chat-group-readed/chat-group-readed.js";
if (!Math) {
  (_easycom_head_image + _easycom_up_parse + _easycom_long_press_menu + _easycom_loading + _easycom_uni_link + _easycom_chat_group_readed)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.TIP_TEXT
  }, $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.TIP_TEXT ? {
    b: common_vendor.t($props.msgInfo.content)
  } : $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.TIP_TIME ? {
    d: common_vendor.t(_ctx.$date.toTimeText($props.msgInfo.sendTime))
  } : $options.isNormal ? common_vendor.e({
    f: common_vendor.o(($event) => _ctx.$emit("longPressHead")),
    g: $props.msgInfo.sendId,
    h: common_vendor.p({
      id: $props.msgInfo.sendId,
      url: $props.headImage,
      name: $props.showName,
      size: "small"
    }),
    i: $props.msgInfo.groupId && !$props.msgInfo.selfSend
  }, $props.msgInfo.groupId && !$props.msgInfo.selfSend ? {
    j: common_vendor.t($props.showName)
  } : {}, {
    k: $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.TEXT
  }, $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.TEXT ? common_vendor.e({
    l: _ctx.$url.containUrl($props.msgInfo.content) && !_ctx.$emo.containEmoji($props.msgInfo.content)
  }, _ctx.$url.containUrl($props.msgInfo.content) && !_ctx.$emo.containEmoji($props.msgInfo.content) ? {
    m: common_vendor.p({
      showImgMenu: false,
      content: $options.nodesText
    })
  } : {
    n: $options.nodesText
  }, {
    o: common_vendor.o($options.onSelectMenu),
    p: common_vendor.p({
      items: $options.menuItems
    })
  }) : $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.IMAGE ? common_vendor.e({
    r: common_vendor.s($options.imageStyle),
    s: $options.contentData.thumbUrl,
    t: common_vendor.o(($event) => $options.onShowFullImage()),
    v: $options.sending
  }, $options.sending ? {} : {}, {
    w: common_vendor.o($options.onSelectMenu),
    x: common_vendor.p({
      items: $options.menuItems
    })
  }) : $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.FILE ? common_vendor.e({
    z: common_vendor.p({
      text: $options.contentData.name,
      showUnderLine: "true",
      color: "#007BFF",
      href: $options.contentData.url
    }),
    A: common_vendor.t($options.fileSize),
    B: $options.sending
  }, $options.sending ? {} : {}, {
    C: common_vendor.o($options.onSelectMenu),
    D: common_vendor.p({
      items: $options.menuItems
    })
  }) : $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.AUDIO ? common_vendor.e({
    F: common_vendor.t($options.contentData.duration + '"'),
    G: $data.audioPlayState == "PAUSE"
  }, $data.audioPlayState == "PAUSE" ? {} : {}, {
    H: $data.audioPlayState == "PLAYING"
  }, $data.audioPlayState == "PLAYING" ? {} : {}, {
    I: common_vendor.o(($event) => $options.onPlayAudio()),
    J: common_vendor.o($options.onSelectMenu),
    K: common_vendor.p({
      items: $options.menuItems
    })
  }) : {}, {
    q: $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.IMAGE,
    y: $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.FILE,
    E: $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.AUDIO,
    L: $options.isAction
  }, $options.isAction ? common_vendor.e({
    M: $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.ACT_RT_VOICE
  }, $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.ACT_RT_VOICE ? {} : {}, {
    N: $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.ACT_RT_VIDEO
  }, $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.ACT_RT_VIDEO ? {} : {}, {
    O: common_vendor.t($props.msgInfo.content),
    P: common_vendor.o(($event) => _ctx.$emit("call")),
    Q: common_vendor.o($options.onSelectMenu),
    R: common_vendor.p({
      items: $options.menuItems
    })
  }) : {}, {
    S: $options.sending && $options.isTextMessage
  }, $options.sending && $options.isTextMessage ? {
    T: common_vendor.p({
      size: 40,
      ["icon-color"]: "#656adf",
      mask: false
    })
  } : $options.sendFail ? {
    V: common_vendor.o((...args) => $options.onSendFail && $options.onSendFail(...args))
  } : {}, {
    U: $options.sendFail,
    W: !$options.isAction && $props.msgInfo.selfSend && !$props.msgInfo.groupId
  }, !$options.isAction && $props.msgInfo.selfSend && !$props.msgInfo.groupId ? common_vendor.e({
    X: $props.msgInfo.status == _ctx.$enums.MESSAGE_STATUS.READED
  }, $props.msgInfo.status == _ctx.$enums.MESSAGE_STATUS.READED ? {} : {}) : {}, {
    Y: $props.msgInfo.receipt
  }, $props.msgInfo.receipt ? common_vendor.e({
    Z: $props.msgInfo.receiptOk
  }, $props.msgInfo.receiptOk ? {} : {
    aa: common_vendor.t($props.msgInfo.readedCount)
  }, {
    ab: common_vendor.o((...args) => $options.onShowReadedBox && $options.onShowReadedBox(...args))
  }) : {}, {
    ac: $props.msgInfo.selfSend ? 1 : ""
  }) : {}, {
    c: $props.msgInfo.type == _ctx.$enums.MESSAGE_TYPE.TIP_TIME,
    e: $options.isNormal,
    ad: common_vendor.sr("chatGroupReaded", "4543ac39-11"),
    ae: common_vendor.p({
      groupMembers: $props.groupMembers,
      msgInfo: $props.msgInfo
    })
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4543ac39"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/chat-message-item/chat-message-item.js.map
