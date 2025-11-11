"use strict";
const common_vendor = require("../../../../common/vendor.js");
class LsjFile {
  constructor(data) {
    this.dom = null;
    this.files = /* @__PURE__ */ new Map();
    this.debug = data.debug || false;
    this.id = data.id;
    this.width = data.width;
    this.height = data.height;
    this.option = data.option;
    this.instantly = data.instantly;
    this.prohibited = data.prohibited;
    this.onchange = data.onchange;
    this.onprogress = data.onprogress;
    this.uploadHandle = this._uploadHandle;
    this.uploadHandle = this._uploadHandleWX;
  }
  /**
   * 创建File节点
   * @param {string}path webview地址
   */
  create(path) {
    if (!this.dom) {
      return this.dom;
    }
  }
  /**
   * 设置上传参数
   * @param {object|string}name 上传参数,支持a.b 和 a[b]
   */
  setData() {
    let [name, value = ""] = arguments;
    if (typeof name === "object") {
      Object.assign(this.option, name);
    } else {
      this._setValue(this.option, name, value);
    }
    this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:97", JSON.stringify(this.option));
  }
  /**
   * 上传
   * @param {string}name 文件名称
   */
  async upload(name = "") {
    if (!this.option.url) {
      throw Error("未设置上传地址");
    }
    if (name && this.files.has(name)) {
      await this.uploadHandle(this.files.get(name));
    } else {
      for (let item of this.files.values()) {
        if (item.type === "waiting" || item.type === "fail") {
          await this.uploadHandle(item);
        }
      }
    }
  }
  // 选择文件change
  addFile(file, isCallChange) {
    let name = file.name;
    this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:135", "文件名称", name, "大小", file.size);
    if (file) {
      let path = "";
      let suffix = name.substring(name.lastIndexOf(".") + 1).toLowerCase();
      let formats = this.prohibited.formats.toLowerCase();
      path = file.path;
      if (formats && !formats.includes(suffix)) {
        this.toast(`不支持上传${suffix.toUpperCase()}格式文件`);
        return false;
      }
      if (file.size > 1024 * 1024 * Math.abs(this.prohibited.size)) {
        this.toast(`附件大小请勿超过${this.prohibited.size}M`);
        return false;
      }
      try {
        if (!this.prohibited.distinct) {
          let homonymIndex = [...this.files.keys()].findIndex((item) => {
            return (item.substring(0, item.lastIndexOf("(")) || item.substring(0, item.lastIndexOf("."))) == name.substring(0, name.lastIndexOf(".")) && item.substring(item.lastIndexOf(".") + 1).toLowerCase() === suffix;
          });
          if (homonymIndex > -1) {
            name = `${name.substring(0, name.lastIndexOf("."))}(${homonymIndex + 1}).${suffix}`;
          }
        }
      } catch (e) {
      }
      this.files.set(name, { file, path, name, size: file.size, progress: 0, type: "waiting" });
      return true;
    }
  }
  /**
   * 移除文件
   * @param {string}name 不传name默认移除所有文件，传入name移除指定name的文件
   */
  clear(name = "") {
    if (!name) {
      this.files.clear();
    } else {
      this.files.delete(name);
    }
    return this.onchange(this.files);
  }
  /**
   * 提示框
   * @param {string}msg 轻提示内容
   */
  toast(msg) {
    common_vendor.index.showToast({
      title: msg,
      icon: "none"
    });
  }
  /**
   * 微信小程序选择文件
   * @param {number}count 可选择文件数量
   */
  chooseMessageFile(type, count) {
    common_vendor.wx$1.chooseMessageFile({
      count,
      type,
      success: ({ tempFiles }) => {
        for (let file of tempFiles) {
          this.addFile(file);
        }
        this._uploadAfter();
      },
      fail: () => {
        this.toast(`打开失败`);
      }
    });
  }
  _copyObject(obj) {
    if (typeof obj !== "undefined") {
      return JSON.parse(JSON.stringify(obj));
    } else {
      return obj;
    }
  }
  /**
   * 自动根据字符串路径设置对象中的值 支持.和[]
   * @param	{Object} dataObj 数据源
   * @param	{String} name 支持a.b 和 a[b]
   * @param	{String} value 值
   * setValue(dataObj, name, value);
   */
  _setValue(dataObj, name, value) {
    let dataValue;
    if (typeof value === "object") {
      dataValue = this._copyObject(value);
    } else {
      dataValue = value;
    }
    let regExp = new RegExp("([\\w$]+)|\\[(:\\d)\\]", "g");
    const patten = name.match(regExp);
    for (let i = 0; i < patten.length - 1; i++) {
      let keyName = patten[i];
      if (typeof dataObj[keyName] !== "object")
        dataObj[keyName] = {};
      dataObj = dataObj[keyName];
    }
    dataObj[patten[patten.length - 1]] = dataValue;
    this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:260", "参数更新后", JSON.stringify(this.option));
  }
  _uploadAfter() {
    this.onchange(this.files);
    setTimeout(() => {
      this.instantly && this.upload();
    }, 1e3);
  }
  _overrideUrlLoading() {
    this.dom.overrideUrlLoading({ mode: "reject" }, (e) => {
      let { retype, item, files, end } = this._getRequest(
        e.url
      );
      let _this = this;
      switch (retype) {
        case "updateOption":
          this.dom.evalJS(`vm.setData('${JSON.stringify(_this.option)}')`);
          break;
        case "change":
          try {
            _this.files = new Map([..._this.files, ...JSON.parse(unescape(files))]);
          } catch (e2) {
            return common_vendor.index.__f__("error", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:284", "出错了，请检查代码");
          }
          _this.onchange(_this.files);
          break;
        case "progress":
          try {
            item = JSON.parse(unescape(item));
          } catch (e2) {
            return common_vendor.index.__f__("error", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:292", "出错了，请检查代码");
          }
          _this._changeFilesItem(item, end);
          break;
      }
    });
  }
  _getRequest(url) {
    let theRequest = new Object();
    let index = url.indexOf("?");
    if (index != -1) {
      let str = url.substring(index + 1);
      let strs = str.split("&");
      for (let i = 0; i < strs.length; i++) {
        theRequest[strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
      }
    }
    return theRequest;
  }
  _changeFilesItem(item, end = false) {
    this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:316", "onprogress", JSON.stringify(item));
    this.onprogress(item, end);
    this.files.set(item.name, item);
  }
  _uploadHandle(item) {
    item.type = "loading";
    delete item.responseText;
    return new Promise((resolve, reject) => {
      this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:325", "option", JSON.stringify(this.option));
      let { url, name, method = "POST", header, formData } = this.option;
      let form = new FormData();
      for (let keys in formData) {
        form.append(keys, formData[keys]);
      }
      form.append(name, item.file);
      let xmlRequest = new XMLHttpRequest();
      xmlRequest.open(method, url, true);
      for (let keys in header) {
        xmlRequest.setRequestHeader(keys, header[keys]);
      }
      xmlRequest.upload.addEventListener(
        "progress",
        (event) => {
          if (event.lengthComputable) {
            let progress = Math.ceil(event.loaded * 100 / event.total);
            if (progress <= 100) {
              item.progress = progress;
              this._changeFilesItem(item);
            }
          }
        },
        false
      );
      xmlRequest.ontimeout = () => {
        common_vendor.index.__f__("error", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:353", "请求超时");
        item.type = "fail";
        this._changeFilesItem(item, true);
        return resolve(false);
      };
      xmlRequest.onreadystatechange = (ev) => {
        if (xmlRequest.readyState == 4) {
          if (xmlRequest.status == 200) {
            this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:362", "上传完成：" + xmlRequest.responseText);
            item["responseText"] = xmlRequest.responseText;
            item.type = "success";
            this._changeFilesItem(item, true);
            return resolve(true);
          } else if (xmlRequest.status == 0) {
            common_vendor.index.__f__("error", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:368", "status = 0 :请检查请求头Content-Type与服务端是否匹配，服务端已正确开启跨域，并且nginx未拦截阻止请求");
          }
          common_vendor.index.__f__("error", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:370", "--ERROR--：status = " + xmlRequest.status);
          item.type = "fail";
          this._changeFilesItem(item, true);
          return resolve(false);
        }
      };
      xmlRequest.send(form);
    });
  }
  _uploadHandleWX(item) {
    item.type = "loading";
    delete item.responseText;
    return new Promise((resolve, reject) => {
      this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:384", "option", JSON.stringify(this.option));
      let form = { filePath: item.file.path, ...this.option };
      form["fail"] = ({ errMsg = "" }) => {
        common_vendor.index.__f__("error", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:387", "--ERROR--：" + errMsg);
        item.type = "fail";
        this._changeFilesItem(item, true);
        return resolve(false);
      };
      form["success"] = (res) => {
        if (res.statusCode == 200) {
          this.debug && common_vendor.index.__f__("log", "at uni_modules/lsj-upload/components/lsj-upload/LsjFile.js:394", "上传完成,微信端返回不一定是字符串，根据接口返回格式判断是否需要JSON.parse：" + res.data);
          item["responseText"] = res.data;
          item.type = "success";
          this._changeFilesItem(item, true);
          return resolve(true);
        }
        item.type = "fail";
        this._changeFilesItem(item, true);
        return resolve(false);
      };
      let xmlRequest = common_vendor.index.uploadFile(form);
      xmlRequest.onProgressUpdate(({ progress = 0 }) => {
        if (progress <= 100) {
          item.progress = progress;
          this._changeFilesItem(item);
        }
      });
    });
  }
}
exports.LsjFile = LsjFile;
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/lsj-upload/components/lsj-upload/LsjFile.js.map
