"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "chat-record",
  data() {
    return {
      recording: false,
      moveToCancel: false,
      recordBarTop: 0,
      druation: 0,
      rcTimer: null
    };
  },
  methods: {
    onTouchMove(e) {
      const moveY = e.touches[0].clientY;
      this.moveToCancel = moveY < this.recordBarTop - 40;
    },
    onCancel() {
      if (this.recording) {
        this.moveToCancel = true;
        this.onEndRecord();
      }
    },
    onStartRecord() {
      if (this.recording) {
        return;
      }
      common_vendor.index.__f__("log", "at components/chat-record/chat-record.vue:55", "开始录音");
      this.moveToCancel = false;
      this.initRecordBar();
      if (!this.$rc.checkIsEnable()) {
        return;
      }
      this.$rc.start().then(() => {
        this.recording = true;
        common_vendor.index.__f__("log", "at components/chat-record/chat-record.vue:63", "开始录音成功");
        this.startTimer();
      }).catch((e) => {
        common_vendor.index.__f__("log", "at components/chat-record/chat-record.vue:67", "录音失败" + JSON.stringify(e));
        common_vendor.index.showToast({
          title: "录音失败",
          icon: "none"
        });
      });
    },
    onEndRecord() {
      if (!this.recording) {
        return;
      }
      this.recording = false;
      this.stopTimer();
      this.$rc.close();
      if (this.moveToCancel) {
        common_vendor.index.__f__("log", "at components/chat-record/chat-record.vue:85", "录音取消");
        return;
      }
      if (this.druation <= 1) {
        common_vendor.index.showToast({
          title: "说话时间太短",
          icon: "none"
        });
        return;
      }
      this.$rc.upload().then((data) => {
        this.$emit("send", data);
      }).catch((e) => {
        common_vendor.index.showToast({
          title: e,
          icon: "none"
        });
      });
    },
    startTimer() {
      this.druation = 0;
      this.stopTimer();
      this.rcTimer = setInterval(() => {
        this.druation++;
        if (this.druation >= 60) {
          this.onEndRecord();
        }
      }, 1e3);
    },
    stopTimer() {
      this.rcTimer && clearInterval(this.rcTimer);
      this.rcTimer = null;
    },
    initRecordBar() {
      const query = common_vendor.index.createSelectorQuery().in(this);
      query.select("#chat-record-bar").boundingClientRect((rect) => {
        this.recordBarTop = rect.top;
      }).exec();
    }
  },
  computed: {
    recordWindowStyle() {
      const windowHeight = common_vendor.index.getSystemInfoSync().windowHeight;
      const bottom = windowHeight - this.recordBarTop + 12;
      return `bottom:${bottom}px;`;
    },
    recordTip() {
      if (this.druation > 50) {
        return `${60 - this.druation}s后将停止录音`;
      }
      return `录音时长:${this.druation}s`;
    }
  },
  unmounted() {
    this.stopTimer();
    this.recording = false;
  }
};
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.recording ? "正在录音" : "长按 说话"),
    b: $data.recording ? 1 : "",
    c: common_vendor.o(() => {
    }),
    d: common_vendor.o((...args) => $options.onStartRecord && $options.onStartRecord(...args)),
    e: common_vendor.o((...args) => $options.onTouchMove && $options.onTouchMove(...args)),
    f: common_vendor.o((...args) => $options.onEndRecord && $options.onEndRecord(...args)),
    g: $data.recording
  }, $data.recording ? {
    h: common_vendor.t($options.recordTip),
    i: common_vendor.n($data.moveToCancel ? "red" : "black"),
    j: common_vendor.p({
      type: "clear",
      size: $data.moveToCancel ? 45 : 40
    }),
    k: common_vendor.o((...args) => $options.onCancel && $options.onCancel(...args)),
    l: common_vendor.t($data.moveToCancel ? "松手取消" : "松手发送,上划取消"),
    m: common_vendor.n($data.moveToCancel ? "red" : "black"),
    n: common_vendor.s($options.recordWindowStyle)
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f6051c28"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/chat-record/chat-record.js.map
