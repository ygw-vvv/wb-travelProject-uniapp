"use strict";
const common_vendor = require("../../common/vendor.js");
const _env = require("../../.env.js");
const _sfc_main = {
  name: "file-upload",
  data() {
    return {
      fileMap: /* @__PURE__ */ new Map(),
      option: {
        url: _env.UNI_APP.BASE_URL + "/file/upload",
        name: "file",
        header: {
          accessToken: common_vendor.index.getStorageSync("loginInfo").accessToken
        }
      }
    };
  },
  props: {
    maxSize: {
      type: Number,
      default: 10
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
    show() {
      this.$refs.lsjUpload.show();
    },
    hide() {
      this.$refs.lsjUpload.hide();
    },
    onUploadEnd(item) {
      let file = this.fileMap.get(item.path);
      if (item.type == "fail") {
        this.onError(file);
        return;
      }
      let res = JSON.parse(item.responseText);
      if (res.code == 200) {
        this.onOk(file, res);
      } else if (res.code == 401) {
        this.refreshToken().then((res2) => {
          let newToken = res2.data.accessToken;
          this.option.header.accessToken = newToken;
          this.$refs.lsjUpload.setData(this.option);
          this.$refs.lsjUpload.upload(file.name);
        }).catch(() => {
          this.onError(file, res);
        });
      } else {
        this.onError(file, res);
      }
    },
    onChange(files) {
      if (!files.size) {
        return;
      }
      files.forEach((file, name) => {
        if (!this.fileMap.has(file.path)) {
          this.onBefore && this.onBefore(file);
          this.fileMap.set(file.path, file);
        }
      });
    },
    onOk(file, res) {
      this.fileMap.delete(file.path);
      this.$refs.lsjUpload.clear(file.name);
      this.onSuccess && this.onSuccess(file, res);
    },
    onFailed(file, res) {
      this.fileMap.delete(file.path);
      this.$refs.lsjUpload.clear(file.name);
      this.onError && this.onError(file, res);
    },
    refreshToken() {
      return new Promise((resolve, reject) => {
        let loginInfo = common_vendor.index.getStorageSync("loginInfo");
        common_vendor.index.request({
          method: "PUT",
          url: _env.UNI_APP.BASE_URL + "/refreshToken",
          header: {
            refreshToken: loginInfo.refreshToken
          },
          success: (res) => {
            resolve(res.data);
          },
          fail: (res) => {
            reject(res);
          }
        });
      });
    }
  }
};
if (!Array) {
  const _easycom_lsj_upload2 = common_vendor.resolveComponent("lsj-upload");
  _easycom_lsj_upload2();
}
const _easycom_lsj_upload = () => "../../uni_modules/lsj-upload/components/lsj-upload/lsj-upload.js";
if (!Math) {
  _easycom_lsj_upload();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.sr("lsjUpload", "71bc9ef2-0"),
    b: common_vendor.o($options.onUploadEnd),
    c: common_vendor.o($options.onChange),
    d: common_vendor.p({
      height: "100%",
      option: $data.option,
      size: $props.maxSize,
      instantly: true
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/file-upload/file-upload.js.map
