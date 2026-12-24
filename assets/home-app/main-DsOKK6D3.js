function Iy(m) {
  return m && m.__esModule && Object.prototype.hasOwnProperty.call(m, "default") ? m.default : m;
}
var fo = { exports: {} }, yi = {};
var A_;
function Py() {
  if (A_) return yi;
  A_ = 1;
  var m = /* @__PURE__ */ Symbol.for("react.transitional.element"), u = /* @__PURE__ */ Symbol.for("react.fragment");
  function c(f, r, s) {
    var h = null;
    if (s !== void 0 && (h = "" + s), r.key !== void 0 && (h = "" + r.key), "key" in r) {
      s = {};
      for (var d in r)
        d !== "key" && (s[d] = r[d]);
    } else s = r;
    return r = s.ref, {
      $$typeof: m,
      type: f,
      key: h,
      ref: r !== void 0 ? r : null,
      props: s
    };
  }
  return yi.Fragment = u, yi.jsx = c, yi.jsxs = c, yi;
}
var M_;
function tp() {
  return M_ || (M_ = 1, fo.exports = Py()), fo.exports;
}
var Mt = tp(), co = { exports: {} }, pi = {}, ro = { exports: {} }, so = {};
var D_;
function ep() {
  return D_ || (D_ = 1, (function(m) {
    function u(X, K) {
      var W = X.length;
      X.push(K);
      t: for (; 0 < W; ) {
        var lt = W - 1 >>> 1, k = X[lt];
        if (0 < r(k, K))
          X[lt] = K, X[W] = k, W = lt;
        else break t;
      }
    }
    function c(X) {
      return X.length === 0 ? null : X[0];
    }
    function f(X) {
      if (X.length === 0) return null;
      var K = X[0], W = X.pop();
      if (W !== K) {
        X[0] = W;
        t: for (var lt = 0, k = X.length, Dt = k >>> 1; lt < Dt; ) {
          var yt = 2 * (lt + 1) - 1, se = X[yt], E = yt + 1, w = X[E];
          if (0 > r(se, W))
            E < k && 0 > r(w, se) ? (X[lt] = w, X[E] = W, lt = E) : (X[lt] = se, X[yt] = W, lt = yt);
          else if (E < k && 0 > r(w, W))
            X[lt] = w, X[E] = W, lt = E;
          else break t;
        }
      }
      return K;
    }
    function r(X, K) {
      var W = X.sortIndex - K.sortIndex;
      return W !== 0 ? W : X.id - K.id;
    }
    if (m.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var s = performance;
      m.unstable_now = function() {
        return s.now();
      };
    } else {
      var h = Date, d = h.now();
      m.unstable_now = function() {
        return h.now() - d;
      };
    }
    var g = [], y = [], v = 1, p = null, b = 3, M = !1, U = !1, S = !1, R = !1, j = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function Q(X) {
      for (var K = c(y); K !== null; ) {
        if (K.callback === null) f(y);
        else if (K.startTime <= X)
          f(y), K.sortIndex = K.expirationTime, u(g, K);
        else break;
        K = c(y);
      }
    }
    function G(X) {
      if (S = !1, Q(X), !U)
        if (c(g) !== null)
          U = !0, F || (F = !0, ft());
        else {
          var K = c(y);
          K !== null && ut(G, K.startTime - X);
        }
    }
    var F = !1, H = -1, V = 5, Z = -1;
    function et() {
      return R ? !0 : !(m.unstable_now() - Z < V);
    }
    function rt() {
      if (R = !1, F) {
        var X = m.unstable_now();
        Z = X;
        var K = !0;
        try {
          t: {
            U = !1, S && (S = !1, q(H), H = -1), M = !0;
            var W = b;
            try {
              e: {
                for (Q(X), p = c(g); p !== null && !(p.expirationTime > X && et()); ) {
                  var lt = p.callback;
                  if (typeof lt == "function") {
                    p.callback = null, b = p.priorityLevel;
                    var k = lt(
                      p.expirationTime <= X
                    );
                    if (X = m.unstable_now(), typeof k == "function") {
                      p.callback = k, Q(X), K = !0;
                      break e;
                    }
                    p === c(g) && f(g), Q(X);
                  } else f(g);
                  p = c(g);
                }
                if (p !== null) K = !0;
                else {
                  var Dt = c(y);
                  Dt !== null && ut(
                    G,
                    Dt.startTime - X
                  ), K = !1;
                }
              }
              break t;
            } finally {
              p = null, b = W, M = !1;
            }
            K = void 0;
          }
        } finally {
          K ? ft() : F = !1;
        }
      }
    }
    var ft;
    if (typeof L == "function")
      ft = function() {
        L(rt);
      };
    else if (typeof MessageChannel < "u") {
      var ot = new MessageChannel(), vt = ot.port2;
      ot.port1.onmessage = rt, ft = function() {
        vt.postMessage(null);
      };
    } else
      ft = function() {
        j(rt, 0);
      };
    function ut(X, K) {
      H = j(function() {
        X(m.unstable_now());
      }, K);
    }
    m.unstable_IdlePriority = 5, m.unstable_ImmediatePriority = 1, m.unstable_LowPriority = 4, m.unstable_NormalPriority = 3, m.unstable_Profiling = null, m.unstable_UserBlockingPriority = 2, m.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, m.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < X ? Math.floor(1e3 / X) : 5;
    }, m.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, m.unstable_next = function(X) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var K = 3;
          break;
        default:
          K = b;
      }
      var W = b;
      b = K;
      try {
        return X();
      } finally {
        b = W;
      }
    }, m.unstable_requestPaint = function() {
      R = !0;
    }, m.unstable_runWithPriority = function(X, K) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var W = b;
      b = X;
      try {
        return K();
      } finally {
        b = W;
      }
    }, m.unstable_scheduleCallback = function(X, K, W) {
      var lt = m.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? lt + W : lt) : W = lt, X) {
        case 1:
          var k = -1;
          break;
        case 2:
          k = 250;
          break;
        case 5:
          k = 1073741823;
          break;
        case 4:
          k = 1e4;
          break;
        default:
          k = 5e3;
      }
      return k = W + k, X = {
        id: v++,
        callback: K,
        priorityLevel: X,
        startTime: W,
        expirationTime: k,
        sortIndex: -1
      }, W > lt ? (X.sortIndex = W, u(y, X), c(g) === null && X === c(y) && (S ? (q(H), H = -1) : S = !0, ut(G, W - lt))) : (X.sortIndex = k, u(g, X), U || M || (U = !0, F || (F = !0, ft()))), X;
    }, m.unstable_shouldYield = et, m.unstable_wrapCallback = function(X) {
      var K = b;
      return function() {
        var W = b;
        b = K;
        try {
          return X.apply(this, arguments);
        } finally {
          b = W;
        }
      };
    };
  })(so)), so;
}
var N_;
function lp() {
  return N_ || (N_ = 1, ro.exports = ep()), ro.exports;
}
var oo = { exports: {} }, st = {};
var C_;
function np() {
  if (C_) return st;
  C_ = 1;
  var m = /* @__PURE__ */ Symbol.for("react.transitional.element"), u = /* @__PURE__ */ Symbol.for("react.portal"), c = /* @__PURE__ */ Symbol.for("react.fragment"), f = /* @__PURE__ */ Symbol.for("react.strict_mode"), r = /* @__PURE__ */ Symbol.for("react.profiler"), s = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), d = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), b = /* @__PURE__ */ Symbol.for("react.view_transition"), M = Symbol.iterator;
  function U(E) {
    return E === null || typeof E != "object" ? null : (E = M && E[M] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var S = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, R = Object.assign, j = {};
  function q(E, w, nt) {
    this.props = E, this.context = w, this.refs = j, this.updater = nt || S;
  }
  q.prototype.isReactComponent = {}, q.prototype.setState = function(E, w) {
    if (typeof E != "object" && typeof E != "function" && E != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, E, w, "setState");
  }, q.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function L() {
  }
  L.prototype = q.prototype;
  function Q(E, w, nt) {
    this.props = E, this.context = w, this.refs = j, this.updater = nt || S;
  }
  var G = Q.prototype = new L();
  G.constructor = Q, R(G, q.prototype), G.isPureReactComponent = !0;
  var F = Array.isArray;
  function H() {
  }
  var V = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function et(E, w, nt) {
    var tt = nt.ref;
    return {
      $$typeof: m,
      type: E,
      key: w,
      ref: tt !== void 0 ? tt : null,
      props: nt
    };
  }
  function rt(E, w) {
    return et(E.type, w, E.props);
  }
  function ft(E) {
    return typeof E == "object" && E !== null && E.$$typeof === m;
  }
  function ot(E) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(nt) {
      return w[nt];
    });
  }
  var vt = /\/+/g;
  function ut(E, w) {
    return typeof E == "object" && E !== null && E.key != null ? ot("" + E.key) : w.toString(36);
  }
  function X(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (typeof E.status == "string" ? E.then(H, H) : (E.status = "pending", E.then(
          function(w) {
            E.status === "pending" && (E.status = "fulfilled", E.value = w);
          },
          function(w) {
            E.status === "pending" && (E.status = "rejected", E.reason = w);
          }
        )), E.status) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function K(E, w, nt, tt, mt) {
    var Et = typeof E;
    (Et === "undefined" || Et === "boolean") && (E = null);
    var Ot = !1;
    if (E === null) Ot = !0;
    else
      switch (Et) {
        case "bigint":
        case "string":
        case "number":
          Ot = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case m:
            case u:
              Ot = !0;
              break;
            case v:
              return Ot = E._init, K(
                Ot(E._payload),
                w,
                nt,
                tt,
                mt
              );
          }
      }
    if (Ot)
      return mt = mt(E), Ot = tt === "" ? "." + ut(E, 0) : tt, F(mt) ? (nt = "", Ot != null && (nt = Ot.replace(vt, "$&/") + "/"), K(mt, w, nt, "", function(_l) {
        return _l;
      })) : mt != null && (ft(mt) && (mt = rt(
        mt,
        nt + (mt.key == null || E && E.key === mt.key ? "" : ("" + mt.key).replace(
          vt,
          "$&/"
        ) + "/") + Ot
      )), w.push(mt)), 1;
    Ot = 0;
    var P = tt === "" ? "." : tt + ":";
    if (F(E))
      for (var ct = 0; ct < E.length; ct++)
        tt = E[ct], Et = P + ut(tt, ct), Ot += K(
          tt,
          w,
          nt,
          Et,
          mt
        );
    else if (ct = U(E), typeof ct == "function")
      for (E = ct.call(E), ct = 0; !(tt = E.next()).done; )
        tt = tt.value, Et = P + ut(tt, ct++), Ot += K(
          tt,
          w,
          nt,
          Et,
          mt
        );
    else if (Et === "object") {
      if (typeof E.then == "function")
        return K(
          X(E),
          w,
          nt,
          tt,
          mt
        );
      throw w = String(E), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ot;
  }
  function W(E, w, nt) {
    if (E == null) return E;
    var tt = [], mt = 0;
    return K(E, tt, "", "", function(Et) {
      return w.call(nt, Et, mt++);
    }), tt;
  }
  function lt(E) {
    if (E._status === -1) {
      var w = E._result, nt = w();
      nt.then(
        function(tt) {
          (E._status === 0 || E._status === -1) && (E._status = 1, E._result = tt, nt.status === void 0 && (nt.status = "fulfilled", nt.value = tt));
        },
        function(tt) {
          (E._status === 0 || E._status === -1) && (E._status = 2, E._result = tt, nt.status === void 0 && (nt.status = "rejected", nt.reason = tt));
        }
      ), E._status === -1 && (E._status = 0, E._result = nt);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var k = typeof reportError == "function" ? reportError : function(E) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof E == "object" && E !== null && typeof E.message == "string" ? String(E.message) : String(E),
        error: E
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", E);
      return;
    }
    console.error(E);
  };
  function Dt(E) {
    var w = V.T, nt = {};
    nt.types = w !== null ? w.types : null, V.T = nt;
    try {
      var tt = E(), mt = V.S;
      mt !== null && mt(nt, tt), typeof tt == "object" && tt !== null && typeof tt.then == "function" && tt.then(H, k);
    } catch (Et) {
      k(Et);
    } finally {
      w !== null && nt.types !== null && (w.types = nt.types), V.T = w;
    }
  }
  function yt(E) {
    var w = V.T;
    if (w !== null) {
      var nt = w.types;
      nt === null ? w.types = [E] : nt.indexOf(E) === -1 && nt.push(E);
    } else Dt(yt.bind(null, E));
  }
  var se = {
    map: W,
    forEach: function(E, w, nt) {
      W(
        E,
        function() {
          w.apply(this, arguments);
        },
        nt
      );
    },
    count: function(E) {
      var w = 0;
      return W(E, function() {
        w++;
      }), w;
    },
    toArray: function(E) {
      return W(E, function(w) {
        return w;
      }) || [];
    },
    only: function(E) {
      if (!ft(E))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return E;
    }
  };
  return st.Activity = p, st.Children = se, st.Component = q, st.Fragment = c, st.Profiler = r, st.PureComponent = Q, st.StrictMode = f, st.Suspense = g, st.ViewTransition = b, st.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, st.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(E) {
      return V.H.useMemoCache(E);
    }
  }, st.addTransitionType = yt, st.cache = function(E) {
    return function() {
      return E.apply(null, arguments);
    };
  }, st.cacheSignal = function() {
    return null;
  }, st.cloneElement = function(E, w, nt) {
    if (E == null)
      throw Error(
        "The argument must be a React element, but you passed " + E + "."
      );
    var tt = R({}, E.props), mt = E.key;
    if (w != null)
      for (Et in w.key !== void 0 && (mt = "" + w.key), w)
        !Z.call(w, Et) || Et === "key" || Et === "__self" || Et === "__source" || Et === "ref" && w.ref === void 0 || (tt[Et] = w[Et]);
    var Et = arguments.length - 2;
    if (Et === 1) tt.children = nt;
    else if (1 < Et) {
      for (var Ot = Array(Et), P = 0; P < Et; P++)
        Ot[P] = arguments[P + 2];
      tt.children = Ot;
    }
    return et(E.type, mt, tt);
  }, st.createContext = function(E) {
    return E = {
      $$typeof: h,
      _currentValue: E,
      _currentValue2: E,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, E.Provider = E, E.Consumer = {
      $$typeof: s,
      _context: E
    }, E;
  }, st.createElement = function(E, w, nt) {
    var tt, mt = {}, Et = null;
    if (w != null)
      for (tt in w.key !== void 0 && (Et = "" + w.key), w)
        Z.call(w, tt) && tt !== "key" && tt !== "__self" && tt !== "__source" && (mt[tt] = w[tt]);
    var Ot = arguments.length - 2;
    if (Ot === 1) mt.children = nt;
    else if (1 < Ot) {
      for (var P = Array(Ot), ct = 0; ct < Ot; ct++)
        P[ct] = arguments[ct + 2];
      mt.children = P;
    }
    if (E && E.defaultProps)
      for (tt in Ot = E.defaultProps, Ot)
        mt[tt] === void 0 && (mt[tt] = Ot[tt]);
    return et(E, Et, mt);
  }, st.createRef = function() {
    return { current: null };
  }, st.forwardRef = function(E) {
    return { $$typeof: d, render: E };
  }, st.isValidElement = ft, st.lazy = function(E) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: E },
      _init: lt
    };
  }, st.memo = function(E, w) {
    return {
      $$typeof: y,
      type: E,
      compare: w === void 0 ? null : w
    };
  }, st.startTransition = Dt, st.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, st.use = function(E) {
    return V.H.use(E);
  }, st.useActionState = function(E, w, nt) {
    return V.H.useActionState(E, w, nt);
  }, st.useCallback = function(E, w) {
    return V.H.useCallback(E, w);
  }, st.useContext = function(E) {
    return V.H.useContext(E);
  }, st.useDebugValue = function() {
  }, st.useDeferredValue = function(E, w) {
    return V.H.useDeferredValue(E, w);
  }, st.useEffect = function(E, w) {
    return V.H.useEffect(E, w);
  }, st.useEffectEvent = function(E) {
    return V.H.useEffectEvent(E);
  }, st.useId = function() {
    return V.H.useId();
  }, st.useImperativeHandle = function(E, w, nt) {
    return V.H.useImperativeHandle(E, w, nt);
  }, st.useInsertionEffect = function(E, w) {
    return V.H.useInsertionEffect(E, w);
  }, st.useLayoutEffect = function(E, w) {
    return V.H.useLayoutEffect(E, w);
  }, st.useMemo = function(E, w) {
    return V.H.useMemo(E, w);
  }, st.useOptimistic = function(E, w) {
    return V.H.useOptimistic(E, w);
  }, st.useReducer = function(E, w, nt) {
    return V.H.useReducer(E, w, nt);
  }, st.useRef = function(E) {
    return V.H.useRef(E);
  }, st.useState = function(E) {
    return V.H.useState(E);
  }, st.useSyncExternalStore = function(E, w, nt) {
    return V.H.useSyncExternalStore(
      E,
      w,
      nt
    );
  }, st.useTransition = function() {
    return V.H.useTransition();
  }, st.version = "19.3.0", st;
}
var R_;
function Yo() {
  return R_ || (R_ = 1, oo.exports = np()), oo.exports;
}
var ho = { exports: {} }, ye = {};
var x_;
function ap() {
  if (x_) return ye;
  x_ = 1;
  var m = Yo();
  function u(v) {
    var p = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        p += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + v + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var f = {
    d: {
      f: c,
      r: function() {
        throw Error(u(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, r = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function d(v, p, b) {
    var M = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: M == null ? null : M === h ? h : "" + M,
      children: v,
      containerInfo: p,
      implementation: b
    };
  }
  var g = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(v, p) {
    if (v === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return ye.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, ye.browser = function(v) {
    return { $$typeof: s, _reason: v };
  }, ye.createPortal = function(v, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(u(299));
    return d(v, p, null, b);
  }, ye.flushSync = function(v) {
    var p = g.T, b = f.p;
    try {
      if (g.T = null, f.p = 2, v) return v();
    } finally {
      g.T = p, f.p = b, f.d.f();
    }
  }, ye.preconnect = function(v, p) {
    typeof v == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, f.d.C(v, p));
  }, ye.prefetchDNS = function(v) {
    typeof v == "string" && f.d.D(v);
  }, ye.preinit = function(v, p) {
    if (typeof v == "string" && p && typeof p.as == "string") {
      var b = p.as, M = y(b, p.crossOrigin), U = typeof p.integrity == "string" ? p.integrity : void 0, S = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? f.d.S(
        v,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: M,
          integrity: U,
          fetchPriority: S
        }
      ) : b === "script" && f.d.X(v, {
        crossOrigin: M,
        integrity: U,
        fetchPriority: S,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, ye.preinitModule = function(v, p) {
    if (typeof v == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var b = y(
            p.as,
            p.crossOrigin
          );
          f.d.M(v, {
            crossOrigin: b,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && f.d.M(v);
  }, ye.preload = function(v, p) {
    if (typeof v == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var b = p.as, M = y(b, p.crossOrigin);
      f.d.L(v, b, {
        crossOrigin: M,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, ye.preloadModule = function(v, p) {
    if (typeof v == "string")
      if (p) {
        var b = y(p.as, p.crossOrigin);
        f.d.m(v, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else f.d.m(v);
  }, ye.requestFormReset = function(v) {
    f.d.r(v);
  }, ye.unstable_batchedUpdates = function(v, p) {
    return v(p);
  }, ye.useFormState = function(v, p, b) {
    return g.H.useFormState(v, p, b);
  }, ye.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, ye.version = "19.3.0", ye;
}
var U_;
function up() {
  if (U_) return ho.exports;
  U_ = 1;
  function m() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (u) {
        console.error(u);
      }
  }
  return m(), ho.exports = ap(), ho.exports;
}
var H_;
function ip() {
  if (H_) return pi;
  H_ = 1;
  var m = lp(), u = Yo(), c = up();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function s(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function d(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function g(t) {
    if (s(t) !== t)
      throw Error(f(188));
  }
  function y(t) {
    var e = t.alternate;
    if (!e) {
      if (e = s(t), e === null) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ; ) {
      var a = l.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (n = a.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === l) return g(a), t;
          if (i === n) return g(a), e;
          i = i.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== n.return) l = a, n = i;
      else {
        for (var o = !1, _ = a.child; _; ) {
          if (_ === l) {
            o = !0, l = a, n = i;
            break;
          }
          if (_ === n) {
            o = !0, n = a, l = i;
            break;
          }
          _ = _.sibling;
        }
        if (!o) {
          for (_ = i.child; _; ) {
            if (_ === l) {
              o = !0, l = i, n = a;
              break;
            }
            if (_ === n) {
              o = !0, n = i, l = a;
              break;
            }
            _ = _.sibling;
          }
          if (!o) throw Error(f(189));
        }
      }
      if (l.alternate !== n) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
  }
  function v(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = v(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function p(t, e, l, n, a, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, a, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && p(
        t.child,
        e,
        l,
        n,
        a,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function b(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function M(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function U(t) {
    var e = [null, null], l = b(t);
    return l === null || S(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function S(t, e, l, n) {
    for (; l !== null; ) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && S(
        t,
        e,
        l.child,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var j = null, q = null;
  function L(t, e, l) {
    return t === l ? !0 : t === e ? (j = t, !0) : !1;
  }
  function Q(t, e, l) {
    return t === l ? (q = t, !1) : t === e ? (q !== null && (j = t), !0) : !1;
  }
  function G(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function F(t, e, l) {
    for (var n = 0, a = t; a; a = l(a)) n++;
    a = 0;
    for (var i = e; i; i = l(i)) a++;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; n--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var H = Object.assign, V = /* @__PURE__ */ Symbol.for("react.element"), Z = /* @__PURE__ */ Symbol.for("react.transitional.element"), et = /* @__PURE__ */ Symbol.for("react.portal"), rt = /* @__PURE__ */ Symbol.for("react.fragment"), ft = /* @__PURE__ */ Symbol.for("react.strict_mode"), ot = /* @__PURE__ */ Symbol.for("react.profiler"), vt = /* @__PURE__ */ Symbol.for("react.consumer"), ut = /* @__PURE__ */ Symbol.for("react.context"), X = /* @__PURE__ */ Symbol.for("react.forward_ref"), K = /* @__PURE__ */ Symbol.for("react.suspense"), W = /* @__PURE__ */ Symbol.for("react.suspense_list"), lt = /* @__PURE__ */ Symbol.for("react.memo"), k = /* @__PURE__ */ Symbol.for("react.lazy"), Dt = /* @__PURE__ */ Symbol.for("react.activity"), yt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), se = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), E = /* @__PURE__ */ Symbol.for("react.view_transition"), w = /* @__PURE__ */ Symbol.for("react.recoverable"), nt = Symbol.iterator;
  function tt(t) {
    return t === null || typeof t != "object" ? null : (t = nt && t[nt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var mt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Et(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === mt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case rt:
        return "Fragment";
      case ot:
        return "Profiler";
      case ft:
        return "StrictMode";
      case K:
        return "Suspense";
      case W:
        return "SuspenseList";
      case Dt:
        return "Activity";
      case E:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case et:
          return "Portal";
        case ut:
          return t.displayName || "Context";
        case vt:
          return (t._context.displayName || "Context") + ".Consumer";
        case X:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case lt:
          return e = t.displayName || null, e !== null ? e : Et(t.type) || "Memo";
        case k:
          e = t._payload, t = t._init;
          try {
            return Et(t(e));
          } catch {
          }
      }
    return null;
  }
  var Ot = Array.isArray, P = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ct = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _l = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Bi = [], Gl = -1;
  function bl(t) {
    return { current: t };
  }
  function oe(t) {
    0 > Gl || (t.current = Bi[Gl], Bi[Gl] = null, Gl--);
  }
  function Gt(t, e) {
    Gl++, Bi[Gl] = t.current, t.current = e;
  }
  var El = bl(null), Ou = bl(null), fn = bl(null), Yi = bl(null);
  function qi(t, e) {
    switch (Gt(fn, e), Gt(Ou, t), Gt(El, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Bm(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Bm(e), t = Ym(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    oe(El), Gt(El, t);
  }
  function Ea() {
    oe(El), oe(Ou), oe(fn);
  }
  function Mc(t) {
    var e = t.memoizedState;
    e !== null && (su._currentValue = e.memoizedState, Gt(Yi, t)), e = El.current;
    var l = Ym(e, t.type);
    e !== l && (Gt(Ou, t), Gt(El, l));
  }
  function wi(t) {
    Ou.current === t && (oe(El), oe(Ou)), Yi.current === t && (oe(Yi), su._currentValue = _l);
  }
  var Dc, lh;
  function cn(t) {
    if (Dc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Dc = e && e[1] || "", lh = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Dc + t + lh;
  }
  var Nc = !1;
  function Cc(t, e) {
    if (!t || Nc) return "";
    Nc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var Y = function() {
                throw Error();
              };
              if (Object.defineProperty(Y.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Y, []);
                } catch (J) {
                  var z = J;
                }
                Reflect.construct(t, [], Y);
              } else {
                try {
                  Y.call();
                } catch (J) {
                  z = J;
                }
                Y = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Y = !0, new t();
                } finally {
                  Y && (C !== void 0 ? Object.defineProperty(t.prototype, "props", C) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (J) {
                z = J;
              }
              (Y = t()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (J) {
            if (J && z && typeof J.stack == "string")
              return [J.stack, z.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = n.DetermineComponentFrameRoot(), o = i[0], _ = i[1];
      if (o && _) {
        var T = o.split(`
`), D = _.split(`
`);
        for (a = n = 0; n < T.length && !T[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; a < D.length && !D[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (n === T.length || a === D.length)
          for (n = T.length - 1, a = D.length - 1; 1 <= n && 0 <= a && T[n] !== D[a]; )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (T[n] !== D[a]) {
            if (n !== 1 || a !== 1)
              do
                if (n--, a--, 0 > a || T[n] !== D[a]) {
                  var x = `
` + T[n].replace(" at new ", " at ");
                  return t.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", t.displayName)), x;
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      Nc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? cn(l) : "";
  }
  function lg(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return cn(t.type);
      case 16:
        return cn("Lazy");
      case 13:
        return t.child !== e && e !== null ? cn("Suspense Fallback") : cn("Suspense");
      case 19:
        return cn("SuspenseList");
      case 0:
      case 15:
        return Cc(t.type, !1);
      case 11:
        return Cc(t.type.render, !1);
      case 1:
        return Cc(t.type, !0);
      case 31:
        return cn("Activity");
      case 30:
        return cn("ViewTransition");
      default:
        return "";
    }
  }
  function nh(t) {
    try {
      var e = "", l = null;
      do
        e += lg(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Rc = Object.prototype.hasOwnProperty, xc = m.unstable_scheduleCallback, Uc = m.unstable_cancelCallback, ng = m.unstable_shouldYield, ag = m.unstable_requestPaint, Ge = m.unstable_now, ug = m.unstable_getCurrentPriorityLevel, ah = m.unstable_ImmediatePriority, uh = m.unstable_UserBlockingPriority, Gi = m.unstable_NormalPriority, ig = m.unstable_LowPriority, ih = m.unstable_IdlePriority, fg = m.log, cg = m.unstable_setDisableYieldValue, zu = null, je = null;
  function rn(t) {
    if (typeof fg == "function" && cg(t), je && typeof je.setStrictMode == "function")
      try {
        je.setStrictMode(zu, t);
      } catch {
      }
  }
  var Xe = Math.clz32 ? Math.clz32 : og, rg = Math.log, sg = Math.LN2;
  function og(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (rg(t) / sg | 0) | 0;
  }
  var ji = 256, Xi = 262144, Vi = 4194304;
  function Zn(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Li(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0, i = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var _ = n & 134217727;
    return _ !== 0 ? (n = _ & ~i, n !== 0 ? a = Zn(n) : (o &= _, o !== 0 ? a = Zn(o) : l || (l = _ & ~t, l !== 0 && (a = Zn(l))))) : (_ = n & ~i, _ !== 0 ? a = Zn(_) : o !== 0 ? a = Zn(o) : l || (l = n & ~t, l !== 0 && (a = Zn(l)))), a === 0 ? 0 : e !== 0 && e !== a && (e & i) === 0 && (i = a & -a, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : a;
  }
  function Au(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function fh(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - Xe(l), a = 1 << n;
        e |= t[n], l &= ~a;
      }
    return e;
  }
  function hg(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ch() {
    var t = Vi;
    return Vi <<= 1, (Vi & 62914560) === 0 && (Vi = 4194304), t;
  }
  function Hc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Mu(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function dg(t, e, l, n, a, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var _ = t.entanglements, T = t.expirationTimes, D = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var x = 31 - Xe(l), Y = 1 << x;
      _[x] = 0, T[x] = -1;
      var z = D[x];
      if (z !== null)
        for (D[x] = null, x = 0; x < z.length; x++) {
          var C = z[x];
          C !== null && (C.lane &= -536870913);
        }
      l &= ~Y;
    }
    n !== 0 && rh(t, n, 0), i !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function rh(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - Xe(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function sh(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - Xe(l), a = 1 << n;
      a & e | t[n] & e && (t[n] |= e), l &= ~a;
    }
  }
  function oh(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Bc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Bc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Yc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function hh() {
    var t = ct.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : p_(t.type));
  }
  function dh(t, e) {
    var l = ct.p;
    try {
      return ct.p = t, e();
    } finally {
      ct.p = l;
    }
  }
  var jl = Math.random().toString(36).slice(2), he = "__reactFiber$" + jl, Me = "__reactProps$" + jl, Oa = "__reactContainer$" + jl, mh = "__reactEvents$" + jl, mg = "__reactListeners$" + jl, _g = "__reactHandles$" + jl, _h = "__reactResources$" + jl, Du = "__reactMarker$" + jl, Qi = "__reactLoad$" + jl;
  function Zi(t) {
    delete t[he], delete t[Me], delete t[mg], delete t[_g];
  }
  function Kn(t) {
    var e;
    if (e = t[he]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Oa] || l[he]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Pm(t); t !== null; ) {
            if (l = t[he]) return l;
            t = Pm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function za(t) {
    if (t = t[he] || t[Oa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Nu(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Aa(t) {
    var e = t[_h];
    return e || (e = t[_h] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ue(t) {
    t[Du] = !0;
  }
  function vh(t) {
    t[Qi] = void 0;
  }
  var gh = /* @__PURE__ */ new Set(), yh = {};
  function Jn(t, e) {
    Ma(t, e), Ma(t + "Capture", e);
  }
  function Ma(t, e) {
    for (yh[t] = e, t = 0; t < e.length; t++)
      gh.add(e[t]);
  }
  var vg = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ph = {}, Th = {};
  function gg(t) {
    return Rc.call(Th, t) ? !0 : Rc.call(ph, t) ? !1 : vg.test(t) ? Th[t] = !0 : (ph[t] = !0, !1);
  }
  var Nt = !1;
  function Sh() {
    var t = Nt;
    return Nt = !1, t;
  }
  function Ki(t, e, l) {
    if (gg(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Ji(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function Xl(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, n);
    }
  }
  function Ve(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function bh(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function yg(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, i = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(o) {
          l = "" + o, i.call(this, o);
        }
      }), Object.defineProperty(t, e, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(o) {
          l = "" + o;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function qc(t) {
    if (!t._valueTracker) {
      var e = bh(t) ? "checked" : "value";
      t._valueTracker = yg(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Eh(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = bh(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var pg = /[\n"\\]/g;
  function nl(t) {
    return t.replace(
      pg,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function wc(t, e, l, n, a, i, o, _) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ve(e)) : t.value !== "" + Ve(e) && (t.value = "" + Ve(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Gc(t, Ve(t.value)) : Gc(t, Ve(e)) : l != null ? Gc(t, Ve(l)) : n != null && t.removeAttribute("value"), a == null && i != null && (t.defaultChecked = !!i), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? t.name = "" + Ve(_) : t.removeAttribute("name");
  }
  function Oh(t, e, l, n, a, i, o, _) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        qc(t);
        return;
      }
      l = l != null ? "" + Ve(l) : "", e = e != null ? "" + Ve(e) : l, _ || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? a, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = _ ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), qc(t);
  }
  function Gc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Da(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var a = 0; a < l.length; a++)
        e["$" + l[a]] = !0;
      for (l = 0; l < t.length; l++)
        a = e.hasOwnProperty("$" + t[l].value), t[l].selected !== a && (t[l].selected = a), a && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ve(l), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === l) {
          t[a].selected = !0, n && (t[a].defaultSelected = !0);
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function zh(t, e, l) {
    if (e != null && (e = "" + Ve(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ve(l) : "";
  }
  function Ah(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(f(92));
        if (Ot(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = Ve(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), qc(t);
  }
  function Na(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Tg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Mh(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Tg.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Dh(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Nt = !0);
      for (var a in e)
        n = e[a], e.hasOwnProperty(a) && l[a] !== n && (Mh(t, a, n), Nt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Mh(t, i, e[i]);
  }
  function jc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Sg = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), bg = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Fi(t) {
    return bg.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Ol() {
  }
  var Xc = null;
  function Vc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ca = null, Ra = null;
  function Nh(t) {
    var e = za(t);
    if (e && (t = e.stateNode)) {
      var l = t[Me] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (wc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + nl(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var a = n[Me] || null;
                if (!a) throw Error(f(90));
                wc(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              n = l[e], n.form === t.form && Eh(n);
          }
          break t;
        case "textarea":
          zh(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Da(t, !!l.multiple, e, !1);
      }
    }
  }
  var Lc = !1;
  function Ch(t, e, l) {
    if (Lc) return t(e, l);
    Lc = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (Lc = !1, (Ca !== null || Ra !== null) && (kf(), Ca && (e = Ca, t = Ra, Ra = Ca = null, Nh(e), t)))
        for (e = 0; e < t.length; e++) Nh(t[e]);
    }
  }
  function Cu(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[Me] || null;
    if (n === null) return null;
    l = n[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        f(231, e, typeof l)
      );
    return l;
  }
  var Vl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Qc = !1;
  if (Vl)
    try {
      var Ru = {};
      Object.defineProperty(Ru, "passive", {
        get: function() {
          Qc = !0;
        }
      }), window.addEventListener("test", Ru, Ru), window.removeEventListener("test", Ru, Ru);
    } catch {
      Qc = !1;
    }
  var sn = null, Zc = null, ki = null;
  function Rh() {
    if (ki) return ki;
    var t, e = Zc, l = e.length, n, a = "value" in sn ? sn.value : sn.textContent, i = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++) ;
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === a[i - n]; n++) ;
    return ki = a.slice(t, 1 < n ? 1 - n : void 0);
  }
  function Wi(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function $i() {
    return !0;
  }
  function xh() {
    return !1;
  }
  function Ee(t) {
    function e(l, n, a, i, o) {
      this._reactName = l, this._targetInst = a, this.type = n, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var _ in t)
        t.hasOwnProperty(_) && (l = t[_], this[_] = l ? l(i) : i[_]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? $i : xh, this.isPropagationStopped = xh, this;
    }
    return H(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = $i);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = $i);
      },
      persist: function() {
      },
      isPersistent: $i
    }), e;
  }
  var on = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ii = Ee(on), xu = H({}, on, { view: 0, detail: 0 }), Eg = Ee(xu), Kc, Jc, Uu, Pi = H({}, xu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: kc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Uu && (Uu && t.type === "mousemove" ? (Kc = t.screenX - Uu.screenX, Jc = t.screenY - Uu.screenY) : Jc = Kc = 0, Uu = t), Kc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Jc;
    }
  }), Uh = Ee(Pi), Og = H({}, Pi, { dataTransfer: 0 }), zg = Ee(Og), Ag = H({}, xu, { relatedTarget: 0 }), Fc = Ee(Ag), Mg = H({}, on, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Dg = Ee(Mg), Ng = H({}, on, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Cg = Ee(Ng), Rg = H({}, on, { data: 0 }), Hh = Ee(Rg), xg = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Ug = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Hg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Bg(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Hg[t]) ? !!e[t] : !1;
  }
  function kc() {
    return Bg;
  }
  var Yg = H({}, xu, {
    key: function(t) {
      if (t.key) {
        var e = xg[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Wi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Ug[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: kc,
    charCode: function(t) {
      return t.type === "keypress" ? Wi(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Wi(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), qg = Ee(Yg), wg = H({}, Pi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Bh = Ee(wg), Gg = H({}, on, { submitter: 0 }), jg = Ee(Gg), Xg = H({}, xu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: kc
  }), Vg = Ee(Xg), Lg = H({}, on, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Qg = Ee(Lg), Zg = H({}, Pi, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Kg = Ee(Zg), Jg = H({}, on, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Fg = Ee(Jg), kg = [9, 13, 27, 32], Wc = Vl && "CompositionEvent" in window, Hu = null;
  Vl && "documentMode" in document && (Hu = document.documentMode);
  var Wg = Vl && "TextEvent" in window && !Hu, Yh = Vl && (!Wc || Hu && 8 < Hu && 11 >= Hu), qh = " ", wh = !1;
  function Gh(t, e) {
    switch (t) {
      case "keyup":
        return kg.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function jh(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var xa = !1;
  function $g(t, e) {
    switch (t) {
      case "compositionend":
        return jh(e);
      case "keypress":
        return e.which !== 32 ? null : (wh = !0, qh);
      case "textInput":
        return t = e.data, t === qh && wh ? null : t;
      default:
        return null;
    }
  }
  function Ig(t, e) {
    if (xa)
      return t === "compositionend" || !Wc && Gh(t, e) ? (t = Rh(), ki = Zc = sn = null, xa = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Yh && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Pg = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Xh(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Pg[t.type] : e === "textarea";
  }
  function Vh(t, e, l, n) {
    Ca ? Ra ? Ra.push(n) : Ra = [n] : Ca = n, e = ec(e, "onChange"), 0 < e.length && (l = new Ii(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var Bu = null, Yu = null;
  function t1(t) {
    Nm(t, 0);
  }
  function tf(t) {
    var e = Nu(t);
    if (Eh(e)) return t;
  }
  function Lh(t, e) {
    if (t === "change") return e;
  }
  var Qh = !1;
  if (Vl) {
    var $c;
    if (Vl) {
      var Ic = "oninput" in document;
      if (!Ic) {
        var Zh = document.createElement("div");
        Zh.setAttribute("oninput", "return;"), Ic = typeof Zh.oninput == "function";
      }
      $c = Ic;
    } else $c = !1;
    Qh = $c && (!document.documentMode || 9 < document.documentMode);
  }
  function Kh() {
    Bu && (Bu.detachEvent("onpropertychange", Jh), Yu = Bu = null);
  }
  function Jh(t) {
    if (t.propertyName === "value" && tf(Yu)) {
      var e = [];
      Vh(
        e,
        Yu,
        t,
        Vc(t)
      ), Ch(t1, e);
    }
  }
  function e1(t, e, l) {
    t === "focusin" ? (Kh(), Bu = e, Yu = l, Bu.attachEvent("onpropertychange", Jh)) : t === "focusout" && Kh();
  }
  function l1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return tf(Yu);
  }
  function n1(t, e) {
    if (t === "click") return tf(e);
  }
  function a1(t, e) {
    if (t === "input" || t === "change")
      return tf(e);
  }
  function u1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Le = typeof Object.is == "function" ? Object.is : u1;
  function qu(t, e) {
    if (Le(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!Rc.call(e, a) || !Le(t[a], e[a]))
        return !1;
    }
    return !0;
  }
  function Pc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Fh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function kh(t, e) {
    var l = Fh(t);
    t = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (n = t + l.textContent.length, t <= e && n >= e)
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Fh(l);
    }
  }
  function Wh(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Wh(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function $h(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Pc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Pc(t.document);
    }
    return e;
  }
  function tr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var i1 = Vl && "documentMode" in document && 11 >= document.documentMode, Ua = null, er = null, wu = null, lr = !1;
  function Ih(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    lr || Ua == null || Ua !== Pc(n) || (n = Ua, "selectionStart" in n && tr(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), wu && qu(wu, n) || (wu = n, n = ec(er, "onSelect"), 0 < n.length && (e = new Ii(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = Ua)));
  }
  function Fn(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Ha = {
    animationend: Fn("Animation", "AnimationEnd"),
    animationiteration: Fn("Animation", "AnimationIteration"),
    animationstart: Fn("Animation", "AnimationStart"),
    transitionrun: Fn("Transition", "TransitionRun"),
    transitionstart: Fn("Transition", "TransitionStart"),
    transitioncancel: Fn("Transition", "TransitionCancel"),
    transitionend: Fn("Transition", "TransitionEnd")
  }, nr = {}, Ph = {};
  Vl && (Ph = document.createElement("div").style, "AnimationEvent" in window || (delete Ha.animationend.animation, delete Ha.animationiteration.animation, delete Ha.animationstart.animation), "TransitionEvent" in window || delete Ha.transitionend.transition);
  function kn(t) {
    if (nr[t]) return nr[t];
    if (!Ha[t]) return t;
    var e = Ha[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Ph)
        return nr[t] = e[l];
    return t;
  }
  var t0 = kn("animationend"), e0 = kn("animationiteration"), l0 = kn("animationstart"), f1 = kn("transitionrun"), c1 = kn("transitionstart"), r1 = kn("transitioncancel"), n0 = kn("transitionend"), a0 = /* @__PURE__ */ new Map(), ar = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ar.push("scrollEnd");
  function vl(t, e) {
    a0.set(t, e), Jn(e, [t]);
  }
  var s1 = 0;
  function Ll(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Tl.identifierPrefix;
    var l = s1++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function u0(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = tu;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = t[l[n]];
        if (a != null) {
          if (a === "none") return "none";
          e = e == null ? a : e + (" " + a);
        }
      }
    return e ?? t.default;
  }
  function Ql(t, e) {
    return t = u0(t), e = u0(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var ef = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, al = [], Ba = 0, ur = 0;
  function lf() {
    for (var t = Ba, e = ur = Ba = 0; e < t; ) {
      var l = al[e];
      al[e++] = null;
      var n = al[e];
      al[e++] = null;
      var a = al[e];
      al[e++] = null;
      var i = al[e];
      if (al[e++] = null, n !== null && a !== null) {
        var o = n.pending;
        o === null ? a.next = a : (a.next = o.next, o.next = a), n.pending = a;
      }
      i !== 0 && i0(l, a, i);
    }
  }
  function nf(t, e, l, n) {
    al[Ba++] = t, al[Ba++] = e, al[Ba++] = l, al[Ba++] = n, ur |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function ir(t, e, l, n) {
    return nf(t, e, l, n), af(t);
  }
  function Wn(t, e) {
    return nf(t, null, null, e), af(t);
  }
  function i0(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var a = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (a = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, a && e !== null && (a = 31 - Xe(l), t = i.hiddenUpdates, n = t[a], n === null ? t[a] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function af(t) {
    if (50 < ii)
      throw ii = 0, Ff = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ya = {};
  function o1(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function De(t, e, l, n) {
    return new o1(t, e, l, n);
  }
  function fr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Zl(t, e) {
    var l = t.alternate;
    return l === null ? (l = De(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function f0(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function uf(t, e, l, n, a, i) {
    var o = 0;
    if (n = t, typeof n == "function") fr(n) && (o = 1);
    else if (typeof n == "string")
      o = Gy(
        t,
        l,
        El.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case Dt:
          return t = De(31, l, e, a), t.elementType = Dt, t.lanes = i, t;
        case rt:
          return $n(l.children, a, i, e);
        case ft:
          o = 8, a |= 24;
          break;
        case ot:
          return t = De(12, l, e, a | 2), t.elementType = ot, t.lanes = i, t;
        case K:
          return t = De(13, l, e, a), t.elementType = K, t.lanes = i, t;
        case W:
          return t = De(19, l, e, a), t.elementType = W, t.lanes = i, t;
        case yt:
        case E:
          return t = a | 32, t = De(30, l, e, t), t.elementType = E, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case ut:
                o = 10;
                break t;
              case vt:
                o = 9;
                break t;
              case X:
                o = 11;
                break t;
              case lt:
                o = 14;
                break t;
              case k:
                o = 16, n = null;
                break t;
            }
          o = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = De(o, l, e, a), e.elementType = t, e.type = n, e.lanes = i, e;
  }
  function $n(t, e, l, n) {
    return t = De(7, t, n, e), t.lanes = l, t;
  }
  function cr(t, e, l) {
    return t = De(6, t, null, e), t.lanes = l, t;
  }
  function c0(t) {
    var e = De(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function rr(t, e, l) {
    return e = De(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var r0 = /* @__PURE__ */ new WeakMap();
  function ul(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = r0.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: nh(e)
      }, r0.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: nh(e)
    };
  }
  var qa = [], wa = 0, ff = null, Gu = 0, il = [], fl = 0, hn = null, zl = 1, Al = "";
  function Kl(t, e) {
    qa[wa++] = Gu, qa[wa++] = ff, ff = t, Gu = e;
  }
  function s0(t, e, l) {
    il[fl++] = zl, il[fl++] = Al, il[fl++] = hn, hn = t;
    var n = zl;
    t = Al;
    var a = 32 - Xe(n) - 1;
    n &= ~(1 << a), l += 1;
    var i = 32 - Xe(e) + a;
    if (30 < i) {
      var o = a - a % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, a -= o, zl = 1 << 32 - Xe(e) + a | l << a | n, Al = i + t;
    } else
      zl = 1 << i | l << a | n, Al = t;
  }
  function cf(t) {
    t.return !== null && (Kl(t, 1), s0(t, 1, 0));
  }
  function sr(t) {
    for (; t === ff; )
      ff = qa[--wa], qa[wa] = null, Gu = qa[--wa], qa[wa] = null;
    for (; t === hn; )
      hn = il[--fl], il[fl] = null, Al = il[--fl], il[fl] = null, zl = il[--fl], il[fl] = null;
  }
  function o0(t, e) {
    il[fl++] = zl, il[fl++] = Al, il[fl++] = hn, zl = e.id, Al = e.overflow, hn = t;
  }
  var ie = null, jt = null, _t = !1, dn = null, cl = !1, or = Error(f(519));
  function mn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ju(ul(e, t)), or;
  }
  function h0(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[he] = t, e[Me] = n, l) {
      case "dialog":
        Tt("cancel", e), Tt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Tt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ci.length; l++)
          Tt(ci[l], e);
        break;
      case "source":
        Tt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Tt("error", e), Tt("load", e);
        break;
      case "details":
        Tt("toggle", e);
        break;
      case "input":
        Tt("invalid", e), Oh(
          e,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        Tt("invalid", e);
        break;
      case "textarea":
        Tt("invalid", e), Ah(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || Um(e.textContent, l) ? (n.popover != null && (Tt("beforetoggle", e), Tt("toggle", e)), n.onScroll != null && Tt("scroll", e), n.onScrollEnd != null && Tt("scrollend", e), n.onClick != null && (e.onclick = Ol), e = !0) : e = !1, e || mn(t, !0);
  }
  function rf(t) {
    for (ie = t.return; ie; )
      switch (ie.tag) {
        case 5:
        case 31:
        case 13:
          cl = !1;
          return;
        case 27:
        case 3:
          cl = !0;
          return;
        default:
          ie = ie.return;
      }
  }
  function Ga(t) {
    if (t !== ie) return !1;
    if (!_t) return rf(t), _t = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Xs(t.type, t.memoizedProps)), l = !l), l && jt && mn(t), rf(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      jt = Im(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      jt = Im(t);
    } else
      e === 27 ? (e = jt, Cn(t.type) ? (t = Ws, Ws = null, jt = t) : jt = e) : jt = ie ? sl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function In() {
    jt = ie = null, _t = !1;
  }
  function hr() {
    var t = dn;
    return t !== null && (Re === null ? Re = t : Re.push.apply(
      Re,
      t
    ), dn = null), t;
  }
  function ju(t) {
    dn === null ? dn = [t] : dn.push(t);
  }
  var dr = bl(null), Pn = null, Jl = null;
  function _n(t, e, l) {
    Gt(dr, e._currentValue), e._currentValue = l;
  }
  function Fl(t) {
    t._currentValue = dr.current, oe(dr);
  }
  function sf(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function mr(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var i = a.dependencies;
      if (i !== null) {
        var o = a.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var _ = i;
          i = a;
          for (var T = 0; T < e.length; T++)
            if (_.context === e[T]) {
              i.lanes |= l, _ = i.alternate, _ !== null && (_.lanes |= l), sf(
                i.return,
                l,
                t
              ), n || (o = null);
              break t;
            }
          i = _.next;
        }
      } else if (a.tag === 18) {
        if (o = a.return, o === null) throw Error(f(341));
        o.lanes |= l, i = o.alternate, i !== null && (i.lanes |= l), sf(o, l, t), o = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= l, o = a.alternate, o !== null && (o.lanes |= l), sf(
          a.return,
          l,
          t
        ), o = a.child, o = o !== null ? o.sibling : null) : o = a.child;
      if (o !== null) o.return = a;
      else
        for (o = a; o !== null; ) {
          if (o === t) {
            o = null;
            break;
          }
          if (a = o.sibling, a !== null) {
            a.return = o.return, o = a;
            break;
          }
          o = o.return;
        }
      a = o;
    }
  }
  function ta(t, e, l, n) {
    t = null;
    for (var a = e, i = !1; a !== null; ) {
      if (!i) {
        if ((a.flags & 524288) !== 0) i = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var o = a.alternate;
        if (o === null) throw Error(f(387));
        if (o = o.memoizedProps, o !== null) {
          var _ = a.type;
          Le(a.pendingProps.value, o.value) || (t !== null ? t.push(_) : t = [_]);
        }
      } else if (a === Yi.current) {
        if (o = a.alternate, o === null) throw Error(f(387));
        o.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(su) : t = [su]);
      }
      a = a.return;
    }
    return t !== null && mr(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function of(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Le(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ea(t) {
    Pn = t, Jl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function de(t) {
    return d0(Pn, t);
  }
  function hf(t, e) {
    return Pn === null && ea(t), d0(t, e);
  }
  function d0(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Jl === null) {
      if (t === null) throw Error(f(308));
      Jl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Jl = Jl.next = e;
    return l;
  }
  var h1 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, n) {
        t.push(n);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, d1 = m.unstable_scheduleCallback, m1 = m.unstable_NormalPriority, Pt = {
    $$typeof: ut,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function _r() {
    return {
      controller: new h1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Xu(t) {
    t.refCount--, t.refCount === 0 && d1(m1, function() {
      t.controller.abort();
    });
  }
  function m0(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var Vu = null;
  function _1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Lu = null, vr = 0, la = 0, ja = null;
  function v1(t, e) {
    if (Lu === null) {
      var l = Lu = [];
      vr = 0, la = xs(), ja = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return vr++, e.then(_0, _0), e;
  }
  function _0() {
    if (--vr === 0 && (Vu = null, Lu !== null)) {
      ja !== null && (ja.status = "fulfilled");
      var t = Lu;
      Lu = null, la = 0, ja = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function g1(t, e) {
    var l = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        l.push(a);
      }
    };
    return t.then(
      function() {
        n.status = "fulfilled", n.value = e;
        for (var a = 0; a < l.length; a++) (0, l[a])(e);
      },
      function(a) {
        for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)
          (0, l[a])(void 0);
      }
    ), n;
  }
  var v0 = P.S;
  P.S = function(t, e) {
    if (cm = Ge(), typeof e == "object" && e !== null && typeof e.then == "function" && v1(t, e), Vu !== null)
      for (var l = au; l !== null; )
        m0(l, Vu), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = au; n !== null; )
        m0(n, l), n = n.next;
      if (la !== 0) {
        n = Vu, n === null && (n = Vu = []);
        for (var a = 0; a < l.length; a++) {
          var i = l[a];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    v0 !== null && v0(t, e);
  };
  var na = bl(null);
  function gr() {
    var t = na.current;
    return t !== null ? t : Yt.pooledCache;
  }
  function df(t, e) {
    e === null ? Gt(na, na.current) : Gt(na, e.pool);
  }
  function g0() {
    var t = gr();
    return t === null ? null : { parent: Pt._currentValue, pool: t };
  }
  var Xa = Error(f(460)), yr = Error(f(474)), mf = Error(f(542)), _f = { then: function() {
  } };
  function y0(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function p0(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Ol, Ol), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, S0(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Ol, Ol);
        else {
          if (t = Yt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = e, t.status = "pending", t.then(
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "fulfilled", a.value = n;
              }
            },
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "rejected", a.reason = n;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, S0(t), t;
        }
        throw ua = e, Xa;
    }
  }
  function aa(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ua = l, Xa) : l;
    }
  }
  var ua = null;
  function T0() {
    if (ua === null) throw Error(f(459));
    var t = ua;
    return ua = null, t;
  }
  function S0(t) {
    if (t === Xa || t === mf)
      throw Error(f(483));
  }
  var Va = null, Qu = 0;
  function vf(t) {
    var e = Qu;
    return Qu += 1, Va === null && (Va = []), p0(Va, t, e);
  }
  function vn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function gf(t, e) {
    throw e.$$typeof === V ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function b0(t) {
    function e(A, O) {
      if (t) {
        var N = A.deletions;
        N === null ? (A.deletions = [O], A.flags |= 16) : N.push(O);
      }
    }
    function l(A, O) {
      if (!t) return null;
      for (; O !== null; )
        e(A, O), O = O.sibling;
      return null;
    }
    function n(A) {
      for (var O = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? O.set(A.index, A) : O.set(A.key, A), A = A.sibling;
      return O;
    }
    function a(A, O) {
      return A = Zl(A, O), A.index = 0, A.sibling = null, A;
    }
    function i(A, O, N) {
      return A.index = N, t ? (N = A.alternate, N !== null ? (N = N.index, N < O ? (A.flags |= 2, O) : N) : (A.flags |= 134217730, O)) : (A.flags |= 1048576, O);
    }
    function o(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function _(A, O, N, B) {
      return O === null || O.tag !== 6 ? (O = cr(N, A.mode, B), O.return = A, O) : (O = a(O, N), O.return = A, O);
    }
    function T(A, O, N, B) {
      var $ = N.type;
      return $ === rt ? (A = x(
        A,
        O,
        N.props.children,
        B,
        N.key
      ), vn(A, N), A) : O !== null && (O.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === k && aa($) === O.type) ? (O = a(O, N.props), vn(O, N), O.return = A, O) : (O = uf(
        N.type,
        N.key,
        N.props,
        null,
        A.mode,
        B
      ), vn(O, N), O.return = A, O);
    }
    function D(A, O, N, B) {
      return O === null || O.tag !== 4 || O.stateNode.containerInfo !== N.containerInfo || O.stateNode.implementation !== N.implementation ? (O = rr(N, A.mode, B), O.return = A, O) : (O = a(O, N.children || []), O.return = A, O);
    }
    function x(A, O, N, B, $) {
      return O === null || O.tag !== 7 ? (O = $n(
        N,
        A.mode,
        B,
        $
      ), O.return = A, O) : (O = a(O, N), O.return = A, O);
    }
    function Y(A, O, N) {
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return O = cr(
          "" + O,
          A.mode,
          N
        ), O.return = A, O;
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Z:
            return N = uf(
              O.type,
              O.key,
              O.props,
              null,
              A.mode,
              N
            ), vn(N, O), N.return = A, N;
          case et:
            return O = rr(
              O,
              A.mode,
              N
            ), O.return = A, O;
          case k:
            return O = aa(O), Y(A, O, N);
        }
        if (Ot(O) || tt(O))
          return O = $n(
            O,
            A.mode,
            N,
            null
          ), O.return = A, O;
        if (typeof O.then == "function")
          return Y(A, vf(O), N);
        if (O.$$typeof === ut)
          return Y(
            A,
            hf(A, O),
            N
          );
        gf(A, O);
      }
      return null;
    }
    function z(A, O, N, B) {
      var $ = O !== null ? O.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return $ !== null ? null : _(A, O, "" + N, B);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Z:
            return N.key === $ ? T(A, O, N, B) : null;
          case et:
            return N.key === $ ? D(A, O, N, B) : null;
          case k:
            return N = aa(N), z(A, O, N, B);
        }
        if (Ot(N) || tt(N))
          return $ !== null ? null : x(A, O, N, B, null);
        if (typeof N.then == "function")
          return z(
            A,
            O,
            vf(N),
            B
          );
        if (N.$$typeof === ut)
          return z(
            A,
            O,
            hf(A, N),
            B
          );
        gf(A, N);
      }
      return null;
    }
    function C(A, O, N, B, $) {
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return A = A.get(N) || null, _(O, A, "" + B, $);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case Z:
            return A = A.get(
              B.key === null ? N : B.key
            ) || null, T(O, A, B, $);
          case et:
            return A = A.get(
              B.key === null ? N : B.key
            ) || null, D(O, A, B, $);
          case k:
            return B = aa(B), C(
              A,
              O,
              N,
              B,
              $
            );
        }
        if (Ot(B) || tt(B))
          return A = A.get(N) || null, x(O, A, B, $, null);
        if (typeof B.then == "function")
          return C(
            A,
            O,
            N,
            vf(B),
            $
          );
        if (B.$$typeof === ut)
          return C(
            A,
            O,
            N,
            hf(O, B),
            $
          );
        gf(O, B);
      }
      return null;
    }
    function J(A, O, N, B) {
      for (var $ = null, bt = null, at = O, it = O = 0, le = null; at !== null && it < N.length; it++) {
        at.index > it ? (le = at, at = null) : le = at.sibling;
        var At = z(
          A,
          at,
          N[it],
          B
        );
        if (At === null) {
          at === null && (at = le);
          break;
        }
        t && at && At.alternate === null && e(A, at), O = i(At, O, it), bt === null ? $ = At : bt.sibling = At, bt = At, at = le;
      }
      if (it === N.length)
        return l(A, at), _t && Kl(A, it), $;
      if (at === null) {
        for (; it < N.length; it++)
          at = Y(A, N[it], B), at !== null && (O = i(
            at,
            O,
            it
          ), bt === null ? $ = at : bt.sibling = at, bt = at);
        return _t && Kl(A, it), $;
      }
      for (at = n(at); it < N.length; it++)
        le = C(
          at,
          A,
          it,
          N[it],
          B
        ), le !== null && (t && (At = le.alternate, At !== null && at.delete(At.key === null ? it : At.key)), O = i(
          le,
          O,
          it
        ), bt === null ? $ = le : bt.sibling = le, bt = le);
      return t && at.forEach(function(Bn) {
        return e(A, Bn);
      }), _t && Kl(A, it), $;
    }
    function I(A, O, N, B) {
      if (N == null) throw Error(f(151));
      for (var $ = null, bt = null, at = O, it = O = 0, le = null, At = N.next(); at !== null && !At.done; it++, At = N.next()) {
        at.index > it ? (le = at, at = null) : le = at.sibling;
        var Bn = z(A, at, At.value, B);
        if (Bn === null) {
          at === null && (at = le);
          break;
        }
        t && at && Bn.alternate === null && e(A, at), O = i(Bn, O, it), bt === null ? $ = Bn : bt.sibling = Bn, bt = Bn, at = le;
      }
      if (At.done)
        return l(A, at), _t && Kl(A, it), $;
      if (at === null) {
        for (; !At.done; it++, At = N.next())
          At = Y(A, At.value, B), At !== null && (O = i(At, O, it), bt === null ? $ = At : bt.sibling = At, bt = At);
        return _t && Kl(A, it), $;
      }
      for (at = n(at); !At.done; it++, At = N.next())
        At = C(at, A, it, At.value, B), At !== null && (t && (le = At.alternate, le !== null && at.delete(
          le.key === null ? it : le.key
        )), O = i(At, O, it), bt === null ? $ = At : bt.sibling = At, bt = At);
      return t && at.forEach(function($y) {
        return e(A, $y);
      }), _t && Kl(A, it), $;
    }
    function dt(A, O, N, B) {
      if (typeof N == "object" && N !== null && N.type === rt && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Z:
            t: {
              for (var $ = N.key; O !== null; ) {
                if (O.key === $) {
                  if ($ = N.type, $ === rt) {
                    if (O.tag === 7) {
                      l(
                        A,
                        O.sibling
                      ), B = a(
                        O,
                        N.props.children
                      ), vn(B, N), B.return = A, A = B;
                      break t;
                    }
                  } else if (O.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === k && aa($) === O.type) {
                    l(
                      A,
                      O.sibling
                    ), B = a(O, N.props), vn(B, N), B.return = A, A = B;
                    break t;
                  }
                  l(A, O);
                  break;
                } else e(A, O);
                O = O.sibling;
              }
              N.type === rt ? (B = $n(
                N.props.children,
                A.mode,
                B,
                N.key
              ), vn(B, N), B.return = A, A = B) : (B = uf(
                N.type,
                N.key,
                N.props,
                null,
                A.mode,
                B
              ), vn(B, N), B.return = A, A = B);
            }
            return o(A);
          case et:
            t: {
              for ($ = N.key; O !== null; ) {
                if (O.key === $)
                  if (O.tag === 4 && O.stateNode.containerInfo === N.containerInfo && O.stateNode.implementation === N.implementation) {
                    l(
                      A,
                      O.sibling
                    ), B = a(O, N.children || []), B.return = A, A = B;
                    break t;
                  } else {
                    l(A, O);
                    break;
                  }
                else e(A, O);
                O = O.sibling;
              }
              B = rr(N, A.mode, B), B.return = A, A = B;
            }
            return o(A);
          case k:
            return N = aa(N), dt(
              A,
              O,
              N,
              B
            );
        }
        if (Ot(N))
          return J(
            A,
            O,
            N,
            B
          );
        if (tt(N)) {
          if ($ = tt(N), typeof $ != "function") throw Error(f(150));
          return N = $.call(N), I(
            A,
            O,
            N,
            B
          );
        }
        if (typeof N.then == "function")
          return dt(
            A,
            O,
            vf(N),
            B
          );
        if (N.$$typeof === ut)
          return dt(
            A,
            O,
            hf(A, N),
            B
          );
        gf(A, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, O !== null && O.tag === 6 ? (l(A, O.sibling), B = a(O, N), B.return = A, A = B) : (l(A, O), B = cr(N, A.mode, B), B.return = A, A = B), o(A)) : l(A, O);
    }
    return function(A, O, N, B) {
      try {
        Qu = 0;
        var $ = dt(
          A,
          O,
          N,
          B
        );
        return Va = null, $;
      } catch (at) {
        if (at === Xa || at === mf) throw at;
        var bt = De(29, at, null, A.mode);
        return bt.lanes = B, bt.return = A, bt;
      }
    };
  }
  var ia = b0(!0), E0 = b0(!1), gn = !1;
  function pr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Tr(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function yn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function pn(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Ct & 2) !== 0) {
      var a = n.pending;
      return a === null ? e.next = e : (e.next = a.next, a.next = e), n.pending = e, e = af(t), i0(t, null, l), e;
    }
    return nf(t, n, e, l), af(t);
  }
  function Zu(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, sh(t, l);
    }
  }
  function Sr(t, e) {
    var l = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var a = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? a = i = o : i = i.next = o, l = l.next;
        } while (l !== null);
        i === null ? a = i = e : i = i.next = e;
      } else a = i = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var br = !1;
  function Ku() {
    if (br) {
      var t = ja;
      if (t !== null) throw t;
    }
  }
  function Ju(t, e, l, n) {
    br = !1;
    var a = t.updateQueue;
    gn = !1;
    var i = a.firstBaseUpdate, o = a.lastBaseUpdate, _ = a.shared.pending;
    if (_ !== null) {
      a.shared.pending = null;
      var T = _, D = T.next;
      T.next = null, o === null ? i = D : o.next = D, o = T;
      var x = t.alternate;
      x !== null && (x = x.updateQueue, _ = x.lastBaseUpdate, _ !== o && (_ === null ? x.firstBaseUpdate = D : _.next = D, x.lastBaseUpdate = T));
    }
    if (i !== null) {
      var Y = a.baseState;
      o = 0, x = D = T = null, _ = i;
      do {
        var z = _.lane & -536870913, C = z !== _.lane;
        if (C ? (St & z) === z : (n & z) === z) {
          z !== 0 && z === la && (br = !0), x !== null && (x = x.next = {
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: null,
            next: null
          });
          t: {
            var J = t, I = _;
            z = e;
            var dt = l;
            switch (I.tag) {
              case 1:
                if (J = I.payload, typeof J == "function") {
                  Y = J.call(dt, Y, z);
                  break t;
                }
                Y = J;
                break t;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = I.payload, z = typeof J == "function" ? J.call(dt, Y, z) : J, z == null) break t;
                Y = H({}, Y, z);
                break t;
              case 2:
                gn = !0;
            }
          }
          z = _.callback, z !== null && (t.flags |= 64, C && (t.flags |= 8192), C = a.callbacks, C === null ? a.callbacks = [z] : C.push(z));
        } else
          C = {
            lane: z,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          }, x === null ? (D = x = C, T = Y) : x = x.next = C, o |= z;
        if (_ = _.next, _ === null) {
          if (_ = a.shared.pending, _ === null)
            break;
          C = _, _ = C.next, C.next = null, a.lastBaseUpdate = C, a.shared.pending = null;
        }
      } while (!0);
      x === null && (T = Y), a.baseState = T, a.firstBaseUpdate = D, a.lastBaseUpdate = x, i === null && (a.shared.lanes = 0), An |= o, t.lanes = o, t.memoizedState = Y;
    }
  }
  function O0(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function z0(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        O0(l[t], e);
  }
  var Tn = bl(null), yf = bl(0);
  function A0(t, e) {
    t = Pl, Gt(yf, t), Gt(Tn, e), Pl = t | e.baseLanes;
  }
  function Er() {
    Gt(yf, Pl), Gt(Tn, Tn.current);
  }
  function Or() {
    Pl = yf.current, oe(Tn), oe(yf);
  }
  var me = bl(null), Te = null;
  function Sn(t) {
    var e = t.alternate;
    Gt(_e, _e.current & 1), Gt(me, t), Te === null && (e === null || Tn.current !== null || e.memoizedState !== null) && (Te = t);
  }
  function zr(t) {
    Gt(_e, _e.current), Gt(me, t), Te === null && (Te = t);
  }
  function M0(t) {
    t.tag === 22 ? (Gt(_e, _e.current), Gt(me, t), Te === null && (Te = t)) : bn();
  }
  function bn() {
    Gt(_e, _e.current), Gt(me, me.current);
  }
  function Qe(t) {
    oe(me), Te === t && (Te = null), oe(_e);
  }
  var _e = bl(0);
  function Fu(t, e) {
    Gt(me, me.current), Gt(_e, e);
  }
  function Ar(t) {
    oe(_e), oe(me), Te === t && (Te = null);
  }
  function pf(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Fs(l) || ks(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var kl = 0, ht = null, Bt = null, te = null, Tf = !1, La = !1, fa = !1, Sf = 0, ku = 0, Qa = null, y1 = 0;
  function Ft() {
    throw Error(f(321));
  }
  function Mr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Le(t[l], e[l])) return !1;
    return !0;
  }
  function Dr(t, e, l, n, a, i) {
    return kl = i, ht = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? sd : od, fa = !1, i = l(n, a), fa = !1, La && (i = N0(
      e,
      l,
      n,
      a
    )), D0(t), i;
  }
  function D0(t) {
    P.H = Df;
    var e = Bt !== null && Bt.next !== null;
    if (kl = 0, te = Bt = ht = null, Tf = !1, ku = 0, Qa = null, e) throw Error(f(300));
    t === null || ee || (t = t.dependencies, t !== null && of(t) && (ee = !0));
  }
  function N0(t, e, l, n) {
    ht = t;
    var a = 0;
    do {
      if (La && (Qa = null), ku = 0, La = !1, 25 <= a) throw Error(f(301));
      if (a += 1, te = Bt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      P.H = A1, i = e(l, n);
    } while (La);
    return i;
  }
  function p1() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Wu(e) : e, t = t.useState()[0], (Bt !== null ? Bt.memoizedState : null) !== t && (ht.flags |= 1024), e;
  }
  function Nr() {
    var t = Sf !== 0;
    return Sf = 0, t;
  }
  function Cr(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Rr(t) {
    if (Tf) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Tf = !1;
    }
    kl = 0, te = Bt = ht = null, La = !1, ku = Sf = 0, Qa = null;
  }
  function Oe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return te === null ? ht.memoizedState = te = t : te = te.next = t, te;
  }
  function $t() {
    if (Bt === null) {
      var t = ht.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Bt.next;
    var e = te === null ? ht.memoizedState : te.next;
    if (e !== null)
      te = e, Bt = t;
    else {
      if (t === null)
        throw ht.alternate === null ? Error(f(467)) : Error(f(310));
      Bt = t, t = {
        memoizedState: Bt.memoizedState,
        baseState: Bt.baseState,
        baseQueue: Bt.baseQueue,
        queue: Bt.queue,
        next: null
      }, te === null ? ht.memoizedState = te = t : te = te.next = t;
    }
    return te;
  }
  function bf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wu(t) {
    var e = ku;
    return ku += 1, Qa === null && (Qa = []), t = p0(Qa, t, e), e = ht, (te === null ? e.memoizedState : te.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? sd : od), t;
  }
  function Ef(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Wu(t);
      if (t.$$typeof === w) return;
      if (t.$$typeof === ut) return de(t);
    }
    throw Error(f(438, String(t)));
  }
  function xr(t) {
    var e = null, l = ht.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = ht.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = bf(), ht.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = se;
    return e.index++, l;
  }
  function Wl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Of(t) {
    var e = $t();
    return Ur(e, Bt, t);
  }
  function Ur(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = l;
    var a = t.baseQueue, i = n.pending;
    if (i !== null) {
      if (a !== null) {
        var o = a.next;
        a.next = i.next, i.next = o;
      }
      e.baseQueue = a = i, n.pending = null;
    }
    if (i = t.baseState, a === null) t.memoizedState = i;
    else {
      e = a.next;
      var _ = o = null, T = null, D = e, x = !1;
      do {
        var Y = D.lane & -536870913;
        if (Y !== D.lane ? (St & Y) === Y : (kl & Y) === Y) {
          var z = D.revertLane;
          if (z === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), Y === la && (x = !0);
          else if ((kl & z) === z) {
            D = D.next, z === la && (x = !0);
            continue;
          } else
            Y = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, T === null ? (_ = T = Y, o = i) : T = T.next = Y, ht.lanes |= z, An |= z;
          Y = D.action, fa && l(i, Y), i = D.hasEagerState ? D.eagerState : l(i, Y);
        } else
          z = {
            lane: Y,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, T === null ? (_ = T = z, o = i) : T = T.next = z, ht.lanes |= Y, An |= Y;
        D = D.next;
      } while (D !== null && D !== e);
      if (T === null ? o = i : T.next = _, !Le(i, t.memoizedState) && (ee = !0, x && (l = ja, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = T, n.lastRenderedState = i;
    }
    return a === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function Hr(t) {
    var e = $t(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, a = l.pending, i = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var o = a = a.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== a);
      Le(i, e.memoizedState) || (ee = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function C0(t, e, l) {
    var n = ht, a = $t(), i = _t;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !Le(
      (Bt || a).memoizedState,
      l
    );
    if (o && (a.memoizedState = l, ee = !0), a = a.queue, qr(U0.bind(null, n, a, t), [
      t
    ]), t = a.getSnapshot !== e || o || te !== null && (te.memoizedState.tag & 1) !== 0, Za(
      t ? 9 : 8,
      { destroy: void 0 },
      x0.bind(null, n, a, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Yt === null) throw Error(f(349));
      i || (kl & 127) !== 0 || R0(n, e, l);
    }
    return l;
  }
  function R0(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ht.updateQueue, e === null ? (e = bf(), ht.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function x0(t, e, l, n) {
    e.value = l, e.getSnapshot = n, H0(e) && B0(t);
  }
  function U0(t, e, l) {
    return l(function() {
      H0(e) && B0(t);
    });
  }
  function H0(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Le(t, l);
    } catch {
      return !0;
    }
  }
  function B0(t) {
    var e = Wn(t, 2);
    e !== null && xe(e, t, 2);
  }
  function Br(t) {
    var e = Oe();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), fa) {
        rn(!0);
        try {
          l();
        } finally {
          rn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Wl,
      lastRenderedState: t
    }, e;
  }
  function Y0(t, e, l, n) {
    return t.baseState = l, Ur(
      t,
      Bt,
      typeof n == "function" ? n : Wl
    );
  }
  function T1(t, e, l, n, a) {
    if (Mf(t)) throw Error(f(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          i.listeners.push(o);
        }
      };
      P.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, q0(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function q0(t, e) {
    var l = e.action, n = e.payload, a = t.state;
    if (e.isTransition) {
      var i = P.T, o = {};
      o.types = i !== null ? i.types : null, P.T = o;
      try {
        var _ = l(a, n), T = P.S;
        T !== null && T(o, _), w0(t, e, _);
      } catch (D) {
        Yr(t, e, D);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), P.T = i;
      }
    } else
      try {
        i = l(a, n), w0(t, e, i);
      } catch (D) {
        Yr(t, e, D);
      }
  }
  function w0(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        G0(t, e, n);
      },
      function(n) {
        return Yr(t, e, n);
      }
    ) : G0(t, e, l);
  }
  function G0(t, e, l) {
    e.status = "fulfilled", e.value = l, j0(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, q0(t, l)));
  }
  function Yr(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, j0(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function j0(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function X0(t, e) {
    return e;
  }
  function V0(t, e) {
    if (_t) {
      var l = Yt.formState;
      if (l !== null) {
        t: {
          var n = ht;
          if (_t) {
            if (jt) {
              e: {
                for (var a = jt, i = cl; a.nodeType !== 8; ) {
                  if (!i) {
                    a = null;
                    break e;
                  }
                  if (a = sl(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break e;
                  }
                }
                i = a.data, a = i === "F!" || i === "F" ? a : null;
              }
              if (a) {
                jt = sl(
                  a.nextSibling
                ), n = a.data === "F!";
                break t;
              }
            }
            mn(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = Oe(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: X0,
      lastRenderedState: e
    }, l.queue = n, l = fd.bind(
      null,
      ht,
      n
    ), n.dispatch = l, n = Br(!1), i = Vr.bind(
      null,
      ht,
      !1,
      n.queue
    ), n = Oe(), a = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = a, l = T1.bind(
      null,
      ht,
      a,
      i,
      l
    ), a.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function L0(t) {
    var e = $t();
    return Q0(e, Bt, t);
  }
  function Q0(t, e, l) {
    if (e = Ur(
      t,
      e,
      X0
    )[0], t = Of(Wl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = Wu(e);
      } catch (o) {
        throw o === Xa ? mf : o;
      }
    else n = e;
    e = $t();
    var a = e.queue, i = a.dispatch;
    return l !== e.memoizedState && (ht.flags |= 2048, Za(
      9,
      { destroy: void 0 },
      S1.bind(null, a, l),
      null
    )), [n, i, t];
  }
  function S1(t, e) {
    t.action = e;
  }
  function Z0(t) {
    var e = $t(), l = Bt;
    if (l !== null)
      return Q0(e, l, t);
    $t(), e = e.memoizedState, l = $t();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function Za(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = ht.updateQueue, e === null && (e = bf(), ht.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function K0() {
    return $t().memoizedState;
  }
  function zf(t, e, l, n) {
    var a = Oe();
    ht.flags |= t, a.memoizedState = Za(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function Af(t, e, l, n) {
    var a = $t();
    n = n === void 0 ? null : n;
    var i = a.memoizedState.inst;
    Bt !== null && n !== null && Mr(n, Bt.memoizedState.deps) ? a.memoizedState = Za(e, i, l, n) : (ht.flags |= t, a.memoizedState = Za(
      1 | e,
      i,
      l,
      n
    ));
  }
  function J0(t, e) {
    zf(8390656, 8, t, e);
  }
  function qr(t, e) {
    Af(2048, 8, t, e);
  }
  function b1(t) {
    ht.flags |= 4;
    var e = ht.updateQueue;
    if (e === null)
      e = bf(), ht.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function F0(t) {
    var e = $t().memoizedState;
    return b1({ ref: e, nextImpl: t }), function() {
      if ((Ct & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function k0(t, e) {
    return Af(4, 2, t, e);
  }
  function W0(t, e) {
    return Af(4, 4, t, e);
  }
  function $0(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function I0(t, e, l) {
    l = l != null ? l.concat([t]) : null, Af(4, 4, $0.bind(null, e, t), l);
  }
  function wr() {
  }
  function P0(t, e) {
    var l = $t();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && Mr(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function td(t, e) {
    var l = $t();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && Mr(e, n[1]))
      return n[0];
    if (n = t(), fa) {
      rn(!0);
      try {
        t();
      } finally {
        rn(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function Gr(t, e, l) {
    return l === void 0 || (kl & 1073741824) !== 0 && (St & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = sm(), ht.lanes |= t, An |= t, l);
  }
  function ed(t, e, l, n) {
    return Le(l, e) ? l : Tn.current !== null ? (t = Gr(t, l, n), Le(t, e) || (ee = !0), t) : (kl & 106) === 0 || (kl & 1073741824) !== 0 && (St & 261930) === 0 ? (ee = !0, t.memoizedState = l) : (t = sm(), ht.lanes |= t, An |= t, e);
  }
  function ld(t, e, l, n, a) {
    var i = ct.p;
    ct.p = i !== 0 && 8 > i ? i : 8;
    var o = P.T, _ = {};
    _.types = o !== null ? o.types : null, P.T = _, Vr(t, !1, e, l);
    try {
      var T = a(), D = P.S;
      if (D !== null && D(_, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var x = g1(
          T,
          n
        );
        $u(
          t,
          e,
          x,
          Fe(t)
        );
      } else
        $u(
          t,
          e,
          n,
          Fe(t)
        );
    } catch (Y) {
      $u(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: Y },
        Fe()
      );
    } finally {
      ct.p = i, o !== null && _.types !== null && (o.types = _.types), P.T = o;
    }
  }
  function E1() {
  }
  function jr(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var a = nd(t).queue;
    ld(
      t,
      a,
      e,
      _l,
      l === null ? E1 : function() {
        return ad(t), l(n);
      }
    );
  }
  function nd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: _l,
      baseState: _l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wl,
        lastRenderedState: _l
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function ad(t) {
    var e = nd(t);
    e.next === null && (e = t.alternate.memoizedState), $u(
      t,
      e.next.queue,
      {},
      Fe()
    );
  }
  function Xr() {
    return de(su);
  }
  function ud() {
    return $t().memoizedState;
  }
  function id() {
    return $t().memoizedState;
  }
  function O1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Fe();
          t = yn(l);
          var n = pn(e, t, l);
          n !== null && (xe(n, e, l), Zu(n, e, l)), e = { cache: _r() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function z1(t, e, l) {
    var n = Fe();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Mf(t) ? cd(e, l) : (l = ir(t, e, l, n), l !== null && (xe(l, t, n), rd(l, e, n)));
  }
  function fd(t, e, l) {
    var n = Fe();
    $u(t, e, l, n);
  }
  function $u(t, e, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Mf(t)) cd(e, a);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, _ = i(o, l);
          if (a.hasEagerState = !0, a.eagerState = _, Le(_, o))
            return nf(t, e, a, 0), Yt === null && lf(), !1;
        } catch {
        }
      if (l = ir(t, e, a, n), l !== null)
        return xe(l, t, n), rd(l, e, n), !0;
    }
    return !1;
  }
  function Vr(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: xs(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Mf(t)) {
      if (e) throw Error(f(479));
    } else
      e = ir(
        t,
        l,
        n,
        2
      ), e !== null && xe(e, t, 2);
  }
  function Mf(t) {
    var e = t.alternate;
    return t === ht || e !== null && e === ht;
  }
  function cd(t, e) {
    La = Tf = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function rd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, sh(t, l);
    }
  }
  var Df = {
    readContext: de,
    use: Ef,
    useCallback: Ft,
    useContext: Ft,
    useEffect: Ft,
    useImperativeHandle: Ft,
    useLayoutEffect: Ft,
    useInsertionEffect: Ft,
    useMemo: Ft,
    useReducer: Ft,
    useRef: Ft,
    useState: Ft,
    useDebugValue: Ft,
    useDeferredValue: Ft,
    useTransition: Ft,
    useSyncExternalStore: Ft,
    useId: Ft,
    useHostTransitionStatus: Ft,
    useFormState: Ft,
    useActionState: Ft,
    useOptimistic: Ft,
    useMemoCache: Ft,
    useCacheRefresh: Ft,
    useEffectEvent: Ft
  }, sd = {
    readContext: de,
    use: Ef,
    useCallback: function(t, e) {
      return Oe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: de,
    useEffect: J0,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, zf(
        4194308,
        4,
        $0.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return zf(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      zf(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = Oe();
      e = e === void 0 ? null : e;
      var n = t();
      if (fa) {
        rn(!0);
        try {
          t();
        } finally {
          rn(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = Oe();
      if (l !== void 0) {
        var a = l(e);
        if (fa) {
          rn(!0);
          try {
            l(e);
          } finally {
            rn(!1);
          }
        }
      } else a = e;
      return n.memoizedState = n.baseState = a, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: a
      }, n.queue = t, t = t.dispatch = z1.bind(
        null,
        ht,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = Oe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Br(t);
      var e = t.queue, l = fd.bind(null, ht, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: wr,
    useDeferredValue: function(t, e) {
      var l = Oe();
      return Gr(l, t, e);
    },
    useTransition: function() {
      var t = Br(!1);
      return t = ld.bind(
        null,
        ht,
        t.queue,
        !0,
        !1
      ), Oe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = ht, a = Oe();
      if (_t) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Yt === null)
          throw Error(f(349));
        (St & 127) !== 0 || R0(n, e, l);
      }
      a.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return a.queue = i, J0(U0.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, Za(
        9,
        { destroy: void 0 },
        x0.bind(
          null,
          n,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = Oe(), e = Yt.identifierPrefix;
      if (_t) {
        var l = Al, n = zl;
        l = (n & ~(1 << 32 - Xe(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Sf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = y1++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Xr,
    useFormState: V0,
    useActionState: V0,
    useOptimistic: function(t) {
      var e = Oe();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Vr.bind(
        null,
        ht,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: xr,
    useCacheRefresh: function() {
      return Oe().memoizedState = O1.bind(
        null,
        ht
      );
    },
    useEffectEvent: function(t) {
      var e = Oe(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Ct & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, od = {
    readContext: de,
    use: Ef,
    useCallback: P0,
    useContext: de,
    useEffect: qr,
    useImperativeHandle: I0,
    useInsertionEffect: k0,
    useLayoutEffect: W0,
    useMemo: td,
    useReducer: Of,
    useRef: K0,
    useState: function() {
      return Of(Wl);
    },
    useDebugValue: wr,
    useDeferredValue: function(t, e) {
      var l = $t();
      return ed(
        l,
        Bt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Of(Wl)[0], e = $t().memoizedState;
      return [
        typeof t == "boolean" ? t : Wu(t),
        e
      ];
    },
    useSyncExternalStore: C0,
    useId: ud,
    useHostTransitionStatus: Xr,
    useFormState: L0,
    useActionState: L0,
    useOptimistic: function(t, e) {
      var l = $t();
      return Y0(l, Bt, t, e);
    },
    useMemoCache: xr,
    useCacheRefresh: id,
    useEffectEvent: F0
  }, A1 = {
    readContext: de,
    use: Ef,
    useCallback: P0,
    useContext: de,
    useEffect: qr,
    useImperativeHandle: I0,
    useInsertionEffect: k0,
    useLayoutEffect: W0,
    useMemo: td,
    useReducer: Hr,
    useRef: K0,
    useState: function() {
      return Hr(Wl);
    },
    useDebugValue: wr,
    useDeferredValue: function(t, e) {
      var l = $t();
      return Bt === null ? Gr(l, t, e) : ed(
        l,
        Bt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Hr(Wl)[0], e = $t().memoizedState;
      return [
        typeof t == "boolean" ? t : Wu(t),
        e
      ];
    },
    useSyncExternalStore: C0,
    useId: ud,
    useHostTransitionStatus: Xr,
    useFormState: Z0,
    useActionState: Z0,
    useOptimistic: function(t, e) {
      var l = $t();
      return Bt !== null ? Y0(l, Bt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: xr,
    useCacheRefresh: id,
    useEffectEvent: F0
  };
  function Lr(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : H({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Qr = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = Fe(), a = yn(n);
      a.payload = e, l != null && (a.callback = l), e = pn(t, a, n), e !== null && (xe(e, t, n), Zu(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = Fe(), a = yn(n);
      a.tag = 1, a.payload = e, l != null && (a.callback = l), e = pn(t, a, n), e !== null && (xe(e, t, n), Zu(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Fe(), n = yn(l);
      n.tag = 2, e != null && (n.callback = e), e = pn(t, n, l), e !== null && (xe(e, t, l), Zu(e, t, l));
    }
  };
  function hd(t, e, l, n, a, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, o) : e.prototype && e.prototype.isPureReactComponent ? !qu(l, n) || !qu(a, i) : !0;
  }
  function dd(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && Qr.enqueueReplaceState(e, e.state, null);
  }
  function ca(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = H({}, l));
      for (var a in t)
        l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function md(t) {
    ef(t);
  }
  function _d(t) {
    console.error(t);
  }
  function vd(t) {
    ef(t);
  }
  function Nf(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function gd(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Zr(t, e, l) {
    return l = yn(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Nf(t, e);
    }, l;
  }
  function yd(t) {
    return t = yn(t), t.tag = 3, t;
  }
  function pd(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var i = n.value;
      t.payload = function() {
        return a(i);
      }, t.callback = function() {
        gd(e, l, n);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      gd(e, l, n), typeof a != "function" && (Mn === null ? Mn = /* @__PURE__ */ new Set([this]) : Mn.add(this));
      var _ = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: _ !== null ? _ : ""
      });
    });
  }
  function M1(t, e, l, n, a) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && ta(
        e,
        l,
        a,
        !0
      ), l = me.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Te === null ? Wf() : l.alternate === null && kt === 0 && (kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = a, n === _f ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), Ns(t, n, a)), !1;
          case 22:
            return l.flags |= 65536, n === _f ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), Ns(t, n, a)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return Ns(t, n, a), Wf(), !1;
    }
    if (_t)
      return e = me.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = a, n !== or && (t = Error(f(422), { cause: n }), ju(ul(t, l)))) : (n !== or && (e = Error(f(423), {
        cause: n
      }), ju(
        ul(e, l)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, n = ul(n, l), a = Zr(
        t.stateNode,
        n,
        a
      ), Sr(t, a), kt !== 4 && (kt = 2)), !1;
    var i = Error(f(520), { cause: n });
    if (i = ul(i, l), ui === null ? ui = [i] : ui.push(i), kt !== 4 && (kt = 2), e === null) return !0;
    n = ul(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = a & -a, l.lanes |= t, t = Zr(l.stateNode, n, t), Sr(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Mn === null || !Mn.has(i))))
            return l.flags |= 65536, a &= -a, l.lanes |= a, a = yd(a), pd(
              a,
              t,
              l,
              n
            ), Sr(l, a), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Kr = Error(f(461)), ee = !1;
  function ae(t, e, l, n) {
    e.child = t === null ? E0(e, null, l, n) : ia(
      e,
      t.child,
      l,
      n
    );
  }
  function Td(t, e, l, n, a) {
    l = l.render;
    var i = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var _ in n)
        _ !== "ref" && (o[_] = n[_]);
    } else o = n;
    return ea(e), n = Dr(
      t,
      e,
      l,
      o,
      i,
      a
    ), _ = Nr(), t !== null && !ee ? (Cr(t, e, a), $l(t, e, a)) : (_t && _ && cf(e), e.flags |= 1, ae(t, e, n, a), e.child);
  }
  function Sd(t, e, l, n, a) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !fr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, bd(
        t,
        e,
        i,
        n,
        a
      )) : (t = uf(
        l.type,
        null,
        n,
        e,
        e.mode,
        a
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !ts(t, a)) {
      var o = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : qu, l(o, n) && t.ref === e.ref)
        return $l(t, e, a);
    }
    return e.flags |= 1, t = Zl(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function bd(t, e, l, n, a) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (qu(i, n) && t.ref === e.ref)
        if (ee = !1, e.pendingProps = n = i, ts(t, a))
          (t.flags & 131072) !== 0 && (ee = !0);
        else
          return e.lanes = t.lanes, $l(t, e, a);
    }
    return Jr(
      t,
      e,
      l,
      n,
      a
    );
  }
  function Ed(t, e, l, n) {
    var a = n.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, a = 0; n !== null; )
            a = a | n.lanes | n.childLanes, n = n.sibling;
          n = a & ~i;
        } else n = 0, e.child = null;
        return Od(
          t,
          e,
          i,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && df(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? A0(e, i) : Er(), M0(e);
      else
        return n = e.lanes = 536870912, Od(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (df(e, i.cachePool), A0(e, i), bn(), e.memoizedState = null) : (t !== null && df(e, null), Er(), bn());
    return ae(t, e, a, l), e.child;
  }
  function Iu(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Od(t, e, l, n, a) {
    var i = gr();
    return i = i === null ? null : { parent: Pt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && df(e, null), Er(), M0(e), t !== null && ta(t, e, n, !0), e.childLanes = a, null;
  }
  function Cf(t, e) {
    return e = Rf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function zd(t, e, l) {
    return ia(e, t.child, null, l), t = Cf(e, e.pendingProps), t.flags |= 2, Qe(e), e.memoizedState = null, t;
  }
  function D1(t, e, l) {
    var n = e.pendingProps, a = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (_t) {
        if (n.mode === "hidden")
          return t = Cf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Iu(null, t);
        if (zr(e), (t = jt) ? (t = $m(
          t,
          cl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: hn !== null ? { id: zl, overflow: Al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = c0(t), l.return = e, e.child = l, ie = e, jt = null)) : t = null, t === null) throw mn(e);
        return e.lanes = 536870912, null;
      }
      return Cf(e, n);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (zr(e), a)
        if (e.flags & 256)
          e.flags &= -257, e = zd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (ee || ta(t, e, l, !1), a = (l & t.childLanes) !== 0, ee || a) {
        if (Tn.current === null) {
          if (n = Yt, n !== null && (o = oh(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, Wn(t, o), xe(n, t, o), Kr;
          Wf();
        }
        e = zd(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, jt = sl(o.nextSibling), ie = e, _t = !0, dn = null, cl = !1, t !== null && o0(e, t), e = Cf(e, n), e.flags |= 134221824;
      return e;
    }
    return t = Zl(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ka(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Jr(t, e, l, n, a) {
    return ea(e), l = Dr(
      t,
      e,
      l,
      n,
      void 0,
      a
    ), n = Nr(), t !== null && !ee ? (Cr(t, e, a), $l(t, e, a)) : (_t && n && cf(e), e.flags |= 1, ae(t, e, l, a), e.child);
  }
  function Ad(t, e, l, n, a, i) {
    return ea(e), e.updateQueue = null, l = N0(
      e,
      n,
      l,
      a
    ), D0(t), n = Nr(), t !== null && !ee ? (Cr(t, e, i), $l(t, e, i)) : (_t && n && cf(e), e.flags |= 1, ae(t, e, l, i), e.child);
  }
  function Md(t, e, l, n, a) {
    if (ea(e), e.stateNode === null) {
      var i = Ya, o = l.contextType;
      typeof o == "object" && o !== null && (i = de(o)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Qr, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, pr(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? de(o) : Ya, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (Lr(
        e,
        l,
        o,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && Qr.enqueueReplaceState(i, i.state, null), Ju(e, n, i, a), Ku(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var _ = e.memoizedProps, T = ca(l, _);
      i.props = T;
      var D = i.context, x = l.contextType;
      o = Ya, typeof x == "object" && x !== null && (o = de(x));
      var Y = l.getDerivedStateFromProps;
      x = typeof Y == "function" || typeof i.getSnapshotBeforeUpdate == "function", _ = e.pendingProps !== _, x || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (_ || D !== o) && dd(
        e,
        i,
        n,
        o
      ), gn = !1;
      var z = e.memoizedState;
      i.state = z, Ju(e, n, i, a), Ku(), D = e.memoizedState, _ || z !== D || gn ? (typeof Y == "function" && (Lr(
        e,
        l,
        Y,
        n
      ), D = e.memoizedState), (T = gn || hd(
        e,
        l,
        T,
        n,
        z,
        D,
        o
      )) ? (x || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = D), i.props = n, i.state = D, i.context = o, n = T) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, Tr(t, e), o = e.memoizedProps, x = ca(l, o), i.props = x, Y = e.pendingProps, z = i.context, D = l.contextType, T = Ya, typeof D == "object" && D !== null && (T = de(D)), _ = l.getDerivedStateFromProps, (D = typeof _ == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== Y || z !== T) && dd(
        e,
        i,
        n,
        T
      ), gn = !1, z = e.memoizedState, i.state = z, Ju(e, n, i, a), Ku();
      var C = e.memoizedState;
      o !== Y || z !== C || gn || t !== null && t.dependencies !== null && of(t.dependencies) ? (typeof _ == "function" && (Lr(
        e,
        l,
        _,
        n
      ), C = e.memoizedState), (x = gn || hd(
        e,
        l,
        x,
        n,
        z,
        C,
        T
      ) || t !== null && t.dependencies !== null && of(t.dependencies)) ? (D || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, C, T), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        C,
        T
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = C), i.props = n, i.state = C, i.context = T, n = x) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return i = n, Ka(t, e), n = (e.flags & 128) !== 0, i || n ? (i = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && n ? (e.child = ia(
      e,
      t.child,
      null,
      a
    ), e.child = ia(
      e,
      null,
      l,
      a
    )) : ae(t, e, l, a), e.memoizedState = i.state, t = e.child) : t = $l(
      t,
      e,
      a
    ), t;
  }
  function Dd(t, e, l, n) {
    return In(), e.flags |= 256, ae(t, e, l, n), e.child;
  }
  var Fr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function kr(t) {
    return { baseLanes: t, cachePool: g0() };
  }
  function Wr(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Je), t;
  }
  function Nd(t, e, l) {
    var n = e.pendingProps, a = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (_e.current & 2) !== 0), o && (a = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (_t) {
        if (a ? Sn(e) : bn(), (t = jt) ? (t = $m(
          t,
          cl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: hn !== null ? { id: zl, overflow: Al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = c0(t), l.return = e, e.child = l, ie = e, jt = null)) : t = null, t === null) throw mn(e);
        return ks(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, a ? (bn(), a = e.mode, i = Rf(
        { mode: "hidden", children: i },
        a
      ), n = $n(
        n,
        a,
        l,
        null
      ), i.return = e, n.return = e, i.sibling = n, e.child = i, n = e.child, n.memoizedState = kr(l), n.childLanes = Wr(
        t,
        o,
        l
      ), e.memoizedState = Fr, Iu(null, n)) : (Sn(e), $r(e, i));
    }
    var _ = t.memoizedState;
    if (_ !== null) {
      var T = _.dehydrated;
      if (T !== null)
        return N1(
          t,
          e,
          i,
          o,
          n,
          T,
          _,
          l
        );
    }
    return a ? (bn(), a = n.fallback, i = e.mode, _ = t.child, T = _.sibling, n = Zl(_, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = _.subtreeFlags & 1206910976, T !== null ? a = Zl(T, a) : (a = $n(
      a,
      i,
      l,
      null
    ), a.flags |= 2), a.return = e, n.return = e, n.sibling = a, e.child = n, Iu(null, n), n = e.child, a = t.child.memoizedState, a === null ? a = kr(l) : (i = a.cachePool, i !== null ? (_ = Pt._currentValue, i = i.parent !== _ ? { parent: _, pool: _ } : i) : i = g0(), a = {
      baseLanes: a.baseLanes | l,
      cachePool: i
    }), n.memoizedState = a, n.childLanes = Wr(
      t,
      o,
      l
    ), e.memoizedState = Fr, Iu(t.child, n)) : (Sn(e), l = t.child, t = l.sibling, l = Zl(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function $r(t, e) {
    return e = Rf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Rf(t, e) {
    return t = De(22, t, null, e), t.lanes = 0, t;
  }
  function xf(t, e, l) {
    return ia(e, t.child, null, l), t = $r(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function N1(t, e, l, n, a, i, o, _) {
    if (l)
      return e.flags & 256 ? (Sn(e), e.flags &= -257, xf(
        t,
        e,
        _
      )) : e.memoizedState !== null ? (bn(), e.child = t.child, e.flags |= 128, null) : (bn(), i = a.fallback, o = e.mode, a = Rf(
        { mode: "visible", children: a.children },
        o
      ), i = $n(
        i,
        o,
        _,
        null
      ), i.flags |= 2, a.return = e, i.return = e, a.sibling = i, e.child = a, ia(e, t.child, null, _), a = e.child, a.memoizedState = kr(_), a.childLanes = Wr(
        t,
        n,
        _
      ), e.memoizedState = Fr, Iu(null, a));
    if (Sn(e), ks(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var T = n.dgst;
      return n = T, n !== "" && (a = Error(f(419)), a.stack = "", a.digest = n, ju({ value: a, source: null, stack: null })), xf(
        t,
        e,
        _
      );
    }
    if (ee || ta(t, e, _, !1), n = (_ & t.childLanes) !== 0, ee || n) {
      if (Tn.current !== null)
        return xf(
          t,
          e,
          _
        );
      if (n = Yt, n !== null && (a = oh(
        n,
        _
      ), a !== 0 && a !== o.retryLane))
        throw o.retryLane = a, Wn(t, a), xe(n, t, a), Kr;
      return Fs(i) || Wf(), xf(
        t,
        e,
        _
      );
    }
    return Fs(i) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, jt = sl(i.nextSibling), ie = e, _t = !0, dn = null, cl = !1, t !== null && o0(e, t), e = $r(
      e,
      a.children
    ), e.flags |= 134221824, e);
  }
  function Cd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), sf(t.return, e, l);
  }
  function Rd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && pf(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Uf(t, e, l, n, a, i) {
    var o = t.memoizedState;
    o === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: a,
      treeForkCount: i
    } : (o.isBackwards = e, o.rendering = null, o.renderingStartTime = 0, o.last = n, o.tail = l, o.tailMode = a, o.treeForkCount = i);
  }
  function Ir(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Pr(t, e, l) {
    var n = e.pendingProps, a = n.revealOrder, i = n.tail;
    n = n.children;
    var o = _e.current;
    if (e.flags & 128)
      return Fu(e, o), null;
    var _ = (o & 2) !== 0;
    if (_ ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Fu(e, o), a === "backwards" && t !== null ? (Ir(t), ae(t, e, n, l), Ir(t)) : ae(t, e, n, l), n = _t ? Gu : 0, !_ && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Cd(t, l, e);
        else if (t.tag === 19)
          Cd(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (a) {
      case "backwards":
        l = Rd(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null, Ir(e)), Uf(
          e,
          !0,
          a,
          null,
          i,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null; ) {
          if (t = a.alternate, t !== null && pf(t) === null) {
            e.child = a;
            break;
          }
          t = a.sibling, a.sibling = l, l = a, a = t;
        }
        Uf(
          e,
          !0,
          l,
          null,
          i,
          n
        );
        break;
      case "together":
        Uf(
          e,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Rd(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null), Uf(
          e,
          !1,
          a,
          l,
          i,
          n
        );
    }
    return e.child;
  }
  function xd(t, e, l) {
    var n = e.pendingProps;
    return _n(e, e.type, n.value), ae(t, e, n.children, l), e.child;
  }
  function $l(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), An |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ta(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
    if (e.child !== null) {
      for (t = e.child, l = Zl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Zl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function ts(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && of(t)));
  }
  function C1(t, e, l) {
    switch (e.tag) {
      case 3:
        qi(e, e.stateNode.containerInfo), _n(e, Pt, t.memoizedState.cache), In();
        break;
      case 27:
      case 5:
        Mc(e);
        break;
      case 4:
        qi(e, e.stateNode.containerInfo);
        break;
      case 10:
        _n(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, zr(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return Sn(e), e.flags |= 128, null;
          n = ta(
            t,
            e,
            l,
            !1
          );
          var a = e.child.childLanes;
          return n || (l & a) !== 0 ? Nd(t, e, l) : (Sn(e), t = $l(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Sn(e);
        break;
      case 19:
        if (e.flags & 128)
          return Pr(
            t,
            e,
            l
          );
        if (a = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (ta(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), a) {
          if (n)
            return Pr(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (a = e.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Fu(e, _e.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, Ed(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        _n(e, Pt, t.memoizedState.cache);
    }
    return $l(t, e, l);
  }
  function Ud(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        ee = !0;
      else {
        if (!ts(t, l) && (e.flags & 128) === 0)
          return ee = !1, C1(
            t,
            e,
            l
          );
        ee = (t.flags & 131072) !== 0;
      }
    else
      ee = !1, _t && (e.flags & 1048576) !== 0 && s0(e, Gu, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = aa(e.elementType), e.type = t, typeof t == "function")
            fr(t) ? (n = ca(t, n), e.tag = 1, e = Md(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = Jr(
              null,
              e,
              t,
              n,
              l
            ));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === X) {
                e.tag = 11, e = Td(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === lt) {
                e.tag = 14, e = Sd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === ut) {
                e.tag = 10, e.type = t, e = xd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = Et(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return Jr(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, a = ca(
          n,
          e.pendingProps
        ), Md(
          t,
          e,
          n,
          a,
          l
        );
      case 3:
        t: {
          if (qi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          n = e.pendingProps;
          var i = e.memoizedState;
          a = i.element, Tr(t, e), Ju(e, n, null, l);
          var o = e.memoizedState;
          if (n = o.cache, _n(e, Pt, n), n !== i.cache && mr(
            e,
            [Pt],
            l,
            !0
          ), Ku(), n = o.element, i.isDehydrated)
            if (i = {
              element: n,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Dd(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== a) {
              a = ul(
                Error(f(424)),
                e
              ), ju(a), e = Dd(
                t,
                e,
                n,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, jt = sl(t.firstChild), ie = e, _t = !0, dn = null, cl = !0, l = E0(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (In(), n === a) {
              e = $l(
                t,
                e,
                l
              );
              break t;
            }
            ae(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ka(t, e), t === null ? (l = a_(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : _t || (e.stateNode = qm(
          e.type,
          e.pendingProps,
          fn.current,
          e
        )) : e.memoizedState = a_(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Mc(e), t === null && _t && (n = e.stateNode = t_(
          e.type,
          e.pendingProps,
          fn.current
        ), ie = e, cl = !0, a = jt, Cn(e.type) ? (Ws = a, jt = sl(n.firstChild)) : jt = a), ae(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ka(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && _t && ((a = n = jt) && (n = Oy(
          n,
          e.type,
          e.pendingProps,
          cl
        ), n !== null ? (e.stateNode = n, ie = e, jt = sl(n.firstChild), cl = !1, a = !0) : a = !1), a || mn(e)), Mc(e), a = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = i.children, Xs(a, i) ? n = null : o !== null && Xs(a, o) && (e.flags |= 32), e.memoizedState !== null && (a = Dr(
          t,
          e,
          p1,
          null,
          null,
          l
        ), su._currentValue = a), Ka(t, e), ae(t, e, n, l), e.child;
      case 6:
        return t === null && _t && ((t = l = jt) && (l = zy(
          l,
          e.pendingProps,
          cl
        ), l !== null ? (e.stateNode = l, ie = e, jt = null, t = !0) : t = !1), t || mn(e)), null;
      case 13:
        return Nd(t, e, l);
      case 4:
        return qi(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = ia(
          e,
          null,
          n,
          l
        ) : ae(t, e, n, l), e.child;
      case 11:
        return Td(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, Ka(t, e), ae(t, e, n, l), e.child;
      case 8:
        return ae(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return ae(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return xd(t, e, l);
      case 9:
        return a = e.type._context, n = e.pendingProps.children, ea(e), a = de(a), n = n(a), e.flags |= 1, ae(t, e, n, l), e.child;
      case 14:
        return Sd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Pr(t, e, l);
      case 31:
        return D1(t, e, l);
      case 22:
        return Ed(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ea(e), n = de(Pt), t === null ? (a = gr(), a === null && (a = Yt, i = _r(), a.pooledCache = i, i.refCount++, i !== null && (a.pooledCacheLanes |= l), a = i), e.memoizedState = { parent: n, cache: a }, pr(e), _n(e, Pt, a)) : ((t.lanes & l) !== 0 && (Tr(t, e), Ju(e, null, null, l), Ku()), a = t.memoizedState, i = e.memoizedState, a.parent !== n ? (a = { parent: n, cache: n }, e.memoizedState = a, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = a), _n(e, Pt, n)) : (n = i.cache, _n(e, Pt, n), n !== a.cache && mr(
          e,
          [Pt],
          l,
          !0
        ))), ae(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : _t && cf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : Ka(t, e), ae(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Il(t) {
    t.flags |= 4;
  }
  function es(t, e, l, n, a) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? c_(e, n) : c_(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (a & 335544128) === a)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (mm()) t.flags |= 8192;
        else
          throw ua = _f, yr;
    } else t.flags &= -16777217;
  }
  function Hd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !r_(e))
      if (mm()) t.flags |= 8192;
      else
        throw ua = _f, yr;
  }
  function Hf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? ch() : 536870912, t.lanes |= e, $a |= e);
  }
  function Pu(t, e) {
    if (!_t)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, n = null; l !== null; )
            l.alternate !== null && (n = l), l = l.sibling;
          n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function Xt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags & 1206910976, n |= a.flags & 1206910976, a.return = t, a = a.sibling;
    else
      for (a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags, n |= a.flags, a.return = t, a = a.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function R1(t, e, l) {
    var n = e.pendingProps;
    switch (sr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Xt(e), null;
      case 1:
        return Xt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Fl(Pt), Ea(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ga(e) ? Il(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, hr())), Xt(e), null;
      case 26:
        var a = e.type, i = e.memoizedState;
        return t === null ? (Il(e), i !== null ? (Xt(e), Hd(e, i)) : (Xt(e), es(
          e,
          a,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (Il(e), Xt(e), Hd(e, i)) : (Xt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Il(e), Xt(e), es(
          e,
          a,
          t,
          n,
          l
        )), null;
      case 27:
        if (wi(e), l = fn.current, a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Il(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Xt(e), e.subtreeFlags &= -33554433, null;
          }
          t = El.current, Ga(e) ? h0(e) : (t = t_(a, n, l), e.stateNode = t, Il(e));
        }
        return Xt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (wi(e), a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Il(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Xt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = El.current, Ga(e))
            h0(e);
          else {
            var o = si(
              fn.current
            );
            switch (i) {
              case 1:
                i = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                i = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    i = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    i = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    i = o.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof n.is == "string" ? o.createElement("select", {
                      is: n.is
                    }) : o.createElement("select"), n.multiple ? i.multiple = !0 : n.size && (i.size = n.size);
                    break;
                  default:
                    i = typeof n.is == "string" ? o.createElement(a, { is: n.is }) : o.createElement(a);
                }
            }
            i[he] = e, i[Me] = n;
            t: for (o = e.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                i.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === e) break t;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === e)
                  break t;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            e.stateNode = i;
            t: switch (ge(i, a, n), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && Il(e);
          }
        }
        return Xt(e), e.subtreeFlags &= -33554433, es(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && Il(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = fn.current, Ga(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, a = ie, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            t[he] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || Um(t.nodeValue, l)), t || mn(e, !0);
          } else
            t = si(t).createTextNode(
              n
            ), t[he] = e, e.stateNode = t;
        }
        return Xt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Ga(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[he] = e;
            } else
              In(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Xt(e), t = !1;
          } else
            l = hr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Qe(e), e) : (Qe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Xt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = Ga(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (a = e.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(f(317));
              a[he] = e;
            } else
              In(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Xt(e), a = !1;
          } else
            a = hr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return e.flags & 256 ? (Qe(e), e) : (Qe(e), null);
        }
        return Qe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, a = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== a && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Hf(e, e.updateQueue), Xt(e), null);
      case 4:
        return Ea(), t === null && Ys(e.stateNode.containerInfo), e.flags |= 67108864, Xt(e), null;
      case 10:
        return Fl(e.type), Xt(e), null;
      case 19:
        if (Ar(e), n = e.memoizedState, n === null) return Xt(e), null;
        if (a = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (a) Pu(n, !1);
          else {
            if (kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = pf(t), i !== null) {
                  for (e.flags |= 128, Pu(n, !1), t = i.updateQueue, e.updateQueue = t, Hf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    f0(l, t), l = l.sibling;
                  return Fu(
                    e,
                    _e.current & 1 | 2
                  ), _t && Kl(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Ge() > Kf && (e.flags |= 128, a = !0, Pu(n, !1), e.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = pf(i), t !== null) {
              if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, Hf(e, t), Pu(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !_t)
                return Xt(e), null;
            } else
              2 * Ge() - n.renderingStartTime > Kf && l !== 536870912 && (e.flags |= 128, a = !0, Pu(n, !1), e.lanes = 4194304);
          n.isBackwards ? (i.sibling = e.child, e.child = i) : (t = n.last, t !== null ? t.sibling = i : e.child = i, n.last = i);
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Ge(), t.sibling = null, i = _e.current, i = a ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || _t ? Fu(e, i) : (l = i, Gt(me, e), Gt(_e, l), Te === null && (Te = e)), _t && Kl(e, n.treeForkCount), t;
        }
        return Xt(e), null;
      case 22:
      case 23:
        return Qe(e), Or(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Xt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Xt(e), l = e.updateQueue, l !== null && Hf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && oe(na), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Fl(Pt), Xt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Xt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function x1(t, e) {
    switch (sr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Fl(Pt), Ea(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return wi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Qe(e), e.alternate === null)
            throw Error(f(340));
          In();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Qe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          In();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Ar(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ea(), null;
      case 10:
        return Fl(e.type), null;
      case 22:
      case 23:
        return Qe(e), Or(), t !== null && oe(na), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Fl(Pt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Bd(t, e) {
    switch (sr(e), e.tag) {
      case 3:
        Fl(Pt), Ea();
        break;
      case 26:
      case 27:
      case 5:
        wi(e);
        break;
      case 4:
        Ea();
        break;
      case 31:
        e.memoizedState !== null && Qe(e);
        break;
      case 13:
        Qe(e);
        break;
      case 19:
        Ar(e);
        break;
      case 10:
        Fl(e.type);
        break;
      case 22:
      case 23:
        Qe(e), Or(), t !== null && oe(na);
        break;
      case 24:
        Fl(Pt);
    }
  }
  function ti(t, e) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        l = a;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var i = l.create, o = l.inst;
            n = i(), o.destroy = n;
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (_) {
      Ut(e, e.return, _);
    }
  }
  function En(t, e, l) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & t) === t) {
            var o = n.inst, _ = o.destroy;
            if (_ !== void 0) {
              o.destroy = void 0, a = e;
              var T = l, D = _;
              try {
                D();
              } catch (x) {
                Ut(
                  a,
                  T,
                  x
                );
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (x) {
      Ut(e, e.return, x);
    }
  }
  function Yd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        z0(e, l);
      } catch (n) {
        Ut(t, t.return, n);
      }
    }
  }
  function qd(t, e, l) {
    l.props = ca(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Ut(t, e, n);
    }
  }
  function Ml(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var a = t.stateNode, i = Ll(t.memoizedProps, a);
            (a.ref === null || a.ref.name !== i) && (a.ref = Qm(i)), n = a.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new ke(t);
              p(
                t.child,
                !1,
                by,
                o,
                void 0,
                void 0
              ), t.stateNode = o;
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(n) : l.current = n;
      }
    } catch (_) {
      Ut(t, e, _);
    }
  }
  function ve(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          Ut(t, e, a);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          Ut(t, e, a);
        }
      else l.current = null;
  }
  function Bf(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Wm(
          t.stateNode,
          e[l]
        );
  }
  function wd(t) {
    for (var e = t.return; e !== null && (ns(e) && Wm(t.stateNode, e.stateNode), !ls(e)); )
      e = e.return;
  }
  function ei(t) {
    for (var e = t.return; e !== null && (ns(e) && Ey(t.stateNode, e.stateNode), !ls(e)); )
      e = e.return;
  }
  function ls(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function ns(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function as(t) {
    var e = t.type, l = t.memoizedProps, n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (a) {
      Ut(t, t.return, a);
    }
  }
  function us(t, e, l) {
    try {
      var n = t.stateNode;
      ay(n, t.type, l, e), n[Me] = e;
    } catch (a) {
      Ut(t, t.return, a);
    }
  }
  function Gd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Cn(t.type) || t.tag === 4;
  }
  function is(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Gd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Cn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function fs(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(a, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(a), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Ol)), Bf(t, n), Nt = !0;
    else if (a !== 4 && (a === 27 && (Bf(t, n), n = null, Cn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (fs(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        fs(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Yf(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? l.insertBefore(a, e) : l.appendChild(a), Bf(t, n), Nt = !0;
    else if (a !== 4 && (a === 27 && (Bf(t, n), n = null, Cn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Yf(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Yf(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function jd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      ge(e, n, l), e[he] = t, e[Me] = l;
    } catch (i) {
      Ut(t, t.return, i);
    }
  }
  var qf = !1, Ze = null;
  function Xd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (qf = !0);
  }
  var Dl = null;
  function Vd() {
    var t = Dl;
    return Dl = null, t;
  }
  var Ne = 0;
  function Ja(t, e, l, n, a) {
    return Ne = 0, Ld(
      t.child,
      e,
      l,
      n,
      a
    );
  }
  function Ld(t, e, l, n, a) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var _ = Qs(o);
          n.push(_), _.view && (i = !0);
        } else
          i || Qs(o).view && (i = !0);
        qf = !0, Vm(
          o,
          Ne === 0 ? e : e + "_" + Ne,
          l
        ), Ne++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || Ld(
        t.child,
        e,
        l,
        n,
        a
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Nl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Lm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Nl(
        t.child,
        e
      )), t = t.sibling;
  }
  function wf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (wf(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = Ql(e.default, e.share), e !== "none" && (Ja(
            t,
            l,
            e,
            null,
            !1
          ) || Nl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function cs(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, a = Ll(n, l), i = Ql(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? Ja(t, a, i, null, !1) ? (wf(t), l.paired || e || eu(t, n.onEnter)) : Nl(t.child, !1) : wf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        cs(t, e), t = t.sibling;
    else wf(t);
  }
  function rs(t) {
    if (Ze !== null && Ze.size !== 0) {
      var e = Ze;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var a = e.get(n);
                if (a !== void 0) {
                  var i = Ql(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Ja(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, a.paired = i, i.paired = a, eu(t, l.onShare)) : Nl(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            rs(t);
          }
          t = t.sibling;
        }
    }
  }
  function ss(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = Ll(e, t.stateNode), n = Ze !== null ? Ze.get(l) : void 0, a = Ql(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      a !== "none" && (Ja(t, l, a, null, !1) ? n !== void 0 ? (a = t.stateNode, n.paired = a, a.paired = n, Ze.delete(l), eu(t, e.onShare)) : eu(t, e.onExit) : Nl(t.child, !1)), Ze !== null && rs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ss(t), t = t.sibling;
    else
      Ze !== null && rs(t);
  }
  function Qd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Ll(e, t.stateNode);
        e = Ql(e.default, e.update), t.flags &= -5, e !== "none" && Ja(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Qd(t);
      t = t.sibling;
    }
  }
  function os(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Nl(t.child, !1));
          }
          os(t);
        }
        t = t.sibling;
      }
  }
  function Gf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Nl(t.child, !1), os(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Gf(t), t = t.sibling;
    else os(t);
  }
  function Zd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Nl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Zd(t), t = t.sibling;
  }
  function hs(t, e, l, n, a, i, o) {
    for (var _ = !1; e !== null; ) {
      if (e.tag === 5) {
        var T = e.stateNode;
        if (i !== null && Ne < i.length) {
          var D = i[Ne], x = Qs(T);
          (D.view || x.view) && (_ = !0);
          var Y;
          if (Y = (t.flags & 4) === 0)
            if (x.clip) Y = !0;
            else {
              Y = D.rect;
              var z = x.rect;
              Y = Y.y !== z.y || Y.x !== z.x || Y.height !== z.height || Y.width !== z.width;
            }
          Y && (t.flags |= 4), x.abs ? x = !D.abs : (D = D.rect, x = x.rect, x = D.height !== x.height || D.width !== x.width), x && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Vm(
          T,
          Ne === 0 ? l : l + "_" + Ne,
          a
        ), _ && (t.flags & 4) !== 0 || (Dl === null && (Dl = []), Dl.push(
          T,
          Ne === 0 ? n : n + "_" + Ne,
          e.memoizedProps
        )), Ne++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : hs(
        t,
        e.child,
        l,
        n,
        a,
        i,
        o
      ) && (_ = !0));
      e = e.sibling;
    }
    return _;
  }
  function Kd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, a = Ll(l, n), i = Ql(l.default, l.update), o;
        o = t.memoizedState, t.memoizedState = null, n = t;
        var _ = t.child;
        Ne = 0, a = hs(
          n,
          _,
          a,
          a,
          i,
          o,
          !1
        ), (t.flags & 4) !== 0 && a && eu(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Kd(t);
      t = t.sibling;
    }
  }
  var fe = !1, Rt = !1, Cl = !1, ds = !1, Jd = typeof WeakSet == "function" ? WeakSet : Set, ce = null, Rl = !1, li = !1, jf = !1, ms = !1;
  function U1(t, e, l) {
    if (t = t.containerInfo, Gs = ou, t = $h(t), tr(t)) {
      if ("selectionStart" in t)
        var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var i = a.anchorOffset, o = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break t;
            }
            var _ = 0, T = -1, D = -1, x = 0, Y = 0, z = t, C = null;
            e: for (; ; ) {
              for (var J; z !== n || i !== 0 && z.nodeType !== 3 || (T = _ + i), z !== o || a !== 0 && z.nodeType !== 3 || (D = _ + a), z.nodeType === 3 && (_ += z.nodeValue.length), (J = z.firstChild) !== null; )
                C = z, z = J;
              for (; ; ) {
                if (z === t) break e;
                if (C === n && ++x === i && (T = _), C === o && ++Y === a && (D = _), (J = z.nextSibling) !== null) break;
                z = C, C = z.parentNode;
              }
              z = J;
            }
            n = T === -1 || D === -1 ? null : { start: T, end: D };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (js = { focusedElem: t, selectionRange: n }, ou = !1, l = (l & 335544064) === l, ce = e, e = l ? 9270 : 1024; ce !== null; ) {
      if (t = ce, l && (n = t.deletions, n !== null))
        for (i = 0; i < n.length; i++)
          l && ss(n[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Xd(t), Xf(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && ss(n), Xf(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && Xd(t), Xf(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, ce = n) : (l && Qd(t), Xf(l));
      }
    }
    Ze = null;
  }
  function Xf(t) {
    for (; ce !== null; ) {
      var e = ce, l = t, n = e.alternate, a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && n !== null) {
            l = void 0, a = n.memoizedProps, n = n.memoizedState;
            var i = e.stateNode;
            try {
              var o = ca(
                e.type,
                a
              );
              l = i.getSnapshotBeforeUpdate(
                o,
                n
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (_) {
              Ut(e, e.return, _);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              Js(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Js(n);
                  break;
                default:
                  n.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && n !== null && (l = Ll(
            n.memoizedProps,
            n.stateNode
          ), a = e.memoizedProps, a = Ql(a.default, a.update), a !== "none" && Ja(
            n,
            l,
            a,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(f(163));
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, ce = n;
        break;
      }
      ce = e.return;
    }
  }
  function Fd(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        xl(t, l), n & 4 && ti(5, l);
        break;
      case 1:
        if (xl(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              Ut(l, l.return, o);
            }
          else {
            var a = ca(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                a,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              Ut(
                l,
                l.return,
                o
              );
            }
          }
        n & 64 && Yd(l), n & 512 && Ml(l, l.return);
        break;
      case 3:
        if (xl(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            z0(t, e);
          } catch (o) {
            Ut(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && jd(l);
      case 26:
      case 5:
        xl(t, l), e === null && n & 4 && as(l), n & 512 && Ml(l, l.return);
        break;
      case 12:
        xl(t, l);
        break;
      case 31:
        xl(t, l), n & 4 && Id(t, l);
        break;
      case 13:
        xl(t, l), n & 4 && Pd(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Z1.bind(
          null,
          l
        ), Ay(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || fe, !n) {
          var i = e !== null && e.memoizedState !== null || Rt;
          e = fe, a = Rt, fe = n, (Rt = i) && !a ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), pl(
            t,
            l,
            n
          )) : xl(t, l), fe = e, Rt = a;
        }
        break;
      case 30:
        xl(t, l), n & 512 && Ml(l, l.return);
        break;
      case 7:
        n & 512 && Ml(l, l.return);
      default:
        xl(t, l);
    }
  }
  function _s(t, e) {
    for (t = t.child; t !== null; )
      kd(t, e), t = t.sibling;
  }
  function kd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var a = t.stateNode, i = t.memoizedProps.style, o = i != null && i.hasOwnProperty("display") ? i.display : null;
            a.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (T) {
          Ut(t, t.return, T);
        }
        vs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Nt = !0;
        } catch (T) {
          Ut(t, t.return, T);
        }
        break;
      case 18:
        try {
          var _ = t.stateNode;
          e ? Xm(_, !0) : Xm(t.stateNode, !1);
        } catch (T) {
          Ut(t, t.return, T);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && _s(t, e);
        break;
      default:
        _s(t, e);
    }
  }
  function vs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              kd(l, n);
              break t;
            case 22:
              l.memoizedState === null && vs(l, n);
              break t;
            default:
              vs(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function Wd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Wd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Zi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Vt = null, Ce = !1;
  function gl(t, e, l) {
    for (l = l.child; l !== null; )
      $d(t, e, l), l = l.sibling;
  }
  function $d(t, e, l) {
    if (je && typeof je.onCommitFiberUnmount == "function")
      try {
        je.onCommitFiberUnmount(zu, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Rt || ve(l, e), gl(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Rt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Rt || ve(l, e), ei(l);
        var n = Vt, a = Ce;
        Cn(l.type) && (Vt = l.stateNode, Ce = !1), gl(
          t,
          e,
          l
        ), e_(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Vt = n, Ce = a;
        break;
      case 5:
        Rt || ve(l, e), ei(l);
      case 6:
        if (l.tag === 6 && ei(l), n = Vt, a = Ce, Vt = null, gl(
          t,
          e,
          l
        ), Vt = n, Ce = a, Vt !== null)
          if (Ce)
            try {
              (Vt.nodeType === 9 ? Vt.body : Vt.nodeName === "HTML" ? Vt.ownerDocument.body : Vt).removeChild(l.stateNode), Nt = !0;
            } catch (i) {
              Ut(
                l,
                e,
                i
              );
            }
          else
            try {
              Vt.removeChild(l.stateNode), Nt = !0;
            } catch (i) {
              Ut(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Vt !== null && (Ce ? (t = Vt, jm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), hu(t)) : jm(Vt, l.stateNode));
        break;
      case 4:
        n = Vt, a = Ce, Vt = l.stateNode.containerInfo, Ce = !0, gl(
          t,
          e,
          l
        ), Vt = n, Ce = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        En(2, l, e), Rt || En(4, l, e), gl(
          t,
          e,
          l
        );
        break;
      case 1:
        Rt || (ve(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && qd(
          l,
          e,
          n
        )), gl(
          t,
          e,
          l
        );
        break;
      case 21:
        gl(
          t,
          e,
          l
        );
        break;
      case 22:
        Rt = (n = Rt) || l.memoizedState !== null, gl(
          t,
          e,
          l
        ), Rt = n;
        break;
      case 30:
        ve(l, e), gl(
          t,
          e,
          l
        );
        break;
      case 7:
        Rt || ve(l, e), gl(
          t,
          e,
          l
        );
        break;
      default:
        gl(
          t,
          e,
          l
        );
    }
  }
  function Id(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        hu(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
    }
  }
  function Pd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        hu(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
  }
  function H1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Jd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Jd()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Vf(t, e) {
    var l = H1(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var a = K1.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function ze(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a], o = t, _ = e, T = _;
        t: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (Cn(T.type)) {
                Vt = T.stateNode, Ce = !1;
                break t;
              }
              break;
            case 5:
              Vt = T.stateNode, Ce = !1;
              break t;
            case 3:
            case 4:
              Vt = T.stateNode.containerInfo, Ce = !0;
              break t;
          }
          T = T.return;
        }
        if (Vt === null) throw Error(f(160));
        $d(o, _, i), Vt = null, Ce = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        tm(e, t, l), e = e.sibling;
  }
  var yl = null;
  function tm(t, e, l) {
    var n = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var i = 0; i < n.length; i++) {
            var o = n[i];
            o.ref.impl = o.nextImpl;
          }
        ze(e, t, l), Ae(t), a & 4 && (En(3, t, t.return), ti(3, t), En(5, t, t.return));
        break;
      case 1:
        ze(e, t, l), Ae(t), a & 512 && (Rt || n === null || ve(n, n.return)), a & 64 && fe && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = yl, ze(e, t, l), Ae(t), a & 512 && (Rt || n === null || ve(n, n.return)), a & 4)
          if (a = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (fe)
                  t.stateNode = qm(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, a = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        n = a.getElementsByTagName("title")[0], (!n || n[Du] || n[he] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = a.createElement(e), a.head.insertBefore(
                          n,
                          a.querySelector("head > title")
                        )), ge(n, e, l), n[he] = t, ue(n), e = n;
                        break t;
                      case "link":
                        if (i = f_(
                          "link",
                          "href",
                          a
                        ).get(e + (l.href || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (n = i[o], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(o, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), ge(n, e, l), a.head.appendChild(n);
                        break;
                      case "meta":
                        if (i = f_(
                          "meta",
                          "content",
                          a
                        ).get(e + (l.content || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (n = i[o], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(o, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), ge(n, e, l), a.head.appendChild(n);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    n[he] = t, ue(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                fe || to(i, t.type, t.stateNode);
            else
              t.stateNode = i_(
                i,
                l,
                t.memoizedProps
              );
          else
            a !== l ? (a === null ? (e = n.stateNode, e === null || Rt || e.parentNode.removeChild(e)) : a.count--, l === null ? fe || to(i, t.type, t.stateNode) : i_(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && us(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        ze(e, t, l), Ae(t), a & 512 && (Rt || n === null || ve(n, n.return)), n !== null && a & 4 && us(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (i = Cl, Cl = !1, ze(e, t, l), Cl = i, Ae(t), a & 512 && (Rt || n === null || ve(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Na(e, ""), Nt = !0;
          } catch (x) {
            Ut(t, t.return, x);
          }
        }
        a & 4 && t.stateNode != null && (e = t.memoizedProps, us(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), a & 1024 && (ds = !0);
        break;
      case 6:
        if (ze(e, t, l), Ae(t), a & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Nt = !0;
          } catch (x) {
            Ut(t, t.return, x);
          }
        }
        break;
      case 3:
        if (Nt = !1, nc = null, i = yl, yl = oi(e.containerInfo), ze(e, t, l), yl = i, Ae(t), a & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            hu(e.containerInfo);
          } catch (x) {
            Ut(t, t.return, x);
          }
        ds && (ds = !1, em(t)), Nt = !1;
        break;
      case 4:
        a = Cl, Cl = fe, n = Sh(), i = yl, yl = oi(
          t.stateNode.containerInfo
        ), ze(e, t, l), Ae(t), yl = i, Nt && li && (jf = !0), Nt = n, Cl = a;
        break;
      case 12:
        ze(e, t, l), Ae(t);
        break;
      case 31:
        ze(e, t, l), Ae(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 13:
        ze(e, t, l), Ae(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Zf = Ge()), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var _ = fe, T = Rt, D = Cl;
        fe = _ || i, Cl = D || i, Rt = T || o, ze(e, t, l), Rt = T, Cl = D, fe = _, Ae(t), a & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || o || fe || Rt || (e = o || Rt, l = fe, n = Rt, fe = i || fe, Rt = e, On(t, 2), fe = l, Rt = n), !i && Cl || _s(t, i)), a & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Vf(t, l))));
        break;
      case 19:
        ze(e, t, l), Ae(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 30:
        a & 512 && (Rt || n === null || ve(n, n.return)), a = Sh(), i = li, o = (l & 335544064) === l, _ = t.memoizedProps, li = o && Ql(
          _.default,
          _.update
        ) !== "none", ze(e, t, l), Ae(t), o && n !== null && Nt && (t.flags |= 4), li = i, Nt = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (Rt || n === null || ve(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        ze(e, t, l), Ae(t);
    }
  }
  function Ae(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null; ) {
          if (Gd(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var a = t.return; a !== null; ) {
          if (ns(a)) {
            var i = a.stateNode;
            n === null ? n = [i] : n.push(i);
          }
          if (ls(a)) break;
          a = a.return;
        }
        var o = n;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var _ = l.stateNode, T = is(t);
            Yf(
              t,
              T,
              _,
              o
            );
            break;
          case 5:
            var D = l.stateNode;
            l.flags & 32 && (Na(D, ""), l.flags &= -33);
            var x = is(t);
            Yf(
              t,
              x,
              D,
              o
            );
            break;
          case 3:
          case 4:
            var Y = l.stateNode.containerInfo, z = is(t);
            fs(
              t,
              z,
              Y,
              o
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (C) {
        Ut(t, t.return, C);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function em(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        em(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, ou = !0, e.reset(), ou = !1), t = t.sibling;
      }
  }
  function Fa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        lm(e, t), e = e.sibling;
    else Kd(e);
  }
  function lm(t, e) {
    var l = t.alternate;
    if (l === null) cs(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ms = Rl = !1, Vd(), Fa(e, t), !Rl && !jf) {
            if (t = Dl, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                Lm(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), ms = !0;
          }
          Dl = null;
          break;
        case 5:
          Fa(e, t);
          break;
        case 4:
          n = Rl, Rl = !1, Fa(e, t), Rl && (jf = !0), Rl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? cs(t, !1) : Fa(e, t));
          break;
        case 30:
          n = Rl, a = Vd(), Rl = !1, Fa(e, t), Rl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = Ll(i, o), o = Ll(l.memoizedProps, o);
          var _ = Ql(i.default, i.update);
          _ === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, Ne = 0, e = hs(
            t,
            l,
            e,
            o,
            _,
            i,
            !0
          ), Ne !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (eu(
            t,
            t.memoizedProps.onUpdate
          ), Dl = a) : a !== null && (a.push.apply(a, Dl), Dl = a), Rl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Fa(e, t);
      }
  }
  function xl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Fd(t, e.alternate, e), e = e.sibling;
  }
  function On(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          En(4, l, l.return), On(
            l,
            n
          );
          break;
        case 1:
          ve(l, l.return);
          var a = l.stateNode;
          typeof a.componentWillUnmount == "function" && qd(
            l,
            l.return,
            a
          ), On(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && e_(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ve(l, l.return), l.tag !== 5 && l.tag !== 27 || ei(l), On(
            l,
            n
          );
          break;
        case 6:
          ei(l);
          break;
        case 26:
          ve(l, l.return), a = l.stateNode, l.memoizedState !== null || a === null || Rt || a.parentNode.removeChild(a), On(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && On(
            l,
            n
          );
          break;
        case 30:
          ve(l, l.return), On(
            l,
            n
          );
          break;
        case 7:
          ve(l, l.return);
        default:
          On(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function pl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, a = t, i = e, o = i.flags, _ = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          pl(
            a,
            i,
            l
          ), ti(4, i);
          break;
        case 1:
          if (pl(
            a,
            i,
            l
          ), n = i, a = n.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (x) {
              Ut(n, n.return, x);
            }
          if (n = i, a = n.updateQueue, a !== null) {
            var T = n.stateNode;
            try {
              var D = a.shared.hiddenCallbacks;
              if (D !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < D.length; a++)
                  O0(D[a], T);
            } catch (x) {
              Ut(n, n.return, x);
            }
          }
          _ && o & 64 && Yd(i), Ml(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && jd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || wd(i), pl(
            a,
            i,
            l
          ), _ && n === null && o & 4 && as(i), Ml(i, i.return);
          break;
        case 6:
          wd(i);
          break;
        case 26:
          T = i.stateNode, i.memoizedState !== null || T === null || fe || to(
            oi(T.ownerDocument),
            i.type,
            T
          ), pl(
            a,
            i,
            l
          ), _ && n === null && o & 4 && as(i), Ml(i, i.return);
          break;
        case 12:
          pl(
            a,
            i,
            l
          );
          break;
        case 31:
          pl(
            a,
            i,
            l
          ), _ && o & 4 && Id(a, i);
          break;
        case 13:
          pl(
            a,
            i,
            l
          ), _ && o & 4 && Pd(a, i);
          break;
        case 22:
          i.memoizedState === null && pl(
            a,
            i,
            l
          ), Ml(i, i.return);
          break;
        case 30:
          pl(
            a,
            i,
            l
          ), Ml(i, i.return);
          break;
        case 7:
          Ml(i, i.return);
        default:
          pl(
            a,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function gs(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Xu(l));
  }
  function ys(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Xu(t));
  }
  function rl(t, e, l, n) {
    var a = (l & 335544064) === l;
    if (e.subtreeFlags & (a ? 10262 : 10256))
      for (e = e.child; e !== null; )
        nm(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else a && Zd(e);
  }
  function nm(t, e, l, n) {
    var a = (l & 335544064) === l;
    a && e.alternate === null && e.return !== null && e.return.alternate !== null && Gf(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        rl(
          t,
          e,
          l,
          n
        ), i & 2048 && ti(9, e);
        break;
      case 1:
        rl(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        rl(
          t,
          e,
          l,
          n
        ), a && ms && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Xu(i)));
        break;
      case 12:
        if (i & 2048) {
          rl(
            t,
            e,
            l,
            n
          ), i = e.stateNode;
          try {
            var o = e.memoizedProps, _ = o.id, T = o.onPostCommit;
            typeof T == "function" && T(
              _,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (D) {
            Ut(e, e.return, D);
          }
        } else
          rl(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        rl(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        rl(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        o = e.stateNode, _ = e.alternate, e.memoizedState !== null ? (a && _ !== null && _.memoizedState === null && Gf(_), o._visibility & 2 ? rl(
          t,
          e,
          l,
          n
        ) : ni(
          t,
          e
        )) : (a && _ !== null && _.memoizedState !== null && Gf(e), o._visibility & 2 ? rl(
          t,
          e,
          l,
          n
        ) : (o._visibility |= 2, ka(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && gs(_, e);
        break;
      case 24:
        rl(
          t,
          e,
          l,
          n
        ), i & 2048 && ys(e.alternate, e);
        break;
      case 30:
        a && (i = e.alternate, i !== null && (Nl(i.child, !0), Nl(e.child, !0))), rl(
          t,
          e,
          l,
          n
        );
        break;
      default:
        rl(
          t,
          e,
          l,
          n
        );
    }
  }
  function ka(t, e, l, n, a) {
    for (a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, _ = l, T = n, D = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ka(
            i,
            o,
            _,
            T,
            a
          ), ti(8, o);
          break;
        case 23:
          break;
        case 22:
          var x = o.stateNode;
          o.memoizedState !== null ? x._visibility & 2 ? ka(
            i,
            o,
            _,
            T,
            a
          ) : ni(
            i,
            o
          ) : (x._visibility |= 2, ka(
            i,
            o,
            _,
            T,
            a
          )), a && D & 2048 && gs(
            o.alternate,
            o
          );
          break;
        case 24:
          ka(
            i,
            o,
            _,
            T,
            a
          ), a && D & 2048 && ys(o.alternate, o);
          break;
        default:
          ka(
            i,
            o,
            _,
            T,
            a
          );
      }
      e = e.sibling;
    }
  }
  function ni(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, a = n.flags;
        switch (n.tag) {
          case 22:
            ni(l, n), a & 2048 && gs(
              n.alternate,
              n
            );
            break;
          case 24:
            ni(l, n), a & 2048 && ys(n.alternate, n);
            break;
          default:
            ni(l, n);
        }
        e = e.sibling;
      }
  }
  var ra = 8192;
  function sa(t, e, l) {
    if (t.subtreeFlags & ra)
      for (t = t.child; t !== null; )
        am(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function am(t, e, l) {
    switch (t.tag) {
      case 26:
        sa(
          t,
          e,
          l
        ), t.flags & ra && (t.memoizedState !== null ? jy(
          l,
          yl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && o_(l, t)));
        break;
      case 5:
        sa(
          t,
          e,
          l
        ), t.flags & ra && (t = t.stateNode, (e & 335544128) === e && o_(l, t));
        break;
      case 3:
      case 4:
        var n = yl;
        yl = oi(t.stateNode.containerInfo), sa(
          t,
          e,
          l
        ), yl = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = ra, ra = 16777216, sa(
          t,
          e,
          l
        ), ra = n) : sa(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & ra) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var a = t.stateNode;
          a.paired = null, Ze === null && (Ze = /* @__PURE__ */ new Map()), Ze.set(n, a);
        }
        sa(
          t,
          e,
          l
        );
        break;
      default:
        sa(
          t,
          e,
          l
        );
    }
  }
  function um(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function ai(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ce = n, fm(
            n,
            t
          );
        }
      um(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        im(t), t = t.sibling;
  }
  function im(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ai(t), t.flags & 2048 && En(9, t, t.return);
        break;
      case 3:
        ai(t);
        break;
      case 12:
        ai(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Lf(t)) : ai(t);
        break;
      default:
        ai(t);
    }
  }
  function Lf(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ce = n, fm(
            n,
            t
          );
        }
      um(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          En(8, e, e.return), Lf(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Lf(e));
          break;
        default:
          Lf(e);
      }
      t = t.sibling;
    }
  }
  function fm(t, e) {
    for (; ce !== null; ) {
      var l = ce;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          En(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Xu(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, ce = n;
      else
        t: for (l = t; ce !== null; ) {
          n = ce;
          var a = n.sibling, i = n.return;
          if (Wd(n), n === l) {
            ce = null;
            break t;
          }
          if (a !== null) {
            a.return = i, ce = a;
            break t;
          }
          ce = i;
        }
    }
  }
  var B1 = {
    getCacheForType: function(t) {
      var e = de(Pt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return de(Pt).controller.signal;
    }
  }, Y1 = typeof WeakMap == "function" ? WeakMap : Map, Ct = 0, Yt = null, pt = null, St = 0, xt = 0, Ke = null, zn = !1, Wa = !1, ps = !1, Pl = 0, kt = 0, An = 0, oa = 0, Qf = 0, Je = 0, $a = 0, ui = null, Re = null, Ts = !1, Zf = 0, cm = 0, Kf = 1 / 0, Jf = null, Mn = null, Qt = 0, Tl = null, ha = null, Ul = 0, Ss = 0, bs = null, rm = null, Ia = null, Pa = null, tu = null, ii = 0, Ff = null;
  function Fe() {
    return (Ct & 2) !== 0 && St !== 0 ? St & -St : P.T !== null ? xs() : hh();
  }
  function sm() {
    if (Je === 0)
      if ((St & 536870912) === 0 || _t) {
        var t = Xi;
        Xi <<= 1, (Xi & 3932160) === 0 && (Xi = 262144), Je = t;
      } else Je = 536870912;
    return t = me.current, t !== null && (t.flags |= 32), Je;
  }
  function eu(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = Qm(
        Ll(t.memoizedProps, l)
      )), Pa === null && (Pa = []), Pa.push(e.bind(null, n));
    }
  }
  function xe(t, e, l) {
    (t === Yt && (xt === 2 || xt === 9) || t.cancelPendingCommit !== null) && (lu(t, 0), Dn(
      t,
      St,
      Je,
      !1
    )), Mu(t, l), ((Ct & 2) === 0 || t !== Yt) && (t === Yt && ((Ct & 2) === 0 && (oa |= l), kt === 4 && Dn(
      t,
      St,
      Je,
      !1
    )), Hl(t));
  }
  function om(t, e, l) {
    if ((Ct & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Au(t, e), a = n ? G1(t, e) : Os(t, e, !0), i = n;
    do {
      if (a === 0) {
        Wa && !n && Dn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !q1(l)) {
          a = Os(t, e, !1), i = !1;
          continue;
        }
        if (a === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var o = 0;
          else
            o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            e = o;
            t: {
              var _ = t;
              a = ui;
              var T = _.current.memoizedState.isDehydrated;
              if (T && (lu(_, o).flags |= 256), o = Os(
                _,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (ps && !T) {
                  _.errorRecoveryDisabledLanes |= i, oa |= i, a = 4;
                  break t;
                }
                i = Re, Re = a, i !== null && (Re === null ? Re = i : Re.push.apply(
                  Re,
                  i
                ));
              }
              a = o;
            }
            if (i = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          lu(t, 0), Dn(t, e, 0, !0);
          break;
        }
        t: {
          switch (n = t, i = a, i) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Dn(
                n,
                e,
                Je,
                !zn
              );
              break t;
            case 2:
              Re = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (a = Zf + 300 - Ge(), 10 < a)) {
            if (Dn(
              n,
              e,
              Je,
              !zn
            ), Li(n, 0, !0) !== 0) break t;
            Ul = e, n.timeoutHandle = Ls(
              hm.bind(
                null,
                n,
                l,
                Re,
                Jf,
                Ts,
                e,
                Je,
                oa,
                $a,
                zn,
                i,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break t;
          }
          hm(
            n,
            l,
            Re,
            Jf,
            Ts,
            e,
            Je,
            oa,
            $a,
            zn,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Hl(t);
  }
  function hm(t, e, l, n, a, i, o, _, T, D, x, Y, z, C) {
    t.timeoutHandle = -1;
    var J = e.subtreeFlags, I = (i & 335544064) === i;
    if (Y = null, (I || J & 8192 || (J & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ol
    }, Ze = null, am(
      e,
      i,
      Y
    ), I && (J = Y, I = t.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (J.count++, J.waitingForViewTransition = !0, J = mi.bind(J), I.finished.then(J, J))), J = (i & 62914560) === i ? Zf - Ge() : (i & 4194048) === i ? cm - Ge() : 0, J = Xy(
      Y,
      J
    ), J !== null)) {
      Ul = i, t.cancelPendingCommit = J(
        Tm.bind(
          null,
          t,
          e,
          i,
          l,
          n,
          a,
          o,
          _,
          T,
          D,
          x,
          Y,
          null,
          z,
          C
        )
      ), Dn(t, i, o, !D);
      return;
    }
    Tm(
      t,
      e,
      i,
      l,
      n,
      a,
      o,
      _,
      T,
      D,
      x,
      Y
    );
  }
  function q1(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var a = l[n], i = a.getSnapshot;
          a = a.value;
          try {
            if (!Le(i(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function Dn(t, e, l, n) {
    e = fh(t, e), e &= ~Qf, e &= ~oa, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var a = e; 0 < a; ) {
      var i = 31 - Xe(a), o = 1 << i;
      n[i] = -1, a &= ~o;
    }
    l !== 0 && rh(t, l, e);
  }
  function kf() {
    return (Ct & 6) === 0 ? (fi(0), !1) : !0;
  }
  function Es() {
    if (pt !== null) {
      if (xt === 0)
        var t = pt.return;
      else
        t = pt, Jl = Pn = null, Rr(t), Va = null, Qu = 0, t = pt;
      for (; t !== null; )
        Bd(t.alternate, t), t = t.return;
      pt = null;
    }
  }
  function lu(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, fy(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Ul = 0, Es(), Yt = t, pt = l = Zl(t.current, null), St = e, xt = 0, Ke = null, zn = !1, Wa = Au(t, e), ps = !1, $a = Je = Qf = oa = An = kt = 0, Re = ui = null, Ts = !1, Pl = fh(t, e), lf(), l;
  }
  function dm(t, e) {
    ht = null, P.H = Df, e === Xa || e === mf ? (e = T0(), xt = 3) : e === yr ? (e = T0(), xt = 4) : xt = e === Kr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ke = e, pt === null && (kt = 1, Nf(
      t,
      ul(e, t.current)
    ));
  }
  function mm() {
    var t = me.current;
    return t === null ? !0 : (St & 4194048) === St ? Te === null : (St & 62914560) === St || (St & 536870912) !== 0 ? t === Te : !1;
  }
  function _m() {
    var t = P.H;
    return P.H = Df, t === null ? Df : t;
  }
  function vm() {
    var t = P.A;
    return P.A = B1, t;
  }
  function Wf() {
    kt = 4, zn || (St & 4194048) !== St && me.current !== null || (Wa = !0), (An & 134217727) === 0 && (oa & 134217727) === 0 || Yt === null || Dn(
      Yt,
      St,
      Je,
      !1
    );
  }
  function Os(t, e, l) {
    var n = Ct;
    Ct |= 2;
    var a = _m(), i = vm();
    (Yt !== t || St !== e) && (Jf = null, lu(t, e)), e = !1;
    var o = kt;
    t: do
      try {
        if (xt !== 0 && pt !== null) {
          var _ = pt, T = Ke;
          switch (xt) {
            case 8:
              Es(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              me.current === null && (e = !0);
              var D = xt;
              if (xt = 0, Ke = null, nu(t, _, T, D), l && Wa) {
                o = 0;
                break t;
              }
              break;
            default:
              D = xt, xt = 0, Ke = null, nu(t, _, T, D);
          }
        }
        w1(), o = kt;
        break;
      } catch (x) {
        dm(t, x);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Jl = Pn = null, Ct = n, P.H = a, P.A = i, pt === null && (Yt = null, St = 0, lf()), o;
  }
  function w1() {
    for (; pt !== null; ) gm(pt);
  }
  function G1(t, e) {
    var l = Ct;
    Ct |= 2;
    var n = _m(), a = vm();
    Yt !== t || St !== e ? (Jf = null, Kf = Ge() + 500, lu(t, e)) : Wa = Au(
      t,
      e
    );
    t: do
      try {
        if (xt !== 0 && pt !== null) {
          e = pt;
          var i = Ke;
          e: switch (xt) {
            case 1:
              xt = 0, Ke = null, nu(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (y0(i)) {
                xt = 0, Ke = null, ym(e);
                break;
              }
              e = function() {
                xt !== 2 && xt !== 9 || Yt !== t || (xt = 7), Hl(t);
              }, i.then(e, e);
              break t;
            case 3:
              xt = 7;
              break t;
            case 4:
              xt = 5;
              break t;
            case 7:
              y0(i) ? (xt = 0, Ke = null, ym(e)) : (xt = 0, Ke = null, nu(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (pt.tag) {
                case 26:
                  o = pt.memoizedState;
                case 5:
                case 27:
                  var _ = pt;
                  if (o ? r_(o) : _.stateNode.complete) {
                    xt = 0, Ke = null;
                    var T = _.sibling;
                    if (T !== null) pt = T;
                    else {
                      var D = _.return;
                      D !== null ? (pt = D, $f(D)) : pt = null;
                    }
                    break e;
                  }
              }
              xt = 0, Ke = null, nu(t, e, i, 5);
              break;
            case 6:
              xt = 0, Ke = null, nu(t, e, i, 6);
              break;
            case 8:
              Es(), kt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        j1();
        break;
      } catch (x) {
        dm(t, x);
      }
    while (!0);
    return Jl = Pn = null, P.H = n, P.A = a, Ct = l, pt !== null ? 0 : (Yt = null, St = 0, lf(), kt);
  }
  function j1() {
    for (; pt !== null && !ng(); )
      gm(pt);
  }
  function gm(t) {
    var e = Ud(t.alternate, t, Pl);
    t.memoizedProps = t.pendingProps, e === null ? $f(t) : pt = e;
  }
  function ym(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Ad(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          St
        );
        break;
      case 11:
        e = Ad(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          St
        );
        break;
      case 5:
        Rr(e);
        var n = e;
        n === ie && (_t ? (rf(n), n.tag === 5 && n.stateNode != null && (jt = n.stateNode)) : (rf(n), _t = !0));
      default:
        Bd(l, e), e = pt = f0(e, Pl), e = Ud(l, e, Pl);
    }
    t.memoizedProps = t.pendingProps, e === null ? $f(t) : pt = e;
  }
  function nu(t, e, l, n) {
    Jl = Pn = null, Rr(e), Va = null, Qu = 0;
    var a = e.return;
    try {
      if (M1(
        t,
        a,
        e,
        l,
        St
      )) {
        kt = 1, Nf(
          t,
          ul(l, t.current)
        ), pt = null;
        return;
      }
    } catch (i) {
      if (a !== null) throw pt = a, i;
      kt = 1, Nf(
        t,
        ul(l, t.current)
      ), pt = null;
      return;
    }
    e.flags & 32768 ? (_t || n === 1 ? t = !0 : Wa || (St & 536870912) !== 0 ? t = !1 : (zn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = me.current, n !== null && n.tag === 13 && (n.flags |= 16384))), pm(e, t)) : $f(e);
  }
  function $f(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        pm(
          e,
          zn
        );
        return;
      }
      t = e.return;
      var l = R1(
        e.alternate,
        e,
        Pl
      );
      if (l !== null) {
        pt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        pt = e;
        return;
      }
      pt = e = t;
    } while (e !== null);
    kt === 0 && (kt = 5);
  }
  function pm(t, e) {
    do {
      var l = x1(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, pt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        pt = t;
        return;
      }
      pt = t = l;
    } while (t !== null);
    kt = 6, pt = null;
  }
  function Tm(t, e, l, n, a, i, o, _, T, D, x, Y) {
    t.cancelPendingCommit = null;
    do
      If();
    while (Qt !== 0);
    if ((Ct & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Yt && (pt = Yt = null, St = 0), ha = e, Tl = t, Ul = l, bs = a, rm = n, X1(
        t,
        e,
        l,
        o,
        _,
        T,
        Y
      );
    }
  }
  function X1(t, e, l, n, a, i, o) {
    var _ = e.lanes | e.childLanes;
    if (Ss = _, _ |= ur, dg(
      t,
      l,
      _,
      n,
      a,
      i
    ), Pa = null, (l & 335544064) === l ? (tu = _1(t), n = 10262) : (tu = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, J1(Gi, function() {
      return Ds(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), qf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = P.T, P.T = null, a = ct.p, ct.p = 2, i = Ct, Ct |= 4;
      try {
        U1(t, e, l);
      } finally {
        Ct = i, ct.p = a, P.T = n;
      }
    }
    Qt = 1, qf ? Ia = dy(
      o,
      t.containerInfo,
      tu,
      zs,
      As,
      L1,
      Ms,
      Ds,
      V1
    ) : (zs(), As(), Ms());
  }
  function V1(t) {
    if (Qt !== 0) {
      var e = Tl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function L1() {
    Qt === 3 && (Qt = 0, lm(ha, Tl), Qt = 4);
  }
  function zs() {
    if (Qt === 1) {
      Qt = 0;
      var t = Tl, e = ha, l = Ul, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = P.T, P.T = null;
        var a = ct.p;
        ct.p = 2;
        var i = Ct;
        Ct |= 4;
        try {
          li = jf = !1, tm(e, t, l), l = js;
          var o = $h(t.containerInfo), _ = l.focusedElem, T = l.selectionRange;
          if (o !== _ && _ && _.ownerDocument && Wh(
            _.ownerDocument.documentElement,
            _
          )) {
            if (T !== null && tr(_)) {
              var D = T.start, x = T.end;
              if (x === void 0 && (x = D), "selectionStart" in _)
                _.selectionStart = D, _.selectionEnd = Math.min(
                  x,
                  _.value.length
                );
              else {
                var Y = _.ownerDocument || document, z = Y && Y.defaultView || window;
                if (z.getSelection) {
                  var C = z.getSelection(), J = _.textContent.length, I = Math.min(T.start, J), dt = T.end === void 0 ? I : Math.min(T.end, J);
                  !C.extend && I > dt && (o = dt, dt = I, I = o);
                  var A = kh(
                    _,
                    I
                  ), O = kh(
                    _,
                    dt
                  );
                  if (A && O && (C.rangeCount !== 1 || C.anchorNode !== A.node || C.anchorOffset !== A.offset || C.focusNode !== O.node || C.focusOffset !== O.offset)) {
                    var N = Y.createRange();
                    N.setStart(A.node, A.offset), C.removeAllRanges(), I > dt ? (C.addRange(N), C.extend(O.node, O.offset)) : (N.setEnd(O.node, O.offset), C.addRange(N));
                  }
                }
              }
            }
            for (Y = [], C = _; C = C.parentNode; )
              C.nodeType === 1 && Y.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof _.focus == "function" && _.focus(), _ = 0; _ < Y.length; _++) {
              var B = Y[_];
              B.element.scrollLeft = B.left, B.element.scrollTop = B.top;
            }
          }
          ou = !!Gs, js = Gs = null;
        } finally {
          Ct = i, ct.p = a, P.T = n;
        }
      }
      t.current = e, Qt = 2;
    }
  }
  function As() {
    if (Qt === 2) {
      Qt = 0;
      var t = Tl, e = ha, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = P.T, P.T = null;
        var n = ct.p;
        ct.p = 2;
        var a = Ct;
        Ct |= 4;
        try {
          Fd(t, e.alternate, e);
        } finally {
          Ct = a, ct.p = n, P.T = l;
        }
      }
      Qt = 3;
    }
  }
  function Ms() {
    if (Qt === 4 || Qt === 3) {
      Qt = 0;
      var t = Ia;
      Ia = null, ag();
      var e = Tl, l = ha, n = Ul, a = rm, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Qt = 5 : (Qt = 0, ha = Tl = null, Sm(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Mn = null), Yc(n), l = l.stateNode, je && typeof je.onCommitFiberRoot == "function")
        try {
          je.onCommitFiberRoot(
            zu,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        l = P.T, i = ct.p, ct.p = 2, P.T = null;
        try {
          for (var o = e.onRecoverableError, _ = 0; _ < a.length; _++) {
            var T = a[_];
            o(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          P.T = l, ct.p = i;
        }
      }
      if (a = Pa, o = tu, tu = null, a !== null && (Pa = null, o === null && (o = []), t !== null))
        for (T = 0; T < a.length; T++)
          l = (0, a[T])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (Ul & 3) !== 0 && If(), Hl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === Ff ? ii++ : (ii = 0, Ff = e) : (ii = 0, Ff = null), fi(0);
    }
  }
  function Sm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Xu(e)));
  }
  function If() {
    return Ia !== null && (Ia.skipTransition(), Ia = null), zs(), As(), Ms(), Ds();
  }
  function Ds() {
    if (Qt !== 5) return !1;
    var t = Tl, e = Ss;
    Ss = 0;
    var l = Yc(Ul), n = P.T, a = ct.p;
    try {
      ct.p = 32 > l ? 32 : l, P.T = null, l = bs, bs = null;
      var i = Tl, o = Ul;
      if (Qt = 0, ha = Tl = null, Ul = 0, (Ct & 6) !== 0) throw Error(f(331));
      var _ = Ct;
      if (Ct |= 4, im(i.current), nm(
        i,
        i.current,
        o,
        l
      ), Ct = _, fi(0, !1), je && typeof je.onPostCommitFiberRoot == "function")
        try {
          je.onPostCommitFiberRoot(zu, i);
        } catch {
        }
      return !0;
    } finally {
      ct.p = a, P.T = n, Sm(t, e);
    }
  }
  function bm(t, e, l) {
    e = ul(l, e), e = Zr(t.stateNode, e, 2), t = pn(t, e, 2), t !== null && (Mu(t, 2), Hl(t));
  }
  function Ut(t, e, l) {
    if (t.tag === 3)
      bm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          bm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Mn === null || !Mn.has(n))) {
            t = ul(l, t), l = yd(2), n = pn(e, l, 2), n !== null && (pd(
              l,
              n,
              e,
              t
            ), Mu(n, 2), Hl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function Ns(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new Y1();
      var a = /* @__PURE__ */ new Set();
      n.set(e, a);
    } else
      a = n.get(e), a === void 0 && (a = /* @__PURE__ */ new Set(), n.set(e, a));
    a.has(l) || (ps = !0, a.add(l), t = Q1.bind(null, t, e, l), e.then(t, t));
  }
  function Q1(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Yt === t && (St & l) === l && ((kt === 4 || kt === 3 && (St & 62914560) === St && 300 > Ge() - Zf) && (Ct & 2) === 0 ? lu(t, 0) : Qf |= l, $a === St && ($a = 0)), Hl(t);
  }
  function Em(t, e) {
    e === 0 && (e = ch()), t = Wn(t, e), t !== null && (Mu(t, e), Hl(t));
  }
  function Z1(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Em(t, l);
  }
  function K1(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode, a = t.memoizedState;
        a !== null && (l = a.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    n !== null && n.delete(e), Em(t, l);
  }
  function J1(t, e) {
    return xc(t, e);
  }
  var au = null, uu = null, Cs = !1, Pf = !1, Rs = !1, Nn = 0;
  function Hl(t) {
    t !== uu && t.next === null && (uu === null ? au = uu = t : uu = uu.next = t), Pf = !0, Cs || (Cs = !0, k1());
  }
  function fi(t, e) {
    if (!Rs && Pf) {
      Rs = !0;
      do
        for (var l = !1, n = au; n !== null; ) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var i = 0;
            else {
              var o = n.suspendedLanes, _ = n.pingedLanes;
              i = (1 << 31 - Xe(42 | t) + 1) - 1, i &= a & ~(o & ~_), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Mm(n, i));
          } else
            i = St, i = Li(
              n,
              n === Yt ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || Au(n, i) || (l = !0, Mm(n, i));
          n = n.next;
        }
      while (l);
      Rs = !1;
    }
  }
  function F1() {
    Om();
  }
  function Om() {
    Pf = Cs = !1;
    var t = 0;
    Nn !== 0 && iy() && (t = Nn);
    for (var e = Ge(), l = null, n = au; n !== null; ) {
      var a = n.next, i = zm(n, e);
      i === 0 ? (n.next = null, l === null ? au = a : l.next = a, a === null && (uu = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (Pf = !0)), n = a;
    }
    Qt !== 0 && Qt !== 5 || fi(t), Nn !== 0 && (Nn = 0);
  }
  function zm(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - Xe(i), _ = 1 << o, T = a[o];
      T === -1 ? ((_ & l) === 0 || (_ & n) !== 0) && (a[o] = hg(_, e)) : T <= e && (t.expiredLanes |= _), i &= ~_;
    }
    if (e = Yt, l = St, l = Li(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (xt === 2 || xt === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && Uc(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Au(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && Uc(n), Yc(l)) {
        case 2:
        case 8:
          l = uh;
          break;
        case 32:
          l = Gi;
          break;
        case 268435456:
          l = ih;
          break;
        default:
          l = Gi;
      }
      return n = Am.bind(null, t), l = xc(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Uc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Am(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (If() && t.callbackNode !== l)
      return null;
    var n = St;
    return n = Li(
      t,
      t === Yt ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (om(t, n, e), zm(t, Ge()), t.callbackNode != null && t.callbackNode === l ? Am.bind(null, t) : null);
  }
  function Mm(t, e) {
    if (If()) return null;
    om(t, e, !0);
  }
  function k1() {
    cy(function() {
      (Ct & 6) !== 0 ? xc(
        ah,
        F1
      ) : Om();
    });
  }
  function xs() {
    if (Nn === 0) {
      var t = la;
      t === 0 && (t = ji, ji <<= 1, (ji & 261888) === 0 && (ji = 256)), Nn = t;
    }
    return Nn;
  }
  function Dm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Fi(t);
  }
  function W1(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var i = Dm(
        (a[Me] || null).action
      ), o = n.submitter;
      o && (e = (e = o[Me] || null) ? Dm(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
      var _ = new Ii(
        "action",
        "action",
        null,
        n,
        a
      );
      t.push({
        event: _,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (Nn !== 0) {
                  var T = new FormData(a, o);
                  jr(
                    l,
                    {
                      pending: !0,
                      data: T,
                      method: a.method,
                      action: i
                    },
                    null,
                    T
                  );
                }
              } else
                typeof i == "function" && (_.preventDefault(), T = new FormData(a, o), jr(
                  l,
                  {
                    pending: !0,
                    data: T,
                    method: a.method,
                    action: i
                  },
                  i,
                  T
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Us = 0; Us < ar.length; Us++) {
    var Hs = ar[Us], $1 = Hs.toLowerCase(), I1 = Hs[0].toUpperCase() + Hs.slice(1);
    vl(
      $1,
      "on" + I1
    );
  }
  vl(t0, "onAnimationEnd"), vl(e0, "onAnimationIteration"), vl(l0, "onAnimationStart"), vl("dblclick", "onDoubleClick"), vl("focusin", "onFocus"), vl("focusout", "onBlur"), vl(f1, "onTransitionRun"), vl(c1, "onTransitionStart"), vl(r1, "onTransitionCancel"), vl(n0, "onTransitionEnd"), Ma("onMouseEnter", ["mouseout", "mouseover"]), Ma("onMouseLeave", ["mouseout", "mouseover"]), Ma("onPointerEnter", ["pointerout", "pointerover"]), Ma("onPointerLeave", ["pointerout", "pointerover"]), Jn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Jn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Jn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Jn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Jn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Jn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ci = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), P1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ci)
  );
  function Nm(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], a = n.event;
      n = n.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var _ = n[o], T = _.instance, D = _.currentTarget;
            if (_ = _.listener, T !== i && a.isPropagationStopped())
              break t;
            i = _, a.currentTarget = D;
            try {
              i(a);
            } catch (x) {
              ef(x);
            }
            a.currentTarget = null, i = T;
          }
        else
          for (o = 0; o < n.length; o++) {
            if (_ = n[o], T = _.instance, D = _.currentTarget, _ = _.listener, T !== i && a.isPropagationStopped())
              break t;
            i = _, a.currentTarget = D;
            try {
              i(a);
            } catch (x) {
              ef(x);
            }
            a.currentTarget = null, i = T;
          }
      }
    }
  }
  function Tt(t, e) {
    var l = e[mh];
    l === void 0 && (l = e[mh] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (Cm(e, t, 2, !1), l.add(n));
  }
  function Bs(t, e, l) {
    var n = 0;
    e && (n |= 4), Cm(
      l,
      t,
      n,
      e
    );
  }
  var tc = "_reactListening" + Math.random().toString(36).slice(2);
  function Ys(t) {
    if (!t[tc]) {
      t[tc] = !0, gh.forEach(function(l) {
        l !== "selectionchange" && (P1.has(l) || Bs(l, !1, t), Bs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[tc] || (e[tc] = !0, Bs("selectionchange", !1, e));
    }
  }
  function Cm(t, e, l, n) {
    switch (p_(e)) {
      case 2:
        var a = Zy;
        break;
      case 8:
        a = Ky;
        break;
      default:
        a = lo;
    }
    l = a.bind(
      null,
      e,
      l,
      t
    ), a = void 0, !Qc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (a = !0), n ? a !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: a
    }) : t.addEventListener(e, l, !0) : a !== void 0 ? t.addEventListener(e, l, {
      passive: a
    }) : t.addEventListener(e, l, !1);
  }
  function qs(t, e, l, n, a) {
    var i = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var _ = n.stateNode.containerInfo;
          if (_ === a) break;
          if (o === 4)
            for (o = n.return; o !== null; ) {
              var T = o.tag;
              if ((T === 3 || T === 4) && o.stateNode.containerInfo === a)
                return;
              o = o.return;
            }
          for (; _ !== null; ) {
            if (o = Kn(_), o === null) return;
            if (T = o.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              n = i = o;
              continue t;
            }
            _ = _.parentNode;
          }
        }
        n = n.return;
      }
    Ch(function() {
      var D = i, x = Vc(l), Y = [];
      t: {
        var z = a0.get(t);
        if (z !== void 0) {
          var C = Ii, J = t;
          switch (t) {
            case "keypress":
              if (Wi(l) === 0) break t;
            case "keydown":
            case "keyup":
              C = qg;
              break;
            case "focusin":
              J = "focus", C = Fc;
              break;
            case "focusout":
              J = "blur", C = Fc;
              break;
            case "beforeblur":
            case "afterblur":
              C = Fc;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = Uh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = zg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = Vg;
              break;
            case t0:
            case e0:
            case l0:
              C = Dg;
              break;
            case n0:
              C = Qg;
              break;
            case "scroll":
            case "scrollend":
              C = Eg;
              break;
            case "wheel":
              C = Kg;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = Cg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = Bh;
              break;
            case "submit":
              C = jg;
              break;
            case "toggle":
            case "beforetoggle":
              C = Fg;
          }
          var I = (e & 4) !== 0, dt = !I && (t === "scroll" || t === "scrollend"), A = I ? z !== null ? z + "Capture" : null : z;
          I = [];
          for (var O = D, N; O !== null; ) {
            var B = O;
            if (N = B.stateNode, B = B.tag, B !== 5 && B !== 26 && B !== 27 || N === null || A === null || (B = Cu(O, A), B != null && I.push(
              ri(O, B, N)
            )), dt) break;
            O = O.return;
          }
          0 < I.length && (z = new C(
            z,
            J,
            null,
            l,
            x
          ), Y.push({ event: z, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (C = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", C && l !== Xc && (J = l.relatedTarget || l.fromElement) && (Kn(J) || J[Oa]))
            break t;
          (z || C) && (J = x.window === x ? x : (C = x.ownerDocument) ? C.defaultView || C.parentWindow : window, z ? (C = l.relatedTarget || l.toElement, z = D, C = C ? Kn(C) : null, C !== null && (dt = s(C), I = C.tag, C !== dt || I !== 5 && I !== 27 && I !== 6) && (C = null)) : (z = null, C = D), z !== C && (I = Uh, B = "onMouseLeave", A = "onMouseEnter", O = "mouse", (t === "pointerout" || t === "pointerover") && (I = Bh, B = "onPointerLeave", A = "onPointerEnter", O = "pointer"), dt = z == null ? J : Nu(z), N = C == null ? J : Nu(C), J = new I(
            B,
            O + "leave",
            z,
            l,
            x
          ), J.target = dt, J.relatedTarget = N, B = null, Kn(x) === D && (I = new I(
            A,
            O + "enter",
            C,
            l,
            x
          ), I.target = N, I.relatedTarget = dt, B = I), dt = B, I = z && C ? F(
            z,
            C,
            ty
          ) : null, z !== null && Rm(
            Y,
            J,
            z,
            I,
            !1
          ), C !== null && dt !== null && Rm(
            Y,
            dt,
            C,
            I,
            !0
          )));
        }
        t: {
          if (z = D ? Nu(D) : window, C = z.nodeName && z.nodeName.toLowerCase(), C === "select" || C === "input" && z.type === "file")
            var $ = Lh;
          else if (Xh(z))
            if (Qh)
              $ = a1;
            else {
              $ = l1;
              var bt = e1;
            }
          else
            C = z.nodeName, !C || C.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? D && jc(D.elementType) && ($ = Lh) : $ = n1;
          if ($ && ($ = $(t, D))) {
            Vh(
              Y,
              $,
              l,
              x
            );
            break t;
          }
          bt && bt(t, z, D);
        }
        switch (bt = D ? Nu(D) : window, t) {
          case "focusin":
            (Xh(bt) || bt.contentEditable === "true") && (Ua = bt, er = D, wu = null);
            break;
          case "focusout":
            wu = er = Ua = null;
            break;
          case "mousedown":
            lr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            lr = !1, Ih(Y, l, x);
            break;
          case "selectionchange":
            if (i1) break;
          case "keydown":
          case "keyup":
            Ih(Y, l, x);
        }
        var at;
        if (Wc)
          t: {
            switch (t) {
              case "compositionstart":
                var it = "onCompositionStart";
                break t;
              case "compositionend":
                it = "onCompositionEnd";
                break t;
              case "compositionupdate":
                it = "onCompositionUpdate";
                break t;
            }
            it = void 0;
          }
        else
          xa ? Gh(t, l) && (it = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (it = "onCompositionStart");
        it && (Yh && l.locale !== "ko" && (xa || it !== "onCompositionStart" ? it === "onCompositionEnd" && xa && (at = Rh()) : (sn = x, Zc = "value" in sn ? sn.value : sn.textContent, xa = !0)), bt = ec(D, it), 0 < bt.length && (it = new Hh(
          it,
          t,
          null,
          l,
          x
        ), Y.push({ event: it, listeners: bt }), at ? it.data = at : (at = jh(l), at !== null && (it.data = at)))), (at = Wg ? $g(t, l) : Ig(t, l)) && (it = ec(D, "onBeforeInput"), 0 < it.length && (bt = new Hh(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          x
        ), Y.push({
          event: bt,
          listeners: it
        }), bt.data = at)), W1(
          Y,
          t,
          D,
          l,
          x
        );
      }
      Nm(Y, e);
    });
  }
  function ri(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function ec(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var a = t, i = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || i === null || (a = Cu(t, l), a != null && n.unshift(
        ri(t, a, i)
      ), a = Cu(t, e), a != null && n.push(
        ri(t, a, i)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function ty(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Rm(t, e, l, n, a) {
    for (var i = e._reactName, o = []; l !== null && l !== n; ) {
      var _ = l, T = _.alternate, D = _.stateNode;
      if (_ = _.tag, T !== null && T === n) break;
      _ !== 5 && _ !== 26 && _ !== 27 || D === null || (T = D, a ? (D = Cu(l, i), D != null && o.unshift(
        ri(l, D, T)
      )) : a || (D = Cu(l, i), D != null && o.push(
        ri(l, D, T)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var ey = /\r\n?/g, ly = /\u0000|\uFFFD/g;
  function xm(t) {
    return (typeof t == "string" ? t : "" + t).replace(ey, `
`).replace(ly, "");
  }
  function Um(t, e) {
    return e = xm(e), xm(t) === e;
  }
  function Ht(t, e, l, n, a, i) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Na(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Na(t, "" + n);
        else return;
        break;
      case "className":
        Ji(t, "class", n);
        break;
      case "tabIndex":
        Ji(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ji(t, l, n);
        break;
      case "style":
        Dh(t, n, i);
        return;
      case "data":
        if (e !== "object") {
          Ji(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Fi(n), t.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Ht(t, e, "name", a.name, a, null), Ht(
            t,
            e,
            "formEncType",
            a.formEncType,
            a,
            null
          ), Ht(
            t,
            e,
            "formMethod",
            a.formMethod,
            a,
            null
          ), Ht(
            t,
            e,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (Ht(t, e, "encType", a.encType, a, null), Ht(t, e, "method", a.method, a, null), Ht(t, e, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Fi(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = Ol);
        return;
      case "onScroll":
        n != null && Tt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Tt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(f(60));
            i?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Fi(n), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
        break;
      case "popover":
        Tt("beforetoggle", t), Tt("toggle", t), Ki(t, "popover", n);
        break;
      case "xlinkActuate":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Xl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Xl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Xl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Ki(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Sg.get(l) || l, Ki(t, l, n);
        else return;
    }
    Nt = !0;
  }
  function ws(t, e, l, n, a, i) {
    switch (l) {
      case "style":
        Dh(t, n, i);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(f(60));
            i?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Na(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Na(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && Tt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && Tt("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = Ol);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!yh.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (a = l.endsWith("Capture"), i = l.slice(2, a ? l.length - 7 : void 0), e = t[Me] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, a), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, a);
              break t;
            }
            Nt = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : Ki(t, l, n);
          }
        return;
    }
    Nt = !0;
  }
  function ge(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Tt("error", t), Tt("load", t);
        var n = !1, a = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var o = l[i];
            if (o != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  Ht(t, e, i, o, l, null);
              }
          }
        a && Ht(t, e, "srcSet", l.srcSet, l, null), n && Ht(t, e, "src", l.src, l, null);
        return;
      case "input":
        Tt("invalid", t);
        var _ = i = o = a = null, T = null, D = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var x = l[n];
            if (x != null)
              switch (n) {
                case "name":
                  a = x;
                  break;
                case "type":
                  o = x;
                  break;
                case "checked":
                  T = x;
                  break;
                case "defaultChecked":
                  D = x;
                  break;
                case "value":
                  i = x;
                  break;
                case "defaultValue":
                  _ = x;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (x != null)
                    throw Error(f(137, e));
                  break;
                default:
                  Ht(t, e, n, x, l, null);
              }
          }
        Oh(
          t,
          i,
          _,
          T,
          D,
          o,
          a,
          !1
        );
        return;
      case "select":
        Tt("invalid", t), n = o = i = null;
        for (a in l)
          if (l.hasOwnProperty(a) && (_ = l[a], _ != null))
            switch (a) {
              case "value":
                i = _;
                break;
              case "defaultValue":
                o = _;
                break;
              case "multiple":
                n = _;
              default:
                Ht(t, e, a, _, l, null);
            }
        e = i, l = o, t.multiple = !!n, e != null ? Da(t, !!n, e, !1) : l != null && Da(t, !!n, l, !0);
        return;
      case "textarea":
        Tt("invalid", t), i = a = n = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (_ = l[o], _ != null))
            switch (o) {
              case "value":
                n = _;
                break;
              case "defaultValue":
                a = _;
                break;
              case "children":
                i = _;
                break;
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(f(91));
                break;
              default:
                Ht(t, e, o, _, l, null);
            }
        Ah(t, n, a, i);
        return;
      case "option":
        for (T in l)
          l.hasOwnProperty(T) && (n = l[T], n != null) && (T === "selected" ? t.selected = n && typeof n != "function" && typeof n != "symbol" : Ht(t, e, T, n, l, null));
        return;
      case "dialog":
        Tt("beforetoggle", t), Tt("toggle", t), Tt("cancel", t), Tt("close", t);
        break;
      case "iframe":
      case "object":
        Tt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < ci.length; n++)
          Tt(ci[n], t);
        break;
      case "image":
        Tt("error", t), Tt("load", t);
        break;
      case "details":
        Tt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Tt("error", t), Tt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (D in l)
          if (l.hasOwnProperty(D) && (n = l[D], n != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                Ht(t, e, D, n, l, null);
            }
        return;
      default:
        if (jc(e)) {
          for (x in l)
            l.hasOwnProperty(x) && (n = l[x], n !== void 0 && ws(
              t,
              e,
              x,
              n,
              l,
              void 0
            ));
          return;
        }
    }
    for (_ in l)
      l.hasOwnProperty(_) && (n = l[_], n != null && Ht(t, e, _, n, l, null));
  }
  var ny = {};
  function ay(t, e, l, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var a = null, i = null, o = null, _ = null, T = null, D = null, x = null;
        for (C in l) {
          var Y = l[C];
          if (l.hasOwnProperty(C) && Y != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = Y;
              default:
                n.hasOwnProperty(C) || Ht(t, e, C, null, n, Y);
            }
        }
        for (var z in n) {
          var C = n[z];
          if (Y = l[z], n.hasOwnProperty(z) && (C != null || Y != null))
            switch (z) {
              case "type":
                C !== Y && (Nt = !0), i = C;
                break;
              case "name":
                C !== Y && (Nt = !0), a = C;
                break;
              case "checked":
                C !== Y && (Nt = !0), D = C;
                break;
              case "defaultChecked":
                C !== Y && (Nt = !0), x = C;
                break;
              case "value":
                C !== Y && (Nt = !0), o = C;
                break;
              case "defaultValue":
                C !== Y && (Nt = !0), _ = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(f(137, e));
                break;
              default:
                C !== Y && Ht(
                  t,
                  e,
                  z,
                  C,
                  n,
                  Y
                );
            }
        }
        wc(
          t,
          o,
          _,
          T,
          D,
          x,
          i,
          a
        );
        return;
      case "select":
        C = o = _ = z = null;
        for (i in l)
          if (T = l[i], l.hasOwnProperty(i) && T != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                C = T;
              default:
                n.hasOwnProperty(i) || Ht(
                  t,
                  e,
                  i,
                  null,
                  n,
                  T
                );
            }
        for (a in n)
          if (i = n[a], T = l[a], n.hasOwnProperty(a) && (i != null || T != null))
            switch (a) {
              case "value":
                i !== T && (Nt = !0), z = i;
                break;
              case "defaultValue":
                i !== T && (Nt = !0), _ = i;
                break;
              case "multiple":
                i !== T && (Nt = !0), o = i;
              default:
                i !== T && Ht(
                  t,
                  e,
                  a,
                  i,
                  n,
                  T
                );
            }
        e = _, l = o, n = C, z != null ? Da(t, !!l, z, !1) : !!n != !!l && (e != null ? Da(t, !!l, e, !0) : Da(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        C = z = null;
        for (_ in l)
          if (a = l[_], l.hasOwnProperty(_) && a != null && !n.hasOwnProperty(_))
            switch (_) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ht(t, e, _, null, n, a);
            }
        for (o in n)
          if (a = n[o], i = l[o], n.hasOwnProperty(o) && (a != null || i != null))
            switch (o) {
              case "value":
                a !== i && (Nt = !0), z = a;
                break;
              case "defaultValue":
                a !== i && (Nt = !0), C = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(f(91));
                break;
              default:
                a !== i && Ht(t, e, o, a, n, i);
            }
        zh(t, z, C);
        return;
      case "option":
        for (var J in l)
          z = l[J], l.hasOwnProperty(J) && z != null && !n.hasOwnProperty(J) && (J === "selected" ? t.selected = !1 : Ht(
            t,
            e,
            J,
            null,
            n,
            z
          ));
        for (T in n)
          z = n[T], C = l[T], n.hasOwnProperty(T) && z !== C && (z != null || C != null) && (T === "selected" ? (z !== C && (Nt = !0), t.selected = z && typeof z != "function" && typeof z != "symbol") : Ht(
            t,
            e,
            T,
            z,
            n,
            C
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var I in l)
          z = l[I], l.hasOwnProperty(I) && z != null && !n.hasOwnProperty(I) && Ht(t, e, I, null, n, z);
        for (D in n)
          if (z = n[D], C = l[D], n.hasOwnProperty(D) && z !== C && (z != null || C != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(f(137, e));
                break;
              default:
                Ht(
                  t,
                  e,
                  D,
                  z,
                  n,
                  C
                );
            }
        return;
      default:
        if (jc(e)) {
          for (var dt in l)
            z = l[dt], l.hasOwnProperty(dt) && z !== void 0 && !n.hasOwnProperty(dt) && ws(
              t,
              e,
              dt,
              void 0,
              n,
              z
            );
          for (x in n)
            z = n[x], C = l[x], !n.hasOwnProperty(x) || z === C || z === void 0 && C === void 0 || ws(
              t,
              e,
              x,
              z,
              n,
              C
            );
          return;
        }
    }
    for (var A in l)
      z = l[A], l.hasOwnProperty(A) && z != null && !n.hasOwnProperty(A) && Ht(t, e, A, null, n, z);
    for (Y in n)
      z = n[Y], C = l[Y], !n.hasOwnProperty(Y) || z === C || z == null && C == null || Ht(t, e, Y, z, n, C);
  }
  function Hm(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function uy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var a = l[n], i = a.transferSize, o = a.initiatorType, _ = a.duration;
        if (i && _ && Hm(o)) {
          for (o = 0, _ = a.responseEnd, n += 1; n < l.length; n++) {
            var T = l[n], D = T.startTime;
            if (D > _) break;
            var x = T.transferSize, Y = T.initiatorType;
            x && Hm(Y) && (T = T.responseEnd, o += x * (T < _ ? 1 : (_ - D) / (T - D)));
          }
          if (--n, e += 8 * (i + o) / (a.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Gs = null, js = null;
  function si(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Bm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ym(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function qm(t, e, l, n) {
    return l = si(
      l
    ).createElement(t), l[he] = n, l[Me] = e, ge(l, t, e), ue(l), l;
  }
  function Xs(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Vs = null;
  function iy() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Vs ? !1 : (Vs = t, !0) : (Vs = null, !1);
  }
  var Ls = typeof setTimeout == "function" ? setTimeout : void 0, fy = typeof clearTimeout == "function" ? clearTimeout : void 0, wm = typeof Promise == "function" ? Promise : void 0, Gm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ls, cy = typeof queueMicrotask == "function" ? queueMicrotask : typeof wm < "u" ? function(t) {
    return wm.resolve(null).then(t).catch(ry);
  } : Ls;
  function ry(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Cn(t) {
    return t === "head";
  }
  function jm(t, e) {
    var l = e, n = 0;
    do {
      var a = l.nextSibling;
      if (t.removeChild(l), a && a.nodeType === 8)
        if (l = a.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(a), hu(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          $s(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, $s(l);
          for (var i = l.firstChild; i; ) {
            var o = i.nextSibling, _ = i.nodeName;
            i[Du] || _ === "SCRIPT" || _ === "STYLE" || _ === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && $s(t.ownerDocument.body);
      l = a;
    } while (l);
    hu(e);
  }
  function Xm(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
        if (l = n.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = n;
    } while (l);
  }
  function Vm(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var n = 1;
      else
        for (var a = n = 0; a < e.length; a++) {
          var i = e[a];
          0 < i.width && 0 < i.height && n++;
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Lm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function sy(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Qs(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return sy(e, l, t);
  }
  function oy(t) {
    return t.documentElement.clientHeight;
  }
  function hy(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function dy(t, e, l, n, a, i, o, _, T) {
    var D = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var x = D.startViewTransition({
        update: function() {
          var z = D.defaultView, C = z.navigation && z.navigation.transition, J = D.fonts.status;
          n();
          var I = [];
          if (J === "loaded" && (oy(D), D.fonts.status === "loading" && I.push(D.fonts.ready)), J = I.length, t !== null)
            for (var dt = t.suspenseyImages, A = 0, O = 0; O < dt.length; O++) {
              var N = dt[O];
              if (!N.complete) {
                var B = N.getBoundingClientRect();
                if (0 < B.bottom && 0 < B.right && B.top < z.innerHeight && B.left < z.innerWidth) {
                  if (A += s_(N), A > ac) {
                    I.length = J;
                    break;
                  }
                  N = new Promise(
                    hy.bind(N)
                  ), I.push(N);
                }
              }
            }
          if (0 < I.length)
            return z = Promise.race([
              Promise.all(I),
              new Promise(function($) {
                return setTimeout($, 500);
              })
            ]).then(a, a), (C ? Promise.allSettled([C.finished, z]) : z).then(i, i);
          if (a(), C)
            return C.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      D.__reactViewTransition = x;
      var Y = [];
      return x.ready.then(
        function() {
          for (var z = D.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < z.length; C++) {
            var J = z[C], I = J.effect, dt = I.pseudoElement;
            if (dt != null && dt.startsWith("::view-transition")) {
              Y.push(J), J = I.getKeyframes();
              for (var A = dt = void 0, O = !0, N = 0; N < J.length; N++) {
                var B = J[N], $ = B.width;
                if (dt === void 0) dt = $;
                else if (dt !== $) {
                  O = !1;
                  break;
                }
                if ($ = B.height, A === void 0) A = $;
                else if (A !== $) {
                  O = !1;
                  break;
                }
                delete B.width, delete B.height, B.transform === "none" && delete B.transform;
              }
              O && dt !== void 0 && A !== void 0 && (I.setKeyframes(J), O = getComputedStyle(
                I.target,
                I.pseudoElement
              ), O.width !== dt || O.height !== A) && (O = J[0], O.width = dt, O.height = A, O = J[J.length - 1], O.width = dt, O.height = A, I.setKeyframes(J));
            }
          }
          o();
        },
        function(z) {
          D.__reactViewTransition === x && (D.__reactViewTransition = null);
          try {
            typeof z == "object" && z !== null && z.name === "InvalidStateError" && (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null), z !== null && T(z);
          } finally {
            n(), a(), o();
          }
        }
      ), x.finished.finally(function() {
        for (var z = 0; z < Y.length; z++)
          Y[z].cancel();
        D.__reactViewTransition === x && (D.__reactViewTransition = null), _();
      }), x;
    } catch {
      return n(), a(), o(), null;
    }
  }
  function da(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  da.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : H({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, da.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], a = 0; a < l.length; a++) {
      var i = l[a].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[a]);
    }
    return n;
  }, da.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Qm(t) {
    return {
      name: t,
      group: new da("group", t),
      imagePair: new da("image-pair", t),
      old: new da("old", t),
      new: new da("new", t)
    };
  }
  function ke(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  ke.prototype.addEventListener = function(t, e, l) {
    var n = null, a = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (Km(i, t, e, l) === -1) {
        var o = this, _ = e;
        l != null && typeof l != "boolean" && l.once === !0 && (_ = function(T) {
          o.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, T) : e.handleEvent(T);
        }), n !== null && (a = o.removeEventListener.bind(
          o,
          t,
          e,
          l
        ), n.addEventListener("abort", a, { once: !0 }), a = n.removeEventListener.bind(n, "abort", a)), n = iu(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: _,
          cleanup: a
        }), p(
          this._fragmentFiber.child,
          !1,
          my,
          t,
          _,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function my(t, e, l, n) {
    return R(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  ke.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = Km(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var i = a.cleanup;
      a = iu(a.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        _y,
        t,
        l,
        a
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function _y(t, e, l, n) {
    return R(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function iu(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Zm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Km(t, e, l, n) {
    if (t.length === 0) return -1;
    n = Zm(n);
    for (var a = 0; a < t.length; a++) {
      var i = t[a];
      if (i.type === e && i.listener === l && Zm(i.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  ke.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = R(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var a = 0; a < l.length; a++) {
          var i = l[a];
          n.addEventListener(
            i.type,
            i.attachedListener,
            iu(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (a = 0; a < l.length; a++)
          i = l[a], n.removeEventListener(
            i.type,
            i.attachedListener,
            iu(i.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, ke.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      Jm,
      t,
      void 0,
      void 0
    );
  };
  function Jm(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), My(t, e));
  }
  ke.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      Zs,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Jm(e[l], t); l--) ;
  };
  function Zs(t, e) {
    return e.push(t), !1;
  }
  ke.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = R(t), t = si(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      vy,
      t,
      void 0,
      void 0
    ));
  };
  function vy(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  ke.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      gy,
      t,
      void 0,
      void 0
    );
  };
  function gy(t, e) {
    return t.tag === 6 || (t = R(t), e.observe(t)), !1;
  }
  ke.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        yy,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Sl.length; l++) {
        var n = Sl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Sl[e++] = n;
      }
      Sl.length = e;
    }
  };
  function yy(t, e) {
    return t.tag === 6 || (t = R(t), e.unobserve(t)), !1;
  }
  var Sl = [], Ks = !1;
  function py(t, e, l) {
    Sl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Ks || (Ks = !0, Dy(function() {
      Ks = !1;
      var n = Sl;
      Sl = [];
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  ke.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      Ty,
      t,
      void 0,
      void 0
    ), t;
  };
  function Ty(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = R(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  ke.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : R(e).getRootNode(t);
  }, ke.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    p(
      this._fragmentFiber.child,
      !1,
      Zs,
      l,
      void 0,
      void 0
    );
    var n = R(e);
    if (l.length === 0) {
      if (l = n, M(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var a = n = l.compareDocumentPosition(t);
      return l === t ? a = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = U(e)[1], l === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = R(l).compareDocumentPosition(
        t
      ), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = R(l[0]), a = R(l[l.length - 1]);
    var i = M(this._fragmentFiber) ? e.parentElement : n;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = e.compareDocumentPosition(t), _ = a.compareDocumentPosition(t), T = o & Node.DOCUMENT_POSITION_CONTAINED_BY || _ & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return _ = n && i && o & Node.DOCUMENT_POSITION_FOLLOWING && _ & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && a === t || T || _ ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Sy(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Sy(t, e, l, n, a) {
    var i = Kn(a);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              l = !0;
              break t;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = a.ownerDocument, a === i || a === i.documentElement || a === i.body;
      t: {
        for (i = e, e = b(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = F(
      l,
      i,
      G
    ), e === null ? e = !1 : (p(
      e,
      !0,
      L,
      i,
      l
    ), i = j, j = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = F(
      n,
      i,
      G
    ), e === null ? e = !1 : (p(
      e,
      !0,
      Q,
      i,
      n
    ), i = j, q = j = null, e = i !== null)), e) : !1;
  }
  function Fm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  ke.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      Zs,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var n = U(
        this._fragmentFiber
      );
      if (n = l ? n[1] || n[0] || b(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = R(n), Fm(t, l);
        return;
      }
      if (n = R(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var a = e[n];
      a.tag === 6 ? (a = R(a), Fm(a, l)) : R(a).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function by(t, e) {
    return t = R(t), km(t, e), !1;
  }
  function km(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Wm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          iu(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var o = 0, _ = 0; _ < Sl.length; _++) {
        var T = Sl[_];
        (T.fragmentInstance !== e || T.observer !== i || T.instance !== t) && (Sl[o++] = T);
      }
      Sl.length = o, i.observe(t);
    }), km(t, e));
  }
  function Ey(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          iu(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? py(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Js(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Js(l), Zi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Oy(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var a = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[Du])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = sl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function zy(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function $m(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Fs(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function ks(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Ay(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var n = function() {
        e(), l.removeEventListener("DOMContentLoaded", n);
      };
      l.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
    }
  }
  function sl(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Ws = null;
  function Im(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return sl(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Pm(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function My(t, e) {
    function l() {
      n = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return n;
  }
  function Dy(t) {
    Gm(function() {
      Gm(function(e) {
        return t(e);
      });
    });
  }
  function t_(t, e, l) {
    switch (e = si(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function e_(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && Ht(t, e, n, null, ny, a);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Ol && (t.onclick = null), Zi(t);
  }
  function $s(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Zi(t);
  }
  var ol = /* @__PURE__ */ new Map(), l_ = /* @__PURE__ */ new Set();
  function oi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var tn = ct.d;
  ct.d = {
    f: Ny,
    r: Cy,
    D: Ry,
    C: xy,
    L: Uy,
    m: Hy,
    X: Yy,
    S: By,
    M: qy
  };
  function Ny() {
    var t = tn.f(), e = kf();
    return t || e;
  }
  function Cy(t) {
    var e = za(t);
    e !== null && e.tag === 5 && e.type === "form" ? ad(e) : tn.r(t);
  }
  var fu = typeof document > "u" ? null : document;
  function n_(t, e, l) {
    var n = fu;
    if (n && typeof e == "string" && e) {
      var a = nl(e);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof l == "string" && (a += '[crossorigin="' + l + '"]'), l_.has(a) || (l_.add(a), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(a) === null && (e = n.createElement("link"), ge(e, "link", t), ue(e), n.head.appendChild(e)));
    }
  }
  function Ry(t) {
    tn.D(t), n_("dns-prefetch", t, null);
  }
  function xy(t, e) {
    tn.C(t, e), n_("preconnect", t, e);
  }
  function Uy(t, e, l) {
    tn.L(t, e, l);
    var n = fu;
    if (n && t && e) {
      var a = 'link[rel="preload"][as="' + nl(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (a += '[imagesrcset="' + nl(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (a += '[imagesizes="' + nl(
        l.imageSizes
      ) + '"]')) : a += '[href="' + nl(t) + '"]';
      var i = a;
      switch (e) {
        case "style":
          i = cu(t);
          break;
        case "script":
          i = ru(t);
      }
      if (!(ol.has(i) || (t = H(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), ol.set(i, t), n.querySelector(a) !== null || e === "style" && n.querySelector(hi(i)) || e === "script" && n.querySelector(di(i))))) {
        var o = n.createElement("link");
        ge(o, "link", t), e === "style" && (o[Qi] = !0, o.onload = o.onerror = function() {
          vh(o);
        }), ue(o), n.head.appendChild(o);
      }
    }
  }
  function Hy(t, e) {
    tn.m(t, e);
    var l = fu;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", a = 'link[rel="modulepreload"][as="' + nl(n) + '"][href="' + nl(t) + '"]', i = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = ru(t);
      }
      if (!ol.has(i) && (t = H({ rel: "modulepreload", href: t }, e), ol.set(i, t), l.querySelector(a) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(di(i)))
              return;
        }
        n = l.createElement("link"), ge(n, "link", t), ue(n), l.head.appendChild(n);
      }
    }
  }
  function By(t, e, l) {
    tn.S(t, e, l);
    var n = fu;
    if (n && t) {
      var a = Aa(n).hoistableStyles, i = cu(t);
      e = e || "default";
      var o = a.get(i);
      if (!o) {
        var _ = { loading: 0, preload: null };
        if (o = n.querySelector(
          hi(i)
        ))
          _.loading = 5;
        else {
          t = H(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = ol.get(i)) && Is(t, l);
          var T = o = n.createElement("link");
          ue(T), ge(T, "link", t), T._p = new Promise(function(D, x) {
            T.onload = D, T.onerror = x;
          }), T.addEventListener("load", function() {
            _.loading |= 1;
          }), T.addEventListener("error", function() {
            _.loading |= 2;
          }), _.loading |= 4, lc(o, e, n);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: _
        }, a.set(i, o);
      }
    }
  }
  function Yy(t, e) {
    tn.X(t, e);
    var l = fu;
    if (l && t) {
      var n = Aa(l).hoistableScripts, a = ru(t), i = n.get(a);
      i || (i = l.querySelector(di(a)), i || (t = H({ src: t, async: !0 }, e), (e = ol.get(a)) && Ps(t, e), i = l.createElement("script"), ue(i), ge(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(a, i));
    }
  }
  function qy(t, e) {
    tn.M(t, e);
    var l = fu;
    if (l && t) {
      var n = Aa(l).hoistableScripts, a = ru(t), i = n.get(a);
      i || (i = l.querySelector(di(a)), i || (t = H({ src: t, async: !0, type: "module" }, e), (e = ol.get(a)) && Ps(t, e), i = l.createElement("script"), ue(i), ge(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(a, i));
    }
  }
  function a_(t, e, l, n) {
    var a = (a = fn.current) ? oi(a) : null;
    if (!a) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = cu(l.href), e = Aa(
          a
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = cu(l.href);
          var i = Aa(
            a
          ).hoistableStyles, o = i.get(t);
          if (o || (a = a.ownerDocument || a, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, o), (i = a.querySelector(
            hi(t)
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = ol.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, ol.set(t, i)), wy(
            a,
            t,
            i,
            o.state
          ))), e && n === null)
            throw Error(f(528, ""));
          return o;
        }
        if (e && n !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = ru(l), e = Aa(
          a
        ).hoistableScripts, n = e.get(l), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function cu(t) {
    return 'href="' + nl(t) + '"';
  }
  function hi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function u_(t) {
    return H({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function wy(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Qi] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Qi] = !0, e.onload = e.onerror = vh.bind(null, e), ge(e, "link", l), ue(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function ru(t) {
    return '[src="' + nl(t) + '"]';
  }
  function di(t) {
    return "script[async]" + t;
  }
  function i_(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + nl(l.href) + '"]'
          );
          if (n)
            return e.instance = n, ue(n), n;
          var a = H({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), ue(n), ge(n, "style", a), lc(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          a = cu(l.href);
          var i = t.querySelector(
            hi(a)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ue(i), i;
          n = u_(l), (a = ol.get(a)) && Is(n, a), i = (t.ownerDocument || t).createElement("link"), ue(i);
          var o = i;
          return o._p = new Promise(function(_, T) {
            o.onload = _, o.onerror = T;
          }), ge(i, "link", n), e.state.loading |= 4, lc(i, l.precedence, t), e.instance = i;
        case "script":
          return i = ru(l.src), (a = t.querySelector(
            di(i)
          )) ? (e.instance = a, ue(a), a) : (n = l, (a = ol.get(i)) && (n = H({}, l), Ps(n, a)), t = t.ownerDocument || t, a = t.createElement("script"), ue(a), ge(a, "link", n), t.head.appendChild(a), e.instance = a);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, lc(n, l.precedence, t));
    return e.instance;
  }
  function lc(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = n.length ? n[n.length - 1] : null, i = a, o = 0; o < n.length; o++) {
      var _ = n[o];
      if (_.dataset.precedence === e) i = _;
      else if (i !== a) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Is(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Ps(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var nc = null;
  function f_(t, e, l) {
    if (nc === null) {
      var n = /* @__PURE__ */ new Map(), a = nc = /* @__PURE__ */ new Map();
      a.set(l, n);
    } else
      a = nc, n = a.get(l), n || (n = /* @__PURE__ */ new Map(), a.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), a = 0; a < l.length; a++) {
      var i = l[a];
      if (!(i[Du] || i[he] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = i.getAttribute(e) || "";
        o = t + o;
        var _ = n.get(o);
        _ ? _.push(i) : n.set(o, [i]);
      }
    }
    return n;
  }
  function to(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Gy(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function c_(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function r_(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function s_(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function o_(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += s_(e), t.suspenseyImages.push(e)), t = Vy.bind(t), e.decode().then(t, t));
  }
  function jy(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var a = cu(n.href), i = e.querySelector(
          hi(a)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = mi.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ue(i);
          return;
        }
        i = e.ownerDocument || e, n = u_(n), (a = ol.get(a)) && Is(n, a), i = i.createElement("link"), ue(i);
        var o = i;
        o._p = new Promise(function(_, T) {
          o.onload = _, o.onerror = T;
        }), ge(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = mi.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var ac = 0;
  function Xy(t, e) {
    return t.stylesheets && t.count === 0 && ic(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && ic(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && ac === 0 && (ac = 62500 * uy());
      var a = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && ic(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > ac ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(a);
      };
    } : null;
  }
  function h_(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) ic(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function mi() {
    this.count--, h_(this);
  }
  function Vy() {
    this.imgCount--, h_(this);
  }
  var uc = null;
  function ic(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, uc = /* @__PURE__ */ new Map(), e.forEach(Ly, t), uc = null, mi.call(t));
  }
  function Ly(t, e) {
    if (!(e.state.loading & 4)) {
      var l = uc.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), uc.set(t, l);
        for (var a = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < a.length; i++) {
          var o = a[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), n = o);
        }
        n && l.set(null, n);
      }
      a = e.instance, o = a.getAttribute("data-precedence"), i = l.get(o) || n, i === n && l.set(null, a), l.set(o, a), this.count++, n = mi.bind(this), a.addEventListener("load", n), a.addEventListener("error", n), i ? i.parentNode.insertBefore(a, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), e.state.loading |= 4;
    }
  }
  var su = {
    $$typeof: ut,
    Provider: null,
    Consumer: null,
    _currentValue: _l,
    _currentValue2: _l,
    _threadCount: 0
  };
  function Qy(t, e, l, n, a, i, o, _, T) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Hc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Hc(0), this.hiddenUpdates = Hc(null), this.identifierPrefix = n, this.onUncaughtError = a, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function d_(t, e, l, n, a, i, o, _, T, D, x, Y) {
    return t = new Qy(
      t,
      e,
      l,
      o,
      T,
      D,
      x,
      Y,
      _
    ), e = 1, i === !0 && (e |= 24), i = De(3, null, null, e), t.current = i, i.stateNode = t, e = _r(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, pr(i), t;
  }
  function m_(t) {
    return t ? (t = Ya, t) : Ya;
  }
  function __(t, e, l, n, a, i) {
    a = m_(a), n.context === null ? n.context = a : n.pendingContext = a, n = yn(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = pn(t, n, e), l !== null && (xe(l, t, e), Zu(l, t, e));
  }
  function v_(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function eo(t, e) {
    v_(t, e), (t = t.alternate) && v_(t, e);
  }
  function g_(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Wn(t, 67108864);
      e !== null && xe(e, t, 67108864), eo(t, 67108864);
    }
  }
  function y_(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Fe();
      e = Bc(e);
      var l = Wn(t, e);
      l !== null && xe(l, t, e), eo(t, e);
    }
  }
  var ou = !0;
  function Zy(t, e, l, n) {
    var a = P.T;
    P.T = null;
    var i = ct.p;
    try {
      ct.p = 2, lo(t, e, l, n);
    } finally {
      ct.p = i, P.T = a;
    }
  }
  function Ky(t, e, l, n) {
    var a = P.T;
    P.T = null;
    var i = ct.p;
    try {
      ct.p = 8, lo(t, e, l, n);
    } finally {
      ct.p = i, P.T = a;
    }
  }
  function lo(t, e, l, n) {
    if (ou) {
      var a = no(n);
      if (a === null)
        qs(
          t,
          e,
          n,
          fc,
          l
        ), T_(t, n);
      else if (Fy(
        a,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (T_(t, n), e & 4 && -1 < Jy.indexOf(t)) {
        for (; a !== null; ) {
          var i = za(a);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = Zn(i.pendingLanes);
                  if (o !== 0) {
                    var _ = i;
                    for (_.pendingLanes |= 2, _.entangledLanes |= 2; o; ) {
                      var T = 1 << 31 - Xe(o);
                      _.entanglements[1] |= T, o &= ~T;
                    }
                    Hl(i), (Ct & 6) === 0 && (Kf = Ge() + 500, fi(0));
                  }
                }
                break;
              case 31:
              case 13:
                _ = Wn(i, 2), _ !== null && xe(_, i, 2), kf(), eo(i, 2);
            }
          if (i = no(n), i === null && qs(
            t,
            e,
            n,
            fc,
            l
          ), i === a) break;
          a = i;
        }
        a !== null && n.stopPropagation();
      } else
        qs(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function no(t) {
    return t = Vc(t), ao(t);
  }
  var fc = null;
  function ao(t) {
    if (fc = null, t = Kn(t), t !== null) {
      var e = s(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = h(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = d(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return fc = t, null;
  }
  function p_(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ug()) {
          case ah:
            return 2;
          case uh:
            return 8;
          case Gi:
          case ig:
            return 32;
          case ih:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var uo = !1, Rn = null, xn = null, Un = null, _i = /* @__PURE__ */ new Map(), vi = /* @__PURE__ */ new Map(), Hn = [], Jy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function T_(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Rn = null;
        break;
      case "dragenter":
      case "dragleave":
        xn = null;
        break;
      case "mouseover":
      case "mouseout":
        Un = null;
        break;
      case "pointerover":
      case "pointerout":
        _i.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vi.delete(e.pointerId);
    }
  }
  function gi(t, e, l, n, a, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: i,
      targetContainers: [a]
    }, e !== null && (e = za(e), e !== null && g_(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, a !== null && e.indexOf(a) === -1 && e.push(a), t);
  }
  function Fy(t, e, l, n, a) {
    switch (e) {
      case "focusin":
        return Rn = gi(
          Rn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "dragenter":
        return xn = gi(
          xn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "mouseover":
        return Un = gi(
          Un,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "pointerover":
        var i = a.pointerId;
        return _i.set(
          i,
          gi(
            _i.get(i) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
      case "gotpointercapture":
        return i = a.pointerId, vi.set(
          i,
          gi(
            vi.get(i) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
    }
    return !1;
  }
  function S_(t) {
    var e = Kn(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, dh(t.priority, function() {
              y_(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, dh(t.priority, function() {
              y_(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function cc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = no(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        Xc = n, l.target.dispatchEvent(n), Xc = null;
      } else
        return e = za(l), e !== null && g_(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function b_(t, e, l) {
    cc(t) && l.delete(e);
  }
  function ky() {
    uo = !1, Rn !== null && cc(Rn) && (Rn = null), xn !== null && cc(xn) && (xn = null), Un !== null && cc(Un) && (Un = null), _i.forEach(b_), vi.forEach(b_);
  }
  function rc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, uo || (uo = !0, m.unstable_scheduleCallback(
      m.unstable_NormalPriority,
      ky
    )));
  }
  var sc = null;
  function E_(t) {
    sc !== t && (sc = t, m.unstable_scheduleCallback(
      m.unstable_NormalPriority,
      function() {
        sc === t && (sc = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], a = t[e + 2];
          if (typeof n != "function") {
            if (ao(n || l) === null)
              continue;
            break;
          }
          var i = za(l);
          i !== null && (t.splice(e, 3), e -= 3, jr(
            i,
            {
              pending: !0,
              data: a,
              method: l.method,
              action: n
            },
            n,
            a
          ));
        }
      }
    ));
  }
  function hu(t) {
    function e(T) {
      return rc(T, t);
    }
    Rn !== null && rc(Rn, t), xn !== null && rc(xn, t), Un !== null && rc(Un, t), _i.forEach(e), vi.forEach(e);
    for (var l = 0; l < Hn.length; l++) {
      var n = Hn[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < Hn.length && (l = Hn[0], l.blockedOn === null); )
      S_(l), l.blockedOn === null && Hn.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var a = l[n], i = l[n + 1], o = a[Me] || null;
        if (typeof i == "function")
          o || E_(l);
        else if (o) {
          var _ = null;
          if (i && i.hasAttribute("formAction")) {
            if (a = i, o = i[Me] || null)
              _ = o.formAction;
            else if (ao(a) !== null) continue;
          } else _ = o.action;
          typeof _ == "function" ? l[n + 1] = _ : (l.splice(n, 3), n -= 3), E_(l);
        }
      }
  }
  function O_() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(o) {
            return a = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      a !== null && (a(), a = null), n || setTimeout(l, 20);
    }
    function l() {
      if (!n && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, a = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), a !== null && (a(), a = null);
      };
    }
  }
  function io(t) {
    this._internalRoot = t;
  }
  oc.prototype.render = io.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, n = Fe();
    __(l, n, t, e, null, null);
  }, oc.prototype.unmount = io.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      __(t.current, 2, null, t, null, null), kf(), e[Oa] = null;
    }
  };
  function oc(t) {
    this._internalRoot = t;
  }
  oc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = hh();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Hn.length && e !== 0 && e < Hn[l].priority; l++) ;
      Hn.splice(l, 0, t), l === 0 && S_(t);
    }
  };
  var z_ = u.version;
  if (z_ !== "19.3.0")
    throw Error(
      f(
        527,
        z_,
        "19.3.0"
      )
    );
  ct.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = y(e), t = t !== null ? v(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Wy = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var hc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!hc.isDisabled && hc.supportsFiber)
      try {
        zu = hc.inject(
          Wy
        ), je = hc;
      } catch {
      }
  }
  return pi.createRoot = function(t, e) {
    if (!r(t)) throw Error(f(299));
    var l = !1, n = "", a = md, i = _d, o = vd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (a = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = d_(
      t,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      a,
      i,
      o,
      O_
    ), t[Oa] = e.current, Ys(t), new io(e);
  }, pi.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(f(299));
    var n = !1, a = "", i = md, o = _d, _ = vd, T = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (_ = l.onRecoverableError), l.formState !== void 0 && (T = l.formState)), e = d_(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      a,
      T,
      i,
      o,
      _,
      O_
    ), e.context = m_(null), l = e.current, n = Fe(), n = Bc(n), a = yn(n), a.callback = null, pn(l, a, n), l = n, e.current.lanes = l, Mu(e, l), Hl(e), t[Oa] = e.current, Ys(t), new oc(e);
  }, pi.version = "19.3.0", pi;
}
var B_;
function fp() {
  if (B_) return co.exports;
  B_ = 1;
  function m() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (u) {
        console.error(u);
      }
  }
  return m(), co.exports = ip(), co.exports;
}
var nv = fp(), gt = Yo();
const YT = /* @__PURE__ */ Iy(gt);
function ln(m) {
  if (m === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return m;
}
function av(m, u) {
  m.prototype = Object.create(u.prototype), m.prototype.constructor = m, m.__proto__ = u;
}
var tl = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Ai = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, qo, pe, Lt, dl = 1e8, wt = 1 / dl, bo = Math.PI * 2, cp = bo / 4, rp = 0, uv = Math.sqrt, sp = Math.cos, op = Math.sin, re = function(u) {
  return typeof u == "string";
}, Wt = function(u) {
  return typeof u == "function";
}, an = function(u) {
  return typeof u == "number";
}, wo = function(u) {
  return typeof u > "u";
}, wl = function(u) {
  return typeof u == "object";
}, He = function(u) {
  return u !== !1;
}, Go = function() {
  return typeof window < "u";
}, dc = function(u) {
  return Wt(u) || re(u);
}, iv = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, be = Array.isArray, hp = /random\([^)]+\)/g, dp = /,\s*/g, Y_ = /(?:-?\.?\d|\.)+/gi, fv = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, mu = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, mo = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, cv = /[+-]=-?[.\d]+/, mp = /[^,'"\[\]\s]+/gi, _p = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Kt, Bl, Eo, jo, el = {}, gc = {}, rv, sv = function(u) {
  return (gc = pu(u, el)) && we;
}, Xo = function(u, c) {
  return console.warn("Invalid property", u, "set to", c, "Missing plugin? gsap.registerPlugin()");
}, Mi = function(u, c) {
  return !c && console.warn(u);
}, ov = function(u, c) {
  return u && (el[u] = c) && gc && (gc[u] = c) || el;
}, Di = function() {
  return 0;
}, vp = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, mc = {
  suppressEvents: !0,
  kill: !1
}, gp = {
  suppressEvents: !0
}, Vo = {}, Gn = [], Oo = {}, hv, We = {}, _o = {}, q_ = 30, _c = [], Lo = "", Qo = function(u) {
  var c = u[0], f, r;
  if (wl(c) || Wt(c) || (u = [u]), !(f = (c._gsap || {}).harness)) {
    for (r = _c.length; r-- && !_c[r].targetTest(c); )
      ;
    f = _c[r];
  }
  for (r = u.length; r--; )
    u[r] && (u[r]._gsap || (u[r]._gsap = new Hv(u[r], f))) || u.splice(r, 1);
  return u;
}, ya = function(u) {
  return u._gsap || Qo(ml(u))[0]._gsap;
}, dv = function(u, c, f) {
  return (f = u[c]) && Wt(f) ? u[c]() : wo(f) && u.getAttribute && u.getAttribute(c) || f;
}, Be = function(u, c) {
  return (u = u.split(",")).forEach(c) || u;
}, It = function(u) {
  return Math.round(u * 1e5) / 1e5 || 0;
}, Zt = function(u) {
  return Math.round(u * 1e7) / 1e7 || 0;
}, vu = function(u, c) {
  var f = c.charAt(0), r = parseFloat(c.substr(2));
  return u = parseFloat(u), f === "+" ? u + r : f === "-" ? u - r : f === "*" ? u * r : u / r;
}, yp = function(u, c) {
  for (var f = c.length, r = 0; u.indexOf(c[r]) < 0 && ++r < f; )
    ;
  return r < f;
}, yc = function() {
  var u = Gn.length, c = Gn.slice(0), f, r;
  for (Oo = {}, Gn.length = 0, f = 0; f < u; f++)
    r = c[f], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, Zo = function(u) {
  return !!(u._initted || u._startAt || u.add);
}, mv = function(u, c, f, r) {
  Gn.length && !pe && yc(), u.render(c, f, !!(pe && c < 0 && Zo(u))), Gn.length && !pe && yc();
}, _v = function(u) {
  var c = parseFloat(u);
  return (c || c === 0) && (u + "").match(mp).length < 2 ? c : re(u) ? u.trim() : u;
}, vv = function(u) {
  return u;
}, ll = function(u, c) {
  for (var f in c)
    f in u || (u[f] = c[f]);
  return u;
}, pp = function(u) {
  return function(c, f) {
    for (var r in f)
      r in c || r === "duration" && u || r === "ease" || (c[r] = f[r]);
  };
}, pu = function(u, c) {
  for (var f in c)
    u[f] = c[f];
  return u;
}, w_ = function m(u, c) {
  for (var f in c)
    f !== "__proto__" && f !== "constructor" && f !== "prototype" && (u[f] = wl(c[f]) ? m(u[f] || (u[f] = {}), c[f]) : c[f]);
  return u;
}, pc = function(u, c) {
  var f = {}, r;
  for (r in u)
    r in c || (f[r] = u[r]);
  return f;
}, Ei = function(u) {
  var c = u.parent || Kt, f = u.keyframes ? pp(be(u.keyframes)) : ll;
  if (He(u.inherit))
    for (; c; )
      f(u, c.vars.defaults), c = c.parent || c._dp;
  return u;
}, Tp = function(u, c) {
  for (var f = u.length, r = f === c.length; r && f-- && u[f] === c[f]; )
    ;
  return f < 0;
}, gv = function(u, c, f, r, s) {
  var h = u[r], d;
  if (s)
    for (d = c[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (c._next = h._next, h._next = c) : (c._next = u[f], u[f] = c), c._next ? c._next._prev = c : u[r] = c, c._prev = h, c.parent = c._dp = u, c;
}, Oc = function(u, c, f, r) {
  f === void 0 && (f = "_first"), r === void 0 && (r = "_last");
  var s = c._prev, h = c._next;
  s ? s._next = h : u[f] === c && (u[f] = h), h ? h._prev = s : u[r] === c && (u[r] = s), c._next = c._prev = c.parent = null;
}, Xn = function(u, c) {
  u.parent && (!c || u.parent.autoRemoveChildren) && u.parent.remove && u.parent.remove(u), u._act = 0;
}, pa = function(u, c) {
  if (u && (!c || c._end > u._dur || c._start < 0))
    for (var f = u; f; )
      f._dirty = 1, f = f.parent;
  return u;
}, Sp = function(u) {
  for (var c = u.parent; c && c.parent; )
    c._dirty = 1, c.totalDuration(), c = c.parent;
  return u;
}, zo = function(u, c, f, r) {
  return u._startAt && (pe ? u._startAt.revert(mc) : u.vars.immediateRender && !u.vars.autoRevert || u._startAt.render(c, !0, r));
}, bp = function m(u) {
  return !u || u._ts && m(u.parent);
}, G_ = function(u) {
  return u._repeat ? Tu(u._tTime, u = u.duration() + u._rDelay) * u : 0;
}, Tu = function(u, c) {
  var f = Math.floor(u = Zt(u / c));
  return u && f === u ? f - 1 : f;
}, Tc = function(u, c) {
  return (u - c._start) * c._ts + (c._ts >= 0 ? 0 : c._dirty ? c.totalDuration() : c._tDur);
}, zc = function(u) {
  return u._end = Zt(u._start + (u._tDur / Math.abs(u._ts || u._rts || wt) || 0));
}, Ac = function(u, c) {
  var f = u._dp;
  return f && f.smoothChildTiming && u._ts && (u._start = Zt(f._time - (u._ts > 0 ? c / u._ts : ((u._dirty ? u.totalDuration() : u._tDur) - c) / -u._ts)), zc(u), f._dirty || pa(f, u)), u;
}, yv = function(u, c) {
  var f;
  if ((c._time || !c._dur && c._initted || c._start < u._time && (c._dur || !c.add)) && (f = Tc(u.rawTime(), c), (!c._dur || Hi(0, c.totalDuration(), f) - c._tTime > wt) && c.render(f, !0)), pa(u, c)._dp && u._initted && u._time >= u._dur && u._ts) {
    if (u._dur < u.duration())
      for (f = u; f._dp; )
        f.rawTime() >= 0 && f.totalTime(f._tTime), f = f._dp;
    u._zTime = -wt;
  }
}, Yl = function(u, c, f, r) {
  return c.parent && Xn(c), c._start = Zt((an(f) ? f : f || u !== Kt ? hl(u, f, c) : u._time) + c._delay), c._end = Zt(c._start + (c.totalDuration() / Math.abs(c.timeScale()) || 0)), gv(u, c, "_first", "_last", u._sort ? "_start" : 0), Ao(c) || (u._recent = c), r || yv(u, c), u._ts < 0 && Ac(u, u._tTime), u;
}, pv = function(u, c) {
  return (el.ScrollTrigger || Xo("scrollTrigger", c)) && el.ScrollTrigger.create(c, u);
}, Tv = function(u, c, f, r, s) {
  if (Jo(u, c, s), !u._initted)
    return 1;
  if (!f && u._pt && !pe && (u._dur && u.vars.lazy !== !1 || !u._dur && u.vars.lazy) && hv !== $e.frame)
    return Gn.push(u), u._lazy = [s, r], 1;
}, Ep = function m(u) {
  var c = u.parent;
  return c && c._ts && c._initted && !c._lock && (c.rawTime() < 0 || m(c));
}, Ao = function(u) {
  var c = u.data;
  return c === "isFromStart" || c === "isStart";
}, Op = function(u, c, f, r) {
  var s = u.ratio, h = c < 0 || !c && (!u._start && Ep(u) && !(!u._initted && Ao(u)) || (u._ts < 0 || u._dp._ts < 0) && !Ao(u)) ? 0 : 1, d = u._rDelay, g = 0, y, v, p;
  if (d && u._repeat && (g = Hi(0, u._tDur, c), v = Tu(g, d), u._yoyo && v & 1 && (h = 1 - h), v !== Tu(u._tTime, d) && (s = 1 - h, u.vars.repeatRefresh && u._initted && u.invalidate())), h !== s || pe || r || u._zTime === wt || !c && u._zTime) {
    if (!u._initted && Tv(u, c, r, f, g))
      return;
    for (p = u._zTime, u._zTime = c || (f ? wt : 0), f || (f = c && !p), u.ratio = h, u._from && (h = 1 - h), u._time = 0, u._tTime = g, y = u._pt; y; )
      y.r(h, y.d), y = y._next;
    c < 0 && zo(u, c, f, !0), u._onUpdate && !f && Ie(u, "onUpdate"), g && u._repeat && !f && u.parent && Ie(u, "onRepeat"), (c >= u._tDur || c < 0) && u.ratio === h && (h && Xn(u, 1), !f && !pe && (Ie(u, h ? "onComplete" : "onReverseComplete", !0), u._prom && u._prom()));
  } else u._zTime || (u._zTime = c);
}, zp = function(u, c, f) {
  var r;
  if (f > c)
    for (r = u._first; r && r._start <= f; ) {
      if (r.data === "isPause" && r._start > c)
        return r;
      r = r._next;
    }
  else
    for (r = u._last; r && r._start >= f; ) {
      if (r.data === "isPause" && r._start < c)
        return r;
      r = r._prev;
    }
}, Su = function(u, c, f, r) {
  var s = u._repeat, h = Zt(c) || 0, d = u._tTime / u._tDur;
  return d && !r && (u._time *= h / u._dur), u._dur = h, u._tDur = s ? s < 0 ? 1e10 : Zt(h * (s + 1) + u._rDelay * s) : h, d > 0 && !r && Ac(u, u._tTime = u._tDur * d), u.parent && zc(u), f || pa(u.parent, u), u;
}, j_ = function(u) {
  return u instanceof Ue ? pa(u) : Su(u, u._dur);
}, Ap = {
  _start: 0,
  endTime: Di,
  totalDuration: Di
}, hl = function m(u, c, f) {
  var r = u.labels, s = u._recent || Ap, h = u.duration() >= dl ? s.endTime(!1) : u._dur, d, g, y;
  return re(c) && (isNaN(c) || c in r) ? (g = c.charAt(0), y = c.substr(-1) === "%", d = c.indexOf("="), g === "<" || g === ">" ? (d >= 0 && (c = c.replace(/=/, "")), (g === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(c.substr(1)) || 0) * (y ? (d < 0 ? s : f).totalDuration() / 100 : 1)) : d < 0 ? (c in r || (r[c] = h), r[c]) : (g = parseFloat(c.charAt(d - 1) + c.substr(d + 1)), y && f && (g = g / 100 * (be(f) ? f[0] : f).totalDuration()), d > 1 ? m(u, c.substr(0, d - 1), f) + g : h + g)) : c == null ? h : +c;
}, Oi = function(u, c, f) {
  var r = an(c[1]), s = (r ? 2 : 1) + (u < 2 ? 0 : 1), h = c[s], d, g;
  if (r && (h.duration = c[1]), h.parent = f, u) {
    for (d = h, g = f; g && !("immediateRender" in d); )
      d = g.vars.defaults || {}, g = He(g.vars.inherit) && g.parent;
    h.immediateRender = He(d.immediateRender), u < 2 ? h.runBackwards = 1 : h.startAt = c[s - 1];
  }
  return new ne(c[0], h, c[s + 1]);
}, Qn = function(u, c) {
  return u || u === 0 ? c(u) : c;
}, Hi = function(u, c, f) {
  return f < u ? u : f > c ? c : f;
}, Se = function(u, c) {
  return !re(u) || !(c = _p.exec(u)) ? "" : c[1];
}, Mp = function(u, c, f) {
  return Qn(f, function(r) {
    return Hi(u, c, r);
  });
}, Mo = [].slice, Sv = function(u, c) {
  return u && wl(u) && "length" in u && (!c && !u.length || u.length - 1 in u && wl(u[0])) && !u.nodeType && u !== Bl;
}, Dp = function(u, c, f) {
  return f === void 0 && (f = []), u.forEach(function(r) {
    var s;
    return re(r) && !c || Sv(r, 1) ? (s = f).push.apply(s, ml(r)) : f.push(r);
  }) || f;
}, ml = function(u, c, f) {
  return Lt && !c && Lt.selector ? Lt.selector(u) : re(u) && !f && (Eo || !bu()) ? Mo.call((c || jo).querySelectorAll(u), 0) : be(u) ? Dp(u, f) : Sv(u) ? Mo.call(u, 0) : u ? [u] : [];
}, Do = function(u) {
  return u = ml(u)[0] || Mi("Invalid scope") || {}, function(c) {
    var f = u.current || u.nativeElement || u;
    return ml(c, f.querySelectorAll ? f : f === u ? Mi("Invalid scope") || jo.createElement("div") : u);
  };
}, bv = function(u) {
  return u.sort(function() {
    return 0.5 - Math.random();
  });
}, Ev = function(u) {
  if (Wt(u))
    return u;
  var c = wl(u) ? u : {
    each: u
  }, f = Ta(c.ease), r = c.from || 0, s = parseFloat(c.base) || 0, h = {}, d = r > 0 && r < 1, g = isNaN(r) || d, y = c.axis, v = r, p = r;
  return re(r) ? v = p = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && g && (v = r[0], p = r[1]), function(b, M, U) {
    var S = (U || c).length, R = h[S], j, q, L, Q, G, F, H, V, Z;
    if (!R) {
      if (Z = c.grid === "auto" ? 0 : (c.grid || [1, dl])[1], !Z) {
        for (H = -dl; H < (H = U[Z++].getBoundingClientRect().left) && Z < S; )
          ;
        Z < S && Z--;
      }
      for (R = h[S] = [], j = g ? Math.min(Z, S) * v - 0.5 : r % Z, q = Z === dl ? 0 : g ? S * p / Z - 0.5 : r / Z | 0, H = 0, V = dl, F = 0; F < S; F++)
        L = F % Z - j, Q = q - (F / Z | 0), R[F] = G = y ? Math.abs(y === "y" ? Q : L) : uv(L * L + Q * Q), G > H && (H = G), G < V && (V = G);
      r === "random" && bv(R), R.max = H - V, R.min = V, R.v = S = (parseFloat(c.amount) || parseFloat(c.each) * (Z > S ? S - 1 : y ? y === "y" ? S / Z : Z : Math.max(Z, S / Z)) || 0) * (r === "edges" ? -1 : 1), R.b = S < 0 ? s - S : s, R.u = Se(c.amount || c.each) || 0, f = f && S < 0 ? Xp(f) : f;
    }
    return S = (R[b] - R.min) / R.max || 0, Zt(R.b + (f ? f(S) : S) * R.v) + R.u;
  };
}, No = function(u) {
  var c = Math.pow(10, ((u + "").split(".")[1] || "").length);
  return function(f) {
    var r = Zt(Math.round(parseFloat(f) / u) * u * c);
    return (r - r % 1) / c + (an(f) ? 0 : Se(f));
  };
}, Ov = function(u, c) {
  var f = be(u), r, s;
  return !f && wl(u) && (r = f = u.radius || dl, u.values ? (u = ml(u.values), (s = !an(u[0])) && (r *= r)) : u = No(u.increment)), Qn(c, f ? Wt(u) ? function(h) {
    return s = u(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), g = parseFloat(s ? h.y : 0), y = dl, v = 0, p = u.length, b, M; p--; )
      s ? (b = u[p].x - d, M = u[p].y - g, b = b * b + M * M) : b = Math.abs(u[p] - d), b < y && (y = b, v = p);
    return v = !r || y <= r ? u[v] : h, s || v === h || an(h) ? v : v + Se(h);
  } : No(u));
}, zv = function(u, c, f, r) {
  return Qn(be(u) ? !c : f === !0 ? !!(f = 0) : !r, function() {
    return be(u) ? u[~~(Math.random() * u.length)] : (f = f || 1e-5) && (r = f < 1 ? Math.pow(10, (f + "").length - 2) : 1) && Math.floor(Math.round((u - f / 2 + Math.random() * (c - u + f * 0.99)) / f) * f * r) / r;
  });
}, Np = function() {
  for (var u = arguments.length, c = new Array(u), f = 0; f < u; f++)
    c[f] = arguments[f];
  return function(r) {
    return c.reduce(function(s, h) {
      return h(s);
    }, r);
  };
}, Cp = function(u, c) {
  return function(f) {
    return u(parseFloat(f)) + (c || Se(f));
  };
}, Rp = function(u, c, f) {
  return Mv(u, c, 0, 1, f);
}, Av = function(u, c, f) {
  return Qn(f, function(r) {
    return u[~~c(r)];
  });
}, xp = function m(u, c, f) {
  var r = c - u;
  return be(u) ? Av(u, m(0, u.length), c) : Qn(f, function(s) {
    return (r + (s - u) % r) % r + u;
  });
}, Up = function m(u, c, f) {
  var r = c - u, s = r * 2;
  return be(u) ? Av(u, m(0, u.length - 1), c) : Qn(f, function(h) {
    return h = (s + (h - u) % s) % s || 0, u + (h > r ? s - h : h);
  });
}, Ni = function(u) {
  return u.replace(hp, function(c) {
    var f = c.indexOf("[") + 1, r = c.substring(f || 7, f ? c.indexOf("]") : c.length - 1).split(dp);
    return zv(f ? r : +r[0], f ? 0 : +r[1], +r[2] || 1e-5);
  });
}, Mv = function(u, c, f, r, s) {
  var h = c - u, d = r - f;
  return Qn(s, function(g) {
    return f + ((g - u) / h * d || 0);
  });
}, Hp = function m(u, c, f, r) {
  var s = isNaN(u + c) ? 0 : function(M) {
    return (1 - M) * u + M * c;
  };
  if (!s) {
    var h = re(u), d = {}, g, y, v, p, b;
    if (f === !0 && (r = 1) && (f = null), h)
      u = {
        p: u
      }, c = {
        p: c
      };
    else if (be(u) && !be(c)) {
      for (v = [], p = u.length, b = p - 2, y = 1; y < p; y++)
        v.push(m(u[y - 1], u[y]));
      p--, s = function(U) {
        U *= p;
        var S = Math.min(b, ~~U);
        return v[S](U - S);
      }, f = c;
    } else r || (u = pu(be(u) ? [] : {}, u));
    if (!v) {
      for (g in c)
        Ko.call(d, u, g, "get", c[g]);
      s = function(U) {
        return Wo(U, d) || (h ? u.p : u);
      };
    }
  }
  return Qn(f, s);
}, X_ = function(u, c, f) {
  var r = u.labels, s = dl, h, d, g;
  for (h in r)
    d = r[h] - c, d < 0 == !!f && d && s > (d = Math.abs(d)) && (g = h, s = d);
  return g;
}, Ie = function(u, c, f) {
  var r = u.vars, s = r[c], h = Lt, d = u._ctx, g, y, v;
  if (s)
    return g = r[c + "Params"], y = r.callbackScope || u, f && Gn.length && yc(), d && (Lt = d), v = g ? s.apply(y, g) : s.call(y), Lt = h, v;
}, Si = function(u) {
  return Xn(u), u.scrollTrigger && u.scrollTrigger.kill(!!pe), u.progress() < 1 && Ie(u, "onInterrupt"), u;
}, _u, Dv = [], Nv = function(u) {
  if (u)
    if (u = !u.name && u.default || u, Go() || u.headless) {
      var c = u.name, f = Wt(u), r = c && !f && u.init ? function() {
        this._props = [];
      } : u, s = {
        init: Di,
        render: Wo,
        add: Ko,
        kill: $p,
        modifier: Wp,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: ko,
        aliases: {},
        register: 0
      };
      if (bu(), u !== r) {
        if (We[c])
          return;
        ll(r, ll(pc(u, s), h)), pu(r.prototype, pu(s, pc(u, h))), We[r.prop = c] = r, u.targetTest && (_c.push(r), Vo[c] = 1), c = (c === "css" ? "CSS" : c.charAt(0).toUpperCase() + c.substr(1)) + "Plugin";
      }
      ov(c, r), u.register && u.register(we, r, Ye);
    } else
      Dv.push(u);
}, qt = 255, bi = {
  aqua: [0, qt, qt],
  lime: [0, qt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, qt],
  navy: [0, 0, 128],
  white: [qt, qt, qt],
  olive: [128, 128, 0],
  yellow: [qt, qt, 0],
  orange: [qt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [qt, 0, 0],
  pink: [qt, 192, 203],
  cyan: [0, qt, qt],
  transparent: [qt, qt, qt, 0]
}, vo = function(u, c, f) {
  return u += u < 0 ? 1 : u > 1 ? -1 : 0, (u * 6 < 1 ? c + (f - c) * u * 6 : u < 0.5 ? f : u * 3 < 2 ? c + (f - c) * (2 / 3 - u) * 6 : c) * qt + 0.5 | 0;
}, Cv = function(u, c, f) {
  var r = u ? an(u) ? [u >> 16, u >> 8 & qt, u & qt] : 0 : bi.black, s, h, d, g, y, v, p, b, M, U;
  if (!r) {
    if (u.substr(-1) === "," && (u = u.substr(0, u.length - 1)), bi[u])
      r = bi[u];
    else if (u.charAt(0) === "#") {
      if (u.length < 6 && (s = u.charAt(1), h = u.charAt(2), d = u.charAt(3), u = "#" + s + s + h + h + d + d + (u.length === 5 ? u.charAt(4) + u.charAt(4) : "")), u.length === 9)
        return r = parseInt(u.substr(1, 6), 16), [r >> 16, r >> 8 & qt, r & qt, parseInt(u.substr(7), 16) / 255];
      u = parseInt(u.substr(1), 16), r = [u >> 16, u >> 8 & qt, u & qt];
    } else if (u.substr(0, 3) === "hsl") {
      if (r = U = u.match(Y_), !c)
        g = +r[0] % 360 / 360, y = +r[1] / 100, v = +r[2] / 100, h = v <= 0.5 ? v * (y + 1) : v + y - v * y, s = v * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = vo(g + 1 / 3, s, h), r[1] = vo(g, s, h), r[2] = vo(g - 1 / 3, s, h);
      else if (~u.indexOf("="))
        return r = u.match(fv), f && r.length < 4 && (r[3] = 1), r;
    } else
      r = u.match(Y_) || bi.transparent;
    r = r.map(Number);
  }
  return c && !U && (s = r[0] / qt, h = r[1] / qt, d = r[2] / qt, p = Math.max(s, h, d), b = Math.min(s, h, d), v = (p + b) / 2, p === b ? g = y = 0 : (M = p - b, y = v > 0.5 ? M / (2 - p - b) : M / (p + b), g = p === s ? (h - d) / M + (h < d ? 6 : 0) : p === h ? (d - s) / M + 2 : (s - h) / M + 4, g *= 60), r[0] = ~~(g + 0.5), r[1] = ~~(y * 100 + 0.5), r[2] = ~~(v * 100 + 0.5)), f && r.length < 4 && (r[3] = 1), r;
}, Rv = function(u) {
  var c = [], f = [], r = -1;
  return u.split(jn).forEach(function(s) {
    var h = s.match(mu) || [];
    c.push.apply(c, h), f.push(r += h.length + 1);
  }), c.c = f, c;
}, V_ = function(u, c, f) {
  var r = "", s = (u + r).match(jn), h = c ? "hsla(" : "rgba(", d = 0, g, y, v, p;
  if (!s)
    return u;
  if (s = s.map(function(b) {
    return (b = Cv(b, c, 1)) && h + (c ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), f && (v = Rv(u), g = f.c, g.join(r) !== v.c.join(r)))
    for (y = u.replace(jn, "1").split(mu), p = y.length - 1; d < p; d++)
      r += y[d] + (~g.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (v.length ? v : s.length ? s : f).shift());
  if (!y)
    for (y = u.split(jn), p = y.length - 1; d < p; d++)
      r += y[d] + s[d];
  return r + y[p];
}, jn = (function() {
  var m = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", u;
  for (u in bi)
    m += "|" + u + "\\b";
  return new RegExp(m + ")", "gi");
})(), Bp = /hsl[a]?\(/, xv = function(u) {
  var c = u.join(" "), f;
  if (jn.lastIndex = 0, jn.test(c))
    return f = Bp.test(c), u[1] = V_(u[1], f), u[0] = V_(u[0], f, Rv(u[1])), !0;
}, Ci, $e = (function() {
  var m = Date.now, u = 500, c = 33, f = m(), r = f, s = 1e3 / 240, h = s, d = [], g, y, v, p, b, M, U = function S(R) {
    var j = m() - r, q = R === !0, L, Q, G, F;
    if ((j > u || j < 0) && (f += j - c), r += j, G = r - f, L = G - h, (L > 0 || q) && (F = ++p.frame, b = G - p.time * 1e3, p.time = G = G / 1e3, h += L + (L >= s ? 4 : s - L), Q = 1), q || (g = y(S)), Q)
      for (M = 0; M < d.length; M++)
        d[M](G, b, F, R);
  };
  return p = {
    time: 0,
    frame: 0,
    tick: function() {
      U(!0);
    },
    deltaRatio: function(R) {
      return b / (1e3 / (R || 60));
    },
    wake: function() {
      rv && (!Eo && Go() && (Bl = Eo = window, jo = Bl.document || {}, el.gsap = we, (Bl.gsapVersions || (Bl.gsapVersions = [])).push(we.version), sv(gc || Bl.GreenSockGlobals || !Bl.gsap && Bl || {}), Dv.forEach(Nv)), v = typeof requestAnimationFrame < "u" && requestAnimationFrame, g && p.sleep(), y = v || function(R) {
        return setTimeout(R, h - p.time * 1e3 + 1 | 0);
      }, Ci = 1, U(2));
    },
    sleep: function() {
      (v ? cancelAnimationFrame : clearTimeout)(g), Ci = 0, y = Di;
    },
    lagSmoothing: function(R, j) {
      u = R || 1 / 0, c = Math.min(j || 33, u);
    },
    fps: function(R) {
      s = 1e3 / (R || 240), h = p.time * 1e3 + s;
    },
    add: function(R, j, q) {
      var L = j ? function(Q, G, F, H) {
        R(Q, G, F, H), p.remove(L);
      } : R;
      return p.remove(R), d[q ? "unshift" : "push"](L), bu(), L;
    },
    remove: function(R, j) {
      ~(j = d.indexOf(R)) && d.splice(j, 1) && M >= j && M--;
    },
    _listeners: d
  }, p;
})(), bu = function() {
  return !Ci && $e.wake();
}, zt = {}, Yp = /^[\d.\-M][\d.\-,\s]/, qp = /["']/g, wp = function(u) {
  for (var c = {}, f = u.substr(1, u.length - 3).split(":"), r = f[0], s = 1, h = f.length, d, g, y; s < h; s++)
    g = f[s], d = s !== h - 1 ? g.lastIndexOf(",") : g.length, y = g.substr(0, d), c[r] = isNaN(y) ? y.replace(qp, "").trim() : +y, r = g.substr(d + 1).trim();
  return c;
}, Gp = function(u) {
  var c = u.indexOf("(") + 1, f = u.indexOf(")"), r = u.indexOf("(", c);
  return u.substring(c, ~r && r < f ? u.indexOf(")", f + 1) : f);
}, jp = function(u) {
  var c = (u + "").split("("), f = zt[c[0]];
  return f && c.length > 1 && f.config ? f.config.apply(null, ~u.indexOf("{") ? [wp(c[1])] : Gp(u).split(",").map(_v)) : zt._CE && Yp.test(u) ? zt._CE("", u) : f;
}, Xp = function(u) {
  return function(c) {
    return 1 - u(1 - c);
  };
}, Ta = function(u, c) {
  return u && (Wt(u) ? u : zt[u] || jp(u)) || c;
}, ba = function(u, c, f, r) {
  f === void 0 && (f = function(g) {
    return 1 - c(1 - g);
  }), r === void 0 && (r = function(g) {
    return g < 0.5 ? c(g * 2) / 2 : 1 - c((1 - g) * 2) / 2;
  });
  var s = {
    easeIn: c,
    easeOut: f,
    easeInOut: r
  }, h;
  return Be(u, function(d) {
    zt[d] = el[d] = s, zt[h = d.toLowerCase()] = f;
    for (var g in s)
      zt[h + (g === "easeIn" ? ".in" : g === "easeOut" ? ".out" : ".inOut")] = zt[d + "." + g] = s[g];
  }), s;
}, Uv = function(u) {
  return function(c) {
    return c < 0.5 ? (1 - u(1 - c * 2)) / 2 : 0.5 + u((c - 0.5) * 2) / 2;
  };
}, go = function m(u, c, f) {
  var r = c >= 1 ? c : 1, s = (f || (u ? 0.3 : 0.45)) / (c < 1 ? c : 1), h = s / bo * (Math.asin(1 / r) || 0), d = function(v) {
    return v === 1 ? 1 : r * Math.pow(2, -10 * v) * op((v - h) * s) + 1;
  }, g = u === "out" ? d : u === "in" ? function(y) {
    return 1 - d(1 - y);
  } : Uv(d);
  return s = bo / s, g.config = function(y, v) {
    return m(u, y, v);
  }, g;
}, yo = function m(u, c) {
  c === void 0 && (c = 1.70158);
  var f = function(h) {
    return h ? --h * h * ((c + 1) * h + c) + 1 : 0;
  }, r = u === "out" ? f : u === "in" ? function(s) {
    return 1 - f(1 - s);
  } : Uv(f);
  return r.config = function(s) {
    return m(u, s);
  }, r;
};
Be("Linear,Quad,Cubic,Quart,Quint,Strong", function(m, u) {
  var c = u < 5 ? u + 1 : u;
  ba(m + ",Power" + (c - 1), u ? function(f) {
    return Math.pow(f, c);
  } : function(f) {
    return f;
  }, function(f) {
    return 1 - Math.pow(1 - f, c);
  }, function(f) {
    return f < 0.5 ? Math.pow(f * 2, c) / 2 : 1 - Math.pow((1 - f) * 2, c) / 2;
  });
});
zt.Linear.easeNone = zt.none = zt.Linear.easeIn;
ba("Elastic", go("in"), go("out"), go());
(function(m, u) {
  var c = 1 / u, f = 2 * c, r = 2.5 * c, s = function(d) {
    return d < c ? m * d * d : d < f ? m * Math.pow(d - 1.5 / u, 2) + 0.75 : d < r ? m * (d -= 2.25 / u) * d + 0.9375 : m * Math.pow(d - 2.625 / u, 2) + 0.984375;
  };
  ba("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
ba("Expo", function(m) {
  return Math.pow(2, 10 * (m - 1)) * m + m * m * m * m * m * m * (1 - m);
});
ba("Circ", function(m) {
  return -(uv(1 - m * m) - 1);
});
ba("Sine", function(m) {
  return m === 1 ? 1 : -sp(m * cp) + 1;
});
ba("Back", yo("in"), yo("out"), yo());
zt.SteppedEase = zt.steps = el.SteppedEase = {
  config: function(u, c) {
    u === void 0 && (u = 1);
    var f = 1 / u, r = u + (c ? 0 : 1), s = c ? 1 : 0, h = 1 - wt;
    return function(d) {
      return ((r * Hi(0, h, d) | 0) + s) * f;
    };
  }
};
Ai.ease = zt["quad.out"];
Be("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(m) {
  return Lo += m + "," + m + "Params,";
});
var Hv = function(u, c) {
  this.id = rp++, u._gsap = this, this.target = u, this.harness = c, this.get = c ? c.get : dv, this.set = c ? c.getSetter : ko;
}, Ri = /* @__PURE__ */ (function() {
  function m(c) {
    this.vars = c, this._delay = +c.delay || 0, (this._repeat = c.repeat === 1 / 0 ? -2 : c.repeat || 0) && (this._rDelay = c.repeatDelay || 0, this._yoyo = !!c.yoyo || !!c.yoyoEase), this._ts = 1, Su(this, +c.duration, 1, 1), this.data = c.data, Lt && (this._ctx = Lt, Lt.data.push(this)), Ci || $e.wake();
  }
  var u = m.prototype;
  return u.delay = function(f) {
    return f || f === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + f - this._delay), this._delay = f, this) : this._delay;
  }, u.duration = function(f) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? f + (f + this._rDelay) * this._repeat : f) : this.totalDuration() && this._dur;
  }, u.totalDuration = function(f) {
    return arguments.length ? (this._dirty = 0, Su(this, this._repeat < 0 ? f : (f - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, u.totalTime = function(f, r) {
    if (bu(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Ac(this, f), !s._dp || s.parent || yv(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && f < this._tDur || this._ts < 0 && f > 0 || !this._tDur && !f) && Yl(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== f || !this._dur && !r || this._initted && Math.abs(this._zTime) === wt || !this._initted && this._dur && f || !f && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = f), mv(this, f, r)), this;
  }, u.time = function(f, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), f + G_(this)) % (this._dur + this._rDelay) || (f ? this._dur : 0), r) : this._time;
  }, u.totalProgress = function(f, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * f, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, u.progress = function(f, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - f : f) + G_(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, u.iteration = function(f, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (f - 1) * s, r) : this._repeat ? Tu(this._tTime, s) + 1 : 1;
  }, u.timeScale = function(f, r) {
    if (!arguments.length)
      return this._rts === -wt ? 0 : this._rts;
    if (this._rts === f)
      return this;
    var s = this.parent && this._ts ? Tc(this.parent._time, this) : this._tTime;
    return this._rts = +f || 0, this._ts = this._ps || f === -wt ? 0 : this._rts, this.totalTime(Hi(-Math.abs(this._delay), this.totalDuration(), s), r !== !1), zc(this), Sp(this);
  }, u.paused = function(f) {
    return arguments.length ? (this._ps !== f && (this._ps = f, f ? (this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0) : (bu(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== wt && (this._tTime -= wt)))), this) : this._ps;
  }, u.startTime = function(f) {
    if (arguments.length) {
      this._start = Zt(f);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Yl(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, u.endTime = function(f) {
    return this._start + (He(f) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, u.rawTime = function(f) {
    var r = this.parent || this._dp;
    return r ? f && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Tc(r.rawTime(f), this) : this._tTime : this._tTime;
  }, u.revert = function(f) {
    f === void 0 && (f = gp);
    var r = pe;
    return pe = f, Zo(this) && (this.timeline && this.timeline.revert(f), this.totalTime(-0.01, f.suppressEvents)), this.data !== "nested" && f.kill !== !1 && this.kill(), pe = r, this;
  }, u.globalTime = function(f) {
    for (var r = this, s = arguments.length ? f : r.rawTime(); r; )
      s = r._start + s / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(f) : s;
  }, u.repeat = function(f) {
    return arguments.length ? (this._repeat = f === 1 / 0 ? -2 : f, j_(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, u.repeatDelay = function(f) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = f, j_(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, u.yoyo = function(f) {
    return arguments.length ? (this._yoyo = f, this) : this._yoyo;
  }, u.seek = function(f, r) {
    return this.totalTime(hl(this, f), He(r));
  }, u.restart = function(f, r) {
    return this.play().totalTime(f ? -this._delay : 0, He(r)), this._dur || (this._zTime = -wt), this;
  }, u.play = function(f, r) {
    return f != null && this.seek(f, r), this.reversed(!1).paused(!1);
  }, u.reverse = function(f, r) {
    return f != null && this.seek(f || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, u.pause = function(f, r) {
    return f != null && this.seek(f, r), this.paused(!0);
  }, u.resume = function() {
    return this.paused(!1);
  }, u.reversed = function(f) {
    return arguments.length ? (!!f !== this.reversed() && this.timeScale(-this._rts || (f ? -wt : 0)), this) : this._rts < 0;
  }, u.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -wt, this;
  }, u.isActive = function() {
    var f = this.parent || this._dp, r = this._start, s;
    return !!(!f || this._ts && this._initted && f.isActive() && (s = f.rawTime(!0)) >= r && s < this.endTime(!0) - wt);
  }, u.eventCallback = function(f, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[f] = r, s && (h[f + "Params"] = s), f === "onUpdate" && (this._onUpdate = r)) : delete h[f], this) : h[f];
  }, u.then = function(f) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = Wt(f) ? f : vv, g = function() {
        var v = r.then;
        r.then = null, s && s(), Wt(d) && (d = d(r)) && (d.then || d === r) && (r.then = v), h(d), r.then = v;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? g() : r._prom = g;
    });
  }, u.kill = function() {
    Si(this);
  }, m;
})();
ll(Ri.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -wt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Ue = /* @__PURE__ */ (function(m) {
  av(u, m);
  function u(f, r) {
    var s;
    return f === void 0 && (f = {}), s = m.call(this, f) || this, s.labels = {}, s.smoothChildTiming = !!f.smoothChildTiming, s.autoRemoveChildren = !!f.autoRemoveChildren, s._sort = He(f.sortChildren), Kt && Yl(f.parent || Kt, ln(s), r), f.reversed && s.reverse(), f.paused && s.paused(!0), f.scrollTrigger && pv(ln(s), f.scrollTrigger), s;
  }
  var c = u.prototype;
  return c.to = function(r, s, h) {
    return Oi(0, arguments, this), this;
  }, c.from = function(r, s, h) {
    return Oi(1, arguments, this), this;
  }, c.fromTo = function(r, s, h, d) {
    return Oi(2, arguments, this), this;
  }, c.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, Ei(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new ne(r, s, hl(this, h), 1), this;
  }, c.call = function(r, s, h) {
    return Yl(this, ne.delayedCall(0, r, s), h);
  }, c.staggerTo = function(r, s, h, d, g, y, v) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = y, h.onCompleteParams = v, h.parent = this, new ne(r, h, hl(this, g)), this;
  }, c.staggerFrom = function(r, s, h, d, g, y, v) {
    return h.runBackwards = 1, Ei(h).immediateRender = He(h.immediateRender), this.staggerTo(r, s, h, d, g, y, v);
  }, c.staggerFromTo = function(r, s, h, d, g, y, v, p) {
    return d.startAt = h, Ei(d).immediateRender = He(d.immediateRender), this.staggerTo(r, s, d, g, y, v, p);
  }, c.render = function(r, s, h) {
    var d = this._time, g = this._dirty ? this.totalDuration() : this._tDur, y = this._dur, v = r <= 0 ? 0 : Zt(r), p = this._zTime < 0 != r < 0 && (this._initted || !y), b, M, U, S, R, j, q, L, Q, G, F, H;
    if (this !== Kt && v > g && r >= 0 && (v = g), v !== this._tTime || h || p) {
      if (d !== this._time && y && (v += this._time - d, r += this._time - d), b = v, Q = this._start, L = this._ts, j = !L, p && (y || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (F = this._yoyo, R = y + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(R * 100 + r, s, h);
        if (b = Zt(v % R), v === g ? (S = this._repeat, b = y) : (G = Zt(v / R), S = ~~G, S && S === G && (b = y, S--), b > y && (b = y)), G = Tu(this._tTime, R), !d && this._tTime && G !== S && this._tTime - G * R - this._dur <= 0 && (G = S), F && S & 1 && (b = y - b, H = 1), S !== G && !this._lock) {
          var V = F && G & 1, Z = V === (F && S & 1);
          if (S < G && (V = !V), d = V ? 0 : v % y ? y : v, this._lock = 1, this.render(d || (H ? 0 : Zt(S * R)), s, !y)._lock = 0, this._tTime = v, !s && this.parent && Ie(this, "onRepeat"), this.vars.repeatRefresh && !H && (this.invalidate()._lock = 1, G = S), d && d !== this._time || j !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (y = this._dur, g = this._tDur, Z && (this._lock = 2, d = V ? y : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !H && this.invalidate()), this._lock = 0, !this._ts && !j)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (q = zp(this, Zt(d), Zt(b)), q && (v -= b - (b = q._start))), this._tTime = v, this._time = b, this._act = !!L, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && v && y && !s && !G && (Ie(this, "onStart"), this._tTime !== v))
        return this;
      if (b >= d && r >= 0)
        for (M = this._first; M; ) {
          if (U = M._next, (M._act || b >= M._start) && M._ts && q !== M) {
            if (M.parent !== this)
              return this.render(r, s, h);
            if (M.render(M._ts > 0 ? (b - M._start) * M._ts : (M._dirty ? M.totalDuration() : M._tDur) + (b - M._start) * M._ts, s, h), b !== this._time || !this._ts && !j) {
              q = 0, U && (v += this._zTime = -wt);
              break;
            }
          }
          M = U;
        }
      else {
        M = this._last;
        for (var et = r < 0 ? r : b; M; ) {
          if (U = M._prev, (M._act || et <= M._end) && M._ts && q !== M) {
            if (M.parent !== this)
              return this.render(r, s, h);
            if (M.render(M._ts > 0 ? (et - M._start) * M._ts : (M._dirty ? M.totalDuration() : M._tDur) + (et - M._start) * M._ts, s, h || pe && Zo(M)), b !== this._time || !this._ts && !j) {
              q = 0, U && (v += this._zTime = et ? -wt : wt);
              break;
            }
          }
          M = U;
        }
      }
      if (q && !s && (this.pause(), q.render(b >= d ? 0 : -wt)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = Q, zc(this), this.render(r, s, h);
      this._onUpdate && !s && Ie(this, "onUpdate", !0), (v === g && this._tTime >= this.totalDuration() || !v && d) && (Q === this._start || Math.abs(L) !== Math.abs(this._ts)) && (this._lock || ((r || !y) && (v === g && this._ts > 0 || !v && this._ts < 0) && Xn(this, 1), !s && !(r < 0 && !d) && (v || d || !g) && (Ie(this, v === g && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < g && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, c.add = function(r, s) {
    var h = this;
    if (an(s) || (s = hl(this, s, r)), !(r instanceof Ri)) {
      if (be(r))
        return r.forEach(function(d) {
          return h.add(d, s);
        }), this;
      if (re(r))
        return this.addLabel(r, s);
      if (Wt(r))
        r = ne.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Yl(this, r, s) : this;
  }, c.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -dl);
    for (var g = [], y = this._first; y; )
      y._start >= d && (y instanceof ne ? s && g.push(y) : (h && g.push(y), r && g.push.apply(g, y.getChildren(!0, s, h)))), y = y._next;
    return g;
  }, c.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, c.remove = function(r) {
    return re(r) ? this.removeLabel(r) : Wt(r) ? this.killTweensOf(r) : (r.parent === this && Oc(this, r), r === this._recent && (this._recent = this._last), pa(this));
  }, c.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Zt($e.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), m.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, c.addLabel = function(r, s) {
    return this.labels[r] = hl(this, s), this;
  }, c.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, c.addPause = function(r, s, h) {
    var d = ne.delayedCall(0, s || Di, h);
    return d.data = "isPause", this._hasPause = 1, Yl(this, d, hl(this, r));
  }, c.removePause = function(r) {
    var s = this._first;
    for (r = hl(this, r); s; )
      s._start === r && s.data === "isPause" && Xn(s), s = s._next;
  }, c.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), g = d.length; g--; )
      Yn !== d[g] && d[g].kill(r, s);
    return this;
  }, c.getTweensOf = function(r, s) {
    for (var h = [], d = ml(r), g = this._first, y = an(s), v; g; )
      g instanceof ne ? yp(g._targets, d) && (y ? (!Yn || g._initted && g._ts) && g.globalTime(0) <= s && g.globalTime(g.totalDuration()) > s : !s || g.isActive()) && h.push(g) : (v = g.getTweensOf(d, s)).length && h.push.apply(h, v), g = g._next;
    return h;
  }, c.tweenTo = function(r, s) {
    s = s || {};
    var h = this, d = hl(h, r), g = s, y = g.startAt, v = g.onStart, p = g.onStartParams, b = g.immediateRender, M, U = ne.to(h, ll({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (y && "time" in y ? y.time : h._time)) / h.timeScale()) || wt,
      onStart: function() {
        if (h.pause(), !M) {
          var R = s.duration || Math.abs((d - (y && "time" in y ? y.time : h._time)) / h.timeScale());
          U._dur !== R && Su(U, R, 0, 1).render(U._time, !0, !0), M = 1;
        }
        v && v.apply(U, p || []);
      }
    }, s));
    return b ? U.render(0) : U;
  }, c.tweenFromTo = function(r, s, h) {
    return this.tweenTo(s, ll({
      startAt: {
        time: hl(this, r)
      }
    }, h));
  }, c.recent = function() {
    return this._recent;
  }, c.nextLabel = function(r) {
    return r === void 0 && (r = this._time), X_(this, hl(this, r));
  }, c.previousLabel = function(r) {
    return r === void 0 && (r = this._time), X_(this, hl(this, r), 1);
  }, c.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + wt);
  }, c.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, g = this.labels, y;
    for (r = Zt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (y in g)
        g[y] >= h && (g[y] += r);
    return pa(this);
  }, c.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return m.prototype.invalidate.call(this, r);
  }, c.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), pa(this);
  }, c.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, g = dl, y, v, p;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (p = h.parent; d; )
        y = d._prev, d._dirty && d.totalDuration(), v = d._start, v > g && h._sort && d._ts && !h._lock ? (h._lock = 1, Yl(h, d, v - d._delay, 1)._lock = 0) : g = v, v < 0 && d._ts && (s -= v, (!p && !h._dp || p && p.smoothChildTiming) && (h._start += Zt(v / h._ts), h._time -= v, h._tTime -= v), h.shiftChildren(-v, !1, -1 / 0), g = 0), d._end > s && d._ts && (s = d._end), d = y;
      Su(h, h === Kt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, u.updateRoot = function(r) {
    if (Kt._ts && (mv(Kt, Tc(r, Kt)), hv = $e.frame), $e.frame >= q_) {
      q_ += tl.autoSleep || 120;
      var s = Kt._first;
      if ((!s || !s._ts) && tl.autoSleep && $e._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || $e.sleep();
      }
    }
  }, u;
})(Ri);
ll(Ue.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var Vp = function(u, c, f, r, s, h, d) {
  var g = new Ye(this._pt, u, c, 0, 1, jv, null, s), y = 0, v = 0, p, b, M, U, S, R, j, q;
  for (g.b = f, g.e = r, f += "", r += "", (j = ~r.indexOf("random(")) && (r = Ni(r)), h && (q = [f, r], h(q, u, c), f = q[0], r = q[1]), b = f.match(mo) || []; p = mo.exec(r); )
    U = p[0], S = r.substring(y, p.index), M ? M = (M + 1) % 5 : S.substr(-5) === "rgba(" && (M = 1), U !== b[v++] && (R = parseFloat(b[v - 1]) || 0, g._pt = {
      _next: g._pt,
      p: S || v === 1 ? S : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: R,
      c: U.charAt(1) === "=" ? vu(R, U) - R : parseFloat(U) - R,
      m: M && M < 4 ? Math.round : 0
    }, y = mo.lastIndex);
  return g.c = y < r.length ? r.substring(y, r.length) : "", g.fp = d, (cv.test(r) || j) && (g.e = 0), this._pt = g, g;
}, Ko = function(u, c, f, r, s, h, d, g, y, v) {
  Wt(r) && (r = r(s || 0, u, h));
  var p = u[c], b = f !== "get" ? f : Wt(p) ? y ? u[c.indexOf("set") || !Wt(u["get" + c.substr(3)]) ? c : "get" + c.substr(3)](y) : u[c]() : p, M = Wt(p) ? y ? Jp : wv : Fo, U;
  if (re(r) && (~r.indexOf("random(") && (r = Ni(r)), r.charAt(1) === "=" && (U = vu(b, r) + (Se(b) || 0), (U || U === 0) && (r = U))), !v || b !== r || Co)
    return !isNaN(b * r) && r !== "" ? (U = new Ye(this._pt, u, c, +b || 0, r - (b || 0), typeof p == "boolean" ? kp : Gv, 0, M), y && (U.fp = y), d && U.modifier(d, this, u), this._pt = U) : (!p && !(c in u) && Xo(c, r), Vp.call(this, u, c, b, r, M, g || tl.stringFilter, y));
}, Lp = function(u, c, f, r, s) {
  if (Wt(u) && (u = zi(u, s, c, f, r)), !wl(u) || u.style && u.nodeType || be(u) || iv(u))
    return re(u) ? zi(u, s, c, f, r) : u;
  var h = {}, d;
  for (d in u)
    h[d] = zi(u[d], s, c, f, r);
  return h;
}, Bv = function(u, c, f, r, s, h) {
  var d, g, y, v;
  if (We[u] && (d = new We[u]()).init(s, d.rawVars ? c[u] : Lp(c[u], r, s, h, f), f, r, h) !== !1 && (f._pt = g = new Ye(f._pt, s, u, 0, 1, d.render, d, 0, d.priority), f !== _u))
    for (y = f._ptLookup[f._targets.indexOf(s)], v = d._props.length; v--; )
      y[d._props[v]] = g;
  return d;
}, Yn, Co, Jo = function m(u, c, f) {
  var r = u.vars, s = r.ease, h = r.startAt, d = r.immediateRender, g = r.lazy, y = r.onUpdate, v = r.runBackwards, p = r.yoyoEase, b = r.keyframes, M = r.autoRevert, U = u._dur, S = u._startAt, R = u._targets, j = u.parent, q = j && j.data === "nested" ? j.vars.targets : R, L = u._overwrite === "auto" && !qo, Q = u.timeline, G = r.easeReverse || p, F, H, V, Z, et, rt, ft, ot, vt, ut, X, K, W;
  if (Q && (!b || !s) && (s = "none"), u._ease = Ta(s, Ai.ease), u._rEase = G && (Ta(G) || u._ease), u._from = !Q && !!r.runBackwards, u._from && (u.ratio = 1), !Q || b && !r.stagger) {
    if (ot = R[0] ? ya(R[0]).harness : 0, K = ot && r[ot.prop], F = pc(r, Vo), S && (S._zTime < 0 && S.progress(1), c < 0 && v && d && !M ? S.render(-1, !0) : S.revert(v && U ? mc : vp), S._lazy = 0), h) {
      if (Xn(u._startAt = ne.set(R, ll({
        data: "isStart",
        overwrite: !1,
        parent: j,
        immediateRender: !0,
        lazy: !S && He(g),
        startAt: null,
        delay: 0,
        onUpdate: y && function() {
          return Ie(u, "onUpdate");
        },
        stagger: 0
      }, h))), u._startAt._dp = 0, u._startAt._sat = u, c < 0 && (pe || !d && !M) && u._startAt.revert(mc), d && U && c <= 0 && f <= 0) {
        c && (u._zTime = c);
        return;
      }
    } else if (v && U && !S) {
      if (c && (d = !1), V = ll({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !S && He(g),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: j
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, F), K && (V[ot.prop] = K), Xn(u._startAt = ne.set(R, V)), u._startAt._dp = 0, u._startAt._sat = u, c < 0 && (pe ? u._startAt.revert(mc) : u._startAt.render(-1, !0)), u._zTime = c, !d)
        m(u._startAt, wt, wt);
      else if (!c)
        return;
    }
    for (u._pt = u._ptCache = 0, g = U && He(g) || g && !U, H = 0; H < R.length; H++) {
      if (et = R[H], ft = et._gsap || Qo(R)[H]._gsap, u._ptLookup[H] = ut = {}, Oo[ft.id] && Gn.length && yc(), X = q === R ? H : q.indexOf(et), ot && (vt = new ot()).init(et, K || F, u, X, q) !== !1 && (u._pt = Z = new Ye(u._pt, et, vt.name, 0, 1, vt.render, vt, 0, vt.priority), vt._props.forEach(function(lt) {
        ut[lt] = Z;
      }), vt.priority && (rt = 1)), !ot || K)
        for (V in F)
          We[V] && (vt = Bv(V, F, u, X, et, q)) ? vt.priority && (rt = 1) : ut[V] = Z = Ko.call(u, et, V, "get", F[V], X, q, 0, r.stringFilter);
      u._op && u._op[H] && u.kill(et, u._op[H]), L && u._pt && (Yn = u, Kt.killTweensOf(et, ut, u.globalTime(c)), W = !u.parent, Yn = 0), u._pt && g && (Oo[ft.id] = 1);
    }
    rt && Xv(u), u._onInit && u._onInit(u);
  }
  u._onUpdate = y, u._initted = (!u._op || u._pt) && !W, b && c <= 0 && Q.render(dl, !0, !0);
}, Qp = function(u, c, f, r, s, h, d, g) {
  var y = (u._pt && u._ptCache || (u._ptCache = {}))[c], v, p, b, M;
  if (!y)
    for (y = u._ptCache[c] = [], b = u._ptLookup, M = u._targets.length; M--; ) {
      if (v = b[M][c], v && v.d && v.d._pt)
        for (v = v.d._pt; v && v.p !== c && v.fp !== c; )
          v = v._next;
      if (!v)
        return Co = 1, u.vars[c] = "+=0", Jo(u, d), Co = 0, g ? Mi(c + " not eligible for reset. Try splitting into individual properties") : 1;
      y.push(v);
    }
  for (M = y.length; M--; )
    p = y[M], v = p._pt || p, v.s = (r || r === 0) && !s ? r : v.s + (r || 0) + h * v.c, v.c = f - v.s, p.e && (p.e = It(f) + Se(p.e)), p.b && (p.b = v.s + Se(p.b));
}, Zp = function(u, c) {
  var f = u[0] ? ya(u[0]).harness : 0, r = f && f.aliases, s, h, d, g;
  if (!r)
    return c;
  s = pu({}, c);
  for (h in r)
    if (h in s)
      for (g = r[h].split(","), d = g.length; d--; )
        s[g[d]] = s[h];
  return s;
}, Kp = function(u, c, f, r) {
  var s = c.ease || r || "power1.inOut", h, d;
  if (be(c))
    d = f[u] || (f[u] = []), c.forEach(function(g, y) {
      return d.push({
        t: y / (c.length - 1) * 100,
        v: g,
        e: s
      });
    });
  else
    for (h in c)
      d = f[h] || (f[h] = []), h === "ease" || d.push({
        t: parseFloat(u),
        v: c[h],
        e: s
      });
}, zi = function(u, c, f, r, s) {
  return Wt(u) ? u.call(c, f, r, s) : re(u) && ~u.indexOf("random(") ? Ni(u) : u;
}, Yv = Lo + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", qv = {};
Be(Yv + ",id,stagger,delay,duration,paused,scrollTrigger", function(m) {
  return qv[m] = 1;
});
var ne = /* @__PURE__ */ (function(m) {
  av(u, m);
  function u(f, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = m.call(this, h ? r : Ei(r)) || this;
    var g = d.vars, y = g.duration, v = g.delay, p = g.immediateRender, b = g.stagger, M = g.overwrite, U = g.keyframes, S = g.defaults, R = g.scrollTrigger, j = r.parent || Kt, q = (be(f) || iv(f) ? an(f[0]) : "length" in r) ? [f] : ml(f), L, Q, G, F, H, V, Z, et;
    if (d._targets = q.length ? Qo(q) : Mi("GSAP target " + f + " not found. https://gsap.com", !tl.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = M, U || b || dc(y) || dc(v)) {
      r = d.vars;
      var rt = r.easeReverse || r.yoyoEase;
      if (L = d.timeline = new Ue({
        data: "nested",
        defaults: S || {},
        targets: j && j.data === "nested" ? j.vars.targets : q
      }), L.kill(), L.parent = L._dp = ln(d), L._start = 0, b || dc(y) || dc(v)) {
        if (F = q.length, Z = b && Ev(b), wl(b))
          for (H in b)
            ~Yv.indexOf(H) && (et || (et = {}), et[H] = b[H]);
        for (Q = 0; Q < F; Q++)
          G = pc(r, qv), G.stagger = 0, rt && (G.easeReverse = rt), et && pu(G, et), V = q[Q], G.duration = +zi(y, ln(d), Q, V, q), G.delay = (+zi(v, ln(d), Q, V, q) || 0) - d._delay, !b && F === 1 && G.delay && (d._delay = v = G.delay, d._start += v, G.delay = 0), L.to(V, G, Z ? Z(Q, V, q) : 0), L._ease = zt.none;
        L.duration() ? y = v = 0 : d.timeline = 0;
      } else if (U) {
        Ei(ll(L.vars.defaults, {
          ease: "none"
        })), L._ease = Ta(U.ease || r.ease || "none");
        var ft = 0, ot, vt, ut;
        if (be(U))
          U.forEach(function(X) {
            return L.to(q, X, ">");
          }), L.duration();
        else {
          G = {};
          for (H in U)
            H === "ease" || H === "easeEach" || Kp(H, U[H], G, U.easeEach);
          for (H in G)
            for (ot = G[H].sort(function(X, K) {
              return X.t - K.t;
            }), ft = 0, Q = 0; Q < ot.length; Q++)
              vt = ot[Q], ut = {
                ease: vt.e,
                duration: (vt.t - (Q ? ot[Q - 1].t : 0)) / 100 * y
              }, ut[H] = vt.v, L.to(q, ut, ft), ft += ut.duration;
          L.duration() < y && L.to({}, {
            duration: y - L.duration()
          });
        }
      }
      y || d.duration(y = L.duration());
    } else
      d.timeline = 0;
    return M === !0 && !qo && (Yn = ln(d), Kt.killTweensOf(q), Yn = 0), Yl(j, ln(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (p || !y && !U && d._start === Zt(j._time) && He(p) && bp(ln(d)) && j.data !== "nested") && (d._tTime = -wt, d.render(Math.max(0, -v) || 0)), R && pv(ln(d), R), d;
  }
  var c = u.prototype;
  return c.render = function(r, s, h) {
    var d = this._time, g = this._tDur, y = this._dur, v = r < 0, p = r > g - wt && !v ? g : r < wt ? 0 : r, b, M, U, S, R, j, q, L;
    if (!y)
      Op(this, r, s, h);
    else if (p !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== v || this._lazy) {
      if (b = p, L = this.timeline, this._repeat) {
        if (S = y + this._rDelay, this._repeat < -1 && v)
          return this.totalTime(S * 100 + r, s, h);
        if (b = Zt(p % S), p === g ? (U = this._repeat, b = y) : (R = Zt(p / S), U = ~~R, U && U === R ? (b = y, U--) : b > y && (b = y)), j = this._yoyo && U & 1, j && (b = y - b), R = Tu(this._tTime, S), b === d && !h && this._initted && U === R)
          return this._tTime = p, this;
        U !== R && this.vars.repeatRefresh && !j && !this._lock && b !== S && this._initted && (this._lock = h = 1, this.render(Zt(S * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Tv(this, v ? r : b, h, s, p))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== R))
          return this;
        if (y !== this._dur)
          return this.render(r, s, h);
      }
      if (this._rEase) {
        var Q = b < d;
        if (Q !== this._inv) {
          var G = Q ? d : y - d;
          this._inv = Q, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = G ? (Q ? -1 : 1) / G : 0, this._invScale = Q ? -this.ratio : 1 - this.ratio, this._invEase = Q ? this._rEase : this._ease;
        }
        this.ratio = q = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = q = this._ease(b / y);
      if (this._from && (this.ratio = q = 1 - q), this._tTime = p, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && p && !s && !R && (Ie(this, "onStart"), this._tTime !== p))
        return this;
      for (M = this._pt; M; )
        M.r(q, M.d), M = M._next;
      L && L.render(r < 0 ? r : L._dur * L._ease(b / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (v && zo(this, r, s, h), Ie(this, "onUpdate")), this._repeat && U !== R && this.vars.onRepeat && !s && this.parent && Ie(this, "onRepeat"), (p === this._tDur || !p) && this._tTime === p && (v && !this._onUpdate && zo(this, r, !0, !0), (r || !y) && (p === this._tDur && this._ts > 0 || !p && this._ts < 0) && Xn(this, 1), !s && !(v && !d) && (p || d || j) && (Ie(this, p === g ? "onComplete" : "onReverseComplete", !0), this._prom && !(p < g && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, c.targets = function() {
    return this._targets;
  }, c.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), m.prototype.invalidate.call(this, r);
  }, c.resetTo = function(r, s, h, d, g) {
    Ci || $e.wake(), this._ts || this.play();
    var y = Math.min(this._dur, (this._dp._time - this._start) * this._ts), v;
    return this._initted || Jo(this, y), v = this._ease(y / this._dur), Qp(this, r, s, h, d, v, y, g) ? this.resetTo(r, s, h, d, 1) : (Ac(this, 0), this.parent || gv(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, c.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Si(this) : this.scrollTrigger && this.scrollTrigger.kill(!!pe), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, Yn && Yn.vars.overwrite !== !0)._first || Si(this), this.parent && h !== this.timeline.totalDuration() && Su(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, g = r ? ml(r) : d, y = this._ptLookup, v = this._pt, p, b, M, U, S, R, j;
    if ((!s || s === "all") && Tp(d, g))
      return s === "all" && (this._pt = 0), Si(this);
    for (p = this._op = this._op || [], s !== "all" && (re(s) && (S = {}, Be(s, function(q) {
      return S[q] = 1;
    }), s = S), s = Zp(d, s)), j = d.length; j--; )
      if (~g.indexOf(d[j])) {
        b = y[j], s === "all" ? (p[j] = s, U = b, M = {}) : (M = p[j] = p[j] || {}, U = s);
        for (S in U)
          R = b && b[S], R && ((!("kill" in R.d) || R.d.kill(S) === !0) && Oc(this, R, "_pt"), delete b[S]), M !== "all" && (M[S] = 1);
      }
    return this._initted && !this._pt && v && Si(this), this;
  }, u.to = function(r, s) {
    return new u(r, s, arguments[2]);
  }, u.from = function(r, s) {
    return Oi(1, arguments);
  }, u.delayedCall = function(r, s, h, d) {
    return new u(s, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: r,
      onComplete: s,
      onReverseComplete: s,
      onCompleteParams: h,
      onReverseCompleteParams: h,
      callbackScope: d
    });
  }, u.fromTo = function(r, s, h) {
    return Oi(2, arguments);
  }, u.set = function(r, s) {
    return s.duration = 0, s.repeatDelay || (s.repeat = 0), new u(r, s);
  }, u.killTweensOf = function(r, s, h) {
    return Kt.killTweensOf(r, s, h);
  }, u;
})(Ri);
ll(ne.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Be("staggerTo,staggerFrom,staggerFromTo", function(m) {
  ne[m] = function() {
    var u = new Ue(), c = Mo.call(arguments, 0);
    return c.splice(m === "staggerFromTo" ? 5 : 4, 0, 0), u[m].apply(u, c);
  };
});
var Fo = function(u, c, f) {
  return u[c] = f;
}, wv = function(u, c, f) {
  return u[c](f);
}, Jp = function(u, c, f, r) {
  return u[c](r.fp, f);
}, Fp = function(u, c, f) {
  return u.setAttribute(c, f);
}, ko = function(u, c) {
  return Wt(u[c]) ? wv : wo(u[c]) && u.setAttribute ? Fp : Fo;
}, Gv = function(u, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * u) * 1e6) / 1e6, c);
}, kp = function(u, c) {
  return c.set(c.t, c.p, !!(c.s + c.c * u), c);
}, jv = function(u, c) {
  var f = c._pt, r = "";
  if (!u && c.b)
    r = c.b;
  else if (u === 1 && c.e)
    r = c.e;
  else {
    for (; f; )
      r = f.p + (f.m ? f.m(f.s + f.c * u) : Math.round((f.s + f.c * u) * 1e4) / 1e4) + r, f = f._next;
    r += c.c;
  }
  c.set(c.t, c.p, r, c);
}, Wo = function(u, c) {
  for (var f = c._pt; f; )
    f.r(u, f.d), f = f._next;
}, Wp = function(u, c, f, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(u, c, f), s = h;
}, $p = function(u) {
  for (var c = this._pt, f, r; c; )
    r = c._next, c.p === u && !c.op || c.op === u ? Oc(this, c, "_pt") : c.dep || (f = 1), c = r;
  return !f;
}, Ip = function(u, c, f, r) {
  r.mSet(u, c, r.m.call(r.tween, f, r.mt), r);
}, Xv = function(u) {
  for (var c = u._pt, f, r, s, h; c; ) {
    for (f = c._next, r = s; r && r.pr > c.pr; )
      r = r._next;
    (c._prev = r ? r._prev : h) ? c._prev._next = c : s = c, (c._next = r) ? r._prev = c : h = c, c = f;
  }
  u._pt = s;
}, Ye = /* @__PURE__ */ (function() {
  function m(c, f, r, s, h, d, g, y, v) {
    this.t = f, this.s = s, this.c = h, this.p = r, this.r = d || Gv, this.d = g || this, this.set = y || Fo, this.pr = v || 0, this._next = c, c && (c._prev = this);
  }
  var u = m.prototype;
  return u.modifier = function(f, r, s) {
    this.mSet = this.mSet || this.set, this.set = Ip, this.m = f, this.mt = s, this.tween = r;
  }, m;
})();
Be(Lo + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(m) {
  return Vo[m] = 1;
});
el.TweenMax = el.TweenLite = ne;
el.TimelineLite = el.TimelineMax = Ue;
Kt = new Ue({
  sortChildren: !1,
  defaults: Ai,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
tl.stringFilter = xv;
var Sa = [], vc = {}, Pp = [], L_ = 0, tT = 0, po = function(u) {
  return (vc[u] || Pp).map(function(c) {
    return c();
  });
}, Ro = function() {
  var u = Date.now(), c = [];
  u - L_ > 2 && (po("matchMediaInit"), Sa.forEach(function(f) {
    var r = f.queries, s = f.conditions, h, d, g, y;
    for (d in r)
      h = Bl.matchMedia(r[d]).matches, h && (g = 1), h !== s[d] && (s[d] = h, y = 1);
    y && (f.revert(), g && c.push(f));
  }), po("matchMediaRevert"), c.forEach(function(f) {
    return f.onMatch(f, function(r) {
      return f.add(null, r);
    });
  }), L_ = u, po("matchMedia"));
}, Vv = /* @__PURE__ */ (function() {
  function m(c, f) {
    this.selector = f && Do(f), this.data = [], this._r = [], this.isReverted = !1, this.id = tT++, c && this.add(c);
  }
  var u = m.prototype;
  return u.add = function(f, r, s) {
    Wt(f) && (s = r, r = f, f = Wt);
    var h = this, d = function() {
      var y = Lt, v = h.selector, p;
      return y && y !== h && y.data.push(h), s && (h.selector = Do(s)), Lt = h, p = r.apply(h, arguments), Wt(p) && h._r.push(p), Lt = y, h.selector = v, h.isReverted = !1, p;
    };
    return h.last = d, f === Wt ? d(h, function(g) {
      return h.add(null, g);
    }) : f ? h[f] = d : d;
  }, u.ignore = function(f) {
    var r = Lt;
    Lt = null, f(this), Lt = r;
  }, u.getTweens = function() {
    var f = [];
    return this.data.forEach(function(r) {
      return r instanceof m ? f.push.apply(f, r.getTweens()) : r instanceof ne && !(r.parent && r.parent.data === "nested") && f.push(r);
    }), f;
  }, u.clear = function() {
    this._r.length = this.data.length = 0;
  }, u.kill = function(f, r) {
    var s = this;
    if (f ? (function() {
      for (var d = s.getTweens(), g = s.data.length, y; g--; )
        y = s.data[g], y.data === "isFlip" && (y.revert(), y.getChildren(!0, !0, !1).forEach(function(v) {
          return d.splice(d.indexOf(v), 1);
        }));
      for (d.map(function(v) {
        return {
          g: v._dur || v._delay || v._sat && !v._sat.vars.immediateRender ? v.globalTime(0) : -1 / 0,
          t: v
        };
      }).sort(function(v, p) {
        return p.g - v.g || -1 / 0;
      }).forEach(function(v) {
        return v.t.revert(f);
      }), g = s.data.length; g--; )
        y = s.data[g], y instanceof Ue ? y.data !== "nested" && (y.scrollTrigger && y.scrollTrigger.revert(), y.kill()) : !(y instanceof ne) && y.revert && y.revert(f);
      s._r.forEach(function(v) {
        return v(f, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r)
      for (var h = Sa.length; h--; )
        Sa[h].id === this.id && Sa.splice(h, 1);
  }, u.revert = function(f) {
    this.kill(f || {});
  }, m;
})(), eT = /* @__PURE__ */ (function() {
  function m(c) {
    this.contexts = [], this.scope = c, Lt && Lt.data.push(this);
  }
  var u = m.prototype;
  return u.add = function(f, r, s) {
    wl(f) || (f = {
      matches: f
    });
    var h = new Vv(0, s || this.scope), d = h.conditions = {}, g, y, v;
    Lt && !h.selector && (h.selector = Lt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = f;
    for (y in f)
      y === "all" ? v = 1 : (g = Bl.matchMedia(f[y]), g && (Sa.indexOf(h) < 0 && Sa.push(h), (d[y] = g.matches) && (v = 1), g.addListener ? g.addListener(Ro) : g.addEventListener("change", Ro)));
    return v && r(h, function(p) {
      return h.add(null, p);
    }), this;
  }, u.revert = function(f) {
    this.kill(f || {});
  }, u.kill = function(f) {
    this.contexts.forEach(function(r) {
      return r.kill(f, !0);
    });
  }, m;
})(), Sc = {
  registerPlugin: function() {
    for (var u = arguments.length, c = new Array(u), f = 0; f < u; f++)
      c[f] = arguments[f];
    c.forEach(function(r) {
      return Nv(r);
    });
  },
  timeline: function(u) {
    return new Ue(u);
  },
  getTweensOf: function(u, c) {
    return Kt.getTweensOf(u, c);
  },
  getProperty: function(u, c, f, r) {
    re(u) && (u = ml(u)[0]);
    var s = ya(u || {}).get, h = f ? vv : _v;
    return f === "native" && (f = ""), u && (c ? h((We[c] && We[c].get || s)(u, c, f, r)) : function(d, g, y) {
      return h((We[d] && We[d].get || s)(u, d, g, y));
    });
  },
  quickSetter: function(u, c, f) {
    if (u = ml(u), u.length > 1) {
      var r = u.map(function(v) {
        return we.quickSetter(v, c, f);
      }), s = r.length;
      return function(v) {
        for (var p = s; p--; )
          r[p](v);
      };
    }
    u = u[0] || {};
    var h = We[c], d = ya(u), g = d.harness && (d.harness.aliases || {})[c] || c, y = h ? function(v) {
      var p = new h();
      _u._pt = 0, p.init(u, f ? v + f : v, _u, 0, [u]), p.render(1, p), _u._pt && Wo(1, _u);
    } : d.set(u, g);
    return h ? y : function(v) {
      return y(u, g, f ? v + f : v, d, 1);
    };
  },
  quickTo: function(u, c, f) {
    var r, s = we.to(u, ll((r = {}, r[c] = "+=0.1", r.paused = !0, r.stagger = 0, r), f || {})), h = function(g, y, v) {
      return s.resetTo(c, g, y, v);
    };
    return h.tween = s, h;
  },
  isTweening: function(u) {
    return Kt.getTweensOf(u, !0).length > 0;
  },
  defaults: function(u) {
    return u && u.ease && (u.ease = Ta(u.ease, Ai.ease)), w_(Ai, u || {});
  },
  config: function(u) {
    return w_(tl, u || {});
  },
  registerEffect: function(u) {
    var c = u.name, f = u.effect, r = u.plugins, s = u.defaults, h = u.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !We[d] && !el[d] && Mi(c + " effect requires " + d + " plugin.");
    }), _o[c] = function(d, g, y) {
      return f(ml(d), ll(g || {}, s), y);
    }, h && (Ue.prototype[c] = function(d, g, y) {
      return this.add(_o[c](d, wl(g) ? g : (y = g) && {}, this), y);
    });
  },
  registerEase: function(u, c) {
    zt[u] = Ta(c);
  },
  parseEase: function(u, c) {
    return arguments.length ? Ta(u, c) : zt;
  },
  getById: function(u) {
    return Kt.getById(u);
  },
  exportRoot: function(u, c) {
    u === void 0 && (u = {});
    var f = new Ue(u), r, s;
    for (f.smoothChildTiming = He(u.smoothChildTiming), Kt.remove(f), f._dp = 0, f._time = f._tTime = Kt._time, r = Kt._first; r; )
      s = r._next, (c || !(!r._dur && r instanceof ne && r.vars.onComplete === r._targets[0])) && Yl(f, r, r._start - r._delay), r = s;
    return Yl(Kt, f, 0), f;
  },
  context: function(u, c) {
    return u ? new Vv(u, c) : Lt;
  },
  matchMedia: function(u) {
    return new eT(u);
  },
  matchMediaRefresh: function() {
    return Sa.forEach(function(u) {
      var c = u.conditions, f, r;
      for (r in c)
        c[r] && (c[r] = !1, f = 1);
      f && u.revert();
    }) || Ro();
  },
  addEventListener: function(u, c) {
    var f = vc[u] || (vc[u] = []);
    ~f.indexOf(c) || f.push(c);
  },
  removeEventListener: function(u, c) {
    var f = vc[u], r = f && f.indexOf(c);
    r >= 0 && f.splice(r, 1);
  },
  utils: {
    wrap: xp,
    wrapYoyo: Up,
    distribute: Ev,
    random: zv,
    snap: Ov,
    normalize: Rp,
    getUnit: Se,
    clamp: Mp,
    splitColor: Cv,
    toArray: ml,
    selector: Do,
    mapRange: Mv,
    pipe: Np,
    unitize: Cp,
    interpolate: Hp,
    shuffle: bv
  },
  install: sv,
  effects: _o,
  ticker: $e,
  updateRoot: Ue.updateRoot,
  plugins: We,
  globalTimeline: Kt,
  core: {
    PropTween: Ye,
    globals: ov,
    Tween: ne,
    Timeline: Ue,
    Animation: Ri,
    getCache: ya,
    _removeLinkedListItem: Oc,
    reverting: function() {
      return pe;
    },
    context: function(u) {
      return u && Lt && (Lt.data.push(u), u._ctx = Lt), Lt;
    },
    suppressOverwrites: function(u) {
      return qo = u;
    }
  }
};
Be("to,from,fromTo,delayedCall,set,killTweensOf", function(m) {
  return Sc[m] = ne[m];
});
$e.add(Ue.updateRoot);
_u = Sc.to({}, {
  duration: 0
});
var lT = function(u, c) {
  for (var f = u._pt; f && f.p !== c && f.op !== c && f.fp !== c; )
    f = f._next;
  return f;
}, nT = function(u, c) {
  var f = u._targets, r, s, h;
  for (r in c)
    for (s = f.length; s--; )
      h = u._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = lT(h, r)), h && h.modifier && h.modifier(c[r], u, f[s], r));
}, To = function(u, c) {
  return {
    name: u,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, s, h) {
      h._onInit = function(d) {
        var g, y;
        if (re(s) && (g = {}, Be(s, function(v) {
          return g[v] = 1;
        }), s = g), c) {
          g = {};
          for (y in s)
            g[y] = c(s[y]);
          s = g;
        }
        nT(d, s);
      };
    }
  };
}, we = Sc.registerPlugin({
  name: "attr",
  init: function(u, c, f, r, s) {
    var h, d, g;
    this.tween = f;
    for (h in c)
      g = u.getAttribute(h) || "", d = this.add(u, "setAttribute", (g || 0) + "", c[h], r, s, 0, 0, h), d.op = h, d.b = g, this._props.push(h);
  },
  render: function(u, c) {
    for (var f = c._pt; f; )
      pe ? f.set(f.t, f.p, f.b, f) : f.r(u, f.d), f = f._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(u, c) {
    for (var f = c.length; f--; )
      this.add(u, f, u[f] || 0, c[f], 0, 0, 0, 0, 0, 1);
  }
}, To("roundProps", No), To("modifiers"), To("snap", Ov)) || Sc;
ne.version = Ue.version = we.version = "3.15.0";
rv = 1;
Go() && bu();
zt.Power0;
zt.Power1;
zt.Power2;
zt.Power3;
zt.Power4;
zt.Linear;
zt.Quad;
zt.Cubic;
zt.Quart;
zt.Quint;
zt.Strong;
zt.Elastic;
zt.Back;
zt.SteppedEase;
zt.Bounce;
zt.Sine;
zt.Expo;
zt.Circ;
var Q_, qn, gu, $o, ga, Z_, Io, aT = function() {
  return typeof window < "u";
}, un = {}, va = 180 / Math.PI, yu = Math.PI / 180, du = Math.atan2, K_ = 1e8, Po = /([A-Z])/g, uT = /(left|right|width|margin|padding|x)/i, iT = /[\s,\(]\S/, ql = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, xo = function(u, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u, c);
}, fT = function(u, c) {
  return c.set(c.t, c.p, u === 1 ? c.e : Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u, c);
}, cT = function(u, c) {
  return c.set(c.t, c.p, u ? Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u : c.b, c);
}, rT = function(u, c) {
  return c.set(c.t, c.p, u === 1 ? c.e : u ? Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u : c.b, c);
}, sT = function(u, c) {
  var f = c.s + c.c * u;
  c.set(c.t, c.p, ~~(f + (f < 0 ? -0.5 : 0.5)) + c.u, c);
}, Lv = function(u, c) {
  return c.set(c.t, c.p, u ? c.e : c.b, c);
}, Qv = function(u, c) {
  return c.set(c.t, c.p, u !== 1 ? c.b : c.e, c);
}, oT = function(u, c, f) {
  return u.style[c] = f;
}, hT = function(u, c, f) {
  return u.style.setProperty(c, f);
}, dT = function(u, c, f) {
  return u._gsap[c] = f;
}, mT = function(u, c, f) {
  return u._gsap.scaleX = u._gsap.scaleY = f;
}, _T = function(u, c, f, r, s) {
  var h = u._gsap;
  h.scaleX = h.scaleY = f, h.renderTransform(s, h);
}, vT = function(u, c, f, r, s) {
  var h = u._gsap;
  h[c] = f, h.renderTransform(s, h);
}, Jt = "transform", qe = Jt + "Origin", gT = function m(u, c) {
  var f = this, r = this.target, s = r.style, h = r._gsap;
  if (u in un && s) {
    if (this.tfm = this.tfm || {}, u !== "transform")
      u = ql[u] || u, ~u.indexOf(",") ? u.split(",").forEach(function(d) {
        return f.tfm[d] = nn(r, d);
      }) : this.tfm[u] = h.x ? h[u] : nn(r, u), u === qe && (this.tfm.zOrigin = h.zOrigin);
    else
      return ql.transform.split(",").forEach(function(d) {
        return m.call(f, d, c);
      });
    if (this.props.indexOf(Jt) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(qe, c, "")), u = Jt;
  }
  (s || c) && this.props.push(u, c, s[u]);
}, Zv = function(u) {
  u.translate && (u.removeProperty("translate"), u.removeProperty("scale"), u.removeProperty("rotate"));
}, yT = function() {
  var u = this.props, c = this.target, f = c.style, r = c._gsap, s, h;
  for (s = 0; s < u.length; s += 3)
    u[s + 1] ? u[s + 1] === 2 ? c[u[s]](u[s + 2]) : c[u[s]] = u[s + 2] : u[s + 2] ? f[u[s]] = u[s + 2] : f.removeProperty(u[s].substr(0, 2) === "--" ? u[s] : u[s].replace(Po, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), c.setAttribute("data-svg-origin", this.svgo || "")), s = Io(), (!s || !s.isStart) && !f[Jt] && (Zv(f), r.zOrigin && f[qe] && (f[qe] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, Kv = function(u, c) {
  var f = {
    target: u,
    props: [],
    revert: yT,
    save: gT
  };
  return u._gsap || we.core.getCache(u), c && u.style && u.nodeType && c.split(",").forEach(function(r) {
    return f.save(r);
  }), f;
}, Jv, Uo = function(u, c) {
  var f = qn.createElementNS ? qn.createElementNS((c || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), u) : qn.createElement(u);
  return f && f.style ? f : qn.createElement(u);
}, Pe = function m(u, c, f) {
  var r = getComputedStyle(u);
  return r[c] || r.getPropertyValue(c.replace(Po, "-$1").toLowerCase()) || r.getPropertyValue(c) || !f && m(u, Eu(c) || c, 1) || "";
}, J_ = "O,Moz,ms,Ms,Webkit".split(","), Eu = function(u, c, f) {
  var r = c || ga, s = r.style, h = 5;
  if (u in s && !f)
    return u;
  for (u = u.charAt(0).toUpperCase() + u.substr(1); h-- && !(J_[h] + u in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? J_[h] : "") + u;
}, Ho = function() {
  aT() && window.document && (Q_ = window, qn = Q_.document, gu = qn.documentElement, ga = Uo("div") || {
    style: {}
  }, Uo("div"), Jt = Eu(Jt), qe = Jt + "Origin", ga.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Jv = !!Eu("perspective"), Io = we.core.reverting, $o = 1);
}, F_ = function(u) {
  var c = u.ownerSVGElement, f = Uo("svg", c && c.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = u.cloneNode(!0), s;
  r.style.display = "block", f.appendChild(r), gu.appendChild(f);
  try {
    s = r.getBBox();
  } catch {
  }
  return f.removeChild(r), gu.removeChild(f), s;
}, k_ = function(u, c) {
  for (var f = c.length; f--; )
    if (u.hasAttribute(c[f]))
      return u.getAttribute(c[f]);
}, Fv = function(u) {
  var c, f;
  try {
    c = u.getBBox();
  } catch {
    c = F_(u), f = 1;
  }
  return c && (c.width || c.height) || f || (c = F_(u)), c && !c.width && !c.x && !c.y ? {
    x: +k_(u, ["x", "cx", "x1"]) || 0,
    y: +k_(u, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : c;
}, kv = function(u) {
  return !!(u.getCTM && (!u.parentNode || u.ownerSVGElement) && Fv(u));
}, Vn = function(u, c) {
  if (c) {
    var f = u.style, r;
    c in un && c !== qe && (c = Jt), f.removeProperty ? (r = c.substr(0, 2), (r === "ms" || c.substr(0, 6) === "webkit") && (c = "-" + c), f.removeProperty(r === "--" ? c : c.replace(Po, "-$1").toLowerCase())) : f.removeAttribute(c);
  }
}, wn = function(u, c, f, r, s, h) {
  var d = new Ye(u._pt, c, f, 0, 1, h ? Qv : Lv);
  return u._pt = d, d.b = r, d.e = s, u._props.push(f), d;
}, W_ = {
  deg: 1,
  rad: 1,
  turn: 1
}, pT = {
  grid: 1,
  flex: 1
}, Ln = function m(u, c, f, r) {
  var s = parseFloat(f) || 0, h = (f + "").trim().substr((s + "").length) || "px", d = ga.style, g = uT.test(c), y = u.tagName.toLowerCase() === "svg", v = (y ? "client" : "offset") + (g ? "Width" : "Height"), p = 100, b = r === "px", M = r === "%", U, S, R, j;
  if (r === h || !s || W_[r] || W_[h])
    return s;
  if (h !== "px" && !b && (s = m(u, c, f, "px")), j = u.getCTM && kv(u), (M || h === "%") && (un[c] || ~c.indexOf("adius")))
    return U = j ? u.getBBox()[g ? "width" : "height"] : u[v], It(M ? s / U * p : s / 100 * U);
  if (d[g ? "width" : "height"] = p + (b ? h : r), S = r !== "rem" && ~c.indexOf("adius") || r === "em" && u.appendChild && !y ? u : u.parentNode, j && (S = (u.ownerSVGElement || {}).parentNode), (!S || S === qn || !S.appendChild) && (S = qn.body), R = S._gsap, R && M && R.width && g && R.time === $e.time && !R.uncache)
    return It(s / R.width * p);
  if (M && (c === "height" || c === "width")) {
    var q = u.style[c];
    u.style[c] = p + r, U = u[v], q ? u.style[c] = q : Vn(u, c);
  } else
    (M || h === "%") && !pT[Pe(S, "display")] && (d.position = Pe(u, "position")), S === u && (d.position = "static"), S.appendChild(ga), U = ga[v], S.removeChild(ga), d.position = "absolute";
  return g && M && (R = ya(S), R.time = $e.time, R.width = S[v]), It(b ? U * s / p : U && s ? p / U * s : 0);
}, nn = function(u, c, f, r) {
  var s;
  return $o || Ho(), c in ql && c !== "transform" && (c = ql[c], ~c.indexOf(",") && (c = c.split(",")[0])), un[c] && c !== "transform" ? (s = Ui(u, r), s = c !== "transformOrigin" ? s[c] : s.svg ? s.origin : Ec(Pe(u, qe)) + " " + s.zOrigin + "px") : (s = u.style[c], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = bc[c] && bc[c](u, c, f) || Pe(u, c) || dv(u, c) || (c === "opacity" ? 1 : 0))), f && !~(s + "").trim().indexOf(" ") ? Ln(u, c, s, f) + f : s;
}, TT = function(u, c, f, r) {
  if (!f || f === "none") {
    var s = Eu(c, u, 1), h = s && Pe(u, s, 1);
    h && h !== f ? (c = s, f = h) : c === "borderColor" && (f = Pe(u, "borderTopColor"));
  }
  var d = new Ye(this._pt, u.style, c, 0, 1, jv), g = 0, y = 0, v, p, b, M, U, S, R, j, q, L, Q, G;
  if (d.b = f, d.e = r, f += "", r += "", r.substring(0, 6) === "var(--" && (r = Pe(u, r.substring(4, r.indexOf(")")))), r === "auto" && (S = u.style[c], u.style[c] = r, r = Pe(u, c) || r, S ? u.style[c] = S : Vn(u, c)), v = [f, r], xv(v), f = v[0], r = v[1], b = f.match(mu) || [], G = r.match(mu) || [], G.length) {
    for (; p = mu.exec(r); )
      R = p[0], q = r.substring(g, p.index), U ? U = (U + 1) % 5 : (q.substr(-5) === "rgba(" || q.substr(-5) === "hsla(") && (U = 1), R !== (S = b[y++] || "") && (M = parseFloat(S) || 0, Q = S.substr((M + "").length), R.charAt(1) === "=" && (R = vu(M, R) + Q), j = parseFloat(R), L = R.substr((j + "").length), g = mu.lastIndex - L.length, L || (L = L || tl.units[c] || Q, g === r.length && (r += L, d.e += L)), Q !== L && (M = Ln(u, c, S, L) || 0), d._pt = {
        _next: d._pt,
        p: q || y === 1 ? q : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: M,
        c: j - M,
        m: U && U < 4 || c === "zIndex" ? Math.round : 0
      });
    d.c = g < r.length ? r.substring(g, r.length) : "";
  } else
    d.r = c === "display" && r === "none" ? Qv : Lv;
  return cv.test(r) && (d.e = 0), this._pt = d, d;
}, $_ = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, ST = function(u) {
  var c = u.split(" "), f = c[0], r = c[1] || "50%";
  return (f === "top" || f === "bottom" || r === "left" || r === "right") && (u = f, f = r, r = u), c[0] = $_[f] || f, c[1] = $_[r] || r, c.join(" ");
}, bT = function(u, c) {
  if (c.tween && c.tween._time === c.tween._dur) {
    var f = c.t, r = f.style, s = c.u, h = f._gsap, d, g, y;
    if (s === "all" || s === !0)
      r.cssText = "", g = 1;
    else
      for (s = s.split(","), y = s.length; --y > -1; )
        d = s[y], un[d] && (g = 1, d = d === "transformOrigin" ? qe : Jt), Vn(f, d);
    g && (Vn(f, Jt), h && (h.svg && f.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Ui(f, 1), h.uncache = 1, Zv(r)));
  }
}, bc = {
  clearProps: function(u, c, f, r, s) {
    if (s.data !== "isFromStart") {
      var h = u._pt = new Ye(u._pt, c, f, 0, 0, bT);
      return h.u = r, h.pr = -10, h.tween = s, u._props.push(f), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, xi = [1, 0, 0, 1, 0, 0], Wv = {}, $v = function(u) {
  return u === "matrix(1, 0, 0, 1, 0, 0)" || u === "none" || !u;
}, I_ = function(u) {
  var c = Pe(u, Jt);
  return $v(c) ? xi : c.substr(7).match(fv).map(It);
}, th = function(u, c) {
  var f = u._gsap || ya(u), r = u.style, s = I_(u), h, d, g, y;
  return f.svg && u.getAttribute("transform") ? (g = u.transform.baseVal.consolidate().matrix, s = [g.a, g.b, g.c, g.d, g.e, g.f], s.join(",") === "1,0,0,1,0,0" ? xi : s) : (s === xi && !u.offsetParent && u !== gu && !f.svg && (g = r.display, r.display = "block", h = u.parentNode, (!h || !u.offsetParent && !u.getBoundingClientRect().width) && (y = 1, d = u.nextElementSibling, gu.appendChild(u)), s = I_(u), g ? r.display = g : Vn(u, "display"), y && (d ? h.insertBefore(u, d) : h ? h.appendChild(u) : gu.removeChild(u))), c && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, Bo = function(u, c, f, r, s, h) {
  var d = u._gsap, g = s || th(u, !0), y = d.xOrigin || 0, v = d.yOrigin || 0, p = d.xOffset || 0, b = d.yOffset || 0, M = g[0], U = g[1], S = g[2], R = g[3], j = g[4], q = g[5], L = c.split(" "), Q = parseFloat(L[0]) || 0, G = parseFloat(L[1]) || 0, F, H, V, Z;
  f ? g !== xi && (H = M * R - U * S) && (V = Q * (R / H) + G * (-S / H) + (S * q - R * j) / H, Z = Q * (-U / H) + G * (M / H) - (M * q - U * j) / H, Q = V, G = Z) : (F = Fv(u), Q = F.x + (~L[0].indexOf("%") ? Q / 100 * F.width : Q), G = F.y + (~(L[1] || L[0]).indexOf("%") ? G / 100 * F.height : G)), r || r !== !1 && d.smooth ? (j = Q - y, q = G - v, d.xOffset = p + (j * M + q * S) - j, d.yOffset = b + (j * U + q * R) - q) : d.xOffset = d.yOffset = 0, d.xOrigin = Q, d.yOrigin = G, d.smooth = !!r, d.origin = c, d.originIsAbsolute = !!f, u.style[qe] = "0px 0px", h && (wn(h, d, "xOrigin", y, Q), wn(h, d, "yOrigin", v, G), wn(h, d, "xOffset", p, d.xOffset), wn(h, d, "yOffset", b, d.yOffset)), u.setAttribute("data-svg-origin", Q + " " + G);
}, Ui = function(u, c) {
  var f = u._gsap || new Hv(u);
  if ("x" in f && !c && !f.uncache)
    return f;
  var r = u.style, s = f.scaleX < 0, h = "px", d = "deg", g = getComputedStyle(u), y = Pe(u, qe) || "0", v, p, b, M, U, S, R, j, q, L, Q, G, F, H, V, Z, et, rt, ft, ot, vt, ut, X, K, W, lt, k, Dt, yt, se, E, w;
  return v = p = b = S = R = j = q = L = Q = 0, M = U = 1, f.svg = !!(u.getCTM && kv(u)), g.translate && ((g.translate !== "none" || g.scale !== "none" || g.rotate !== "none") && (r[Jt] = (g.translate !== "none" ? "translate3d(" + (g.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (g.rotate !== "none" ? "rotate(" + g.rotate + ") " : "") + (g.scale !== "none" ? "scale(" + g.scale.split(" ").join(",") + ") " : "") + (g[Jt] !== "none" ? g[Jt] : "")), r.scale = r.rotate = r.translate = "none"), H = th(u, f.svg), f.svg && (f.uncache ? (W = u.getBBox(), y = f.xOrigin - W.x + "px " + (f.yOrigin - W.y) + "px", K = "") : K = !c && u.getAttribute("data-svg-origin"), Bo(u, K || y, !!K || f.originIsAbsolute, f.smooth !== !1, H)), G = f.xOrigin || 0, F = f.yOrigin || 0, H !== xi && (rt = H[0], ft = H[1], ot = H[2], vt = H[3], v = ut = H[4], p = X = H[5], H.length === 6 ? (M = Math.sqrt(rt * rt + ft * ft), U = Math.sqrt(vt * vt + ot * ot), S = rt || ft ? du(ft, rt) * va : 0, q = ot || vt ? du(ot, vt) * va + S : 0, q && (U *= Math.abs(Math.cos(q * yu))), f.svg && (v -= G - (G * rt + F * ot), p -= F - (G * ft + F * vt))) : (w = H[6], se = H[7], k = H[8], Dt = H[9], yt = H[10], E = H[11], v = H[12], p = H[13], b = H[14], V = du(w, yt), R = V * va, V && (Z = Math.cos(-V), et = Math.sin(-V), K = ut * Z + k * et, W = X * Z + Dt * et, lt = w * Z + yt * et, k = ut * -et + k * Z, Dt = X * -et + Dt * Z, yt = w * -et + yt * Z, E = se * -et + E * Z, ut = K, X = W, w = lt), V = du(-ot, yt), j = V * va, V && (Z = Math.cos(-V), et = Math.sin(-V), K = rt * Z - k * et, W = ft * Z - Dt * et, lt = ot * Z - yt * et, E = vt * et + E * Z, rt = K, ft = W, ot = lt), V = du(ft, rt), S = V * va, V && (Z = Math.cos(V), et = Math.sin(V), K = rt * Z + ft * et, W = ut * Z + X * et, ft = ft * Z - rt * et, X = X * Z - ut * et, rt = K, ut = W), R && Math.abs(R) + Math.abs(S) > 359.9 && (R = S = 0, j = 180 - j), M = It(Math.sqrt(rt * rt + ft * ft + ot * ot)), U = It(Math.sqrt(X * X + w * w)), V = du(ut, X), q = Math.abs(V) > 2e-4 ? V * va : 0, Q = E ? 1 / (E < 0 ? -E : E) : 0), f.svg && (K = u.getAttribute("transform"), f.forceCSS = u.setAttribute("transform", "") || !$v(Pe(u, Jt)), K && u.setAttribute("transform", K))), Math.abs(q) > 90 && Math.abs(q) < 270 && (s ? (M *= -1, q += S <= 0 ? 180 : -180, S += S <= 0 ? 180 : -180) : (U *= -1, q += q <= 0 ? 180 : -180)), c = c || f.uncache, f.x = v - ((f.xPercent = v && (!c && f.xPercent || (Math.round(u.offsetWidth / 2) === Math.round(-v) ? -50 : 0))) ? u.offsetWidth * f.xPercent / 100 : 0) + h, f.y = p - ((f.yPercent = p && (!c && f.yPercent || (Math.round(u.offsetHeight / 2) === Math.round(-p) ? -50 : 0))) ? u.offsetHeight * f.yPercent / 100 : 0) + h, f.z = b + h, f.scaleX = It(M), f.scaleY = It(U), f.rotation = It(S) + d, f.rotationX = It(R) + d, f.rotationY = It(j) + d, f.skewX = q + d, f.skewY = L + d, f.transformPerspective = Q + h, (f.zOrigin = parseFloat(y.split(" ")[2]) || !c && f.zOrigin || 0) && (r[qe] = Ec(y)), f.xOffset = f.yOffset = 0, f.force3D = tl.force3D, f.renderTransform = f.svg ? OT : Jv ? Iv : ET, f.uncache = 0, f;
}, Ec = function(u) {
  return (u = u.split(" "))[0] + " " + u[1];
}, So = function(u, c, f) {
  var r = Se(c);
  return It(parseFloat(c) + parseFloat(Ln(u, "x", f + "px", r))) + r;
}, ET = function(u, c) {
  c.z = "0px", c.rotationY = c.rotationX = "0deg", c.force3D = 0, Iv(u, c);
}, ma = "0deg", Ti = "0px", _a = ") ", Iv = function(u, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, g = f.z, y = f.rotation, v = f.rotationY, p = f.rotationX, b = f.skewX, M = f.skewY, U = f.scaleX, S = f.scaleY, R = f.transformPerspective, j = f.force3D, q = f.target, L = f.zOrigin, Q = "", G = j === "auto" && u && u !== 1 || j === !0;
  if (L && (p !== ma || v !== ma)) {
    var F = parseFloat(v) * yu, H = Math.sin(F), V = Math.cos(F), Z;
    F = parseFloat(p) * yu, Z = Math.cos(F), h = So(q, h, H * Z * -L), d = So(q, d, -Math.sin(F) * -L), g = So(q, g, V * Z * -L + L);
  }
  R !== Ti && (Q += "perspective(" + R + _a), (r || s) && (Q += "translate(" + r + "%, " + s + "%) "), (G || h !== Ti || d !== Ti || g !== Ti) && (Q += g !== Ti || G ? "translate3d(" + h + ", " + d + ", " + g + ") " : "translate(" + h + ", " + d + _a), y !== ma && (Q += "rotate(" + y + _a), v !== ma && (Q += "rotateY(" + v + _a), p !== ma && (Q += "rotateX(" + p + _a), (b !== ma || M !== ma) && (Q += "skew(" + b + ", " + M + _a), (U !== 1 || S !== 1) && (Q += "scale(" + U + ", " + S + _a), q.style[Jt] = Q || "translate(0, 0)";
}, OT = function(u, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, g = f.rotation, y = f.skewX, v = f.skewY, p = f.scaleX, b = f.scaleY, M = f.target, U = f.xOrigin, S = f.yOrigin, R = f.xOffset, j = f.yOffset, q = f.forceCSS, L = parseFloat(h), Q = parseFloat(d), G, F, H, V, Z;
  g = parseFloat(g), y = parseFloat(y), v = parseFloat(v), v && (v = parseFloat(v), y += v, g += v), g || y ? (g *= yu, y *= yu, G = Math.cos(g) * p, F = Math.sin(g) * p, H = Math.sin(g - y) * -b, V = Math.cos(g - y) * b, y && (v *= yu, Z = Math.tan(y - v), Z = Math.sqrt(1 + Z * Z), H *= Z, V *= Z, v && (Z = Math.tan(v), Z = Math.sqrt(1 + Z * Z), G *= Z, F *= Z)), G = It(G), F = It(F), H = It(H), V = It(V)) : (G = p, V = b, F = H = 0), (L && !~(h + "").indexOf("px") || Q && !~(d + "").indexOf("px")) && (L = Ln(M, "x", h, "px"), Q = Ln(M, "y", d, "px")), (U || S || R || j) && (L = It(L + U - (U * G + S * H) + R), Q = It(Q + S - (U * F + S * V) + j)), (r || s) && (Z = M.getBBox(), L = It(L + r / 100 * Z.width), Q = It(Q + s / 100 * Z.height)), Z = "matrix(" + G + "," + F + "," + H + "," + V + "," + L + "," + Q + ")", M.setAttribute("transform", Z), q && (M.style[Jt] = Z);
}, zT = function(u, c, f, r, s) {
  var h = 360, d = re(s), g = parseFloat(s) * (d && ~s.indexOf("rad") ? va : 1), y = g - r, v = r + y + "deg", p, b;
  return d && (p = s.split("_")[1], p === "short" && (y %= h, y !== y % (h / 2) && (y += y < 0 ? h : -h)), p === "cw" && y < 0 ? y = (y + h * K_) % h - ~~(y / h) * h : p === "ccw" && y > 0 && (y = (y - h * K_) % h - ~~(y / h) * h)), u._pt = b = new Ye(u._pt, c, f, r, y, fT), b.e = v, b.u = "deg", u._props.push(f), b;
}, P_ = function(u, c) {
  for (var f in c)
    u[f] = c[f];
  return u;
}, AT = function(u, c, f) {
  var r = P_({}, f._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = f.style, d, g, y, v, p, b, M, U;
  r.svg ? (y = f.getAttribute("transform"), f.setAttribute("transform", ""), h[Jt] = c, d = Ui(f, 1), Vn(f, Jt), f.setAttribute("transform", y)) : (y = getComputedStyle(f)[Jt], h[Jt] = c, d = Ui(f, 1), h[Jt] = y);
  for (g in un)
    y = r[g], v = d[g], y !== v && s.indexOf(g) < 0 && (M = Se(y), U = Se(v), p = M !== U ? Ln(f, g, y, U) : parseFloat(y), b = parseFloat(v), u._pt = new Ye(u._pt, d, g, p, b - p, xo), u._pt.u = U || 0, u._props.push(g));
  P_(d, r);
};
Be("padding,margin,Width,Radius", function(m, u) {
  var c = "Top", f = "Right", r = "Bottom", s = "Left", h = (u < 3 ? [c, f, r, s] : [c + s, c + f, r + f, r + s]).map(function(d) {
    return u < 2 ? m + d : "border" + d + m;
  });
  bc[u > 1 ? "border" + m : m] = function(d, g, y, v, p) {
    var b, M;
    if (arguments.length < 4)
      return b = h.map(function(U) {
        return nn(d, U, y);
      }), M = b.join(" "), M.split(b[0]).length === 5 ? b[0] : M;
    b = (v + "").split(" "), M = {}, h.forEach(function(U, S) {
      return M[U] = b[S] = b[S] || b[(S - 1) / 2 | 0];
    }), d.init(g, M, p);
  };
});
var Pv = {
  name: "css",
  register: Ho,
  targetTest: function(u) {
    return u.style && u.nodeType;
  },
  init: function(u, c, f, r, s) {
    var h = this._props, d = u.style, g = f.vars.startAt, y, v, p, b, M, U, S, R, j, q, L, Q, G, F, H, V, Z;
    $o || Ho(), this.styles = this.styles || Kv(u), V = this.styles.props, this.tween = f;
    for (S in c)
      if (S !== "autoRound" && (v = c[S], !(We[S] && Bv(S, c, f, r, u, s)))) {
        if (M = typeof v, U = bc[S], M === "function" && (v = v.call(f, r, u, s), M = typeof v), M === "string" && ~v.indexOf("random(") && (v = Ni(v)), U)
          U(this, u, S, v, f) && (H = 1);
        else if (S.substr(0, 2) === "--")
          y = (getComputedStyle(u).getPropertyValue(S) + "").trim(), v += "", jn.lastIndex = 0, jn.test(y) || (R = Se(y), j = Se(v), j ? R !== j && (y = Ln(u, S, y, j) + j) : R && (v += R)), this.add(d, "setProperty", y, v, r, s, 0, 0, S), h.push(S), V.push(S, 0, d[S]);
        else if (M !== "undefined") {
          if (g && S in g ? (y = typeof g[S] == "function" ? g[S].call(f, r, u, s) : g[S], re(y) && ~y.indexOf("random(") && (y = Ni(y)), Se(y + "") || y === "auto" || (y += tl.units[S] || Se(nn(u, S)) || ""), (y + "").charAt(1) === "=" && (y = nn(u, S))) : y = nn(u, S), b = parseFloat(y), q = M === "string" && v.charAt(1) === "=" && v.substr(0, 2), q && (v = v.substr(2)), p = parseFloat(v), S in ql && (S === "autoAlpha" && (b === 1 && nn(u, "visibility") === "hidden" && p && (b = 0), V.push("visibility", 0, d.visibility), wn(this, d, "visibility", b ? "inherit" : "hidden", p ? "inherit" : "hidden", !p)), S !== "scale" && S !== "transform" && (S = ql[S], ~S.indexOf(",") && (S = S.split(",")[0]))), L = S in un, L) {
            if (this.styles.save(S), Z = v, M === "string" && v.substring(0, 6) === "var(--") {
              if (v = Pe(u, v.substring(4, v.indexOf(")"))), v.substring(0, 5) === "calc(") {
                var et = u.style.perspective;
                u.style.perspective = v, v = Pe(u, "perspective"), et ? u.style.perspective = et : Vn(u, "perspective");
              }
              p = parseFloat(v);
            }
            if (Q || (G = u._gsap, G.renderTransform && !c.parseTransform || Ui(u, c.parseTransform), F = c.smoothOrigin !== !1 && G.smooth, Q = this._pt = new Ye(this._pt, d, Jt, 0, 1, G.renderTransform, G, 0, -1), Q.dep = 1), S === "scale")
              this._pt = new Ye(this._pt, G, "scaleY", G.scaleY, (q ? vu(G.scaleY, q + p) : p) - G.scaleY || 0, xo), this._pt.u = 0, h.push("scaleY", S), S += "X";
            else if (S === "transformOrigin") {
              V.push(qe, 0, d[qe]), v = ST(v), G.svg ? Bo(u, v, 0, F, 0, this) : (j = parseFloat(v.split(" ")[2]) || 0, j !== G.zOrigin && wn(this, G, "zOrigin", G.zOrigin, j), wn(this, d, S, Ec(y), Ec(v)));
              continue;
            } else if (S === "svgOrigin") {
              Bo(u, v, 1, F, 0, this);
              continue;
            } else if (S in Wv) {
              zT(this, G, S, b, q ? vu(b, q + v) : v);
              continue;
            } else if (S === "smoothOrigin") {
              wn(this, G, "smooth", G.smooth, v);
              continue;
            } else if (S === "force3D") {
              G[S] = v;
              continue;
            } else if (S === "transform") {
              AT(this, v, u);
              continue;
            }
          } else S in d || (S = Eu(S) || S);
          if (L || (p || p === 0) && (b || b === 0) && !iT.test(v) && S in d)
            R = (y + "").substr((b + "").length), p || (p = 0), j = Se(v) || (S in tl.units ? tl.units[S] : R), R !== j && (b = Ln(u, S, y, j)), this._pt = new Ye(this._pt, L ? G : d, S, b, (q ? vu(b, q + p) : p) - b, !L && (j === "px" || S === "zIndex") && c.autoRound !== !1 ? sT : xo), this._pt.u = j || 0, L && Z !== v ? (this._pt.b = y, this._pt.e = Z, this._pt.r = rT) : R !== j && j !== "%" && (this._pt.b = y, this._pt.r = cT);
          else if (S in d)
            TT.call(this, u, S, y, q ? q + v : v);
          else if (S in u)
            this.add(u, S, y || u[S], q ? q + v : v, r, s);
          else if (S !== "parseTransform") {
            Xo(S, v);
            continue;
          }
          L || (S in d ? V.push(S, 0, d[S]) : typeof u[S] == "function" ? V.push(S, 2, u[S]()) : V.push(S, 1, y || u[S])), h.push(S);
        }
      }
    H && Xv(this);
  },
  render: function(u, c) {
    if (c.tween._time || !Io())
      for (var f = c._pt; f; )
        f.r(u, f.d), f = f._next;
    else
      c.styles.revert();
  },
  get: nn,
  aliases: ql,
  getSetter: function(u, c, f) {
    var r = ql[c];
    return r && r.indexOf(",") < 0 && (c = r), c in un && c !== qe && (u._gsap.x || nn(u, "x")) ? f && Z_ === f ? c === "scale" ? mT : dT : (Z_ = f || {}) && (c === "scale" ? _T : vT) : u.style && !wo(u.style[c]) ? oT : ~c.indexOf("-") ? hT : ko(u, c);
  },
  core: {
    _removeProperty: Vn,
    _getMatrix: th
  }
};
we.utils.checkPrefix = Eu;
we.core.getStyleSaver = Kv;
(function(m, u, c, f) {
  var r = Be(m + "," + u + "," + c, function(s) {
    un[s] = 1;
  });
  Be(u, function(s) {
    tl.units[s] = "deg", Wv[s] = 1;
  }), ql[r[13]] = m + "," + u, Be(f, function(s) {
    var h = s.split(":");
    ql[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Be("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(m) {
  tl.units[m] = "px";
});
we.registerPlugin(Pv);
var eh = we.registerPlugin(Pv) || we;
eh.core.Tween;
const tg = 1200, eg = 240, en = eg / 2, MT = 6;
function DT(m, u) {
  const c = Math.max(20, en - Math.max(0, u) / 2 - MT), f = Math.min(Math.max(0, m) * 2.2, c * 2);
  return `M -320 ${en} Q -160 ${en - f} 0 ${en} T 320 ${en} T 640 ${en} T 960 ${en} T 1280 ${en} T ${tg + 320} ${en}`;
}
function NT({
  text: m = "WORKSHOPS ✦ MENTORSHIP ✦ INNOVATION",
  shape: u = "wave",
  path: c,
  speed: f = 90,
  direction: r = "forward",
  separator: s = "✦",
  curviness: h = 90,
  fontSize: d = 44,
  fontWeight: g = 700,
  letterSpacing: y = 2,
  uppercase: v = !0,
  color: p = "#17394b",
  ribbon: b = !0,
  ribbonColor: M = "#f7fafc",
  ribbonWidth: U = 84,
  pauseOnHover: S = !0,
  className: R = "",
  style: j = {}
}) {
  const q = gt.useRef(null), L = gt.useRef(null), Q = gt.useRef(null), G = gt.useRef(null), F = gt.useRef(null), [H, V] = gt.useState({ length: 0, reps: 1 }), Z = "temple-loop-path", et = gt.useMemo(
    () => c || DT(h, U),
    [c, u, h, U]
  ), rt = gt.useMemo(() => {
    const ut = v ? String(m).toUpperCase() : String(m), X = s ? ` ${s} ` : "   ";
    return `${ut}${X}`;
  }, [m, s, v]), ft = gt.useMemo(
    () => ({ fontSize: `${d}px`, fontWeight: g, letterSpacing: `${y}px` }),
    [d, g, y]
  );
  gt.useLayoutEffect(() => {
    let ut = !1;
    const X = () => {
      if (ut || !L.current || !Q.current) return;
      const K = L.current.getTotalLength(), W = Q.current.getComputedTextLength();
      if (!K) return;
      const lt = W > 0 ? Math.max(1, Math.round(K / W)) : 1;
      V(
        (k) => k.length === K && k.reps === lt ? k : { length: K, reps: lt }
      );
    };
    return X(), document.fonts?.ready.then(X).catch(() => {
    }), () => {
      ut = !0;
    };
  }, [et, rt, d, g, y]), gt.useEffect(() => {
    const { length: ut } = H, X = G.current, K = F.current;
    if (!X || !K || !ut) return;
    const W = (E) => {
      const w = E >= 0 ? E - ut : E + ut;
      X.setAttribute("startOffset", String(E)), K.setAttribute("startOffset", String(w));
    };
    if (W(0), window.matchMedia("(prefers-reduced-motion: reduce)").matches || f <= 0) return;
    const lt = { offset: 0 }, k = eh.to(lt, {
      offset: r === "reverse" ? -ut : ut,
      duration: ut / f,
      ease: "none",
      repeat: -1,
      onUpdate: () => W(lt.offset)
    }), Dt = q.current, yt = () => k.pause(), se = () => k.resume();
    return S && Dt && (Dt.addEventListener("pointerenter", yt), Dt.addEventListener("pointerleave", se)), () => {
      k.kill(), Dt?.removeEventListener("pointerenter", yt), Dt?.removeEventListener("pointerleave", se);
    };
  }, [H, f, r, S]);
  const ot = rt.repeat(H.reps), vt = H.length || void 0;
  return /* @__PURE__ */ Mt.jsx("div", { ref: q, className: `text-loop ${R}`.trim(), style: j, children: /* @__PURE__ */ Mt.jsxs(
    "svg",
    {
      className: "text-loop-svg",
      viewBox: `0 0 ${tg} ${eg}`,
      preserveAspectRatio: "xMidYMid meet",
      role: "img",
      "aria-label": "Workshops, mentorship, innovation",
      children: [
        /* @__PURE__ */ Mt.jsx(
          "path",
          {
            ref: L,
            id: Z,
            className: "text-loop-ribbon",
            d: et,
            fill: "none",
            stroke: b ? M : "none",
            strokeWidth: b ? U : 0,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ Mt.jsx("text", { ref: Q, className: "text-loop-measure", style: ft, "aria-hidden": "true", children: rt }),
        [G, F].map((ut, X) => /* @__PURE__ */ Mt.jsx(
          "text",
          {
            className: "text-loop-text",
            style: ft,
            fill: p,
            dominantBaseline: "central",
            "aria-hidden": "true",
            textLength: vt,
            lengthAdjust: "spacing",
            children: /* @__PURE__ */ Mt.jsx("textPath", { ref: ut, href: `#${Z}`, startOffset: "0", children: ot })
          },
          X
        ))
      ]
    }
  ) });
}
const CT = gt.lazy(() => import("./Lanyard-UxIPnApI.js"));
class RT extends gt.Component {
  state = { failed: !1 };
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
function xT(m, u = Date.now()) {
  return m.filter((c) => c.showOnHomeCard).map((c) => ({
    event: c,
    start: Date.parse(c.startAt),
    end: Date.parse(c.endAt ?? c.startAt)
  })).filter(({ start: c, end: f }) => Number.isFinite(c) && Number.isFinite(f) && f > u).sort((c, f) => c.start - f.start)[0]?.event ?? null;
}
function UT() {
  const [m, u] = gt.useState(null), [c, f] = gt.useState(!0), [r, s] = gt.useState(() => !document.hidden), [h, d] = gt.useState(null);
  gt.useEffect(() => {
    let y = !0, v;
    return fetch("/assets/data/upcomingevent.json").then((p) => {
      if (!p.ok) throw new Error(`Unable to load events (${p.status})`);
      return p.json();
    }).then((p) => {
      if (!y) return;
      const b = Array.isArray(p.upcoming) ? p.upcoming : [], M = () => {
        const U = xT(b);
        if (u(U), window.clearTimeout(v), !U) return;
        const S = Date.parse(U.endAt ?? U.startAt) - Date.now() + 1e3;
        v = window.setTimeout(M, Math.min(S, 2147483647));
      };
      M();
    }).catch((p) => console.error("Unable to load the home card event:", p)), () => {
      y = !1, window.clearTimeout(v);
    };
  }, []), gt.useEffect(() => {
    const y = document.querySelector(".immersive-hero");
    if (!y || !("IntersectionObserver" in window)) return;
    const v = new IntersectionObserver(
      ([p]) => f(p.isIntersecting),
      { threshold: 0.01 }
    );
    return v.observe(y), () => v.disconnect();
  }, []), gt.useEffect(() => {
    const y = () => s(!document.hidden);
    return document.addEventListener("visibilitychange", y), () => document.removeEventListener("visibilitychange", y);
  }, []), gt.useEffect(() => {
    const y = window.matchMedia("(pointer: coarse), (max-width: 700px), (max-height: 540px), (prefers-reduced-motion: reduce)"), v = () => {
      if (y.matches) {
        d(!1);
        return;
      }
      const b = document.createElement("canvas").getContext("webgl2");
      b?.getExtension("WEBGL_lose_context")?.loseContext(), d(!!b);
    }, p = window.requestAnimationFrame(v);
    return y.addEventListener("change", v), () => {
      window.cancelAnimationFrame(p), y.removeEventListener("change", v);
    };
  }, []);
  const g = /* @__PURE__ */ Mt.jsxs("div", { className: "hero-links", children: [
    /* @__PURE__ */ Mt.jsxs("a", { href: "#about", children: [
      "About Temple IEEE ",
      /* @__PURE__ */ Mt.jsx("span", { "aria-hidden": "true", children: "↓" })
    ] }),
    m && /* @__PURE__ */ Mt.jsx("a", { href: "/pages/ieee/events.html#upcoming-events", children: m.title })
  ] });
  return /* @__PURE__ */ Mt.jsxs(Mt.Fragment, { children: [
    /* @__PURE__ */ Mt.jsxs("div", { className: "immersive-content", children: [
      /* @__PURE__ */ Mt.jsxs("h1", { id: "hero-title", className: "immersive-wordmark", children: [
        /* @__PURE__ */ Mt.jsx("span", { children: "TEMPLE" }),
        /* @__PURE__ */ Mt.jsx("span", { children: "IEEE" })
      ] }),
      /* @__PURE__ */ Mt.jsx(
        NT,
        {
          text: "Workshop Innovation Mentorship",
          shape: "wave",
          speed: 50,
          direction: "forward",
          separator: "✦",
          curviness: 40,
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: 3,
          uppercase: !0,
          color: "#ffffff",
          ribbon: !0,
          ribbonColor: "#17394b",
          ribbonWidth: 60,
          pauseOnHover: !1
        }
      )
    ] }),
    /* @__PURE__ */ Mt.jsx(RT, { fallback: g, children: h === null ? null : h ? /* @__PURE__ */ Mt.jsx("aside", { className: "hero-lanyard", "aria-label": "Click the Temple IEEE badge to flip it, or drag it down to continue", children: c && r && /* @__PURE__ */ Mt.jsx(gt.Suspense, { fallback: null, children: /* @__PURE__ */ Mt.jsx(
      CT,
      {
        position: [0, 0, 20],
        gravity: [0, -40, 0],
        frontImage: "/favicon.png",
        backImage: m?.image ?? null,
        frontCaption: "CLICK OR PULL DOWN",
        frontImageFit: "contain",
        backImageFit: "contain",
        lanyardWidth: 0.5,
        nextPageTarget: "#about"
      }
    ) }) }) : g })
  ] });
}
function HT({
  items: m,
  defaultIndex: u = 1,
  accentColor: c = "#ffffff",
  overlayColor: f = "#17394b",
  textColor: r = "#ffffff",
  height: s = 450,
  gap: h = 10,
  radius: d = 16,
  expandRatio: g = 0.52,
  orientation: y = "vertical",
  duration: v = 0.6,
  ease: p = "expo.out",
  parallax: b = 0.5,
  tilt: M = 8,
  stagger: U = 0.06,
  trigger: S = "hover",
  showLabels: R = !1,
  grayscale: j = !0,
  className: q = ""
}) {
  const L = gt.useRef(null), Q = gt.useRef([]), G = gt.useRef([]), F = gt.useRef([]), H = gt.useRef([]), V = gt.useRef(null), Z = gt.useRef(!0), et = gt.useRef(320), rt = y === "vertical", ft = m.length, [ot, vt] = gt.useState(Math.min(Math.max(u, 0), ft - 1)), ut = typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1, X = gt.useCallback(
    (lt) => {
      const k = Q.current;
      if (!k.length) return;
      const Dt = Math.min(Math.max(g, 0.2), 0.9), yt = ft > 1 ? Dt * (ft - 1) / (1 - Dt) : 1, se = et.current;
      V.current?.kill();
      const E = lt && !ut ? v : 0, w = eh.timeline();
      k.forEach((nt, tt) => {
        if (!nt) return;
        const mt = tt === ot, Et = G.current[tt], Ot = F.current[tt], P = H.current[tt], ct = mt ? 0 : tt < ot ? M : -M, _l = rt ? { rotateX: -ct } : { rotateY: ct };
        if (w.to(
          nt,
          { flexGrow: mt ? yt : 1, ..._l, duration: E, ease: p },
          0
        ), Et) {
          const Gl = Math.max(-1.5, Math.min(1.5, ot - tt)) * b * se * 0.06;
          w.to(
            Et,
            {
              xPercent: -50,
              yPercent: -50,
              x: rt || mt ? 0 : Gl,
              y: rt ? mt ? 0 : Gl : 0,
              "--ag-gray": j ? mt ? 0 : 0.4 : 0,
              "--ag-dim": mt ? 0 : 0.16,
              duration: E,
              ease: p
            },
            0
          );
        }
        R && Ot && P && (mt ? w.to(
          [Ot, P],
          { opacity: 1, x: 0, duration: E, ease: p, stagger: ut ? 0 : U },
          0
        ) : w.to(
          [Ot, P],
          { opacity: 0, x: -14, duration: E * 0.6, ease: p },
          0
        ));
      }), V.current = w;
    },
    [ot, ft, v, p, g, j, b, ut, R, U, M, rt]
  );
  gt.useEffect(() => {
    const lt = L.current;
    if (!lt) return;
    const k = () => {
      const yt = lt.getBoundingClientRect(), se = rt ? yt.height : yt.width, E = Math.max(se - h * (ft - 1), 120), w = Math.max(140, E * Math.min(Math.max(g, 0.2), 0.9) * 1.22);
      et.current = w, lt.style.setProperty("--ag-media-size", `${w}px`), X(!Z.current);
    };
    k();
    const Dt = new ResizeObserver(k);
    return Dt.observe(lt), () => Dt.disconnect();
  }, [X, ft, g, h, rt]), gt.useEffect(() => {
    X(!Z.current), Z.current = !1;
  }, [X]), gt.useEffect(() => () => V.current?.kill(), []);
  const K = (lt, k) => {
    lt !== ot && (k.preventDefault(), vt(lt));
  }, W = (lt, k) => {
    k.key === "ArrowRight" || k.key === "ArrowDown" ? (k.preventDefault(), vt((lt + 1) % ft)) : (k.key === "ArrowLeft" || k.key === "ArrowUp") && (k.preventDefault(), vt((lt - 1 + ft) % ft));
  };
  return /* @__PURE__ */ Mt.jsx(
    "div",
    {
      ref: L,
      className: `accordion-gallery${rt ? " accordion-gallery--vertical" : ""}${q ? ` ${q}` : ""}`,
      style: {
        "--ag-accent": c,
        "--ag-overlay": f,
        "--ag-text": r,
        "--ag-gap": `${h}px`,
        "--ag-radius": `${d}px`,
        height: rt ? `${Math.round(s * 1.6)}px` : `${s}px`
      },
      role: "list",
      "aria-label": "Temple IEEE image accordion gallery",
      children: m.map((lt, k) => {
        const Dt = k === ot;
        return /* @__PURE__ */ Mt.jsxs(
          "div",
          {
            ref: (yt) => {
              Q.current[k] = yt;
            },
            className: `ag-panel${Dt ? " ag-panel--active" : ""}`,
            onClick: (yt) => K(k, yt),
            onMouseEnter: () => {
              S === "hover" && vt(k);
            },
            onFocus: () => vt(k),
            onKeyDown: (yt) => W(k, yt),
            role: "listitem",
            tabIndex: 0,
            "aria-current": Dt ? "true" : void 0,
            "aria-label": lt.label || lt.alt,
            children: [
              /* @__PURE__ */ Mt.jsxs("span", { className: "ag-panel__frame", children: [
                /* @__PURE__ */ Mt.jsx("span", { className: "ag-panel__media", ref: (yt) => {
                  G.current[k] = yt;
                }, children: /* @__PURE__ */ Mt.jsx(
                  "img",
                  {
                    src: lt.image,
                    alt: lt.alt || lt.label || "",
                    draggable: "false",
                    loading: "lazy",
                    decoding: "async"
                  }
                ) }),
                /* @__PURE__ */ Mt.jsx("span", { className: "ag-panel__overlay", "aria-hidden": "true" })
              ] }),
              R && /* @__PURE__ */ Mt.jsxs("span", { className: "ag-panel__label", "aria-hidden": "true", children: [
                /* @__PURE__ */ Mt.jsx("span", { className: "ag-panel__bar", ref: (yt) => {
                  F.current[k] = yt;
                } }),
                /* @__PURE__ */ Mt.jsx("span", { className: "ag-panel__text", ref: (yt) => {
                  H.current[k] = yt;
                }, children: lt.label })
              ] })
            ]
          },
          lt.image
        );
      })
    }
  );
}
const tv = {
  workshops: [
    { image: "/assets/images/home/workshops/soldering-1.png", label: "Soldering Workshop", alt: "Temple IEEE members at a soldering workshop" },
    { image: "/assets/images/home/workshops/soldering-with-nsbe.jpeg", label: "Soldering with NSBE", alt: "Temple IEEE soldering workshop in collaboration with NSBE" },
    { image: "/assets/images/home/workshops/celus-workshop.jpeg", label: "CELUS Workshop", alt: "Temple IEEE members at a CELUS workshop" },
    { image: "/assets/images/home/workshops/arduino.png", label: "Arduino Workshop", alt: "Temple IEEE Arduino workshop" }
  ],
  community: [
    { image: "/assets/images/home/community/potluck.png", label: "Student Potluck", alt: "Temple IEEE members at a student potluck" },
    { image: "/assets/images/home/community/potluck-1.png", label: "Community Potluck", alt: "Temple IEEE community gathering at a potluck" },
    { image: "/assets/images/home/community/mario-kart.png", label: "Mario Kart Social", alt: "Temple IEEE members at a Mario Kart social" },
    { image: "/assets/images/home/community/mario-kart-1.png", label: "Community Social", alt: "Temple IEEE community playing Mario Kart together" }
  ],
  career: [
    { image: "/assets/images/home/career-connections/career-lockheed-session.png", label: "Industry Session", alt: "Lockheed Martin information session" },
    { image: "/assets/images/home/career-connections/lockheed.png", label: "Career Connection", alt: "Temple IEEE members connecting with Lockheed Martin" },
    { image: "/assets/images/home/career-connections/resume-workshop.jpg", label: "Resume Workshop", alt: "Temple IEEE resume workshop" },
    { image: "/assets/images/home/career-connections/headshot-photoshoot.jpeg", label: "Headshot Photoshoot", alt: "Temple IEEE professional headshot photoshoot" }
  ]
}, ev = [
  { id: "workshops", gallery: "workshops" },
  { id: "community", gallery: "community" },
  { id: "career-connections", gallery: "career" }
];
function BT({ gallery: m = "auto" }) {
  const u = m === "auto", c = tv[m] ? m : "workshops", [f, r] = gt.useState(c);
  return gt.useEffect(() => {
    if (!u) {
      r(c);
      return;
    }
    let s = 0;
    const h = () => {
      s = 0;
      const g = window.innerHeight / 2;
      let y = ev[0], v = Number.POSITIVE_INFINITY;
      ev.forEach((p) => {
        const b = document.getElementById(p.id);
        if (!b) return;
        const M = b.getBoundingClientRect(), U = Math.abs(M.top + M.height / 2 - g);
        U < v && (y = p, v = U);
      }), r((p) => p === y.gallery ? p : y.gallery);
    }, d = () => {
      s || (s = window.requestAnimationFrame(h));
    };
    return h(), window.addEventListener("scroll", d, { passive: !0 }), window.addEventListener("resize", d), () => {
      window.removeEventListener("scroll", d), window.removeEventListener("resize", d), s && window.cancelAnimationFrame(s);
    };
  }, [u, c]), /* @__PURE__ */ Mt.jsx("div", { className: "program-accordion-shell", children: /* @__PURE__ */ Mt.jsx(
    HT,
    {
      items: tv[f],
      defaultIndex: 1,
      orientation: "vertical",
      height: 450,
      expandRatio: 0.68,
      ease: "expo.out",
      showLabels: !1,
      className: "program-accordion-gallery"
    }
  ) }, f);
}
const lv = document.getElementById("home-interactive-root");
lv && nv.createRoot(lv).render(/* @__PURE__ */ Mt.jsx(UT, {}));
document.querySelectorAll("[data-program-gallery]").forEach((m) => {
  nv.createRoot(m).render(
    /* @__PURE__ */ Mt.jsx(BT, { gallery: m.dataset.programGallery || "auto" })
  );
});
export {
  YT as R,
  lp as a,
  gt as b,
  Iy as g,
  Mt as j,
  Yo as r
};
