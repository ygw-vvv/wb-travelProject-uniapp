"use strict";
const common_vendor = require("../../../../common/vendor.js");
const uni_modules_lsjUpload_components_lsjUpload_LsjFile = require("./LsjFile.js");
const _sfc_main = {
  name: "Lsj-upload",
  props: {
    // 打印日志
    debug: { type: Boolean, default: false },
    // 是否去重文件（同名文件覆盖）
    distinct: { type: Boolean, default: false },
    // 自动上传
    instantly: { type: Boolean, default: false },
    // 上传接口参数设置
    option: { type: Object, default: () => {
    } },
    // 文件大小上限
    size: { type: Number, default: 10 },
    // 文件选择个数上限,超出后不触发点击
    count: { type: Number, default: 9 },
    // 是否允许多选文件
    multiple: { type: Boolean, default: true },
    // 允许上传的文件格式（多个以逗号隔开）
    formats: { type: String, default: "" },
    // input file选择限制
    accept: { type: String, default: "" },
    // 微信选择文件类型 
    //all=从所有文件选择，
    //video=只能选择视频文件，
    //image=只能选择图片文件，
    //file=可以选择除了图片和视频之外的其它的文件
    wxFileType: { type: String, default: "all" },
    // webviewID需唯一，不同窗口也不要同Id
    childId: { type: String, default: "lsjUpload" },
    // 文件选择触发面宽度
    width: { type: String, default: "100%" },
    // 文件选择触发面高度
    height: { type: String, default: "80rpx" },
    // top,left,bottom,right仅position=absolute时才需要传入
    top: { type: [String, Number], default: "" },
    left: { type: [String, Number], default: "" },
    bottom: { type: [String, Number], default: "" },
    right: { type: [String, Number], default: "" },
    // nvue不支持跟随窗口滚动
    position: {
      type: String,
      default: "static"
    }
  },
  data() {
    return {};
  },
  computed: {
    getStyles() {
      let styles = {
        width: this.width,
        height: this.height
      };
      if (this.position == "absolute") {
        styles["top"] = this.top;
        styles["bottom"] = this.bottom;
        styles["left"] = this.left;
        styles["right"] = this.right;
        styles["position"] = "fixed";
      }
      return styles;
    }
  },
  watch: {
    option(v) {
    }
  },
  updated() {
  },
  created() {
    common_vendor.index.$on("$upload-show", this.emitShow);
    common_vendor.index.$on("$upload-hide", this.hide);
  },
  beforeDestroy() {
    common_vendor.index.$off("$upload-show", this.emitShow);
    common_vendor.index.$off("$upload-hide", this.hide);
  },
  mounted() {
    let pages = getCurrentPages();
    this.myRoute = pages[pages.length - 1].route;
    this._size = 0;
    let WEBID = "lsj_" + this.childId + (/* @__PURE__ */ new Date()).getTime();
    this.lsjFile = new uni_modules_lsjUpload_components_lsjUpload_LsjFile.LsjFile({
      id: WEBID,
      debug: this.debug,
      width: this.width,
      height: this.height,
      option: this.option,
      instantly: this.instantly,
      // 限制条件
      prohibited: {
        // 是否去重
        distinct: this.distinct,
        // 大小
        size: this.size,
        // 允许上传的格式
        formats: this.formats,
        // 限制选择的格式
        accept: this.accept,
        count: this.count,
        // 是否多选
        multiple: this.multiple
      },
      onchange: this.onchange,
      onprogress: this.onprogress
    });
    this.create();
  },
  methods: {
    setFiles(array) {
      if (array instanceof Map) {
        for (let [key, item] of array) {
          item["progress"] = 100;
          item["type"] = "success";
          this.lsjFile.files.set(key, item);
        }
      } else if (Array.isArray(array)) {
        array.forEach((item) => {
          if (item.name) {
            item["progress"] = 100;
            item["type"] = "success";
            this.lsjFile.files.set(item.name, item);
          }
        });
      }
      this.onchange(this.lsjFile.files);
    },
    setData() {
      this.lsjFile && this.lsjFile.setData(...arguments);
    },
    getDomStyles(callback) {
      let view = common_vendor.index.createSelectorQuery().in(this).select(".lsj-file");
      view.fields(
        {
          size: true,
          rect: true
        },
        ({ height, width, top, left, right, bottom }) => {
          common_vendor.index.createSelectorQuery().selectViewport().scrollOffset(({ scrollTop }) => {
            return callback({
              top: parseInt(top) + parseInt(scrollTop) + "px",
              left: parseInt(left) + "px",
              width: parseInt(width) + "px",
              height: parseInt(height) + "px"
            });
          }).exec();
        }
      ).exec();
    },
    emitShow() {
      let pages = getCurrentPages();
      let route = pages[pages.length - 1].route;
      if (route === this.myRoute) {
        return this.show();
      }
    },
    show() {
      this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/lsj-upload.vue:211", "触发show函数");
      if (this._size && this._size >= this.count) {
        return;
      }
      this.isShow = true;
    },
    hide() {
      this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/lsj-upload.vue:226", "触发hide函数");
      this.isShow = false;
    },
    /**
     * 手动提交上传
     * @param {string}name 文件名称，不传则上传所有type等于waiting和fail的文件
     */
    upload(name) {
      this.lsjFile && this.lsjFile.upload(name);
    },
    /**
     * @returns {Map} 已选择的文件Map集
     */
    onchange(files) {
      this.$emit("change", files);
      this._size = files.size;
      return files.size >= this.count ? this.hide() : this.show();
    },
    /**
     * @returns {object} 当前上传中的对象
     */
    onprogress(item, end = false) {
      this.$emit("progress", item);
      if (end) {
        setTimeout(() => {
          this.$emit("uploadEnd", item);
        }, 0);
      }
    },
    /**
     * 移除组件内缓存的某条数据
     * @param {string}name 文件名称,不指定默认清除所有文件
     */
    clear(name) {
      this.lsjFile.clear(name);
    },
    // 创建选择器
    create() {
      let path = "/uni_modules/lsj-upload/hybrid/html/uploadFile.html";
      this.lsjFile.create(path);
      this.show();
    },
    // 点击选择附件
    onClick() {
      if (this._size >= this.count) {
        this.toast(`只允许上传${this.count}个文件`);
        return;
      }
      if (!this.isShow) {
        return;
      }
      let count = this.count - this._size;
      this.lsjFile.chooseMessageFile(this.wxFileType, count);
    },
    toast(msg) {
      common_vendor.index.showToast({
        title: msg,
        icon: "none"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.s($options.getStyles),
    b: common_vendor.s($options.getStyles),
    c: common_vendor.o((...args) => $options.onClick && $options.onClick(...args)),
    d: common_vendor.s($options.getStyles)
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-27a611eb"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/lsj-upload/components/lsj-upload/lsj-upload.js.map
