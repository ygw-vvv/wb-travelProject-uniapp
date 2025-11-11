"use strict";
const regex = /(\b(https?|ftp|file):\/\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]|\bwww\.[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|])/ig;
let containUrl = (content) => {
  return regex.test(content);
};
let replaceURLWithHTMLLinks = (content, color) => {
  return content.replace(regex, (url2) => {
    if (!url2.startsWith("http")) {
      url2 = "http://" + url2;
    }
    return `<a href="${url2}" target="_blank" style="color: ${color};text-decoration: underline;">${url2}</a>`;
  });
};
const url = {
  containUrl,
  replaceURLWithHTMLLinks
};
exports.url = url;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/url.js.map
