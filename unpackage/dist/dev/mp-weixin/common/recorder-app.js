"use strict";
const common_vendor = require("./vendor.js");
const _env = require("../.env.js");
const rc = common_vendor.index.getRecorderManager();
let startTime = null;
let checkIsEnable = () => {
  return true;
};
let start = () => {
  return new Promise((resolve, reject) => {
    rc.onStart(() => {
      startTime = /* @__PURE__ */ new Date();
      resolve();
    });
    rc.onError((e) => {
      common_vendor.index.__f__("log", "at common/recorder-app.js:17", e);
      reject(e);
    });
    rc.start({
      format: "mp3"
      // 录音格式，可选值：aac/mp3
    });
  });
};
let close = () => {
  rc.stop();
};
let upload = () => {
  return new Promise((resolve, reject) => {
    rc.onStop((wavFile, a, b) => {
      common_vendor.index.uploadFile({
        url: _env.UNI_APP.BASE_URL + "/file/upload",
        header: {
          accessToken: common_vendor.index.getStorageSync("loginInfo").accessToken
        },
        filePath: wavFile.tempFilePath,
        name: "file",
        success: (res) => {
          let r = JSON.parse(res.data);
          if (r.code != 200) {
            reject(r.message);
          } else {
            const duration = ((/* @__PURE__ */ new Date()).getTime() - startTime.getTime()) / 1e3;
            const data = {
              duration: Math.round(duration),
              url: r.data
            };
            resolve(data);
          }
        },
        fail: (e) => {
          reject(e);
        }
      });
    });
  });
};
const recorder = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  checkIsEnable,
  close,
  start,
  upload
}, Symbol.toStringTag, { value: "Module" }));
exports.recorder = recorder;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/recorder-app.js.map
