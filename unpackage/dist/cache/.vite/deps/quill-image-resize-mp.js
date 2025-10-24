import {
  __commonJS
} from "./chunk-Y2F7D3TJ.js";

// ../../../../../project/trip/im-uniapp/node_modules/quill-image-resize-mp/image-resize.min.js
var require_image_resize_min = __commonJS({
  "../../../../../project/trip/im-uniapp/node_modules/quill-image-resize-mp/image-resize.min.js"(exports, module) {
    !function(t, e) {
      "object" == typeof exports && "object" == typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define([], e) : "object" == typeof exports ? exports.ImageResize = e() : t.ImageResize = e();
    }(exports, function() {
      return function(t) {
        function e(o) {
          if (n[o])
            return n[o].exports;
          var r = n[o] = { i: o, l: false, exports: {} };
          return t[o].call(r.exports, r, r.exports, e), r.l = true, r.exports;
        }
        var n = {};
        return e.m = t, e.c = n, e.i = function(t2) {
          return t2;
        }, e.d = function(t2, n2, o) {
          e.o(t2, n2) || Object.defineProperty(t2, n2, { configurable: false, enumerable: true, get: o });
        }, e.n = function(t2) {
          var n2 = t2 && t2.__esModule ? function() {
            return t2.default;
          } : function() {
            return t2;
          };
          return e.d(n2, "a", n2), n2;
        }, e.o = function(t2, e2) {
          return Object.prototype.hasOwnProperty.call(t2, e2);
        }, e.p = "", e(e.s = 39);
      }([function(t, e) {
        function n(t2) {
          var e2 = typeof t2;
          return null != t2 && ("object" == e2 || "function" == e2);
        }
        t.exports = n;
      }, function(t, e, n) {
        var o = n(22), r = "object" == typeof self && self && self.Object === Object && self, i = o || r || Function("return this")();
        t.exports = i;
      }, function(t, e) {
        function n(t2) {
          return null != t2 && "object" == typeof t2;
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = -1, n2 = null == t2 ? 0 : t2.length;
          for (this.clear(); ++e2 < n2; ) {
            var o2 = t2[e2];
            this.set(o2[0], o2[1]);
          }
        }
        var r = n(76), i = n(77), u = n(78), c = n(79), a = n(80);
        o.prototype.clear = r, o.prototype.delete = i, o.prototype.get = u, o.prototype.has = c, o.prototype.set = a, t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2) {
          for (var n2 = t2.length; n2--; )
            if (r(t2[n2][0], e2))
              return n2;
          return -1;
        }
        var r = n(8);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          return null == t2 ? void 0 === t2 ? a : c : s && s in Object(t2) ? i(t2) : u(t2);
        }
        var r = n(16), i = n(65), u = n(88), c = "[object Null]", a = "[object Undefined]", s = r ? r.toStringTag : void 0;
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2) {
          var n2 = t2.__data__;
          return r(e2) ? n2["string" == typeof e2 ? "string" : "hash"] : n2.map;
        }
        var r = n(74);
        t.exports = o;
      }, function(t, e, n) {
        var o = n(11), r = o(Object, "create");
        t.exports = r;
      }, function(t, e) {
        function n(t2, e2) {
          return t2 === e2 || t2 !== t2 && e2 !== e2;
        }
        t.exports = n;
      }, function(t, e, n) {
        "use strict";
        function o(t2, e2) {
          if (!(t2 instanceof e2))
            throw new TypeError("Cannot call a class as a function");
        }
        n.d(e, "a", function() {
          return r;
        });
        var r = function t2(e2) {
          o(this, t2), this.onCreate = function() {
          }, this.onDestroy = function() {
          }, this.onUpdate = function() {
          }, this.overlay = e2.overlay, this.img = e2.img, this.options = e2.options, this.requestUpdate = e2.onUpdate;
        };
      }, function(t, e, n) {
        function o(t2, e2, n2) {
          "__proto__" == e2 && r ? r(t2, e2, { configurable: true, enumerable: true, value: n2, writable: true }) : t2[e2] = n2;
        }
        var r = n(21);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2) {
          var n2 = i(t2, e2);
          return r(n2) ? n2 : void 0;
        }
        var r = n(49), i = n(66);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          return null != t2 && i(t2.length) && !r(t2);
        }
        var r = n(13), i = n(31);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          if (!i(t2))
            return false;
          var e2 = r(t2);
          return e2 == c || e2 == a || e2 == u || e2 == s;
        }
        var r = n(5), i = n(0), u = "[object AsyncFunction]", c = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
        t.exports = o;
      }, function(t, e) {
        t.exports = function(t2) {
          return t2.webpackPolyfill || (t2.deprecate = function() {
          }, t2.paths = [], t2.children || (t2.children = []), Object.defineProperty(t2, "loaded", { enumerable: true, get: function() {
            return t2.l;
          } }), Object.defineProperty(t2, "id", { enumerable: true, get: function() {
            return t2.i;
          } }), t2.webpackPolyfill = 1), t2;
        };
      }, function(t, e, n) {
        var o = n(11), r = n(1), i = o(r, "Map");
        t.exports = i;
      }, function(t, e, n) {
        var o = n(1), r = o.Symbol;
        t.exports = r;
      }, function(t, e) {
        function n(t2, e2, n2) {
          switch (n2.length) {
            case 0:
              return t2.call(e2);
            case 1:
              return t2.call(e2, n2[0]);
            case 2:
              return t2.call(e2, n2[0], n2[1]);
            case 3:
              return t2.call(e2, n2[0], n2[1], n2[2]);
          }
          return t2.apply(e2, n2);
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2, e2, n2) {
          (void 0 === n2 || i(t2[e2], n2)) && (void 0 !== n2 || e2 in t2) || r(t2, e2, n2);
        }
        var r = n(10), i = n(8);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2, n2, p, l) {
          t2 !== e2 && u(e2, function(u2, s2) {
            if (l || (l = new r()), a(u2))
              c(t2, e2, s2, n2, o, p, l);
            else {
              var d = p ? p(f(t2, s2), u2, s2 + "", t2, e2, l) : void 0;
              void 0 === d && (d = u2), i(t2, s2, d);
            }
          }, s);
        }
        var r = n(42), i = n(18), u = n(47), c = n(52), a = n(0), s = n(33), f = n(26);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2) {
          return u(i(t2, e2, r), t2 + "");
        }
        var r = n(27), i = n(90), u = n(91);
        t.exports = o;
      }, function(t, e, n) {
        var o = n(11), r = function() {
          try {
            var t2 = o(Object, "defineProperty");
            return t2({}, "", {}), t2;
          } catch (t3) {
          }
        }();
        t.exports = r;
      }, function(t, e, n) {
        (function(e2) {
          var n2 = "object" == typeof e2 && e2 && e2.Object === Object && e2;
          t.exports = n2;
        }).call(e, n(105));
      }, function(t, e, n) {
        var o = n(89), r = o(Object.getPrototypeOf, Object);
        t.exports = r;
      }, function(t, e) {
        function n(t2, e2) {
          var n2 = typeof t2;
          return !!(e2 = null == e2 ? o : e2) && ("number" == n2 || "symbol" != n2 && r.test(t2)) && t2 > -1 && t2 % 1 == 0 && t2 < e2;
        }
        var o = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
        t.exports = n;
      }, function(t, e) {
        function n(t2) {
          var e2 = t2 && t2.constructor;
          return t2 === ("function" == typeof e2 && e2.prototype || o);
        }
        var o = Object.prototype;
        t.exports = n;
      }, function(t, e) {
        function n(t2, e2) {
          if (("constructor" !== e2 || "function" != typeof t2[e2]) && "__proto__" != e2)
            return t2[e2];
        }
        t.exports = n;
      }, function(t, e) {
        function n(t2) {
          return t2;
        }
        t.exports = n;
      }, function(t, e, n) {
        var o = n(48), r = n(2), i = Object.prototype, u = i.hasOwnProperty, c = i.propertyIsEnumerable, a = o(/* @__PURE__ */ function() {
          return arguments;
        }()) ? o : function(t2) {
          return r(t2) && u.call(t2, "callee") && !c.call(t2, "callee");
        };
        t.exports = a;
      }, function(t, e) {
        var n = Array.isArray;
        t.exports = n;
      }, function(t, e, n) {
        (function(t2) {
          var o = n(1), r = n(103), i = "object" == typeof e && e && !e.nodeType && e, u = i && "object" == typeof t2 && t2 && !t2.nodeType && t2, c = u && u.exports === i, a = c ? o.Buffer : void 0, s = a ? a.isBuffer : void 0, f = s || r;
          t2.exports = f;
        }).call(e, n(14)(t));
      }, function(t, e) {
        function n(t2) {
          return "number" == typeof t2 && t2 > -1 && t2 % 1 == 0 && t2 <= o;
        }
        var o = 9007199254740991;
        t.exports = n;
      }, function(t, e, n) {
        var o = n(50), r = n(55), i = n(87), u = i && i.isTypedArray, c = u ? r(u) : o;
        t.exports = c;
      }, function(t, e, n) {
        function o(t2) {
          return u(t2) ? r(t2, true) : i(t2);
        }
        var r = n(44), i = n(51), u = n(12);
        t.exports = o;
      }, function(t, e, n) {
        "use strict";
        e.a = { modules: ["DisplaySize", "Toolbar", "Resize"] };
      }, function(t, e, n) {
        "use strict";
        function o(t2, e2) {
          if (!(t2 instanceof e2))
            throw new TypeError("Cannot call a class as a function");
        }
        function r(t2, e2) {
          if (!t2)
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          return !e2 || "object" != typeof e2 && "function" != typeof e2 ? t2 : e2;
        }
        function i(t2, e2) {
          if ("function" != typeof e2 && null !== e2)
            throw new TypeError("Super expression must either be null or a function, not " + typeof e2);
          t2.prototype = Object.create(e2 && e2.prototype, { constructor: { value: t2, enumerable: false, writable: true, configurable: true } }), e2 && (Object.setPrototypeOf ? Object.setPrototypeOf(t2, e2) : t2.__proto__ = e2);
        }
        n.d(e, "a", function() {
          return c;
        });
        var u = n(9), c = function(t2) {
          function e2() {
            var t3, n2, i2, u2;
            o(this, e2);
            for (var c2 = arguments.length, a = Array(c2), s = 0; s < c2; s++)
              a[s] = arguments[s];
            return n2 = i2 = r(this, (t3 = e2.__proto__ || Object.getPrototypeOf(e2)).call.apply(t3, [this].concat(a))), i2.onCreate = function() {
              i2.display = document.createElement("div"), i2.display.classList.add("ql-image-size"), i2.overlay.appendChild(i2.display);
            }, i2.onDestroy = function() {
            }, i2.onUpdate = function() {
              if (i2.display && i2.img) {
                var t4 = i2.getCurrentSize();
                i2.display.innerHTML = t4.join(" &times; "), Object.assign(i2.display.style, { right: "4px", top: "4px", left: "auto" });
              }
            }, i2.getCurrentSize = function() {
              return [i2.img.width, Math.round(i2.img.width / i2.img.naturalWidth * i2.img.naturalHeight)];
            }, u2 = n2, r(i2, u2);
          }
          return i(e2, t2), e2;
        }(u.a);
      }, function(t, e, n) {
        "use strict";
        function o(t2, e2) {
          if (!(t2 instanceof e2))
            throw new TypeError("Cannot call a class as a function");
        }
        function r(t2, e2) {
          if (!t2)
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          return !e2 || "object" != typeof e2 && "function" != typeof e2 ? t2 : e2;
        }
        function i(t2, e2) {
          if ("function" != typeof e2 && null !== e2)
            throw new TypeError("Super expression must either be null or a function, not " + typeof e2);
          t2.prototype = Object.create(e2 && e2.prototype, { constructor: { value: t2, enumerable: false, writable: true, configurable: true } }), e2 && (Object.setPrototypeOf ? Object.setPrototypeOf(t2, e2) : t2.__proto__ = e2);
        }
        n.d(e, "a", function() {
          return f;
        });
        var u = n(9), c = navigator.maxTouchPoints, a = false;
        try {
          var s = Object.defineProperty({}, "passive", { get: function() {
            a = { passive: false };
          } });
          window.addEventListener("test", null, s);
        } catch (t2) {
        }
        var f = function(t2) {
          function e2() {
            var t3, n2, i2, u2;
            o(this, e2);
            for (var s2 = arguments.length, f2 = Array(s2), p = 0; p < s2; p++)
              f2[p] = arguments[p];
            return n2 = i2 = r(this, (t3 = e2.__proto__ || Object.getPrototypeOf(e2)).call.apply(t3, [this].concat(f2))), i2.onCreate = function() {
              i2.boxes = [], i2.addBox("nwse-resize"), i2.addBox("nesw-resize"), i2.addBox("nwse-resize"), i2.addBox("nesw-resize"), i2.positionBoxes();
            }, i2.onDestroy = function() {
              i2.setCursor("");
            }, i2.positionBoxes = function() {
              [{ left: "-6px", top: "-6px" }, { right: "-6px", top: "-6px" }, { right: "-6px", bottom: "-6px" }, { left: "-6px", bottom: "-6px" }].forEach(function(t4, e3) {
                Object.assign(i2.boxes[e3].style, t4);
              });
            }, i2.addBox = function(t4) {
              var e3 = document.createElement("div");
              e3.classList.add("ql-image-handle"), e3.style.cursor = t4, e3.addEventListener(c ? "touchstart" : "mousedown", i2.handleMousedown, false), i2.overlay.appendChild(e3), i2.boxes.push(e3);
            }, i2.handleMousedown = function(t4) {
              i2.dragBox = t4.target;
              var e3 = c ? t4.changedTouches[0] : t4;
              i2.dragStartX = e3.clientX, i2.preDragWidth = i2.img.width || i2.img.naturalWidth, i2.setCursor(i2.dragBox.style.cursor), document.addEventListener(c ? "touchmove" : "mousemove", i2.handleDrag, a), document.addEventListener(c ? "touchend" : "mouseup", i2.handleMouseup, false);
            }, i2.handleMouseup = function() {
              i2.setCursor(""), document.removeEventListener(c ? "touchmove" : "mousemove", i2.handleDrag), document.removeEventListener(c ? "touchend" : "mouseup", i2.handleMouseup);
            }, i2.handleDrag = function(t4) {
              if (i2.img) {
                var e3 = c ? t4.changedTouches[0] : t4, n3 = e3.clientX - i2.dragStartX;
                i2.dragBox === i2.boxes[0] || i2.dragBox === i2.boxes[3] ? i2.img.width = Math.round(i2.preDragWidth - n3) : i2.img.width = Math.round(i2.preDragWidth + n3), i2.requestUpdate(), t4.preventDefault();
              }
            }, i2.setCursor = function(t4) {
              [document.body, i2.img].forEach(function(e3) {
                e3.style.cursor = t4;
              });
            }, u2 = n2, r(i2, u2);
          }
          return i(e2, t2), e2;
        }(u.a);
      }, function(t, e, n) {
        "use strict";
        function o(t2, e2) {
          if (!(t2 instanceof e2))
            throw new TypeError("Cannot call a class as a function");
        }
        function r(t2, e2) {
          if (!t2)
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          return !e2 || "object" != typeof e2 && "function" != typeof e2 ? t2 : e2;
        }
        function i(t2, e2) {
          if ("function" != typeof e2 && null !== e2)
            throw new TypeError("Super expression must either be null or a function, not " + typeof e2);
          t2.prototype = Object.create(e2 && e2.prototype, { constructor: { value: t2, enumerable: false, writable: true, configurable: true } }), e2 && (Object.setPrototypeOf ? Object.setPrototypeOf(t2, e2) : t2.__proto__ = e2);
        }
        n.d(e, "a", function() {
          return c;
        });
        var u = n(9), c = function(t2) {
          function e2() {
            var t3, n2, i2, u2;
            o(this, e2);
            for (var c2 = arguments.length, a = Array(c2), s = 0; s < c2; s++)
              a[s] = arguments[s];
            return n2 = i2 = r(this, (t3 = e2.__proto__ || Object.getPrototypeOf(e2)).call.apply(t3, [this].concat(a))), i2.onCreate = function() {
              i2.toolbar = document.createElement("div"), i2.toolbar.classList.add("ql-image-toolbar"), i2.overlay.appendChild(i2.toolbar), i2._addToolbarButtons();
            }, i2.onDestroy = function() {
            }, i2.onUpdate = function() {
            }, i2._addToolbarButtons = function() {
              var t4 = document.createElement("span");
              t4.classList.add("triangle-up"), i2.toolbar.appendChild(t4);
              var e3 = document.createElement("span");
              e3.innerText = "删除", e3.addEventListener("click", function() {
                var t5 = new CustomEvent("keyup");
                t5.keyCode = 46, document.dispatchEvent(t5);
              }), i2.toolbar.appendChild(e3);
            }, u2 = n2, r(i2, u2);
          }
          return i(e2, t2), e2;
        }(u.a);
      }, function(t, e, n) {
        var o = n(17), r = n(20), i = n(64), u = n(102), c = r(function(t2) {
          return t2.push(void 0, i), o(u, void 0, t2);
        });
        t.exports = c;
      }, function(t, e, n) {
        "use strict";
        function o(t2, e2) {
          if (!(t2 instanceof e2))
            throw new TypeError("Cannot call a class as a function");
        }
        Object.defineProperty(e, "__esModule", { value: true });
        var r = n(38), i = n.n(r), u = n(34), c = n(35), a = n(37), s = n(36), f = { DisplaySize: c.a, Toolbar: a.a, Resize: s.a }, p = function t2(e2) {
          var n2 = this, r2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          o(this, t2), this.initializeModules = function() {
            n2.removeModules(), n2.modules = n2.moduleClasses.map(function(t3) {
              return new (f[t3] || t3)(n2);
            }), n2.modules.forEach(function(t3) {
              t3.onCreate();
            }), n2.onUpdate();
          }, this.onUpdate = function() {
            n2.repositionElements(), n2.modules.forEach(function(t3) {
              t3.onUpdate();
            });
          }, this.removeModules = function() {
            n2.modules.forEach(function(t3) {
              t3.onDestroy();
            }), n2.modules = [];
          }, this.handleClick = function(t3) {
            if (t3.target && t3.target.tagName && "IMG" === t3.target.tagName.toUpperCase()) {
              if (n2.img === t3.target)
                return;
              n2.img && n2.hide(), n2.show(t3.target);
            } else
              n2.img && n2.hide();
          }, this.show = function(t3) {
            n2.img = t3, n2.showOverlay(), n2.initializeModules();
          }, this.showOverlay = function() {
            n2.overlay && n2.hideOverlay(), n2.quill.setSelection(null), n2.setUserSelect("none"), document.addEventListener("keyup", n2.checkImage, true), n2.quill.root.addEventListener("input", n2.checkImage, true), n2.overlay = document.createElement("div"), n2.overlay.classList.add("ql-image-overlay"), n2.quill.root.parentNode.appendChild(n2.overlay), n2.repositionElements();
          }, this.hideOverlay = function() {
            n2.overlay && (n2.quill.root.parentNode.removeChild(n2.overlay), n2.overlay = void 0, document.removeEventListener("keyup", n2.checkImage), n2.quill.root.removeEventListener("input", n2.checkImage), n2.setUserSelect(""));
          }, this.repositionElements = function() {
            if (n2.overlay && n2.img) {
              var t3 = n2.quill.root.parentNode, e3 = n2.img.getBoundingClientRect(), o2 = t3.getBoundingClientRect();
              Object.assign(n2.overlay.style, { left: e3.left - o2.left - 1 + t3.scrollLeft + "px", top: e3.top - o2.top + t3.scrollTop + "px", width: e3.width + "px", height: e3.height + "px" });
            }
          }, this.hide = function() {
            n2.hideOverlay(), n2.removeModules(), n2.img = void 0;
          }, this.setUserSelect = function(t3) {
            ["userSelect", "mozUserSelect", "webkitUserSelect", "msUserSelect"].forEach(function(e3) {
              n2.quill.root.style[e3] = t3, document.documentElement.style[e3] = t3;
            });
          }, this.checkImage = function(t3) {
            n2.img && (46 != t3.keyCode && 8 != t3.keyCode || window.Quill.find(n2.img).deleteAt(0), n2.hide());
          }, this.quill = e2;
          var c2 = false;
          r2.modules && (c2 = r2.modules.slice()), this.options = i()({}, r2, u.a), false !== c2 && (this.options.modules = c2), document.execCommand("enableObjectResizing", false, "false"), this.quill.root.addEventListener("click", this.handleClick, false), this.quill.root.parentNode.style.position = this.quill.root.parentNode.style.position || "relative", this.moduleClasses = this.options.modules, this.modules = [];
        };
        e.default = p, window.Quill && window.Quill.register("modules/imageResize", p);
      }, function(t, e, n) {
        function o(t2) {
          var e2 = -1, n2 = null == t2 ? 0 : t2.length;
          for (this.clear(); ++e2 < n2; ) {
            var o2 = t2[e2];
            this.set(o2[0], o2[1]);
          }
        }
        var r = n(67), i = n(68), u = n(69), c = n(70), a = n(71);
        o.prototype.clear = r, o.prototype.delete = i, o.prototype.get = u, o.prototype.has = c, o.prototype.set = a, t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = -1, n2 = null == t2 ? 0 : t2.length;
          for (this.clear(); ++e2 < n2; ) {
            var o2 = t2[e2];
            this.set(o2[0], o2[1]);
          }
        }
        var r = n(81), i = n(82), u = n(83), c = n(84), a = n(85);
        o.prototype.clear = r, o.prototype.delete = i, o.prototype.get = u, o.prototype.has = c, o.prototype.set = a, t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = this.__data__ = new r(t2);
          this.size = e2.size;
        }
        var r = n(3), i = n(93), u = n(94), c = n(95), a = n(96), s = n(97);
        o.prototype.clear = i, o.prototype.delete = u, o.prototype.get = c, o.prototype.has = a, o.prototype.set = s, t.exports = o;
      }, function(t, e, n) {
        var o = n(1), r = o.Uint8Array;
        t.exports = r;
      }, function(t, e, n) {
        function o(t2, e2) {
          var n2 = u(t2), o2 = !n2 && i(t2), f2 = !n2 && !o2 && c(t2), l = !n2 && !o2 && !f2 && s(t2), d = n2 || o2 || f2 || l, h = d ? r(t2.length, String) : [], v = h.length;
          for (var y in t2)
            !e2 && !p.call(t2, y) || d && ("length" == y || f2 && ("offset" == y || "parent" == y) || l && ("buffer" == y || "byteLength" == y || "byteOffset" == y) || a(y, v)) || h.push(y);
          return h;
        }
        var r = n(54), i = n(28), u = n(29), c = n(30), a = n(24), s = n(32), f = Object.prototype, p = f.hasOwnProperty;
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2, n2) {
          var o2 = t2[e2];
          c.call(t2, e2) && i(o2, n2) && (void 0 !== n2 || e2 in t2) || r(t2, e2, n2);
        }
        var r = n(10), i = n(8), u = Object.prototype, c = u.hasOwnProperty;
        t.exports = o;
      }, function(t, e, n) {
        var o = n(0), r = Object.create, i = /* @__PURE__ */ function() {
          function t2() {
          }
          return function(e2) {
            if (!o(e2))
              return {};
            if (r)
              return r(e2);
            t2.prototype = e2;
            var n2 = new t2();
            return t2.prototype = void 0, n2;
          };
        }();
        t.exports = i;
      }, function(t, e, n) {
        var o = n(63), r = o();
        t.exports = r;
      }, function(t, e, n) {
        function o(t2) {
          return i(t2) && r(t2) == u;
        }
        var r = n(5), i = n(2), u = "[object Arguments]";
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          return !(!u(t2) || i(t2)) && (r(t2) ? h : s).test(c(t2));
        }
        var r = n(13), i = n(75), u = n(0), c = n(98), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, f = Function.prototype, p = Object.prototype, l = f.toString, d = p.hasOwnProperty, h = RegExp("^" + l.call(d).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          return u(t2) && i(t2.length) && !!c[r(t2)];
        }
        var r = n(5), i = n(31), u = n(2), c = {};
        c["[object Float32Array]"] = c["[object Float64Array]"] = c["[object Int8Array]"] = c["[object Int16Array]"] = c["[object Int32Array]"] = c["[object Uint8Array]"] = c["[object Uint8ClampedArray]"] = c["[object Uint16Array]"] = c["[object Uint32Array]"] = true, c["[object Arguments]"] = c["[object Array]"] = c["[object ArrayBuffer]"] = c["[object Boolean]"] = c["[object DataView]"] = c["[object Date]"] = c["[object Error]"] = c["[object Function]"] = c["[object Map]"] = c["[object Number]"] = c["[object Object]"] = c["[object RegExp]"] = c["[object Set]"] = c["[object String]"] = c["[object WeakMap]"] = false, t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          if (!r(t2))
            return u(t2);
          var e2 = i(t2), n2 = [];
          for (var o2 in t2)
            ("constructor" != o2 || !e2 && a.call(t2, o2)) && n2.push(o2);
          return n2;
        }
        var r = n(0), i = n(25), u = n(86), c = Object.prototype, a = c.hasOwnProperty;
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2, n2, o2, g, _, m) {
          var j = b(t2, n2), w = b(e2, n2), O = m.get(w);
          if (O)
            return void r(t2, n2, O);
          var E = _ ? _(j, w, n2 + "", t2, e2, m) : void 0, z = void 0 === E;
          if (z) {
            var C = f(w), P = !C && l(w), S = !C && !P && y(w);
            E = w, C || P || S ? f(j) ? E = j : p(j) ? E = c(j) : P ? (z = false, E = i(w, true)) : S ? (z = false, E = u(w, true)) : E = [] : v(w) || s(w) ? (E = j, s(j) ? E = x(j) : h(j) && !d(j) || (E = a(w))) : z = false;
          }
          z && (m.set(w, E), g(E, w, o2, _, m), m.delete(w)), r(t2, n2, E);
        }
        var r = n(18), i = n(57), u = n(58), c = n(59), a = n(72), s = n(28), f = n(29), p = n(100), l = n(30), d = n(13), h = n(0), v = n(101), y = n(32), b = n(26), x = n(104);
        t.exports = o;
      }, function(t, e, n) {
        var o = n(99), r = n(21), i = n(27), u = r ? function(t2, e2) {
          return r(t2, "toString", { configurable: true, enumerable: false, value: o(e2), writable: true });
        } : i;
        t.exports = u;
      }, function(t, e) {
        function n(t2, e2) {
          for (var n2 = -1, o = Array(t2); ++n2 < t2; )
            o[n2] = e2(n2);
          return o;
        }
        t.exports = n;
      }, function(t, e) {
        function n(t2) {
          return function(e2) {
            return t2(e2);
          };
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = new t2.constructor(t2.byteLength);
          return new r(e2).set(new r(t2)), e2;
        }
        var r = n(43);
        t.exports = o;
      }, function(t, e, n) {
        (function(t2) {
          function o(t3, e2) {
            if (e2)
              return t3.slice();
            var n2 = t3.length, o2 = s ? s(n2) : new t3.constructor(n2);
            return t3.copy(o2), o2;
          }
          var r = n(1), i = "object" == typeof e && e && !e.nodeType && e, u = i && "object" == typeof t2 && t2 && !t2.nodeType && t2, c = u && u.exports === i, a = c ? r.Buffer : void 0, s = a ? a.allocUnsafe : void 0;
          t2.exports = o;
        }).call(e, n(14)(t));
      }, function(t, e, n) {
        function o(t2, e2) {
          var n2 = e2 ? r(t2.buffer) : t2.buffer;
          return new t2.constructor(n2, t2.byteOffset, t2.length);
        }
        var r = n(56);
        t.exports = o;
      }, function(t, e) {
        function n(t2, e2) {
          var n2 = -1, o = t2.length;
          for (e2 || (e2 = Array(o)); ++n2 < o; )
            e2[n2] = t2[n2];
          return e2;
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2, e2, n2, o2) {
          var u = !n2;
          n2 || (n2 = {});
          for (var c = -1, a = e2.length; ++c < a; ) {
            var s = e2[c], f = o2 ? o2(n2[s], t2[s], s, n2, t2) : void 0;
            void 0 === f && (f = t2[s]), u ? i(n2, s, f) : r(n2, s, f);
          }
          return n2;
        }
        var r = n(45), i = n(10);
        t.exports = o;
      }, function(t, e, n) {
        var o = n(1), r = o["__core-js_shared__"];
        t.exports = r;
      }, function(t, e, n) {
        function o(t2) {
          return r(function(e2, n2) {
            var o2 = -1, r2 = n2.length, u = r2 > 1 ? n2[r2 - 1] : void 0, c = r2 > 2 ? n2[2] : void 0;
            for (u = t2.length > 3 && "function" == typeof u ? (r2--, u) : void 0, c && i(n2[0], n2[1], c) && (u = r2 < 3 ? void 0 : u, r2 = 1), e2 = Object(e2); ++o2 < r2; ) {
              var a = n2[o2];
              a && t2(e2, a, o2, u);
            }
            return e2;
          });
        }
        var r = n(20), i = n(73);
        t.exports = o;
      }, function(t, e) {
        function n(t2) {
          return function(e2, n2, o) {
            for (var r = -1, i = Object(e2), u = o(e2), c = u.length; c--; ) {
              var a = u[t2 ? c : ++r];
              if (false === n2(i[a], a, i))
                break;
            }
            return e2;
          };
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2, e2, n2, u, c, a) {
          return i(t2) && i(e2) && (a.set(e2, t2), r(t2, e2, void 0, o, a), a.delete(e2)), t2;
        }
        var r = n(19), i = n(0);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = u.call(t2, a), n2 = t2[a];
          try {
            t2[a] = void 0;
            var o2 = true;
          } catch (t3) {
          }
          var r2 = c.call(t2);
          return o2 && (e2 ? t2[a] = n2 : delete t2[a]), r2;
        }
        var r = n(16), i = Object.prototype, u = i.hasOwnProperty, c = i.toString, a = r ? r.toStringTag : void 0;
        t.exports = o;
      }, function(t, e) {
        function n(t2, e2) {
          return null == t2 ? void 0 : t2[e2];
        }
        t.exports = n;
      }, function(t, e, n) {
        function o() {
          this.__data__ = r ? r(null) : {}, this.size = 0;
        }
        var r = n(7);
        t.exports = o;
      }, function(t, e) {
        function n(t2) {
          var e2 = this.has(t2) && delete this.__data__[t2];
          return this.size -= e2 ? 1 : 0, e2;
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = this.__data__;
          if (r) {
            var n2 = e2[t2];
            return n2 === i ? void 0 : n2;
          }
          return c.call(e2, t2) ? e2[t2] : void 0;
        }
        var r = n(7), i = "__lodash_hash_undefined__", u = Object.prototype, c = u.hasOwnProperty;
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = this.__data__;
          return r ? void 0 !== e2[t2] : u.call(e2, t2);
        }
        var r = n(7), i = Object.prototype, u = i.hasOwnProperty;
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2) {
          var n2 = this.__data__;
          return this.size += this.has(t2) ? 0 : 1, n2[t2] = r && void 0 === e2 ? i : e2, this;
        }
        var r = n(7), i = "__lodash_hash_undefined__";
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          return "function" != typeof t2.constructor || u(t2) ? {} : r(i(t2));
        }
        var r = n(46), i = n(23), u = n(25);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2, n2) {
          if (!c(n2))
            return false;
          var o2 = typeof e2;
          return !!("number" == o2 ? i(n2) && u(e2, n2.length) : "string" == o2 && e2 in n2) && r(n2[e2], t2);
        }
        var r = n(8), i = n(12), u = n(24), c = n(0);
        t.exports = o;
      }, function(t, e) {
        function n(t2) {
          var e2 = typeof t2;
          return "string" == e2 || "number" == e2 || "symbol" == e2 || "boolean" == e2 ? "__proto__" !== t2 : null === t2;
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2) {
          return !!i && i in t2;
        }
        var r = n(61), i = function() {
          var t2 = /[^.]+$/.exec(r && r.keys && r.keys.IE_PROTO || "");
          return t2 ? "Symbol(src)_1." + t2 : "";
        }();
        t.exports = o;
      }, function(t, e) {
        function n() {
          this.__data__ = [], this.size = 0;
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = this.__data__, n2 = r(e2, t2);
          return !(n2 < 0) && (n2 == e2.length - 1 ? e2.pop() : u.call(e2, n2, 1), --this.size, true);
        }
        var r = n(4), i = Array.prototype, u = i.splice;
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = this.__data__, n2 = r(e2, t2);
          return n2 < 0 ? void 0 : e2[n2][1];
        }
        var r = n(4);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          return r(this.__data__, t2) > -1;
        }
        var r = n(4);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2) {
          var n2 = this.__data__, o2 = r(n2, t2);
          return o2 < 0 ? (++this.size, n2.push([t2, e2])) : n2[o2][1] = e2, this;
        }
        var r = n(4);
        t.exports = o;
      }, function(t, e, n) {
        function o() {
          this.size = 0, this.__data__ = { hash: new r(), map: new (u || i)(), string: new r() };
        }
        var r = n(40), i = n(3), u = n(15);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          var e2 = r(this, t2).delete(t2);
          return this.size -= e2 ? 1 : 0, e2;
        }
        var r = n(6);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          return r(this, t2).get(t2);
        }
        var r = n(6);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          return r(this, t2).has(t2);
        }
        var r = n(6);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2, e2) {
          var n2 = r(this, t2), o2 = n2.size;
          return n2.set(t2, e2), this.size += n2.size == o2 ? 0 : 1, this;
        }
        var r = n(6);
        t.exports = o;
      }, function(t, e) {
        function n(t2) {
          var e2 = [];
          if (null != t2)
            for (var n2 in Object(t2))
              e2.push(n2);
          return e2;
        }
        t.exports = n;
      }, function(t, e, n) {
        (function(t2) {
          var o = n(22), r = "object" == typeof e && e && !e.nodeType && e, i = r && "object" == typeof t2 && t2 && !t2.nodeType && t2, u = i && i.exports === r, c = u && o.process, a = function() {
            try {
              var t3 = i && i.require && i.require("util").types;
              return t3 || c && c.binding && c.binding("util");
            } catch (t4) {
            }
          }();
          t2.exports = a;
        }).call(e, n(14)(t));
      }, function(t, e) {
        function n(t2) {
          return r.call(t2);
        }
        var o = Object.prototype, r = o.toString;
        t.exports = n;
      }, function(t, e) {
        function n(t2, e2) {
          return function(n2) {
            return t2(e2(n2));
          };
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2, e2, n2) {
          return e2 = i(void 0 === e2 ? t2.length - 1 : e2, 0), function() {
            for (var o2 = arguments, u = -1, c = i(o2.length - e2, 0), a = Array(c); ++u < c; )
              a[u] = o2[e2 + u];
            u = -1;
            for (var s = Array(e2 + 1); ++u < e2; )
              s[u] = o2[u];
            return s[e2] = n2(a), r(t2, this, s);
          };
        }
        var r = n(17), i = Math.max;
        t.exports = o;
      }, function(t, e, n) {
        var o = n(53), r = n(92), i = r(o);
        t.exports = i;
      }, function(t, e) {
        function n(t2) {
          var e2 = 0, n2 = 0;
          return function() {
            var u = i(), c = r - (u - n2);
            if (n2 = u, c > 0) {
              if (++e2 >= o)
                return arguments[0];
            } else
              e2 = 0;
            return t2.apply(void 0, arguments);
          };
        }
        var o = 800, r = 16, i = Date.now;
        t.exports = n;
      }, function(t, e, n) {
        function o() {
          this.__data__ = new r(), this.size = 0;
        }
        var r = n(3);
        t.exports = o;
      }, function(t, e) {
        function n(t2) {
          var e2 = this.__data__, n2 = e2.delete(t2);
          return this.size = e2.size, n2;
        }
        t.exports = n;
      }, function(t, e) {
        function n(t2) {
          return this.__data__.get(t2);
        }
        t.exports = n;
      }, function(t, e) {
        function n(t2) {
          return this.__data__.has(t2);
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2, e2) {
          var n2 = this.__data__;
          if (n2 instanceof r) {
            var o2 = n2.__data__;
            if (!i || o2.length < c - 1)
              return o2.push([t2, e2]), this.size = ++n2.size, this;
            n2 = this.__data__ = new u(o2);
          }
          return n2.set(t2, e2), this.size = n2.size, this;
        }
        var r = n(3), i = n(15), u = n(41), c = 200;
        t.exports = o;
      }, function(t, e) {
        function n(t2) {
          if (null != t2) {
            try {
              return r.call(t2);
            } catch (t3) {
            }
            try {
              return t2 + "";
            } catch (t3) {
            }
          }
          return "";
        }
        var o = Function.prototype, r = o.toString;
        t.exports = n;
      }, function(t, e) {
        function n(t2) {
          return function() {
            return t2;
          };
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2) {
          return i(t2) && r(t2);
        }
        var r = n(12), i = n(2);
        t.exports = o;
      }, function(t, e, n) {
        function o(t2) {
          if (!u(t2) || r(t2) != c)
            return false;
          var e2 = i(t2);
          if (null === e2)
            return true;
          var n2 = p.call(e2, "constructor") && e2.constructor;
          return "function" == typeof n2 && n2 instanceof n2 && f.call(n2) == l;
        }
        var r = n(5), i = n(23), u = n(2), c = "[object Object]", a = Function.prototype, s = Object.prototype, f = a.toString, p = s.hasOwnProperty, l = f.call(Object);
        t.exports = o;
      }, function(t, e, n) {
        var o = n(19), r = n(62), i = r(function(t2, e2, n2, r2) {
          o(t2, e2, n2, r2);
        });
        t.exports = i;
      }, function(t, e) {
        function n() {
          return false;
        }
        t.exports = n;
      }, function(t, e, n) {
        function o(t2) {
          return r(t2, i(t2));
        }
        var r = n(60), i = n(33);
        t.exports = o;
      }, function(t, e) {
        var n;
        n = /* @__PURE__ */ function() {
          return this;
        }();
        try {
          n = n || Function("return this")() || (0, eval)("this");
        } catch (t2) {
          "object" == typeof window && (n = window);
        }
        t.exports = n;
      }]);
    });
  }
});
export default require_image_resize_min();
//# sourceMappingURL=quill-image-resize-mp.js.map
