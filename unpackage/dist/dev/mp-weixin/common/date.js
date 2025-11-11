"use strict";
let toTimeText = (timeStamp, simple) => {
  var dateTime = new Date(timeStamp);
  var currentTime = Date.parse(/* @__PURE__ */ new Date());
  var timeDiff = currentTime - dateTime;
  var timeText = "";
  if (timeDiff <= 6e4) {
    timeText = "刚刚";
  } else if (timeDiff > 6e4 && timeDiff < 36e5) {
    timeText = Math.floor(timeDiff / 6e4) + "分钟前";
  } else if (timeDiff >= 36e5 && timeDiff < 864e5 && !isYestday(dateTime)) {
    timeText = formatDateTime(dateTime).substr(11, 5);
  } else if (isYestday(dateTime)) {
    timeText = "昨天" + formatDateTime(dateTime).substr(11, 5);
  } else if (isYear(dateTime)) {
    timeText = formatDateTime(dateTime).substr(5, simple ? 5 : 14);
  } else {
    timeText = formatDateTime(dateTime);
    if (simple) {
      timeText = timeText.substr(2, 8);
    }
  }
  return timeText;
};
let isYestday = (date2) => {
  var yesterday = new Date(/* @__PURE__ */ new Date() - 1e3 * 60 * 60 * 24);
  return yesterday.getYear() === date2.getYear() && yesterday.getMonth() === date2.getMonth() && yesterday.getDate() === date2.getDate();
};
let isYear = (date2) => {
  return date2.getYear() === (/* @__PURE__ */ new Date()).getYear();
};
let formatDateTime = (date2) => {
  if (date2 === "" || !date2) {
    return "";
  }
  var dateObject = new Date(date2);
  var y = dateObject.getFullYear();
  var m = dateObject.getMonth() + 1;
  m = m < 10 ? "0" + m : m;
  var d = dateObject.getDate();
  d = d < 10 ? "0" + d : d;
  var h = dateObject.getHours();
  h = h < 10 ? "0" + h : h;
  var minute = dateObject.getMinutes();
  minute = minute < 10 ? "0" + minute : minute;
  var second = dateObject.getSeconds();
  second = second < 10 ? "0" + second : second;
  return y + "/" + m + "/" + d + " " + h + ":" + minute + ":" + second;
};
const date = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  formatDateTime,
  isYear,
  isYestday,
  toTimeText
}, Symbol.toStringTag, { value: "Module" }));
exports.date = date;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/date.js.map
