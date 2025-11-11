"use strict";
const common_vendor = require("./vendor.js");
let accessToken = "";
let messageCallBack = null;
let closeCallBack = null;
let connectCallBack = null;
let isConnect = false;
let rec = null;
let lastConnectTime = /* @__PURE__ */ new Date();
let socketTask = null;
let connect = (wsurl, token) => {
  accessToken = token;
  if (isConnect) {
    return;
  }
  lastConnectTime = /* @__PURE__ */ new Date();
  socketTask = common_vendor.index.connectSocket({
    url: wsurl,
    success: (res) => {
    },
    fail: (e) => {
      common_vendor.index.__f__("log", "at common/wssocket.js:20", e);
      common_vendor.index.__f__("log", "at common/wssocket.js:21", "WebSocket连接失败，10s后重连");
      setTimeout(() => {
        connect();
      }, 1e4);
    }
  });
  socketTask.onOpen((res) => {
    common_vendor.index.__f__("log", "at common/wssocket.js:29", "WebSocket连接成功");
    isConnect = true;
    let loginInfo = {
      cmd: 0,
      data: {
        accessToken
      }
    };
    socketTask.send({
      data: JSON.stringify(loginInfo)
    });
  });
  socketTask.onMessage((res) => {
    let sendInfo = JSON.parse(res.data);
    if (sendInfo.cmd == 0) {
      heartCheck.start();
      connectCallBack && connectCallBack();
      common_vendor.index.__f__("log", "at common/wssocket.js:48", "WebSocket登录成功");
    } else if (sendInfo.cmd == 1) {
      heartCheck.reset();
    } else {
      common_vendor.index.__f__("log", "at common/wssocket.js:54", "接收到消息", sendInfo);
      messageCallBack && messageCallBack(sendInfo.cmd, sendInfo.data);
    }
  });
  socketTask.onClose((res) => {
    common_vendor.index.__f__("log", "at common/wssocket.js:60", "WebSocket连接关闭");
    isConnect = false;
    closeCallBack && closeCallBack(res);
  });
  socketTask.onError((e) => {
    common_vendor.index.__f__("log", "at common/wssocket.js:66", "ws错误:", e);
    close(1006);
    isConnect = false;
    closeCallBack && closeCallBack(e);
  });
};
let reconnect = (wsurl, accessToken2) => {
  common_vendor.index.__f__("log", "at common/wssocket.js:75", "尝试重新连接");
  if (isConnect) {
    return;
  }
  let timeDiff = (/* @__PURE__ */ new Date()).getTime() - lastConnectTime.getTime();
  let delay = timeDiff < 1e4 ? 1e4 - timeDiff : 0;
  rec && clearTimeout(rec);
  rec = setTimeout(function() {
    connect(wsurl, accessToken2);
  }, delay);
};
let close = (code) => {
  if (!isConnect) {
    return;
  }
  socketTask.close({
    code,
    complete: (res) => {
      isConnect = false;
      common_vendor.index.__f__("log", "at common/wssocket.js:97", "关闭websocket连接");
    },
    fail: (e) => {
      common_vendor.index.__f__("log", "at common/wssocket.js:100", "关闭websocket连接失败", e);
    }
  });
};
let heartCheck = {
  timeout: 2e4,
  //每段时间发送一次心跳包 这里设置为20s
  timeoutObj: null,
  //延时发送消息对象（启动心跳新建这个对象，收到消息后重置对象）
  start: function() {
    if (isConnect) {
      common_vendor.index.__f__("log", "at common/wssocket.js:112", "发送WebSocket心跳");
      let heartBeat = {
        cmd: 1,
        data: {}
      };
      sendMessage(JSON.stringify(heartBeat));
    }
  },
  reset: function() {
    clearTimeout(this.timeoutObj);
    this.timeoutObj = setTimeout(() => heartCheck.start(), this.timeout);
  }
};
let sendMessage = (message) => {
  socketTask.send({ data: message });
};
let onConnect = (callback) => {
  connectCallBack = callback;
};
let onMessage = (callback) => {
  messageCallBack = callback;
};
let onClose = (callback) => {
  closeCallBack = callback;
};
const socketApi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  close,
  connect,
  onClose,
  onConnect,
  onMessage,
  reconnect,
  sendMessage
}, Symbol.toStringTag, { value: "Module" }));
exports.close = close;
exports.connect = connect;
exports.onClose = onClose;
exports.onConnect = onConnect;
exports.onMessage = onMessage;
exports.reconnect = reconnect;
exports.socketApi = socketApi;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/wssocket.js.map
