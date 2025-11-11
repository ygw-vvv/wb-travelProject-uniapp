"use strict";
const common_vendor = require("./vendor.js");
const _env = require("../.env.js");
let requestList = [];
let isRefreshToken = false;
const request = (options) => {
  const header = options.header || {};
  const loginInfo = common_vendor.index.getStorageSync("loginInfo");
  const cityCode = common_vendor.index.getStorageSync("cityCode");
  if (cityCode) {
    header["City-Code"] = cityCode;
  }
  if (loginInfo) {
    header.accessToken = loginInfo.accessToken;
  }
  return new Promise(function(resolve, reject) {
    common_vendor.index.request({
      url: _env.UNI_APP.BASE_URL + options.url,
      method: options.method || "GET",
      header,
      data: options.data || {},
      timeout: options.timeout || 3e3,
      async success(res) {
        if (res.data.code == 200) {
          return resolve(res.data.data || res.data);
        } else if (res.data.code == 400) {
          getApp().$vm.exit();
        } else if (res.data.code == 401) {
          common_vendor.index.__f__("log", "at common/request.js:40", "token失效，尝试重新获取");
          if (isRefreshToken) {
            requestList.push(() => {
              resolve(request(options));
            });
            return;
          }
          isRefreshToken = true;
          const res2 = await reqRefreshToken(loginInfo);
          if (!res2 || res2.data.code != 200) {
            requestList = [];
            isRefreshToken = false;
            common_vendor.index.__f__("log", "at common/request.js:54", "刷新token失败");
            getApp().$vm.exit();
            return;
          }
          let newInfo = res2.data.data;
          common_vendor.index.setStorageSync("loginInfo", newInfo);
          requestList.forEach((cb) => cb());
          requestList = [];
          isRefreshToken = false;
          return resolve(request(options));
        } else {
          common_vendor.index.showToast({
            icon: "none",
            title: res.data.msg,
            duration: 1500
          });
          return reject(res.data);
        }
      },
      fail(error) {
        common_vendor.index.showToast({
          title: "网络似乎有点不给力哟",
          icon: "none",
          duration: 1500
        });
        return reject(error);
      }
    });
  });
};
const reqRefreshToken = (loginInfo) => {
  return new Promise(function(resolve, reject) {
    common_vendor.index.request({
      method: "PUT",
      url: _env.UNI_APP.BASE_URL + "/refreshToken",
      header: {
        refreshToken: loginInfo.refreshToken
      },
      success: (res) => {
        resolve(res);
      },
      fail: (res) => {
        reject(res);
      }
    });
  });
};
exports.request = request;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/request.js.map
