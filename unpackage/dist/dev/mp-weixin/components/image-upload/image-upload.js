"use strict";
const common_vendor = require("../../common/vendor.js");
const _env = require("../../.env.js");
const _sfc_main = {
  name: "image-upload",
  data() {
    return {
      uploadHeaders: {
        "accessToken": common_vendor.index.getStorageSync("loginInfo").accessToken
      }
    };
  },
  props: {
    maxCount: {
      type: Number,
      default: 1
    },
    maxSize: {
      type: Number,
      default: 5 * 1024 * 1024
    },
    sourceType: {
      type: String,
      default: "album"
    },
    isPermanent: {
      type: Boolean,
      default: false
    },
    thumbSize: {
      type: Number,
      default: 50
    },
    onBefore: {
      type: Function,
      default: null
    },
    onSuccess: {
      type: Function,
      default: null
    },
    onError: {
      type: Function,
      default: null
    }
  },
  methods: {
    selectAndUpload() {
      common_vendor.index.chooseImage({
        count: this.maxCount,
        //最多可以选择的图片张数，默认9
        sourceType: [this.sourceType],
        //album 从相册选图，camera 使用相机，默认二者都有。如需直接开相机或直接选相册，请只使用一个选项
        sizeType: ["original"],
        //original 原图，compressed 压缩图，默认二者都有
        success: (res) => {
          res.tempFiles.forEach((file) => {
            if (!this.onBefore || this.onBefore(file)) {
              this.uploadImage(file);
            }
          });
        }
      });
    },
    uploadImage(file) {
      let action = `/image/upload?isPermanent=${this.isPermanent}&thumbSize=${this.thumbSize}`;
      common_vendor.index.uploadFile({
        url: _env.UNI_APP.BASE_URL + action,
        header: {
          accessToken: common_vendor.index.getStorageSync("loginInfo").accessToken
        },
        filePath: file.path,
        // 要上传文件资源的路径
        name: "file",
        success: (res) => {
          let data = JSON.parse(res.data);
          if (data.code != 200) {
            common_vendor.index.showToast({
              icon: "none",
              title: data.message
            });
            this.onError && this.onError(file, data);
          } else {
            this.onSuccess && this.onSuccess(file, data);
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("log", "at components/image-upload/image-upload.vue:91", err);
          this.onError && this.onError(file, err);
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o(($event) => $options.selectAndUpload())
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/image-upload/image-upload.js.map
