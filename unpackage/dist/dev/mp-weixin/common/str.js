"use strict";
let html2Escape = (strText) => {
  return strText.replace(/[<>&"]/g, function(c) {
    return {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;"
    }[c];
  });
};
const str = {
  html2Escape
};
exports.str = str;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/str.js.map
