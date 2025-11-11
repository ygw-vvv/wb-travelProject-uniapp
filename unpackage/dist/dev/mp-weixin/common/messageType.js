"use strict";
let isNormal = function(type) {
  return type >= 0 && type < 10;
};
let isStatus = function(type) {
  return type >= 10 && type < 20;
};
let isTip = function(type) {
  return type >= 20 && type < 30;
};
let isAction = function(type) {
  return type >= 40 && type < 50;
};
let isRtcPrivate = function(type) {
  return type >= 100 && type < 200;
};
let isRtcGroup = function(type) {
  return type >= 200 && type < 300;
};
const messageType = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  isAction,
  isNormal,
  isRtcGroup,
  isRtcPrivate,
  isStatus,
  isTip
}, Symbol.toStringTag, { value: "Module" }));
exports.isAction = isAction;
exports.isNormal = isNormal;
exports.isRtcGroup = isRtcGroup;
exports.isRtcPrivate = isRtcPrivate;
exports.isTip = isTip;
exports.messageType = messageType;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/messageType.js.map
