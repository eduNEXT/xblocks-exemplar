import { n as e, t } from "./rolldown-runtime-CYdcPHCu.js";
import { C as n, S as r, _ as i, a, b as o, c as s, d as c, f as l, g as u, h as d, i as f, l as p, m, n as h, o as g, p as _, r as v, s as y, t as b, u as x, v as S, x as C, y as w } from "./dist-aaUs2o--.js";
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/ActionRow/index.js
var T = /* @__PURE__ */ e(n()), E = /* @__PURE__ */ e(r());
function D({ as: e = "div", isStacked: t = !1, children: n, ...r }) {
	return /*#__PURE__*/ T.createElement(e, {
		...r,
		className: (0, E.default)(r.className, {
			"pgn__action-row": !t,
			"pgn__action-row-stacked": t
		})
	}, n);
}
function O() {
	return /*#__PURE__*/ T.createElement("span", { className: "pgn__action-row-spacer" });
}
D.Spacer = O, (/* @__PURE__ */ t(((e, t) => {
	t.exports = function(e, t, n, r, i, a, o, s) {
		if (!e) {
			var c;
			if (t === void 0) c = /* @__PURE__ */ Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
			else {
				var l = [
					n,
					r,
					i,
					a,
					o,
					s
				], u = 0;
				c = Error(t.replace(/%s/g, function() {
					return l[u++];
				})), c.name = "Invariant Violation";
			}
			throw c.framesToPop = 1, c;
		}
	};
})))();
// node_modules/.pnpm/uncontrollable@7.2.1_react@18.3.1/node_modules/uncontrollable/lib/esm/hook.js
function k(e, t, n) {
	var r = (0, T.useRef)(e !== void 0), i = (0, T.useState)(t), a = i[0], o = i[1], s = e !== void 0, c = r.current;
	return r.current = s, !s && c && a !== t && o(t), [s ? e : a, (0, T.useCallback)(function(e) {
		var t = [...arguments].slice(1);
		n && n.apply(void 0, [e].concat(t)), o(e);
	}, [n])];
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
function A(e, t) {
	return A = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
		return e.__proto__ = t, e;
	}, A(e, t);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
function j(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, A(e, t);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/ownerDocument.js
function M(e) {
	return e && e.ownerDocument || document;
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/ownerWindow.js
function N(e) {
	var t = M(e);
	return t && t.defaultView || window;
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/getComputedStyle.js
function P(e, t) {
	return N(e).getComputedStyle(e, t);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/hyphenate.js
var F = /([A-Z])/g;
function ee(e) {
	return e.replace(F, "-$1").toLowerCase();
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/hyphenateStyle.js
var I = /^ms-/;
function L(e) {
	return ee(e).replace(I, "-ms-");
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/isTransform.js
var R = /^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;
function te(e) {
	return !!(e && R.test(e));
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/css.js
function ne(e, t) {
	var n = "", r = "";
	if (typeof t == "string") return e.style.getPropertyValue(L(t)) || P(e).getPropertyValue(L(t));
	Object.keys(t).forEach(function(i) {
		var a = t[i];
		!a && a !== 0 ? e.style.removeProperty(L(i)) : te(i) ? r += i + "(" + a + ") " : n += L(i) + ": " + a + ";";
	}), r && (n += "transform: " + r + ";"), e.style.cssText += ";" + n;
}
// node_modules/.pnpm/prop-types@15.8.1/node_modules/prop-types/lib/ReactPropTypesSecret.js
var re = /* @__PURE__ */ t(((e, t) => {
	t.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
})), ie = /* @__PURE__ */ t(((e, t) => {
	var n = re();
	function r() {}
	function i() {}
	i.resetWarningCache = r, t.exports = function() {
		function e(e, t, r, i, a, o) {
			if (o !== n) {
				var s = /* @__PURE__ */ Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
				throw s.name = "Invariant Violation", s;
			}
		}
		e.isRequired = e;
		function t() {
			return e;
		}
		var a = {
			array: e,
			bigint: e,
			bool: e,
			func: e,
			number: e,
			object: e,
			string: e,
			symbol: e,
			any: e,
			arrayOf: t,
			element: e,
			elementType: e,
			instanceOf: t,
			node: e,
			objectOf: t,
			oneOf: t,
			oneOfType: t,
			shape: t,
			exact: t,
			checkPropTypes: i,
			resetWarningCache: r
		};
		return a.PropTypes = a, a;
	};
})), ae = /* @__PURE__ */ t(((e, t) => {
	t.exports = ie()();
})), oe = { disabled: !1 }, se = T.createContext(null), ce = function(e) {
	return e.scrollTop;
}, le = /* @__PURE__ */ e(S()), ue = "unmounted", de = "exited", fe = "entering", pe = "entered", me = "exiting", z = /*#__PURE__*/ function(e) {
	j(t, e);
	function t(t, n) {
		var r = e.call(this, t, n) || this, i = n, a = i && !i.isMounting ? t.enter : t.appear, o;
		return r.appearStatus = null, t.in ? a ? (o = de, r.appearStatus = fe) : o = pe : o = t.unmountOnExit || t.mountOnEnter ? ue : de, r.state = { status: o }, r.nextCallback = null, r;
	}
	t.getDerivedStateFromProps = function(e, t) {
		return e.in && t.status === "unmounted" ? { status: de } : null;
	};
	var n = t.prototype;
	return n.componentDidMount = function() {
		this.updateStatus(!0, this.appearStatus);
	}, n.componentDidUpdate = function(e) {
		var t = null;
		if (e !== this.props) {
			var n = this.state.status;
			this.props.in ? n !== "entering" && n !== "entered" && (t = fe) : (n === "entering" || n === "entered") && (t = me);
		}
		this.updateStatus(!1, t);
	}, n.componentWillUnmount = function() {
		this.cancelNextCallback();
	}, n.getTimeouts = function() {
		var e = this.props.timeout, t = n = r = e, n, r;
		return e != null && typeof e != "number" && (t = e.exit, n = e.enter, r = e.appear === void 0 ? n : e.appear), {
			exit: t,
			enter: n,
			appear: r
		};
	}, n.updateStatus = function(e, t) {
		if (e === void 0 && (e = !1), t !== null) {
			if (this.cancelNextCallback(), t === "entering") {
				if (this.props.unmountOnExit || this.props.mountOnEnter) {
					var n = this.props.nodeRef ? this.props.nodeRef.current : le.findDOMNode(this);
					n && ce(n);
				}
				this.performEnter(e);
			} else this.performExit();
		} else this.props.unmountOnExit && this.state.status === "exited" && this.setState({ status: ue });
	}, n.performEnter = function(e) {
		var t = this, n = this.props.enter, r = this.context ? this.context.isMounting : e, i = this.props.nodeRef ? [r] : [le.findDOMNode(this), r], a = i[0], o = i[1], s = this.getTimeouts(), c = r ? s.appear : s.enter;
		!e && !n || oe.disabled ? this.safeSetState({ status: pe }, function() {
			t.props.onEntered(a);
		}) : (this.props.onEnter(a, o), this.safeSetState({ status: fe }, function() {
			t.props.onEntering(a, o), t.onTransitionEnd(c, function() {
				t.safeSetState({ status: pe }, function() {
					t.props.onEntered(a, o);
				});
			});
		}));
	}, n.performExit = function() {
		var e = this, t = this.props.exit, n = this.getTimeouts(), r = this.props.nodeRef ? void 0 : le.findDOMNode(this);
		!t || oe.disabled ? this.safeSetState({ status: de }, function() {
			e.props.onExited(r);
		}) : (this.props.onExit(r), this.safeSetState({ status: me }, function() {
			e.props.onExiting(r), e.onTransitionEnd(n.exit, function() {
				e.safeSetState({ status: de }, function() {
					e.props.onExited(r);
				});
			});
		}));
	}, n.cancelNextCallback = function() {
		this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
	}, n.safeSetState = function(e, t) {
		t = this.setNextCallback(t), this.setState(e, t);
	}, n.setNextCallback = function(e) {
		var t = this, n = !0;
		return this.nextCallback = function(r) {
			n && (n = !1, t.nextCallback = null, e(r));
		}, this.nextCallback.cancel = function() {
			n = !1;
		}, this.nextCallback;
	}, n.onTransitionEnd = function(e, t) {
		this.setNextCallback(t);
		var n = this.props.nodeRef ? this.props.nodeRef.current : le.findDOMNode(this), r = e == null && !this.props.addEndListener;
		if (!n || r) setTimeout(this.nextCallback, 0);
		else {
			if (this.props.addEndListener) {
				var i = this.props.nodeRef ? [this.nextCallback] : [n, this.nextCallback], a = i[0], o = i[1];
				this.props.addEndListener(a, o);
			}
			e != null && setTimeout(this.nextCallback, e);
		}
	}, n.render = function() {
		var e = this.state.status;
		if (e === "unmounted") return null;
		var t = this.props, n = t.children;
		t.in, t.mountOnEnter, t.unmountOnExit, t.appear, t.enter, t.exit, t.timeout, t.addEndListener, t.onEnter, t.onEntering, t.onEntered, t.onExit, t.onExiting, t.onExited, t.nodeRef;
		var r = o(t, [
			"children",
			"in",
			"mountOnEnter",
			"unmountOnExit",
			"appear",
			"enter",
			"exit",
			"timeout",
			"addEndListener",
			"onEnter",
			"onEntering",
			"onEntered",
			"onExit",
			"onExiting",
			"onExited",
			"nodeRef"
		]);
		return /*#__PURE__*/ T.createElement(se.Provider, { value: null }, typeof n == "function" ? n(e, r) : T.cloneElement(T.Children.only(n), r));
	}, t;
}(T.Component);
z.contextType = se, z.propTypes = {};
function he() {}
z.defaultProps = {
	in: !1,
	mountOnEnter: !1,
	unmountOnExit: !1,
	appear: !1,
	enter: !0,
	exit: !0,
	onEnter: he,
	onEntering: he,
	onEntered: he,
	onExit: he,
	onExiting: he,
	onExited: he
}, z.UNMOUNTED = ue, z.EXITED = de, z.ENTERING = fe, z.ENTERED = pe, z.EXITING = me;
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/canUseDOM.js
var ge = !!(typeof window < "u" && window.document && window.document.createElement), _e = !1, ve = !1;
try {
	var ye = {
		get passive() {
			return _e = !0;
		},
		get once() {
			return ve = _e = !0;
		}
	};
	ge && (window.addEventListener("test", ye, ye), window.removeEventListener("test", ye, !0));
} catch {}
function be(e, t, n, r) {
	if (r && typeof r != "boolean" && !ve) {
		var i = r.once, a = r.capture, o = n;
		!ve && i && (o = n.__once || function e(r) {
			this.removeEventListener(t, e, a), n.call(this, r);
		}, n.__once = o), e.addEventListener(t, o, _e ? r : a);
	}
	e.addEventListener(t, n, r);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/removeEventListener.js
function xe(e, t, n, r) {
	var i = r && typeof r != "boolean" ? r.capture : r;
	e.removeEventListener(t, n, i), n.__once && e.removeEventListener(t, n.__once, i);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/listen.js
function Se(e, t, n, r) {
	return be(e, t, n, r), function() {
		xe(e, t, n, r);
	};
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/triggerEvent.js
function Ce(e, t, n, r) {
	if (n === void 0 && (n = !1), r === void 0 && (r = !0), e) {
		var i = document.createEvent("HTMLEvents");
		i.initEvent(t, n, r), e.dispatchEvent(i);
	}
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/transitionEnd.js
function we(e) {
	var t = ne(e, "transitionDuration") || "", n = t.indexOf("ms") === -1 ? 1e3 : 1;
	return parseFloat(t) * n;
}
function Te(e, t, n) {
	n === void 0 && (n = 5);
	var r = !1, i = setTimeout(function() {
		r || Ce(e, "transitionend", !0);
	}, t + n), a = Se(e, "transitionend", function() {
		r = !0;
	}, { once: !0 });
	return function() {
		clearTimeout(i), a();
	};
}
function Ee(e, t, n, r) {
	n ??= we(e) || 0;
	var i = Te(e, n, r), a = Se(e, "transitionend", t);
	return function() {
		i(), a();
	};
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/transitionEndListener.js
function De(e, t) {
	var n = ne(e, t) || "", r = n.indexOf("ms") === -1 ? 1e3 : 1;
	return parseFloat(n) * r;
}
function Oe(e, t) {
	var n = Ee(e, function(r) {
		r.target === e && (n(), t(r));
	}, De(e, "transitionDuration") + De(e, "transitionDelay"));
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/createChainedFunction.js
function ke() {
	return [...arguments].filter(function(e) {
		return e != null;
	}).reduce(function(e, t) {
		if (typeof t != "function") throw Error("Invalid Argument Type, must only provide functions, undefined, or null.");
		return e === null ? t : function() {
			var n = [...arguments];
			e.apply(this, n), t.apply(this, n);
		};
	}, null);
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/triggerBrowserReflow.js
function Ae(e) {
	e.offsetHeight;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useCommittedRef.js
function je(e) {
	let t = (0, T.useRef)(e);
	return (0, T.useEffect)(() => {
		t.current = e;
	}, [e]), t;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useEventCallback.js
function Me(e) {
	let t = je(e);
	return (0, T.useCallback)(function(...e) {
		return t.current && t.current(...e);
	}, [t]);
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Fade.js
var Ne = ["className", "children"], Pe, Fe = {
	in: !1,
	timeout: 300,
	mountOnEnter: !1,
	unmountOnExit: !1,
	appear: !1
}, Ie = (Pe = {}, Pe[fe] = "show", Pe[pe] = "show", Pe), Le = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.className, r = e.children, i = o(e, Ne), a = (0, T.useCallback)(function(e) {
		Ae(e), i.onEnter && i.onEnter(e);
	}, [i]);
	return /*#__PURE__*/ T.createElement(z, C({
		ref: t,
		addEndListener: Oe
	}, i, { onEnter: a }), function(e, t) {
		return /*#__PURE__*/ T.cloneElement(r, C({}, t, { className: (0, E.default)("fade", n, r.props.className, Ie[e]) }));
	});
});
Le.defaultProps = Fe, Le.displayName = "Fade";
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/camelize.js
var Re = /-(.)/g;
function ze(e) {
	return e.replace(Re, function(e, t) {
		return t.toUpperCase();
	});
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/createWithBsPrefix.js
var Be = [
	"className",
	"bsPrefix",
	"as"
], Ve = function(e) {
	return e[0].toUpperCase() + ze(e).slice(1);
};
function He(e, t) {
	var n = t === void 0 ? {} : t, r = n.displayName, i = r === void 0 ? Ve(e) : r, a = n.Component, s = n.defaultProps, c = /*#__PURE__*/ T.forwardRef(function(t, n) {
		var r = t.className, i = t.bsPrefix, s = t.as, c = s === void 0 ? a || "div" : s, l = o(t, Be), u = w(i, e);
		return /*#__PURE__*/ T.createElement(c, C({
			ref: n,
			className: (0, E.default)(r, u)
		}, l));
	});
	return c.defaultProps = s, c.displayName = i, c;
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/SafeAnchor.js
var Ue = [
	"as",
	"disabled",
	"onKeyDown"
];
function We(e) {
	return !e || e.trim() === "#";
}
var Ge = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "a" : n, i = e.disabled, a = e.onKeyDown, s = o(e, Ue), c = function(e) {
		var t = s.href, n = s.onClick;
		(i || We(t)) && e.preventDefault(), i ? e.stopPropagation() : n && n(e);
	};
	return We(s.href) && (s.role = s.role || "button", s.href = s.href || "#"), i && (s.tabIndex = -1, s["aria-disabled"] = !0), /*#__PURE__*/ T.createElement(r, C({ ref: t }, s, {
		onClick: c,
		onKeyDown: ke(function(e) {
			e.key === " " && (e.preventDefault(), c(e));
		}, a)
	}));
});
Ge.displayName = "SafeAnchor";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Button.js
var Ke = [
	"bsPrefix",
	"variant",
	"size",
	"active",
	"className",
	"block",
	"type",
	"as"
], qe = {
	variant: "primary",
	active: !1,
	disabled: !1
}, Je = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.variant, i = e.size, a = e.active, s = e.className, c = e.block, l = e.type, u = e.as, d = o(e, Ke), f = w(n, "btn"), p = (0, E.default)(s, f, a && "active", r && f + "-" + r, c && f + "-block", i && f + "-" + i);
	if (d.href) return /*#__PURE__*/ T.createElement(Ge, C({}, d, {
		as: u,
		ref: t,
		className: (0, E.default)(p, d.disabled && "disabled")
	}));
	t && (d.ref = t), l ? d.type = l : u || (d.type = "button");
	var m = u || "button";
	return /*#__PURE__*/ T.createElement(m, C({}, d, { className: p }));
});
Je.displayName = "Button", Je.defaultProps = qe;
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useMounted.js
function Ye() {
	let e = (0, T.useRef)(!0), t = (0, T.useRef)(() => e.current);
	return (0, T.useEffect)(() => (e.current = !0, () => {
		e.current = !1;
	}), []), t.current;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useUpdatedRef.js
function Xe(e) {
	let t = (0, T.useRef)(e);
	return t.current = e, t;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useWillUnmount.js
function Ze(e) {
	let t = Xe(e);
	(0, T.useEffect)(() => () => t.current(), []);
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useTimeout.js
var Qe = 2 ** 31 - 1;
function $e(e, t, n) {
	let r = n - Date.now();
	e.current = r <= Qe ? setTimeout(t, r) : setTimeout(() => $e(e, t, n), Qe);
}
function et() {
	let e = Ye(), t = (0, T.useRef)();
	return Ze(() => clearTimeout(t.current)), (0, T.useMemo)(() => {
		let n = () => clearTimeout(t.current);
		function r(r, i = 0) {
			e() && (n(), i <= Qe ? t.current = setTimeout(r, i) : $e(t, r, Date.now() + i));
		}
		return {
			set: r,
			clear: n,
			handleRef: t
		};
	}, []);
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useCallbackRef.js
function tt() {
	return (0, T.useState)(null);
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useSafeState.js
function nt(e) {
	let t = Ye();
	return [e[0], (0, T.useCallback)((n) => {
		if (t()) return e[1](n);
	}, [t, e[1]])];
}
var rt = "bottom", it = "right", at = "left", ot = "auto", st = [
	"top",
	rt,
	it,
	at
], ct = "start", lt = "clippingParents", ut = "viewport", dt = "popper", ft = "reference", pt = /*#__PURE__*/ st.reduce(function(e, t) {
	return e.concat([t + "-" + ct, t + "-end"]);
}, []), mt = /*#__PURE__*/ [].concat(st, [ot]).reduce(function(e, t) {
	return e.concat([
		t,
		t + "-" + ct,
		t + "-end"
	]);
}, []), ht = [
	"beforeRead",
	"read",
	"afterRead",
	"beforeMain",
	"main",
	"afterMain",
	"beforeWrite",
	"write",
	"afterWrite"
];
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getBasePlacement.js
function gt(e) {
	return e.split("-")[0];
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindow.js
function _t(e) {
	if (e == null) return window;
	if (e.toString() !== "[object Window]") {
		var t = e.ownerDocument;
		return t && t.defaultView || window;
	}
	return e;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/instanceOf.js
function vt(e) {
	return e instanceof _t(e).Element || e instanceof Element;
}
function yt(e) {
	return e instanceof _t(e).HTMLElement || e instanceof HTMLElement;
}
function bt(e) {
	return typeof ShadowRoot > "u" ? !1 : e instanceof _t(e).ShadowRoot || e instanceof ShadowRoot;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/math.js
var xt = Math.max, St = Math.min, Ct = Math.round;
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/userAgent.js
function wt() {
	var e = navigator.userAgentData;
	return e != null && e.brands && Array.isArray(e.brands) ? e.brands.map(function(e) {
		return e.brand + "/" + e.version;
	}).join(" ") : navigator.userAgent;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isLayoutViewport.js
function Tt() {
	return !/^((?!chrome|android).)*safari/i.test(wt());
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getBoundingClientRect.js
function Et(e, t, n) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	var r = e.getBoundingClientRect(), i = 1, a = 1;
	t && yt(e) && (i = e.offsetWidth > 0 && Ct(r.width) / e.offsetWidth || 1, a = e.offsetHeight > 0 && Ct(r.height) / e.offsetHeight || 1);
	var o = (vt(e) ? _t(e) : window).visualViewport, s = !Tt() && n, c = (r.left + (s && o ? o.offsetLeft : 0)) / i, l = (r.top + (s && o ? o.offsetTop : 0)) / a, u = r.width / i, d = r.height / a;
	return {
		width: u,
		height: d,
		top: l,
		right: c + u,
		bottom: l + d,
		left: c,
		x: c,
		y: l
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getLayoutRect.js
function Dt(e) {
	var t = Et(e), n = e.offsetWidth, r = e.offsetHeight;
	return Math.abs(t.width - n) <= 1 && (n = t.width), Math.abs(t.height - r) <= 1 && (r = t.height), {
		x: e.offsetLeft,
		y: e.offsetTop,
		width: n,
		height: r
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/contains.js
function Ot(e, t) {
	var n = t.getRootNode && t.getRootNode();
	if (e.contains(t)) return !0;
	if (n && bt(n)) {
		var r = t;
		do {
			if (r && e.isSameNode(r)) return !0;
			r = r.parentNode || r.host;
		} while (r);
	}
	return !1;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getNodeName.js
function kt(e) {
	return e ? (e.nodeName || "").toLowerCase() : null;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getComputedStyle.js
function At(e) {
	return _t(e).getComputedStyle(e);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isTableElement.js
function jt(e) {
	return [
		"table",
		"td",
		"th"
	].indexOf(kt(e)) >= 0;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getDocumentElement.js
function Mt(e) {
	return ((vt(e) ? e.ownerDocument : e.document) || window.document).documentElement;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getParentNode.js
function Nt(e) {
	return kt(e) === "html" ? e : e.assignedSlot || e.parentNode || (bt(e) ? e.host : null) || Mt(e);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getOffsetParent.js
function Pt(e) {
	return !yt(e) || At(e).position === "fixed" ? null : e.offsetParent;
}
function Ft(e) {
	var t = /firefox/i.test(wt());
	if (/Trident/i.test(wt()) && yt(e) && At(e).position === "fixed") return null;
	var n = Nt(e);
	for (bt(n) && (n = n.host); yt(n) && ["html", "body"].indexOf(kt(n)) < 0;) {
		var r = At(n);
		if (r.transform !== "none" || r.perspective !== "none" || r.contain === "paint" || ["transform", "perspective"].indexOf(r.willChange) !== -1 || t && r.willChange === "filter" || t && r.filter && r.filter !== "none") return n;
		n = n.parentNode;
	}
	return null;
}
function It(e) {
	for (var t = _t(e), n = Pt(e); n && jt(n) && At(n).position === "static";) n = Pt(n);
	return n && (kt(n) === "html" || kt(n) === "body" && At(n).position === "static") ? t : n || Ft(e) || t;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getMainAxisFromPlacement.js
function Lt(e) {
	return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/within.js
function Rt(e, t, n) {
	return xt(e, St(t, n));
}
function zt(e, t, n) {
	var r = Rt(e, t, n);
	return r > n ? n : r;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getFreshSideObject.js
function Bt() {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/mergePaddingObject.js
function Vt(e) {
	return Object.assign({}, Bt(), e);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/expandToHashMap.js
function Ht(e, t) {
	return t.reduce(function(t, n) {
		return t[n] = e, t;
	}, {});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/arrow.js
var Ut = function(e, t) {
	return e = typeof e == "function" ? e(Object.assign({}, t.rects, { placement: t.placement })) : e, Vt(typeof e == "number" ? Ht(e, st) : e);
};
function Wt(e) {
	var t, n = e.state, r = e.name, i = e.options, a = n.elements.arrow, o = n.modifiersData.popperOffsets, s = gt(n.placement), c = Lt(s), l = ["left", "right"].indexOf(s) >= 0 ? "height" : "width";
	if (a && o) {
		var u = Ut(i.padding, n), d = Dt(a), f = c === "y" ? "top" : at, p = c === "y" ? rt : it, m = n.rects.reference[l] + n.rects.reference[c] - o[c] - n.rects.popper[l], h = o[c] - n.rects.reference[c], g = It(a), _ = g ? c === "y" ? g.clientHeight || 0 : g.clientWidth || 0 : 0, v = m / 2 - h / 2, y = u[f], b = _ - d[l] - u[p], x = _ / 2 - d[l] / 2 + v, S = Rt(y, x, b), C = c;
		n.modifiersData[r] = (t = {}, t[C] = S, t.centerOffset = S - x, t);
	}
}
function Gt(e) {
	var t = e.state, n = e.options.element, r = n === void 0 ? "[data-popper-arrow]" : n;
	r != null && (typeof r == "string" && (r = t.elements.popper.querySelector(r), !r) || Ot(t.elements.popper, r) && (t.elements.arrow = r));
}
var Kt = {
	name: "arrow",
	enabled: !0,
	phase: "main",
	fn: Wt,
	effect: Gt,
	requires: ["popperOffsets"],
	requiresIfExists: ["preventOverflow"]
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getVariation.js
function qt(e) {
	return e.split("-")[1];
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/computeStyles.js
var Jt = {
	top: "auto",
	right: "auto",
	bottom: "auto",
	left: "auto"
};
function Yt(e, t) {
	var n = e.x, r = e.y, i = t.devicePixelRatio || 1;
	return {
		x: Ct(n * i) / i || 0,
		y: Ct(r * i) / i || 0
	};
}
function Xt(e) {
	var t, n = e.popper, r = e.popperRect, i = e.placement, a = e.variation, o = e.offsets, s = e.position, c = e.gpuAcceleration, l = e.adaptive, u = e.roundOffsets, d = e.isFixed, f = o.x, p = f === void 0 ? 0 : f, m = o.y, h = m === void 0 ? 0 : m, g = typeof u == "function" ? u({
		x: p,
		y: h
	}) : {
		x: p,
		y: h
	};
	p = g.x, h = g.y;
	var _ = o.hasOwnProperty("x"), v = o.hasOwnProperty("y"), y = at, b = "top", x = window;
	if (l) {
		var S = It(n), C = "clientHeight", w = "clientWidth";
		if (S === _t(n) && (S = Mt(n), At(S).position !== "static" && s === "absolute" && (C = "scrollHeight", w = "scrollWidth")), S = S, i === "top" || (i === "left" || i === "right") && a === "end") {
			b = rt;
			var T = d && S === x && x.visualViewport ? x.visualViewport.height : S[C];
			h -= T - r.height, h *= c ? 1 : -1;
		}
		if (i === "left" || (i === "top" || i === "bottom") && a === "end") {
			y = it;
			var E = d && S === x && x.visualViewport ? x.visualViewport.width : S[w];
			p -= E - r.width, p *= c ? 1 : -1;
		}
	}
	var D = Object.assign({ position: s }, l && Jt), O = u === !0 ? Yt({
		x: p,
		y: h
	}, _t(n)) : {
		x: p,
		y: h
	};
	if (p = O.x, h = O.y, c) {
		var k;
		return Object.assign({}, D, (k = {}, k[b] = v ? "0" : "", k[y] = _ ? "0" : "", k.transform = (x.devicePixelRatio || 1) <= 1 ? "translate(" + p + "px, " + h + "px)" : "translate3d(" + p + "px, " + h + "px, 0)", k));
	}
	return Object.assign({}, D, (t = {}, t[b] = v ? h + "px" : "", t[y] = _ ? p + "px" : "", t.transform = "", t));
}
function Zt(e) {
	var t = e.state, n = e.options, r = n.gpuAcceleration, i = r === void 0 || r, a = n.adaptive, o = a === void 0 || a, s = n.roundOffsets, c = s === void 0 || s, l = {
		placement: gt(t.placement),
		variation: qt(t.placement),
		popper: t.elements.popper,
		popperRect: t.rects.popper,
		gpuAcceleration: i,
		isFixed: t.options.strategy === "fixed"
	};
	t.modifiersData.popperOffsets != null && (t.styles.popper = Object.assign({}, t.styles.popper, Xt(Object.assign({}, l, {
		offsets: t.modifiersData.popperOffsets,
		position: t.options.strategy,
		adaptive: o,
		roundOffsets: c
	})))), t.modifiersData.arrow != null && (t.styles.arrow = Object.assign({}, t.styles.arrow, Xt(Object.assign({}, l, {
		offsets: t.modifiersData.arrow,
		position: "absolute",
		adaptive: !1,
		roundOffsets: c
	})))), t.attributes.popper = Object.assign({}, t.attributes.popper, { "data-popper-placement": t.placement });
}
var Qt = {
	name: "computeStyles",
	enabled: !0,
	phase: "beforeWrite",
	fn: Zt,
	data: {}
}, $t = { passive: !0 };
function en(e) {
	var t = e.state, n = e.instance, r = e.options, i = r.scroll, a = i === void 0 || i, o = r.resize, s = o === void 0 || o, c = _t(t.elements.popper), l = [].concat(t.scrollParents.reference, t.scrollParents.popper);
	return a && l.forEach(function(e) {
		e.addEventListener("scroll", n.update, $t);
	}), s && c.addEventListener("resize", n.update, $t), function() {
		a && l.forEach(function(e) {
			e.removeEventListener("scroll", n.update, $t);
		}), s && c.removeEventListener("resize", n.update, $t);
	};
}
var tn = {
	name: "eventListeners",
	enabled: !0,
	phase: "write",
	fn: function() {},
	effect: en,
	data: {}
}, nn = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function rn(e) {
	return e.replace(/left|right|bottom|top/g, function(e) {
		return nn[e];
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getOppositeVariationPlacement.js
var an = {
	start: "end",
	end: "start"
};
function on(e) {
	return e.replace(/start|end/g, function(e) {
		return an[e];
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindowScroll.js
function sn(e) {
	var t = _t(e);
	return {
		scrollLeft: t.pageXOffset,
		scrollTop: t.pageYOffset
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getWindowScrollBarX.js
function cn(e) {
	return Et(Mt(e)).left + sn(e).scrollLeft;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getViewportRect.js
function ln(e, t) {
	var n = _t(e), r = Mt(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		var l = Tt();
		(l || !l && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	return {
		width: a,
		height: o,
		x: s + cn(e),
		y: c
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getDocumentRect.js
function un(e) {
	var t = Mt(e), n = sn(e), r = e.ownerDocument?.body, i = xt(t.scrollWidth, t.clientWidth, r ? r.scrollWidth : 0, r ? r.clientWidth : 0), a = xt(t.scrollHeight, t.clientHeight, r ? r.scrollHeight : 0, r ? r.clientHeight : 0), o = -n.scrollLeft + cn(e), s = -n.scrollTop;
	return At(r || t).direction === "rtl" && (o += xt(t.clientWidth, r ? r.clientWidth : 0) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/isScrollParent.js
function dn(e) {
	var t = At(e), n = t.overflow, r = t.overflowX, i = t.overflowY;
	return /auto|scroll|overlay|hidden/.test(n + i + r);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getScrollParent.js
function fn(e) {
	return [
		"html",
		"body",
		"#document"
	].indexOf(kt(e)) >= 0 ? e.ownerDocument.body : yt(e) && dn(e) ? e : fn(Nt(e));
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/listScrollParents.js
function pn(e, t) {
	t === void 0 && (t = []);
	var n = fn(e), r = n === e.ownerDocument?.body, i = _t(n), a = r ? [i].concat(i.visualViewport || [], dn(n) ? n : []) : n, o = t.concat(a);
	return r ? o : o.concat(pn(Nt(a)));
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/rectToClientRect.js
function mn(e) {
	return Object.assign({}, e, {
		left: e.x,
		top: e.y,
		right: e.x + e.width,
		bottom: e.y + e.height
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getClippingRect.js
function hn(e, t) {
	var n = Et(e, !1, t === "fixed");
	return n.top += e.clientTop, n.left += e.clientLeft, n.bottom = n.top + e.clientHeight, n.right = n.left + e.clientWidth, n.width = e.clientWidth, n.height = e.clientHeight, n.x = n.left, n.y = n.top, n;
}
function gn(e, t, n) {
	return t === "viewport" ? mn(ln(e, n)) : vt(t) ? hn(t, n) : mn(un(Mt(e)));
}
function _n(e) {
	var t = pn(Nt(e)), n = ["absolute", "fixed"].indexOf(At(e).position) >= 0 && yt(e) ? It(e) : e;
	return vt(n) ? t.filter(function(e) {
		return vt(e) && Ot(e, n) && kt(e) !== "body";
	}) : [];
}
function vn(e, t, n, r) {
	var i = t === "clippingParents" ? _n(e) : [].concat(t), a = [].concat(i, [n]), o = a[0], s = a.reduce(function(t, n) {
		var i = gn(e, n, r);
		return t.top = xt(i.top, t.top), t.right = St(i.right, t.right), t.bottom = St(i.bottom, t.bottom), t.left = xt(i.left, t.left), t;
	}, gn(e, o, r));
	return s.width = s.right - s.left, s.height = s.bottom - s.top, s.x = s.left, s.y = s.top, s;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/computeOffsets.js
function yn(e) {
	var t = e.reference, n = e.element, r = e.placement, i = r ? gt(r) : null, a = r ? qt(r) : null, o = t.x + t.width / 2 - n.width / 2, s = t.y + t.height / 2 - n.height / 2, c;
	switch (i) {
		case "top":
			c = {
				x: o,
				y: t.y - n.height
			};
			break;
		case rt:
			c = {
				x: o,
				y: t.y + t.height
			};
			break;
		case it:
			c = {
				x: t.x + t.width,
				y: s
			};
			break;
		case at:
			c = {
				x: t.x - n.width,
				y: s
			};
			break;
		default: c = {
			x: t.x,
			y: t.y
		};
	}
	var l = i ? Lt(i) : null;
	if (l != null) {
		var u = l === "y" ? "height" : "width";
		switch (a) {
			case ct:
				c[l] = c[l] - (t[u] / 2 - n[u] / 2);
				break;
			case "end": c[l] = c[l] + (t[u] / 2 - n[u] / 2);
		}
	}
	return c;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/detectOverflow.js
function bn(e, t) {
	t === void 0 && (t = {});
	var n = t, r = n.placement, i = r === void 0 ? e.placement : r, a = n.strategy, o = a === void 0 ? e.strategy : a, s = n.boundary, c = s === void 0 ? lt : s, l = n.rootBoundary, u = l === void 0 ? ut : l, d = n.elementContext, f = d === void 0 ? dt : d, p = n.altBoundary, m = p !== void 0 && p, h = n.padding, g = h === void 0 ? 0 : h, _ = Vt(typeof g == "number" ? Ht(g, st) : g), v = f === "popper" ? ft : dt, y = e.rects.popper, b = e.elements[m ? v : f], x = vn(vt(b) ? b : b.contextElement || Mt(e.elements.popper), c, u, o), S = Et(e.elements.reference), C = yn({
		reference: S,
		element: y,
		strategy: "absolute",
		placement: i
	}), w = mn(Object.assign({}, y, C)), T = f === "popper" ? w : S, E = {
		top: x.top - T.top + _.top,
		bottom: T.bottom - x.bottom + _.bottom,
		left: x.left - T.left + _.left,
		right: T.right - x.right + _.right
	}, D = e.modifiersData.offset;
	if (f === "popper" && D) {
		var O = D[i];
		Object.keys(E).forEach(function(e) {
			var t = ["right", "bottom"].indexOf(e) >= 0 ? 1 : -1, n = ["top", "bottom"].indexOf(e) >= 0 ? "y" : "x";
			E[e] += O[n] * t;
		});
	}
	return E;
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/computeAutoPlacement.js
function xn(e, t) {
	t === void 0 && (t = {});
	var n = t, r = n.placement, i = n.boundary, a = n.rootBoundary, o = n.padding, s = n.flipVariations, c = n.allowedAutoPlacements, l = c === void 0 ? mt : c, u = qt(r), d = u ? s ? pt : pt.filter(function(e) {
		return qt(e) === u;
	}) : st, f = d.filter(function(e) {
		return l.indexOf(e) >= 0;
	});
	f.length === 0 && (f = d);
	var p = f.reduce(function(t, n) {
		return t[n] = bn(e, {
			placement: n,
			boundary: i,
			rootBoundary: a,
			padding: o
		})[gt(n)], t;
	}, {});
	return Object.keys(p).sort(function(e, t) {
		return p[e] - p[t];
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/flip.js
function Sn(e) {
	if (gt(e) === "auto") return [];
	var t = rn(e);
	return [
		on(e),
		t,
		on(t)
	];
}
function Cn(e) {
	var t = e.state, n = e.options, r = e.name;
	if (!t.modifiersData[r]._skip) {
		for (var i = n.mainAxis, a = i === void 0 || i, o = n.altAxis, s = o === void 0 || o, c = n.fallbackPlacements, l = n.padding, u = n.boundary, d = n.rootBoundary, f = n.altBoundary, p = n.flipVariations, m = p === void 0 || p, h = n.allowedAutoPlacements, g = t.options.placement, _ = gt(g) === g, v = c || (_ || !m ? [rn(g)] : Sn(g)), y = [g].concat(v).reduce(function(e, n) {
			return e.concat(gt(n) === "auto" ? xn(t, {
				placement: n,
				boundary: u,
				rootBoundary: d,
				padding: l,
				flipVariations: m,
				allowedAutoPlacements: h
			}) : n);
		}, []), b = t.rects.reference, x = t.rects.popper, S = /* @__PURE__ */ new Map(), C = !0, w = y[0], T = 0; T < y.length; T++) {
			var E = y[T], D = gt(E), O = qt(E) === ct, k = ["top", rt].indexOf(D) >= 0, A = k ? "width" : "height", j = bn(t, {
				placement: E,
				boundary: u,
				rootBoundary: d,
				altBoundary: f,
				padding: l
			}), M = k ? O ? it : at : O ? rt : "top";
			b[A] > x[A] && (M = rn(M));
			var N = rn(M), P = [];
			if (a && P.push(j[D] <= 0), s && P.push(j[M] <= 0, j[N] <= 0), P.every(function(e) {
				return e;
			})) {
				w = E, C = !1;
				break;
			}
			S.set(E, P);
		}
		if (C) for (var F = m ? 3 : 1, ee = function(e) {
			var t = y.find(function(t) {
				var n = S.get(t);
				if (n) return n.slice(0, e).every(function(e) {
					return e;
				});
			});
			if (t) return w = t, "break";
		}, I = F; I > 0 && ee(I) !== "break"; I--);
		t.placement !== w && (t.modifiersData[r]._skip = !0, t.placement = w, t.reset = !0);
	}
}
var wn = {
	name: "flip",
	enabled: !0,
	phase: "main",
	fn: Cn,
	requiresIfExists: ["offset"],
	data: { _skip: !1 }
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/hide.js
function Tn(e, t, n) {
	return n === void 0 && (n = {
		x: 0,
		y: 0
	}), {
		top: e.top - t.height - n.y,
		right: e.right - t.width + n.x,
		bottom: e.bottom - t.height + n.y,
		left: e.left - t.width - n.x
	};
}
function En(e) {
	return [
		"top",
		it,
		rt,
		at
	].some(function(t) {
		return e[t] >= 0;
	});
}
function Dn(e) {
	var t = e.state, n = e.name, r = t.rects.reference, i = t.rects.popper, a = t.modifiersData.preventOverflow, o = bn(t, { elementContext: "reference" }), s = bn(t, { altBoundary: !0 }), c = Tn(o, r), l = Tn(s, i, a), u = En(c), d = En(l);
	t.modifiersData[n] = {
		referenceClippingOffsets: c,
		popperEscapeOffsets: l,
		isReferenceHidden: u,
		hasPopperEscaped: d
	}, t.attributes.popper = Object.assign({}, t.attributes.popper, {
		"data-popper-reference-hidden": u,
		"data-popper-escaped": d
	});
}
var On = {
	name: "hide",
	enabled: !0,
	phase: "main",
	requiresIfExists: ["preventOverflow"],
	fn: Dn
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/offset.js
function kn(e, t, n) {
	var r = gt(e), i = ["left", "top"].indexOf(r) >= 0 ? -1 : 1, a = typeof n == "function" ? n(Object.assign({}, t, { placement: e })) : n, o = a[0], s = a[1];
	return o ||= 0, s = (s || 0) * i, ["left", "right"].indexOf(r) >= 0 ? {
		x: s,
		y: o
	} : {
		x: o,
		y: s
	};
}
function An(e) {
	var t = e.state, n = e.options, r = e.name, i = n.offset, a = i === void 0 ? [0, 0] : i, o = mt.reduce(function(e, n) {
		return e[n] = kn(n, t.rects, a), e;
	}, {}), s = o[t.placement], c = s.x, l = s.y;
	t.modifiersData.popperOffsets != null && (t.modifiersData.popperOffsets.x += c, t.modifiersData.popperOffsets.y += l), t.modifiersData[r] = o;
}
var jn = {
	name: "offset",
	enabled: !0,
	phase: "main",
	requires: ["popperOffsets"],
	fn: An
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/popperOffsets.js
function Mn(e) {
	var t = e.state, n = e.name;
	t.modifiersData[n] = yn({
		reference: t.rects.reference,
		element: t.rects.popper,
		strategy: "absolute",
		placement: t.placement
	});
}
var Nn = {
	name: "popperOffsets",
	enabled: !0,
	phase: "read",
	fn: Mn,
	data: {}
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/getAltAxis.js
function Pn(e) {
	return e === "x" ? "y" : "x";
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/preventOverflow.js
function Fn(e) {
	var t = e.state, n = e.options, r = e.name, i = n.mainAxis, a = i === void 0 || i, o = n.altAxis, s = o !== void 0 && o, c = n.boundary, l = n.rootBoundary, u = n.altBoundary, d = n.padding, f = n.tether, p = f === void 0 || f, m = n.tetherOffset, h = m === void 0 ? 0 : m, g = bn(t, {
		boundary: c,
		rootBoundary: l,
		padding: d,
		altBoundary: u
	}), _ = gt(t.placement), v = qt(t.placement), y = !v, b = Lt(_), x = Pn(b), S = t.modifiersData.popperOffsets, C = t.rects.reference, w = t.rects.popper, T = typeof h == "function" ? h(Object.assign({}, t.rects, { placement: t.placement })) : h, E = typeof T == "number" ? {
		mainAxis: T,
		altAxis: T
	} : Object.assign({
		mainAxis: 0,
		altAxis: 0
	}, T), D = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null, O = {
		x: 0,
		y: 0
	};
	if (S) {
		if (a) {
			var k = b === "y" ? "top" : at, A = b === "y" ? rt : it, j = b === "y" ? "height" : "width", M = S[b], N = M + g[k], P = M - g[A], F = p ? -w[j] / 2 : 0, ee = v === "start" ? C[j] : w[j], I = v === "start" ? -w[j] : -C[j], L = t.elements.arrow, R = p && L ? Dt(L) : {
				width: 0,
				height: 0
			}, te = t.modifiersData["arrow#persistent"] ? t.modifiersData["arrow#persistent"].padding : Bt(), ne = te[k], re = te[A], ie = Rt(0, C[j], R[j]), ae = y ? C[j] / 2 - F - ie - ne - E.mainAxis : ee - ie - ne - E.mainAxis, oe = y ? -C[j] / 2 + F + ie + re + E.mainAxis : I + ie + re + E.mainAxis, se = t.elements.arrow && It(t.elements.arrow), ce = se ? b === "y" ? se.clientTop || 0 : se.clientLeft || 0 : 0, le = D?.[b] ?? 0, ue = M + ae - le - ce, de = M + oe - le, fe = Rt(p ? St(N, ue) : N, M, p ? xt(P, de) : P);
			S[b] = fe, O[b] = fe - M;
		}
		if (s) {
			var pe = b === "x" ? "top" : at, me = b === "x" ? rt : it, z = S[x], he = x === "y" ? "height" : "width", ge = z + g[pe], _e = z - g[me], ve = ["top", at].indexOf(_) !== -1, ye = D?.[x] ?? 0, be = ve ? ge : z - C[he] - w[he] - ye + E.altAxis, xe = ve ? z + C[he] + w[he] - ye - E.altAxis : _e, Se = p && ve ? zt(be, z, xe) : Rt(p ? be : ge, z, p ? xe : _e);
			S[x] = Se, O[x] = Se - z;
		}
		t.modifiersData[r] = O;
	}
}
var In = {
	name: "preventOverflow",
	enabled: !0,
	phase: "main",
	fn: Fn,
	requiresIfExists: ["offset"]
};
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getHTMLElementScroll.js
function Ln(e) {
	return {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getNodeScroll.js
function Rn(e) {
	return e === _t(e) || !yt(e) ? sn(e) : Ln(e);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/dom-utils/getCompositeRect.js
function zn(e) {
	var t = e.getBoundingClientRect(), n = Ct(t.width) / e.offsetWidth || 1, r = Ct(t.height) / e.offsetHeight || 1;
	return n !== 1 || r !== 1;
}
function Bn(e, t, n) {
	n === void 0 && (n = !1);
	var r = yt(t), i = yt(t) && zn(t), a = Mt(t), o = Et(e, i, n), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = {
		x: 0,
		y: 0
	};
	return (r || !r && !n) && ((kt(t) !== "body" || dn(a)) && (s = Rn(t)), yt(t) ? (c = Et(t, !0), c.x += t.clientLeft, c.y += t.clientTop) : a && (c.x = cn(a))), {
		x: o.left + s.scrollLeft - c.x,
		y: o.top + s.scrollTop - c.y,
		width: o.width,
		height: o.height
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/orderModifiers.js
function Vn(e) {
	var t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = [];
	e.forEach(function(e) {
		t.set(e.name, e);
	});
	function i(e) {
		n.add(e.name), [].concat(e.requires || [], e.requiresIfExists || []).forEach(function(e) {
			if (!n.has(e)) {
				var r = t.get(e);
				r && i(r);
			}
		}), r.push(e);
	}
	return e.forEach(function(e) {
		n.has(e.name) || i(e);
	}), r;
}
function Hn(e) {
	var t = Vn(e);
	return ht.reduce(function(e, n) {
		return e.concat(t.filter(function(e) {
			return e.phase === n;
		}));
	}, []);
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/debounce.js
function Un(e) {
	var t;
	return function() {
		return t ||= new Promise(function(n) {
			Promise.resolve().then(function() {
				t = void 0, n(e());
			});
		}), t;
	};
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/utils/mergeByName.js
function Wn(e) {
	var t = e.reduce(function(e, t) {
		var n = e[t.name];
		return e[t.name] = n ? Object.assign({}, n, t, {
			options: Object.assign({}, n.options, t.options),
			data: Object.assign({}, n.data, t.data)
		}) : t, e;
	}, {});
	return Object.keys(t).map(function(e) {
		return t[e];
	});
}
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/createPopper.js
var Gn = {
	placement: "bottom",
	modifiers: [],
	strategy: "absolute"
};
function Kn() {
	return ![...arguments].some(function(e) {
		return !(e && typeof e.getBoundingClientRect == "function");
	});
}
function qn(e) {
	e === void 0 && (e = {});
	var t = e, n = t.defaultModifiers, r = n === void 0 ? [] : n, i = t.defaultOptions, a = i === void 0 ? Gn : i;
	return function(e, t, n) {
		n === void 0 && (n = a);
		var i = {
			placement: "bottom",
			orderedModifiers: [],
			options: Object.assign({}, Gn, a),
			modifiersData: {},
			elements: {
				reference: e,
				popper: t
			},
			attributes: {},
			styles: {}
		}, o = [], s = !1, c = {
			state: i,
			setOptions: function(n) {
				var o = typeof n == "function" ? n(i.options) : n;
				u(), i.options = Object.assign({}, a, i.options, o), i.scrollParents = {
					reference: vt(e) ? pn(e) : e.contextElement ? pn(e.contextElement) : [],
					popper: pn(t)
				};
				var s = Hn(Wn([].concat(r, i.options.modifiers)));
				return i.orderedModifiers = s.filter(function(e) {
					return e.enabled;
				}), l(), c.update();
			},
			forceUpdate: function() {
				if (!s) {
					var e = i.elements, t = e.reference, n = e.popper;
					if (Kn(t, n)) {
						i.rects = {
							reference: Bn(t, It(n), i.options.strategy === "fixed"),
							popper: Dt(n)
						}, i.reset = !1, i.placement = i.options.placement, i.orderedModifiers.forEach(function(e) {
							return i.modifiersData[e.name] = Object.assign({}, e.data);
						});
						for (var r = 0; r < i.orderedModifiers.length; r++) if (i.reset === !0) i.reset = !1, r = -1;
						else {
							var a = i.orderedModifiers[r], o = a.fn, l = a.options, u = l === void 0 ? {} : l, d = a.name;
							typeof o == "function" && (i = o({
								state: i,
								options: u,
								name: d,
								instance: c
							}) || i);
						}
					}
				}
			},
			update: Un(function() {
				return new Promise(function(e) {
					c.forceUpdate(), e(i);
				});
			}),
			destroy: function() {
				u(), s = !0;
			}
		};
		if (!Kn(e, t)) return c;
		c.setOptions(n).then(function(e) {
			!s && n.onFirstUpdate && n.onFirstUpdate(e);
		});
		function l() {
			i.orderedModifiers.forEach(function(e) {
				var t = e.name, n = e.options, r = n === void 0 ? {} : n, a = e.effect;
				if (typeof a == "function") {
					var s = a({
						state: i,
						name: t,
						instance: c,
						options: r
					});
					o.push(s || function() {});
				}
			});
		}
		function u() {
			o.forEach(function(e) {
				return e();
			}), o = [];
		}
		return c;
	};
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/popper.js
var Jn = qn({ defaultModifiers: [
	On,
	Nn,
	Qt,
	tn,
	jn,
	wn,
	In,
	Kt
] }), Yn = function(e) {
	return {
		position: e,
		top: "0",
		left: "0",
		opacity: "0",
		pointerEvents: "none"
	};
}, Xn = {
	name: "applyStyles",
	enabled: !1
}, Zn = {
	name: "ariaDescribedBy",
	enabled: !0,
	phase: "afterWrite",
	effect: function(e) {
		var t = e.state;
		return function() {
			var e = t.elements, n = e.reference, r = e.popper;
			if ("removeAttribute" in n) {
				var i = (n.getAttribute("aria-describedby") || "").split(",").filter(function(e) {
					return e.trim() !== r.id;
				});
				i.length ? n.setAttribute("aria-describedby", i.join(",")) : n.removeAttribute("aria-describedby");
			}
		};
	},
	fn: function(e) {
		var t = e.state.elements, n = t.popper, r = t.reference, i = n.getAttribute("role")?.toLowerCase();
		if (n.id && i === "tooltip" && "setAttribute" in r) {
			var a = r.getAttribute("aria-describedby");
			if (a && a.split(",").indexOf(n.id) !== -1) return;
			r.setAttribute("aria-describedby", a ? a + "," + n.id : n.id);
		}
	}
}, Qn = [];
function $n(e, t, n) {
	var r = n === void 0 ? {} : n, i = r.enabled, a = i === void 0 || i, s = r.placement, c = s === void 0 ? "bottom" : s, l = r.strategy, u = l === void 0 ? "absolute" : l, d = r.modifiers, f = d === void 0 ? Qn : d, p = o(r, [
		"enabled",
		"placement",
		"strategy",
		"modifiers"
	]), m = (0, T.useRef)(), h = (0, T.useCallback)(function() {
		var e;
		(e = m.current) == null || e.update();
	}, []), g = (0, T.useCallback)(function() {
		var e;
		(e = m.current) == null || e.forceUpdate();
	}, []), _ = nt((0, T.useState)({
		placement: c,
		update: h,
		forceUpdate: g,
		attributes: {},
		styles: {
			popper: Yn(u),
			arrow: {}
		}
	})), v = _[0], y = _[1], b = (0, T.useMemo)(function() {
		return {
			name: "updateStateModifier",
			enabled: !0,
			phase: "write",
			requires: ["computeStyles"],
			fn: function(e) {
				var t = e.state, n = {}, r = {};
				Object.keys(t.elements).forEach(function(e) {
					n[e] = t.styles[e], r[e] = t.attributes[e];
				}), y({
					state: t,
					styles: n,
					attributes: r,
					update: h,
					forceUpdate: g,
					placement: t.placement
				});
			}
		};
	}, [
		h,
		g,
		y
	]);
	return (0, T.useEffect)(function() {
		m.current && a && m.current.setOptions({
			placement: c,
			strategy: u,
			modifiers: [].concat(f, [b, Xn])
		});
	}, [
		u,
		c,
		b,
		a
	]), (0, T.useEffect)(function() {
		if (a && e != null && t != null) return m.current = Jn(e, t, C({}, p, {
			placement: c,
			strategy: u,
			modifiers: [].concat(f, [Zn, b])
		})), function() {
			m.current != null && (m.current.destroy(), m.current = void 0, y(function(e) {
				return C({}, e, {
					attributes: {},
					styles: { popper: Yn(u) }
				});
			}));
		};
	}, [
		a,
		e,
		t
	]), v;
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/contains.js
function er(e, t) {
	if (e.contains) return e.contains(t);
	if (e.compareDocumentPosition) return e === t || !!(e.compareDocumentPosition(t) & 16);
}
// node_modules/.pnpm/warning@4.0.3/node_modules/warning/warning.js
var tr = /* @__PURE__ */ t(((e, t) => {
	t.exports = function() {};
}));
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/safeFindDOMNode.js
function nr(e) {
	return e && "setState" in e ? le.findDOMNode(e) : e ?? null;
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/ownerDocument.js
var rr = (function(e) {
	return M(nr(e));
}), ir = /* @__PURE__ */ e(tr()), ar = 27, or = function() {};
function sr(e) {
	return e.button === 0;
}
function cr(e) {
	return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
var lr = function(e) {
	return e && ("current" in e ? e.current : e);
};
function ur(e, t, n) {
	var r = n === void 0 ? {} : n, i = r.disabled, a = r.clickTrigger, o = a === void 0 ? "click" : a, s = (0, T.useRef)(!1), c = t || or, l = (0, T.useCallback)(function(t) {
		var n = lr(e);
		(0, ir.default)(!!n, "RootClose captured a close event but does not have a ref to compare it to. useRootClose(), should be passed a ref that resolves to a DOM node"), s.current = !n || cr(t) || !sr(t) || !!er(n, (t.composedPath == null ? void 0 : t.composedPath()[0]) ?? t.target);
	}, [e]), u = Me(function(e) {
		s.current || c(e);
	}), d = Me(function(e) {
		e.keyCode === ar && c(e);
	});
	(0, T.useEffect)(function() {
		if (!(i || e == null)) {
			var t = window.event, n = rr(lr(e)), r = Se(n, o, l, !0), a = Se(n, o, function(e) {
				e === t ? t = void 0 : u(e);
			}), s = Se(n, "keyup", function(e) {
				e === t ? t = void 0 : d(e);
			}), c = [];
			return "ontouchstart" in n.documentElement && (c = [].slice.call(n.body.children).map(function(e) {
				return Se(e, "mousemove", or);
			})), function() {
				r(), a(), s(), c.forEach(function(e) {
					return e();
				});
			};
		}
	}, [
		e,
		i,
		o,
		l,
		u,
		d
	]);
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/mergeOptionsWithPopperConfig.js
function dr(e) {
	var t = {};
	return Array.isArray(e) ? (e?.forEach(function(e) {
		t[e.name] = e;
	}), t) : e || t;
}
function fr(e) {
	return e === void 0 && (e = {}), Array.isArray(e) ? e : Object.keys(e).map(function(t) {
		return e[t].name = t, e[t];
	});
}
function pr(e) {
	var t = e.enabled, n = e.enableEvents, r = e.placement, i = e.flip, a = e.offset, o = e.fixed, s = e.containerPadding, c = e.arrowElement, l = e.popperConfig, u = l === void 0 ? {} : l, d = dr(u.modifiers);
	return C({}, u, {
		placement: r,
		enabled: t,
		strategy: o ? "fixed" : u.strategy,
		modifiers: fr(C({}, d, {
			eventListeners: { enabled: n },
			preventOverflow: C({}, d.preventOverflow, { options: s ? C({ padding: s }, d.preventOverflow?.options) : d.preventOverflow?.options }),
			offset: { options: C({ offset: a }, d.offset?.options) },
			arrow: C({}, d.arrow, {
				enabled: !!c,
				options: C({}, d.arrow?.options, { element: c })
			}),
			flip: C({ enabled: !!i }, d.flip)
		}))
	});
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useMergedRefs.js
var mr = (e) => !e || typeof e == "function" ? e : (t) => {
	e.current = t;
};
function hr(e, t) {
	let n = mr(e), r = mr(t);
	return (e) => {
		n && n(e), r && r(e);
	};
}
function gr(e, t) {
	return (0, T.useMemo)(() => hr(e, t), [e, t]);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/hasClass.js
function _r(e, t) {
	return e.classList ? !!t && e.classList.contains(t) : (" " + (e.className.baseVal || e.className) + " ").indexOf(" " + t + " ") !== -1;
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/usePopperMarginModifiers.js
function vr(e) {
	var t = window.getComputedStyle(e);
	return {
		top: parseFloat(t.marginTop) || 0,
		right: parseFloat(t.marginRight) || 0,
		bottom: parseFloat(t.marginBottom) || 0,
		left: parseFloat(t.marginLeft) || 0
	};
}
function yr() {
	var e = (0, T.useRef)(null), t = (0, T.useRef)(null), n = (0, T.useRef)(null), r = w(void 0, "popover"), i = w(void 0, "dropdown-menu");
	return [(0, T.useCallback)(function(n) {
		n && (_r(n, r) || _r(n, i)) && (t.current = vr(n), n.style.margin = "0", e.current = n);
	}, [r, i]), [
		(0, T.useMemo)(function() {
			return {
				name: "offset",
				options: { offset: function(e) {
					var n = e.placement;
					if (!t.current) return [0, 0];
					var r = t.current, i = r.top, a = r.left, o = r.bottom, s = r.right;
					switch (n.split("-")[0]) {
						case "top": return [0, o];
						case "left": return [0, s];
						case "bottom": return [0, i];
						case "right": return [0, a];
						default: return [0, 0];
					}
				} }
			};
		}, [t]),
		(0, T.useMemo)(function() {
			return {
				name: "arrow",
				options: { padding: function() {
					if (!n.current) return 0;
					var e = n.current, t = e.top, r = e.right, i = t || r;
					return {
						top: i,
						left: i,
						right: i,
						bottom: i
					};
				} }
			};
		}, [n]),
		(0, T.useMemo)(function() {
			return {
				name: "popoverArrowMargins",
				enabled: !0,
				phase: "main",
				fn: function() {},
				requiresIfExists: ["arrow"],
				effect: function(t) {
					var i = t.state;
					if (e.current && i.elements.arrow && _r(e.current, r)) {
						if (i.modifiersData["arrow#persistent"]) {
							var a = vr(i.elements.arrow), o = a.top, s = a.right, c = o || s;
							i.modifiersData["arrow#persistent"].padding = {
								top: c,
								left: c,
								right: c,
								bottom: c
							};
						} else n.current = vr(i.elements.arrow);
						return i.elements.arrow.style.margin = "0", function() {
							i.elements.arrow && (i.elements.arrow.style.margin = "");
						};
					}
				}
			};
		}, [r])
	]];
}
// node_modules/.pnpm/prop-types-extra@1.1.1_react@18.3.1/node_modules/prop-types-extra/lib/isRequiredForA11y.js
var br = /* @__PURE__ */ t(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = n;
	function n(e) {
		return function(t, n, r, i, a) {
			var o = r || "<<anonymous>>", s = a || n;
			if (t[n] == null) return /* @__PURE__ */ Error("The " + i + " `" + s + "` is required to make " + ("`" + o + "` accessible for users of assistive ") + "technologies such as screen readers.");
			var c = [...arguments].slice(5);
			return e.apply(void 0, [
				t,
				n,
				r,
				i,
				a
			].concat(c));
		};
	}
	t.exports = e.default;
})), xr = /* @__PURE__ */ t(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = n;
	function n(e) {
		function t(t, n, r, i, a, o) {
			var s = i || "<<anonymous>>", c = o || r;
			if (n[r] == null) return t ? /* @__PURE__ */ Error("Required " + a + " `" + c + "` was not specified " + ("in `" + s + "`.")) : null;
			var l = [...arguments].slice(6);
			return e.apply(void 0, [
				n,
				r,
				s,
				a,
				c
			].concat(l));
		}
		var n = t.bind(null, !1);
		return n.isRequired = t.bind(null, !0), n;
	}
	t.exports = e.default;
})), Sr = /* @__PURE__ */ t(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = i;
	var n = r(xr());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i() {
		var e = [...arguments];
		function t() {
			var t = [...arguments], n = null;
			return e.forEach(function(e) {
				if (n == null) {
					var r = e.apply(void 0, t);
					r != null && (n = r);
				}
			}), n;
		}
		return (0, n.default)(t);
	}
	t.exports = e.default;
})), B = /* @__PURE__ */ e(ae()), Cr = [
	"as",
	"className",
	"type",
	"tooltip"
], wr = {
	type: B.default.string,
	tooltip: B.default.bool,
	as: B.default.elementType
}, Tr = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "div" : n, i = e.className, a = e.type, s = a === void 0 ? "valid" : a, c = e.tooltip, l = c !== void 0 && c, u = o(e, Cr);
	return /*#__PURE__*/ T.createElement(r, C({}, u, {
		ref: t,
		className: (0, E.default)(i, s + "-" + (l ? "tooltip" : "feedback"))
	}));
});
Tr.displayName = "Feedback", Tr.propTypes = wr;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormContext.js
var Er = /*#__PURE__*/ T.createContext({ controlId: void 0 }), Dr = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"type",
	"isValid",
	"isInvalid",
	"isStatic",
	"as"
], Or = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.className, s = e.type, c = s === void 0 ? "checkbox" : s, l = e.isValid, u = l !== void 0 && l, d = e.isInvalid, f = d !== void 0 && d, p = e.isStatic, m = e.as, h = m === void 0 ? "input" : m, g = o(e, Dr), _ = (0, T.useContext)(Er), v = _.controlId, y = _.custom ? [i, "custom-control-input"] : [r, "form-check-input"], b = y[0], x = y[1];
	return r = w(b, x), /*#__PURE__*/ T.createElement(h, C({}, g, {
		ref: t,
		type: c,
		id: n || v,
		className: (0, E.default)(a, r, u && "is-valid", f && "is-invalid", p && "position-static")
	}));
});
Or.displayName = "FormCheckInput";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormCheckLabel.js
var kr = [
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"htmlFor"
], Ar = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.className, a = e.htmlFor, s = o(e, kr), c = (0, T.useContext)(Er), l = c.controlId, u = c.custom ? [r, "custom-control-label"] : [n, "form-check-label"], d = u[0], f = u[1];
	return n = w(d, f), /*#__PURE__*/ T.createElement("label", C({}, s, {
		ref: t,
		htmlFor: a || l,
		className: (0, E.default)(i, n)
	}));
});
Ar.displayName = "FormCheckLabel", Sr();
var jr = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"inline",
	"disabled",
	"isValid",
	"isInvalid",
	"feedbackTooltip",
	"feedback",
	"className",
	"style",
	"title",
	"type",
	"label",
	"children",
	"custom",
	"as"
], Mr = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.inline, s = a !== void 0 && a, c = e.disabled, l = c !== void 0 && c, u = e.isValid, d = u !== void 0 && u, f = e.isInvalid, p = f !== void 0 && f, m = e.feedbackTooltip, h = m !== void 0 && m, g = e.feedback, _ = e.className, v = e.style, y = e.title, b = y === void 0 ? "" : y, x = e.type, S = x === void 0 ? "checkbox" : x, D = e.label, O = e.children, k = e.custom, A = e.as, j = A === void 0 ? "input" : A, M = o(e, jr), N = S === "switch" || k, P = N ? [i, "custom-control"] : [r, "form-check"], F = P[0], ee = P[1];
	r = w(F, ee);
	var I = (0, T.useContext)(Er).controlId, L = (0, T.useMemo)(function() {
		return {
			controlId: n || I,
			custom: N
		};
	}, [
		I,
		N,
		n
	]), R = N || D != null && D !== !1 && !O, te = /*#__PURE__*/ T.createElement(Or, C({}, M, {
		type: S === "switch" ? "checkbox" : S,
		ref: t,
		isValid: d,
		isInvalid: p,
		isStatic: !R,
		disabled: l,
		as: j
	}));
	return /*#__PURE__*/ T.createElement(Er.Provider, { value: L }, /*#__PURE__*/ T.createElement("div", {
		style: v,
		className: (0, E.default)(_, r, N && "custom-" + S, s && r + "-inline")
	}, O || /*#__PURE__*/ T.createElement(T.Fragment, null, te, R && /*#__PURE__*/ T.createElement(Ar, { title: b }, D), (d || p) && /*#__PURE__*/ T.createElement(Tr, {
		type: d ? "valid" : "invalid",
		tooltip: h
	}, g))));
});
Mr.displayName = "FormCheck", Mr.Input = Or, Mr.Label = Ar;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFileInput.js
var Nr = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"isValid",
	"isInvalid",
	"lang",
	"as"
], Pr = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.className, s = e.isValid, c = e.isInvalid, l = e.lang, u = e.as, d = u === void 0 ? "input" : u, f = o(e, Nr), p = (0, T.useContext)(Er), m = p.controlId, h = p.custom, g = "file", _ = h ? [i, "custom-file-input"] : [r, "form-control-file"], v = _[0], y = _[1];
	return r = w(v, y), /*#__PURE__*/ T.createElement(d, C({}, f, {
		ref: t,
		id: n || m,
		type: g,
		lang: l,
		className: (0, E.default)(a, r, s && "is-valid", c && "is-invalid")
	}));
});
Pr.displayName = "FormFileInput";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFileLabel.js
var Fr = [
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"htmlFor"
], Ir = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.className, a = e.htmlFor, s = o(e, Fr), c = (0, T.useContext)(Er), l = c.controlId, u = c.custom ? [r, "custom-file-label"] : [n, "form-file-label"], d = u[0], f = u[1];
	return n = w(d, f), /*#__PURE__*/ T.createElement("label", C({}, s, {
		ref: t,
		htmlFor: a || l,
		className: (0, E.default)(i, n),
		"data-browse": s["data-browse"]
	}));
});
Ir.displayName = "FormFileLabel";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFile.js
var Lr = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"disabled",
	"isValid",
	"isInvalid",
	"feedbackTooltip",
	"feedback",
	"className",
	"style",
	"label",
	"children",
	"custom",
	"lang",
	"data-browse",
	"as",
	"inputAs"
], Rr = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.disabled, s = a !== void 0 && a, c = e.isValid, l = c !== void 0 && c, u = e.isInvalid, d = u !== void 0 && u, f = e.feedbackTooltip, p = f !== void 0 && f, m = e.feedback, h = e.className, g = e.style, _ = e.label, v = e.children, y = e.custom, b = e.lang, x = e["data-browse"], S = e.as, D = S === void 0 ? "div" : S, O = e.inputAs, k = O === void 0 ? "input" : O, A = o(e, Lr), j = y ? [i, "custom"] : [r, "form-file"], M = j[0], N = j[1];
	r = w(M, N);
	var P = "file", F = (0, T.useContext)(Er).controlId, ee = (0, T.useMemo)(function() {
		return {
			controlId: n || F,
			custom: y
		};
	}, [
		F,
		y,
		n
	]), I = _ != null && _ !== !1 && !v, L = /*#__PURE__*/ T.createElement(Pr, C({}, A, {
		ref: t,
		isValid: l,
		isInvalid: d,
		disabled: s,
		as: k,
		lang: b
	}));
	return /*#__PURE__*/ T.createElement(Er.Provider, { value: ee }, /*#__PURE__*/ T.createElement(D, {
		style: g,
		className: (0, E.default)(h, r, y && "custom-" + P)
	}, v || /*#__PURE__*/ T.createElement(T.Fragment, null, y ? /*#__PURE__*/ T.createElement(T.Fragment, null, L, I && /*#__PURE__*/ T.createElement(Ir, { "data-browse": x }, _)) : /*#__PURE__*/ T.createElement(T.Fragment, null, I && /*#__PURE__*/ T.createElement(Ir, null, _), L), (l || d) && /*#__PURE__*/ T.createElement(Tr, {
		type: l ? "valid" : "invalid",
		tooltip: p
	}, m))));
});
Rr.displayName = "FormFile", Rr.Input = Pr, Rr.Label = Ir;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormControl.js
var zr = [
	"bsPrefix",
	"bsCustomPrefix",
	"type",
	"size",
	"htmlSize",
	"id",
	"className",
	"isValid",
	"isInvalid",
	"plaintext",
	"readOnly",
	"custom",
	"as"
], Br = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.type, a = e.size, s = e.htmlSize, c = e.id, l = e.className, u = e.isValid, d = u !== void 0 && u, f = e.isInvalid, p = f !== void 0 && f, m = e.plaintext, h = e.readOnly, g = e.custom, _ = e.as, v = _ === void 0 ? "input" : _, y = o(e, zr), b = (0, T.useContext)(Er).controlId, x = g ? [r, "custom"] : [n, "form-control"], S = x[0], D = x[1];
	n = w(S, D);
	var O;
	if (m) {
		var k;
		O = (k = {}, k[n + "-plaintext"] = !0, k);
	} else if (i === "file") {
		var A;
		O = (A = {}, A[n + "-file"] = !0, A);
	} else if (i === "range") {
		var j;
		O = (j = {}, j[n + "-range"] = !0, j);
	} else if (v === "select" && g) {
		var M;
		O = (M = {}, M[n + "-select"] = !0, M[n + "-select-" + a] = a, M);
	} else {
		var N;
		O = (N = {}, N[n] = !0, N[n + "-" + a] = a, N);
	}
	return /*#__PURE__*/ T.createElement(v, C({}, y, {
		type: i,
		size: s,
		ref: t,
		readOnly: h,
		id: c || b,
		className: (0, E.default)(l, O, d && "is-valid", p && "is-invalid")
	}));
});
Br.displayName = "FormControl";
var Vr = Object.assign(Br, { Feedback: Tr }), Hr = [
	"bsPrefix",
	"className",
	"children",
	"controlId",
	"as"
], Ur = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.children, a = e.controlId, s = e.as, c = s === void 0 ? "div" : s, l = o(e, Hr);
	n = w(n, "form-group");
	var u = (0, T.useMemo)(function() {
		return { controlId: a };
	}, [a]);
	return /*#__PURE__*/ T.createElement(Er.Provider, { value: u }, /*#__PURE__*/ T.createElement(c, C({}, l, {
		ref: t,
		className: (0, E.default)(r, n)
	}), i));
});
Ur.displayName = "FormGroup";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormLabel.js
var Wr = [
	"as",
	"bsPrefix",
	"column",
	"srOnly",
	"className",
	"htmlFor"
], Gr = {
	column: !1,
	srOnly: !1
}, Kr = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "label" : n, a = e.bsPrefix, s = e.column, c = e.srOnly, l = e.className, u = e.htmlFor, d = o(e, Wr), f = (0, T.useContext)(Er).controlId;
	a = w(a, "form-label");
	var p = "col-form-label";
	typeof s == "string" && (p = p + " " + p + "-" + s);
	var m = (0, E.default)(l, a, c && "sr-only", s && p);
	return u ||= f, s ? /*#__PURE__*/ T.createElement(i, C({
		ref: t,
		as: "label",
		className: m,
		htmlFor: u
	}, d)) : /*#__PURE__*/ T.createElement(r, C({
		ref: t,
		className: m,
		htmlFor: u
	}, d));
});
Kr.displayName = "FormLabel", Kr.defaultProps = Gr;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormText.js
var qr = [
	"bsPrefix",
	"className",
	"as",
	"muted"
], Jr = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.as, a = i === void 0 ? "small" : i, s = e.muted, c = o(e, qr);
	return n = w(n, "form-text"), /*#__PURE__*/ T.createElement(a, C({}, c, {
		ref: t,
		className: (0, E.default)(r, n, s && "text-muted")
	}));
});
Jr.displayName = "FormText";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Switch.js
var Yr = /*#__PURE__*/ T.forwardRef(function(e, t) {
	return /*#__PURE__*/ T.createElement(Mr, C({}, e, {
		ref: t,
		type: "switch"
	}));
});
Yr.displayName = "Switch", Yr.Input = Mr.Input, Yr.Label = Mr.Label;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Form.js
var Xr = [
	"bsPrefix",
	"inline",
	"className",
	"validated",
	"as"
], Zr = He("form-row"), Qr = { inline: !1 }, $r = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.inline, i = e.className, a = e.validated, s = e.as, c = s === void 0 ? "form" : s, l = o(e, Xr);
	return n = w(n, "form"), /*#__PURE__*/ T.createElement(c, C({}, l, {
		ref: t,
		className: (0, E.default)(i, a && "was-validated", r && n + "-inline")
	}));
});
$r.displayName = "Form", $r.defaultProps = Qr, $r.Row = Zr, $r.Group = Ur, $r.Control = Vr, $r.Check = Mr, $r.File = Rr, $r.Switch = Yr, $r.Label = Kr, $r.Text = Jr;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/InputGroup.js
var ei = [
	"bsPrefix",
	"size",
	"hasValidation",
	"className",
	"as"
], ti = He("input-group-append"), ni = He("input-group-prepend"), ri = He("input-group-text", { Component: "span" }), ii = function(e) {
	return /*#__PURE__*/ T.createElement(ri, null, /*#__PURE__*/ T.createElement("input", C({ type: "checkbox" }, e)));
}, ai = function(e) {
	return /*#__PURE__*/ T.createElement(ri, null, /*#__PURE__*/ T.createElement("input", C({ type: "radio" }, e)));
}, oi = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.size, i = e.hasValidation, a = e.className, s = e.as, c = s === void 0 ? "div" : s, l = o(e, ei);
	return n = w(n, "input-group"), /*#__PURE__*/ T.createElement(c, C({ ref: t }, l, { className: (0, E.default)(a, n, r && n + "-" + r, i && "has-validation") }));
});
oi.displayName = "InputGroup", oi.Text = ri, oi.Radio = ai, oi.Checkbox = ii, oi.Append = ti, oi.Prepend = ni;
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/useWaitForDOMRef.js
var si = function(e) {
	var t;
	return typeof document > "u" ? null : e == null ? M().body : (typeof e == "function" && (e = e()), e && "current" in e && (e = e.current), (t = e) != null && t.nodeType && e || null);
};
function ci(e, t) {
	var n = (0, T.useState)(function() {
		return si(e);
	}), r = n[0], i = n[1];
	if (!r) {
		var a = si(e);
		a && i(a);
	}
	return (0, T.useEffect)(function() {
		t && r && t(r);
	}, [t, r]), (0, T.useEffect)(function() {
		var t = si(e);
		t !== r && i(t);
	}, [e, r]), r;
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/Overlay.js
var li = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.flip, r = e.offset, i = e.placement, a = e.containerPadding, s = a === void 0 ? 5 : a, c = e.popperConfig, l = c === void 0 ? {} : c, u = e.transition, d = tt(), f = d[0], p = d[1], m = tt(), h = m[0], g = m[1], _ = gr(p, t), v = ci(e.container), y = ci(e.target), b = (0, T.useState)(!e.show), x = b[0], S = b[1], w = $n(y, f, pr({
		placement: i,
		enableEvents: !!e.show,
		containerPadding: s || 5,
		flip: n,
		offset: r,
		arrowElement: h,
		popperConfig: l
	})), E = w.styles, D = w.attributes, O = o(w, ["styles", "attributes"]);
	e.show ? x && S(!1) : !e.transition && !x && S(!0);
	var k = function() {
		S(!0), e.onExited && e.onExited.apply(e, arguments);
	}, A = e.show || u && !x;
	if (ur(f, e.onHide, {
		disabled: !e.rootClose || e.rootCloseDisabled,
		clickTrigger: e.rootCloseEvent
	}), !A) return null;
	var j = e.children(C({}, O, {
		show: !!e.show,
		props: C({}, D.popper, {
			style: E.popper,
			ref: _
		}),
		arrowProps: C({}, D.arrow, {
			style: E.arrow,
			ref: g
		})
	}));
	if (u) {
		var M = e.onExit, N = e.onExiting, P = e.onEnter, F = e.onEntering, ee = e.onEntered;
		j = /*#__PURE__*/ T.createElement(u, {
			in: e.show,
			appear: !0,
			onExit: M,
			onExiting: N,
			onExited: k,
			onEnter: P,
			onEntering: F,
			onEntered: ee
		}, j);
	}
	return v ? /*#__PURE__*/ le.createPortal(j, v) : null;
});
li.displayName = "Overlay", li.propTypes = {
	show: B.default.bool,
	placement: B.default.oneOf(mt),
	target: B.default.any,
	container: B.default.any,
	flip: B.default.bool,
	children: B.default.func.isRequired,
	containerPadding: B.default.number,
	popperConfig: B.default.object,
	rootClose: B.default.bool,
	rootCloseEvent: B.default.oneOf(["click", "mousedown"]),
	rootCloseDisabled: B.default.bool,
	onHide: function(e) {
		var t = [...arguments].slice(1);
		if (e.rootClose) {
			var n;
			return (n = B.default.func).isRequired.apply(n, [e].concat(t));
		}
		return B.default.func.apply(B.default, [e].concat(t));
	},
	transition: B.default.elementType,
	onEnter: B.default.func,
	onEntering: B.default.func,
	onEntered: B.default.func,
	onExit: B.default.func,
	onExiting: B.default.func,
	onExited: B.default.func
};
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Overlay.js
var ui = [
	"children",
	"transition",
	"popperConfig"
], di = [
	"props",
	"arrowProps",
	"show",
	"update",
	"forceUpdate",
	"placement",
	"state"
], fi = {
	transition: Le,
	rootClose: !1,
	show: !1,
	placement: "top"
};
function pi(e, t) {
	var n = e.ref, r = t.ref;
	e.ref = n.__wrapped ||= function(e) {
		return n(nr(e));
	}, t.ref = r.__wrapped ||= function(e) {
		return r(nr(e));
	};
}
function mi(e) {
	var t = e.children, n = e.transition, r = e.popperConfig, i = r === void 0 ? {} : r, a = o(e, ui), s = (0, T.useRef)({}), c = yr(), l = c[0], u = c[1], d = n === !0 ? Le : n || null;
	return /*#__PURE__*/ T.createElement(li, C({}, a, {
		ref: l,
		popperConfig: C({}, i, { modifiers: u.concat(i.modifiers || []) }),
		transition: d
	}), function(e) {
		var r = e.props, i = e.arrowProps, a = e.show, c = e.update;
		e.forceUpdate;
		var l = e.placement, u = e.state, d = o(e, di);
		pi(r, i);
		var f = Object.assign(s.current, {
			state: u,
			scheduleUpdate: c,
			placement: l,
			outOfBoundaries: u?.modifiersData.hide?.isReferenceHidden || !1
		});
		return typeof t == "function" ? t(C({}, d, r, {
			placement: l,
			show: a
		}, !n && a && { className: "show" }, {
			popper: f,
			arrowProps: i
		})) : /*#__PURE__*/ T.cloneElement(t, C({}, d, r, {
			placement: l,
			arrowProps: i,
			popper: f,
			className: (0, E.default)(t.props.className, !n && a && "show"),
			style: C({}, t.props.style, r.style)
		}));
	});
}
mi.defaultProps = fi;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/OverlayTrigger.js
var hi = [
	"trigger",
	"overlay",
	"children",
	"popperConfig",
	"show",
	"defaultShow",
	"onToggle",
	"delay",
	"placement",
	"flip"
], gi = /*#__PURE__*/ function(e) {
	j(t, e);
	function t() {
		return e.apply(this, arguments) || this;
	}
	var n = t.prototype;
	return n.render = function() {
		return this.props.children;
	}, t;
}(T.Component);
function _i(e) {
	return e && typeof e == "object" ? e : {
		show: e,
		hide: e
	};
}
function vi(e, t, n) {
	var r = t[0], i = r.currentTarget, a = r.relatedTarget || r.nativeEvent[n];
	a && a === i || er(i, a) || e.apply(void 0, t);
}
var yi = {
	defaultShow: !1,
	trigger: ["hover", "focus"]
};
function bi(e) {
	var t = e.trigger, n = e.overlay, r = e.children, i = e.popperConfig, a = i === void 0 ? {} : i, s = e.show, c = e.defaultShow, l = c !== void 0 && c, u = e.onToggle, d = e.delay, f = e.placement, p = e.flip, m = p === void 0 ? f && f.indexOf("auto") !== -1 : p, h = o(e, hi), g = (0, T.useRef)(null), _ = et(), v = (0, T.useRef)(""), y = k(s, l, u), b = y[0], x = y[1], S = _i(d), w = typeof r == "function" ? {} : T.Children.only(r).props, E = w.onFocus, D = w.onBlur, O = w.onClick, A = (0, T.useCallback)(function() {
		return nr(g.current);
	}, []), j = (0, T.useCallback)(function() {
		_.clear(), v.current = "show", S.show ? _.set(function() {
			v.current === "show" && x(!0);
		}, S.show) : x(!0);
	}, [
		S.show,
		x,
		_
	]), M = (0, T.useCallback)(function() {
		_.clear(), v.current = "hide", S.hide ? _.set(function() {
			v.current === "hide" && x(!1);
		}, S.hide) : x(!1);
	}, [
		S.hide,
		x,
		_
	]), N = (0, T.useCallback)(function() {
		j();
		var e = [...arguments];
		E?.apply(void 0, e);
	}, [j, E]), P = (0, T.useCallback)(function() {
		M();
		var e = [...arguments];
		D?.apply(void 0, e);
	}, [M, D]), F = (0, T.useCallback)(function() {
		x(!b), O && O.apply(void 0, arguments);
	}, [
		O,
		x,
		b
	]), ee = (0, T.useCallback)(function() {
		vi(j, [...arguments], "fromElement");
	}, [j]), I = (0, T.useCallback)(function() {
		vi(M, [...arguments], "toElement");
	}, [M]), L = t == null ? [] : [].concat(t), R = {};
	return L.indexOf("click") !== -1 && (R.onClick = F), L.indexOf("focus") !== -1 && (R.onFocus = N, R.onBlur = P), L.indexOf("hover") !== -1 && (R.onMouseOver = ee, R.onMouseOut = I), /*#__PURE__*/ T.createElement(T.Fragment, null, typeof r == "function" ? r(C({}, R, { ref: g })) : /*#__PURE__*/ T.createElement(gi, { ref: g }, /*#__PURE__*/ (0, T.cloneElement)(r, R)), /*#__PURE__*/ T.createElement(mi, C({}, h, {
		show: b,
		onHide: M,
		flip: m,
		placement: f,
		popperConfig: a,
		target: A
	}), n));
}
bi.defaultProps = yi;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Spinner.js
var xi = [
	"bsPrefix",
	"variant",
	"animation",
	"size",
	"children",
	"as",
	"className"
], Si = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.variant, i = e.animation, a = e.size, s = e.children, c = e.as, l = c === void 0 ? "div" : c, u = e.className, d = o(e, xi);
	n = w(n, "spinner");
	var f = n + "-" + i;
	return /*#__PURE__*/ T.createElement(l, C({ ref: t }, d, { className: (0, E.default)(u, f, a && f + "-" + a, r && "text-" + r) }), s);
});
Si.displayName = "Spinner", br();
var Ci = [
	"bsPrefix",
	"placement",
	"className",
	"style",
	"children",
	"arrowProps",
	"popper",
	"show"
], wi = { placement: "right" }, Ti = /*#__PURE__*/ T.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.placement, i = e.className, a = e.style, s = e.children, c = e.arrowProps;
	e.popper, e.show;
	var l = o(e, Ci);
	n = w(n, "tooltip");
	var u = (r?.split("-") || [])[0];
	return /*#__PURE__*/ T.createElement("div", C({
		ref: t,
		style: a,
		role: "tooltip",
		"x-placement": u,
		className: (0, E.default)(i, n, "bs-tooltip-" + u)
	}, l), /*#__PURE__*/ T.createElement("div", C({ className: "arrow" }, c)), /*#__PURE__*/ T.createElement("div", { className: n + "-inner" }, s));
});
Ti.defaultProps = wi, Ti.displayName = "Tooltip";
// node_modules/.pnpm/react-intl@6.8.9_react@18.3.1_typescript@5.9.3/node_modules/react-intl/lib/src/components/useIntl.js
function Ei() {
	var e = T.useContext(p);
	return c(e), e;
}
// node_modules/.pnpm/react-intl@6.8.9_react@18.3.1_typescript@5.9.3/node_modules/react-intl/lib/src/components/createFormattedComponent.js
var Di;
(function(e) {
	e.formatDate = "FormattedDate", e.formatTime = "FormattedTime", e.formatNumber = "FormattedNumber", e.formatList = "FormattedList", e.formatDisplayName = "FormattedDisplayName";
})(Di ||= {});
var Oi;
(function(e) {
	e.formatDate = "FormattedDateParts", e.formatTime = "FormattedTimeParts", e.formatNumber = "FormattedNumberParts", e.formatList = "FormattedListParts";
})(Oi ||= {});
function ki(e) {
	var t = function(t) {
		var n = Ei(), r = t.value, i = t.children, a = _(t, ["value", "children"]), o = typeof r == "string" ? new Date(r || 0) : r;
		return i(e === "formatDate" ? n.formatDateToParts(o, a) : n.formatTimeToParts(o, a));
	};
	return t.displayName = Oi[e], t;
}
function Ai(e) {
	var t = function(t) {
		var n = Ei(), r = t.value, i = t.children, a = _(t, ["value", "children"]), o = n[e](r, a);
		if (typeof i == "function") return i(o);
		var s = n.textComponent || T.Fragment;
		return T.createElement(s, null, o);
	};
	return t.displayName = Di[e], t;
}
// node_modules/.pnpm/react-intl@6.8.9_react@18.3.1_typescript@5.9.3/node_modules/react-intl/lib/index.js
function ji(e) {
	return e;
}
Ai("formatDate"), Ai("formatTime"), Ai("formatNumber"), Ai("formatList"), Ai("formatDisplayName"), ki("formatDate"), ki("formatTime");
// node_modules/.pnpm/css-mediaquery@0.1.2/node_modules/css-mediaquery/index.js
var Mi = /* @__PURE__ */ t(((e) => {
	e.match = o, e.parse = s;
	var t = /(?:(only|not)?\s*([^\s\(\)]+)(?:\s*and)?\s*)?(.+)?/i, n = /\(\s*([^\s\:\)]+)\s*(?:\:\s*([^\s\)]+))?\s*\)/, r = /^(?:(min|max)-)?(.+)/, i = /(em|rem|px|cm|mm|in|pt|pc)?$/, a = /(dpi|dpcm|dppx)?$/;
	function o(e, t) {
		return s(e).some(function(e) {
			var n = e.inverse, r = e.type === "all" || t.type === e.type;
			if (r && n || !(r || n)) return !1;
			var i = e.expressions.every(function(e) {
				var n = e.feature, r = e.modifier, i = e.value, a = t[n];
				if (!a) return !1;
				switch (n) {
					case "orientation":
					case "scan": return a.toLowerCase() === i.toLowerCase();
					case "width":
					case "height":
					case "device-width":
					case "device-height":
						i = u(i), a = u(a);
						break;
					case "resolution":
						i = l(i), a = l(a);
						break;
					case "aspect-ratio":
					case "device-aspect-ratio":
					case "device-pixel-ratio":
						i = c(i), a = c(a);
						break;
					case "grid":
					case "color":
					case "color-index":
					case "monochrome": i = parseInt(i, 10) || 1, a = parseInt(a, 10) || 0;
				}
				switch (r) {
					case "min": return a >= i;
					case "max": return a <= i;
					default: return a === i;
				}
			});
			return i && !n || !i && n;
		});
	}
	function s(e) {
		return e.split(",").map(function(e) {
			e = e.trim();
			var i = e.match(t), a = i[1], o = i[2], s = i[3] || "", c = {};
			return c.inverse = !!a && a.toLowerCase() === "not", c.type = o ? o.toLowerCase() : "all", s = s.match(/\([^\)]+\)/g) || [], c.expressions = s.map(function(e) {
				var t = e.match(n), i = t[1].toLowerCase().match(r);
				return {
					modifier: i[1],
					feature: i[2],
					value: t[2]
				};
			}), c;
		});
	}
	function c(e) {
		var t = Number(e), n;
		return t ||= (n = e.match(/^(\d+)\s*\/\s*(\d+)$/), n[1] / n[2]), t;
	}
	function l(e) {
		var t = parseFloat(e);
		switch (String(e).match(a)[1]) {
			case "dpcm": return t / 2.54;
			case "dppx": return t * 96;
			default: return t;
		}
	}
	function u(e) {
		var t = parseFloat(e);
		switch (String(e).match(i)[1]) {
			case "em": return t * 16;
			case "rem": return t * 16;
			case "cm": return t * 96 / 2.54;
			case "mm": return t * 96 / 2.54 / 10;
			case "in": return t * 96;
			case "pt": return t * 72;
			case "pc": return t * 72 / 12;
			default: return t;
		}
	}
})), Ni = /* @__PURE__ */ t(((e, t) => {
	var n = Mi().match, r = typeof window < "u" ? window.matchMedia : null;
	function i(e, t, i) {
		var a = this, o;
		r && !i && (o = r.call(window, e)), o ? (this.matches = o.matches, this.media = o.media, o.addListener(l)) : (this.matches = n(e, t), this.media = e), this.addListener = s, this.removeListener = c, this.dispose = u;
		function s(e) {
			o && o.addListener(e);
		}
		function c(e) {
			o && o.removeListener(e);
		}
		function l(e) {
			a.matches = e.matches, a.media = e.media;
		}
		function u() {
			o && o.removeListener(l);
		}
	}
	function a(e, t, n) {
		return new i(e, t, n);
	}
	t.exports = a;
})), Pi = /[A-Z]/g, Fi = /^ms-/, Ii = {};
function Li(e) {
	return "-" + e.toLowerCase();
}
function Ri(e) {
	if (Ii.hasOwnProperty(e)) return Ii[e];
	var t = e.replace(Pi, Li);
	return Ii[e] = Fi.test(t) ? "-" + t : t;
}
// node_modules/.pnpm/shallow-equal@3.1.0/node_modules/shallow-equal/dist/index.modern.mjs
function zi(e, t) {
	if (e === t) return !0;
	if (!e || !t) return !1;
	let n = Object.keys(e), r = Object.keys(t), i = n.length;
	if (r.length !== i) return !1;
	for (let r = 0; r < i; r++) {
		let i = n[r];
		if (e[i] !== t[i] || !Object.prototype.hasOwnProperty.call(t, i)) return !1;
	}
	return !0;
}
// node_modules/.pnpm/react-responsive@10.0.1_react@18.3.1/node_modules/react-responsive/dist/esm/index.js
var Bi = /* @__PURE__ */ e(Ni()), V = B.default.oneOfType([B.default.string, B.default.number]), Vi = {
	all: B.default.bool,
	grid: B.default.bool,
	aural: B.default.bool,
	braille: B.default.bool,
	handheld: B.default.bool,
	print: B.default.bool,
	projection: B.default.bool,
	screen: B.default.bool,
	tty: B.default.bool,
	tv: B.default.bool,
	embossed: B.default.bool
}, Hi = {
	orientation: B.default.oneOf(["portrait", "landscape"]),
	scan: B.default.oneOf(["progressive", "interlace"]),
	aspectRatio: B.default.string,
	deviceAspectRatio: B.default.string,
	height: V,
	deviceHeight: V,
	width: V,
	deviceWidth: V,
	color: B.default.bool,
	colorIndex: B.default.bool,
	monochrome: B.default.bool,
	resolution: V,
	type: Object.keys(Vi)
}, { type: Ui, ...Wi } = Hi, Gi = {
	minAspectRatio: B.default.string,
	maxAspectRatio: B.default.string,
	minDeviceAspectRatio: B.default.string,
	maxDeviceAspectRatio: B.default.string,
	minHeight: V,
	maxHeight: V,
	minDeviceHeight: V,
	maxDeviceHeight: V,
	minWidth: V,
	maxWidth: V,
	minDeviceWidth: V,
	maxDeviceWidth: V,
	minColor: B.default.number,
	maxColor: B.default.number,
	minColorIndex: B.default.number,
	maxColorIndex: B.default.number,
	minMonochrome: B.default.number,
	maxMonochrome: B.default.number,
	minResolution: V,
	maxResolution: V,
	...Wi
}, Ki = {
	all: {
		...Vi,
		...Gi
	},
	types: Vi,
	matchers: Hi,
	features: Gi
}, qi = (e) => `not ${e}`, Ji = (e, t) => {
	let n = Ri(e);
	return typeof t == "number" && (t = `${t}px`), t === !0 ? n : t === !1 ? qi(n) : `(${n}: ${t})`;
}, Yi = (e) => e.join(" and "), Xi = (e) => {
	let t = [];
	return Object.keys(Ki.all).forEach((n) => {
		let r = e[n];
		r != null && t.push(Ji(n, r));
	}), Yi(t);
}, Zi = (0, T.createContext)(void 0), Qi = (e) => e.query || Xi(e), $i = (e) => {
	if (e) return Object.keys(e).reduce((t, n) => (t[Ri(n)] = e[n], t), {});
}, ea = () => {
	let e = (0, T.useRef)(!1);
	return (0, T.useEffect)(() => {
		e.current = !0;
	}, []), e.current;
}, ta = (e) => {
	let t = (0, T.useContext)(Zi), n = () => $i(e) || $i(t), [r, i] = (0, T.useState)(n);
	return (0, T.useEffect)(() => {
		let e = n();
		zi(r, e) || i(e);
	}, [e, t]), r;
}, na = (e) => {
	let t = () => Qi(e), [n, r] = (0, T.useState)(t);
	return (0, T.useEffect)(() => {
		let e = t();
		n !== e && r(e);
	}, [e]), n;
}, ra = (e, t) => {
	let n = () => (0, Bi.default)(e, t || {}, !!t), [r, i] = (0, T.useState)(n), a = ea();
	return (0, T.useEffect)(() => {
		if (a) {
			let e = n();
			return i(e), () => {
				e && e.dispose();
			};
		}
	}, [e, t]), r;
}, ia = (e) => {
	let [t, n] = (0, T.useState)(e.matches);
	return (0, T.useEffect)(() => {
		let t = (e) => {
			n(e.matches);
		};
		return e.addListener(t), n(e.matches), () => {
			e.removeListener(t);
		};
	}, [e]), t;
}, aa = (e, t, n) => {
	let r = ta(t), i = na(e);
	if (!i) throw Error("Invalid or missing MediaQuery!");
	let a = ra(i, r), o = ia(a), s = ea();
	return (0, T.useEffect)(() => {
		s && n && n(o);
	}, [o]), (0, T.useEffect)(() => () => {
		a && a.dispose();
	}, []), o;
}, oa = 0, sa = (e = "id") => (oa += 1, `${e}${oa}`);
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Icon/index.js
function ca({ src: e, id: t, className: n, hidden: r = !0, screenReaderText: i, svgAttrs: a = {}, size: o, ...s }) {
	if (e) {
		let r = a["aria-label"] || a["aria-labelledby"], c = { ...a };
		return r || (c["aria-label"] = void 0, c["aria-hidden"] = !0), /*#__PURE__*/ T.createElement("span", {
			className: (0, E.default)("pgn__icon", { [`pgn__icon__${o}`]: !!o }, n),
			id: t,
			...s
		}, /*#__PURE__*/ T.createElement(e, {
			role: "img",
			focusable: !1,
			...c
		}), i && /*#__PURE__*/ T.createElement("span", { className: "sr-only" }, i));
	}
	return /*#__PURE__*/ T.createElement(T.Fragment, null, /*#__PURE__*/ T.createElement("span", {
		id: t || sa("Icon"),
		className: n,
		"aria-hidden": r
	}), i && /*#__PURE__*/ T.createElement("span", { className: "sr-only" }, i));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Button/index.js
var la = /*#__PURE__*/ T.forwardRef(({ children: e, iconAfter: t, iconBefore: n, size: r, ...i }, a) => /*#__PURE__*/ T.createElement(Je, {
	size: r,
	...i,
	className: (0, E.default)(i.className),
	ref: a
}, n && /*#__PURE__*/ T.createElement(ca, {
	className: "btn-icon-before",
	size: r,
	src: n
}), e, t && /*#__PURE__*/ T.createElement(ca, {
	className: "btn-icon-after",
	size: r,
	src: t
}))), ua = (e) => /*#__PURE__*/ T.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ T.createElement("path", {
	d: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2Zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59Z",
	fill: "currentColor"
})), da = (e) => /*#__PURE__*/ T.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ T.createElement("path", {
	d: "M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z",
	fill: "currentColor"
})), fa = (e) => /*#__PURE__*/ T.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ T.createElement("path", {
	d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9Z",
	fill: "currentColor"
})), pa = (e) => /*#__PURE__*/ T.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ T.createElement("path", {
	d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z",
	fill: "currentColor"
})), ma = (e) => /*#__PURE__*/ T.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ T.createElement("path", {
	d: "M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z",
	fill: "currentColor"
})), ha = (e) => /*#__PURE__*/ T.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ T.createElement("path", {
	d: "M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z",
	fill: "currentColor"
})), ga = (e) => /*#__PURE__*/ T.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ T.createElement("path", {
	d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8Z",
	fill: "currentColor"
})), _a = (e) => /*#__PURE__*/ T.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ T.createElement("path", {
	xmlns: "http://www.w3.org/2000/svg",
	d: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
	fill: "currentColor"
}));
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Overlay/index.js
function va({ defaultShow: e = !1, popperConfig: t = {}, trigger: n = ["hover", "focus"], ...r }) {
	return /*#__PURE__*/ T.createElement(bi, {
		defaultShow: e,
		popperConfig: t,
		trigger: n,
		...r
	}, r.children);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Tooltip/index.js
var ya = /*#__PURE__*/ T.forwardRef(({ children: e, variant: t, placement: n = "right", bsPrefix: r = "tooltip", ...i }, a) => /*#__PURE__*/ T.createElement(Ti, {
	...i,
	placement: n,
	bsPrefix: r,
	className: (0, E.default)({ "tooltip-light": t === "light" }, i.className),
	ref: a
}, e)), ba = /*#__PURE__*/ T.forwardRef(({ className: e, alt: t, invertColors: n = !1, icon: r, src: i, iconClassNames: a, onClick: o = () => {}, size: s = "md", variant: c = "primary", iconAs: l = ca, isActive: u = !1, children: d, ...f }, p) => {
	let m = n ? "inverse-" : "", h = u ? `${c}-` : "", g = l;
	return /*#__PURE__*/ T.createElement("button", {
		"aria-label": t,
		className: (0, E.default)("btn-icon", `btn-icon-${m}${c}`, `btn-icon-${s}`, { [`btn-icon-${m}${h}active`]: u }, e),
		onClick: o,
		type: "button",
		ref: p,
		...f
	}, /*#__PURE__*/ T.createElement("span", { className: "btn-icon__icon-container" }, g && /*#__PURE__*/ T.createElement(g, {
		className: (0, E.default)("btn-icon__icon", a),
		icon: r,
		src: i
	})));
});
function xa({ tooltipPlacement: e = "top", tooltipContent: t, ...n }) {
	let r = n.invertColors ? "inverse-" : "";
	return /*#__PURE__*/ T.createElement(va, {
		placement: e,
		overlay: /*#__PURE__*/ T.createElement(ya, {
			id: `iconbutton-tooltip-${e}`,
			variant: r ? "light" : void 0
		}, t)
	}, /*#__PURE__*/ T.createElement(ba, { ...n }));
}
ba.IconButtonWithTooltip = xa;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/utils.js
function Sa(e) {
	return typeof e == "string" || e instanceof String;
}
function Ca(e) {
	var t;
	return typeof e == "object" && !!e && (e == null || (t = e.constructor) == null ? void 0 : t.name) === "Object";
}
function wa(e, t) {
	return Array.isArray(t) ? wa(e, (e, n) => t.includes(n)) : Object.entries(e).reduce((e, n) => {
		let [r, i] = n;
		return t(i, r) && (e[r] = i), e;
	}, {});
}
var H = {
	NONE: "NONE",
	LEFT: "LEFT",
	FORCE_LEFT: "FORCE_LEFT",
	RIGHT: "RIGHT",
	FORCE_RIGHT: "FORCE_RIGHT"
};
function Ta(e) {
	switch (e) {
		case H.LEFT: return H.FORCE_LEFT;
		case H.RIGHT: return H.FORCE_RIGHT;
		default: return e;
	}
}
function Ea(e) {
	return e.replace(/([.*+?^=!:${}()|[\]/\\])/g, "\\$1");
}
function Da(e, t) {
	if (t === e) return !0;
	let n = Array.isArray(t), r = Array.isArray(e), i;
	if (n && r) {
		if (t.length != e.length) return !1;
		for (i = 0; i < t.length; i++) if (!Da(t[i], e[i])) return !1;
		return !0;
	}
	if (n != r) return !1;
	if (t && e && typeof t == "object" && typeof e == "object") {
		let n = t instanceof Date, r = e instanceof Date;
		if (n && r) return t.getTime() == e.getTime();
		if (n != r) return !1;
		let a = t instanceof RegExp, o = e instanceof RegExp;
		if (a && o) return t.toString() == e.toString();
		if (a != o) return !1;
		let s = Object.keys(t);
		for (i = 0; i < s.length; i++) if (!Object.prototype.hasOwnProperty.call(e, s[i])) return !1;
		for (i = 0; i < s.length; i++) if (!Da(e[s[i]], t[s[i]])) return !1;
		return !0;
	}
	return t && e && typeof t == "function" && typeof e == "function" ? t.toString() === e.toString() : !1;
}
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/action-details.js
var Oa = class {
	constructor(e) {
		for (Object.assign(this, e); this.value.slice(0, this.startChangePos) !== this.oldValue.slice(0, this.startChangePos);) --this.oldSelection.start;
		if (this.insertedCount) for (; this.value.slice(this.cursorPos) !== this.oldValue.slice(this.oldSelection.end);) this.value.length - this.cursorPos < this.oldValue.length - this.oldSelection.end ? ++this.oldSelection.end : ++this.cursorPos;
	}
	get startChangePos() {
		return Math.min(this.cursorPos, this.oldSelection.start);
	}
	get insertedCount() {
		return this.cursorPos - this.startChangePos;
	}
	get inserted() {
		return this.value.substr(this.startChangePos, this.insertedCount);
	}
	get removedCount() {
		return Math.max(this.oldSelection.end - this.startChangePos || this.oldValue.length - this.value.length, 0);
	}
	get removed() {
		return this.oldValue.substr(this.startChangePos, this.removedCount);
	}
	get head() {
		return this.value.substring(0, this.startChangePos);
	}
	get tail() {
		return this.value.substring(this.startChangePos + this.insertedCount);
	}
	get removeDirection() {
		return !this.removedCount || this.insertedCount ? H.NONE : (this.oldSelection.end === this.cursorPos || this.oldSelection.start === this.cursorPos) && this.oldSelection.end === this.oldSelection.start ? H.RIGHT : H.LEFT;
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/holder.js
function U(e, t) {
	return new U.InputMask(e, t);
}
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/factory.js
function ka(e) {
	if (e == null) throw Error("mask property should be defined");
	return e instanceof RegExp ? U.MaskedRegExp : Sa(e) ? U.MaskedPattern : e === Date ? U.MaskedDate : e === Number ? U.MaskedNumber : Array.isArray(e) || e === Array ? U.MaskedDynamic : U.Masked && e.prototype instanceof U.Masked ? e : U.Masked && e instanceof U.Masked ? e.constructor : e instanceof Function ? U.MaskedFunction : (console.warn("Mask not found for mask", e), U.Masked);
}
function Aa(e) {
	if (!e) throw Error("Options in not defined");
	if (U.Masked) {
		if (e.prototype instanceof U.Masked) return { mask: e };
		let { mask: t = void 0, ...n } = e instanceof U.Masked ? { mask: e } : Ca(e) && e.mask instanceof U.Masked ? e : {};
		if (t) {
			let e = t.mask;
			return {
				...wa(t, (e, t) => !t.startsWith("_")),
				mask: t.constructor,
				_mask: e,
				...n
			};
		}
	}
	return Ca(e) ? { ...e } : { mask: e };
}
function ja(e) {
	if (U.Masked && e instanceof U.Masked) return e;
	let t = Aa(e), n = ka(t.mask);
	if (!n) throw Error("Masked class is not found for provided mask " + t.mask + ", appropriate module needs to be imported manually before creating mask.");
	return t.mask === n && delete t.mask, t._mask && (t.mask = t._mask, delete t._mask), new n(t);
}
U.createMask = ja;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/mask-element.js
var Ma = class {
	get selectionStart() {
		let e;
		try {
			e = this._unsafeSelectionStart;
		} catch {}
		return e ?? this.value.length;
	}
	get selectionEnd() {
		let e;
		try {
			e = this._unsafeSelectionEnd;
		} catch {}
		return e ?? this.value.length;
	}
	select(e, t) {
		if (!(e == null || t == null || e === this.selectionStart && t === this.selectionEnd)) try {
			this._unsafeSelect(e, t);
		} catch {}
	}
	get isActive() {
		return !1;
	}
};
U.MaskElement = Ma;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-mask-element.js
var Na = 90, Pa = 89, Fa = class extends Ma {
	constructor(e) {
		super(), this.input = e, this._onKeydown = this._onKeydown.bind(this), this._onInput = this._onInput.bind(this), this._onBeforeinput = this._onBeforeinput.bind(this), this._onCompositionEnd = this._onCompositionEnd.bind(this);
	}
	get rootElement() {
		var e;
		return (e = this.input).getRootNode?.call(e) ?? document;
	}
	get isActive() {
		return this.input === this.rootElement.activeElement;
	}
	bindEvents(e) {
		this.input.addEventListener("keydown", this._onKeydown), this.input.addEventListener("input", this._onInput), this.input.addEventListener("beforeinput", this._onBeforeinput), this.input.addEventListener("compositionend", this._onCompositionEnd), this.input.addEventListener("drop", e.drop), this.input.addEventListener("click", e.click), this.input.addEventListener("focus", e.focus), this.input.addEventListener("blur", e.commit), this._handlers = e;
	}
	_onKeydown(e) {
		if (this._handlers.redo && (e.keyCode === Na && e.shiftKey && (e.metaKey || e.ctrlKey) || e.keyCode === Pa && e.ctrlKey)) return e.preventDefault(), this._handlers.redo(e);
		if (this._handlers.undo && e.keyCode === Na && (e.metaKey || e.ctrlKey)) return e.preventDefault(), this._handlers.undo(e);
		e.isComposing || this._handlers.selectionChange(e);
	}
	_onBeforeinput(e) {
		if (e.inputType === "historyUndo" && this._handlers.undo) return e.preventDefault(), this._handlers.undo(e);
		if (e.inputType === "historyRedo" && this._handlers.redo) return e.preventDefault(), this._handlers.redo(e);
	}
	_onCompositionEnd(e) {
		this._handlers.input(e);
	}
	_onInput(e) {
		e.isComposing || this._handlers.input(e);
	}
	unbindEvents() {
		this.input.removeEventListener("keydown", this._onKeydown), this.input.removeEventListener("input", this._onInput), this.input.removeEventListener("beforeinput", this._onBeforeinput), this.input.removeEventListener("compositionend", this._onCompositionEnd), this.input.removeEventListener("drop", this._handlers.drop), this.input.removeEventListener("click", this._handlers.click), this.input.removeEventListener("focus", this._handlers.focus), this.input.removeEventListener("blur", this._handlers.commit), this._handlers = {};
	}
};
U.HTMLMaskElement = Fa;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-input-mask-element.js
var Ia = class extends Fa {
	constructor(e) {
		super(e), this.input = e;
	}
	get _unsafeSelectionStart() {
		return this.input.selectionStart == null ? this.value.length : this.input.selectionStart;
	}
	get _unsafeSelectionEnd() {
		return this.input.selectionEnd;
	}
	_unsafeSelect(e, t) {
		this.input.setSelectionRange(e, t);
	}
	get value() {
		return this.input.value;
	}
	set value(e) {
		this.input.value = e;
	}
};
U.HTMLMaskElement = Fa;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-contenteditable-mask-element.js
var La = class extends Fa {
	get _unsafeSelectionStart() {
		let e = this.rootElement, t = e.getSelection && e.getSelection(), n = t && t.anchorOffset, r = t && t.focusOffset;
		return r == null || n == null || n < r ? n : r;
	}
	get _unsafeSelectionEnd() {
		let e = this.rootElement, t = e.getSelection && e.getSelection(), n = t && t.anchorOffset, r = t && t.focusOffset;
		return r == null || n == null || n > r ? n : r;
	}
	_unsafeSelect(e, t) {
		if (!this.rootElement.createRange) return;
		let n = this.rootElement.createRange();
		n.setStart(this.input.firstChild || this.input, e), n.setEnd(this.input.lastChild || this.input, t);
		let r = this.rootElement, i = r.getSelection && r.getSelection();
		i && (i.removeAllRanges(), i.addRange(n));
	}
	get value() {
		return this.input.textContent || "";
	}
	set value(e) {
		this.input.textContent = e;
	}
};
U.HTMLContenteditableMaskElement = La;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/input-history.js
var Ra = class e {
	constructor() {
		this.states = [], this.currentIndex = 0;
	}
	get currentState() {
		return this.states[this.currentIndex];
	}
	get isEmpty() {
		return this.states.length === 0;
	}
	push(t) {
		this.currentIndex < this.states.length - 1 && (this.states.length = this.currentIndex + 1), this.states.push(t), this.states.length > e.MAX_LENGTH && this.states.shift(), this.currentIndex = this.states.length - 1;
	}
	go(e) {
		return this.currentIndex = Math.min(Math.max(this.currentIndex + e, 0), this.states.length - 1), this.currentState;
	}
	undo() {
		return this.go(-1);
	}
	redo() {
		return this.go(1);
	}
	clear() {
		this.states.length = 0, this.currentIndex = 0;
	}
};
Ra.MAX_LENGTH = 100, U.InputMask = class {
	constructor(e, t) {
		this.el = e instanceof Ma ? e : e.isContentEditable && e.tagName !== "INPUT" && e.tagName !== "TEXTAREA" ? new La(e) : new Ia(e), this.masked = ja(t), this._listeners = {}, this._value = "", this._unmaskedValue = "", this._rawInputValue = "", this.history = new Ra(), this._saveSelection = this._saveSelection.bind(this), this._onInput = this._onInput.bind(this), this._onChange = this._onChange.bind(this), this._onDrop = this._onDrop.bind(this), this._onFocus = this._onFocus.bind(this), this._onClick = this._onClick.bind(this), this._onUndo = this._onUndo.bind(this), this._onRedo = this._onRedo.bind(this), this.alignCursor = this.alignCursor.bind(this), this.alignCursorFriendly = this.alignCursorFriendly.bind(this), this._bindEvents(), this.updateValue(), this._onChange();
	}
	maskEquals(e) {
		return e == null || this.masked?.maskEquals(e);
	}
	get mask() {
		return this.masked.mask;
	}
	set mask(e) {
		if (this.maskEquals(e)) return;
		if (!(e instanceof U.Masked) && this.masked.constructor === ka(e)) {
			this.masked.updateOptions({ mask: e });
			return;
		}
		let t = e instanceof U.Masked ? e : ja({ mask: e });
		t.unmaskedValue = this.masked.unmaskedValue, this.masked = t;
	}
	get value() {
		return this._value;
	}
	set value(e) {
		this.value !== e && (this.masked.value = e, this.updateControl("auto"));
	}
	get unmaskedValue() {
		return this._unmaskedValue;
	}
	set unmaskedValue(e) {
		this.unmaskedValue !== e && (this.masked.unmaskedValue = e, this.updateControl("auto"));
	}
	get rawInputValue() {
		return this._rawInputValue;
	}
	set rawInputValue(e) {
		this.rawInputValue !== e && (this.masked.rawInputValue = e, this.updateControl(), this.alignCursor());
	}
	get typedValue() {
		return this.masked.typedValue;
	}
	set typedValue(e) {
		this.masked.typedValueEquals(e) || (this.masked.typedValue = e, this.updateControl("auto"));
	}
	get displayValue() {
		return this.masked.displayValue;
	}
	_bindEvents() {
		this.el.bindEvents({
			selectionChange: this._saveSelection,
			input: this._onInput,
			drop: this._onDrop,
			click: this._onClick,
			focus: this._onFocus,
			commit: this._onChange,
			undo: this._onUndo,
			redo: this._onRedo
		});
	}
	_unbindEvents() {
		this.el && this.el.unbindEvents();
	}
	_fireEvent(e, t) {
		let n = this._listeners[e];
		n && n.forEach((e) => e(t));
	}
	get selectionStart() {
		return this._cursorChanging ? this._changingCursorPos : this.el.selectionStart;
	}
	get cursorPos() {
		return this._cursorChanging ? this._changingCursorPos : this.el.selectionEnd;
	}
	set cursorPos(e) {
		this.el && this.el.isActive && (this.el.select(e, e), this._saveSelection());
	}
	_saveSelection() {
		this.displayValue !== this.el.value && console.warn("Element value was changed outside of mask. Syncronize mask using `mask.updateValue()` to work properly."), this._selection = {
			start: this.selectionStart,
			end: this.cursorPos
		};
	}
	updateValue() {
		this.masked.value = this.el.value, this._value = this.masked.value, this._unmaskedValue = this.masked.unmaskedValue, this._rawInputValue = this.masked.rawInputValue;
	}
	updateControl(e) {
		let t = this.masked.unmaskedValue, n = this.masked.value, r = this.masked.rawInputValue, i = this.displayValue, a = this.unmaskedValue !== t || this.value !== n || this._rawInputValue !== r;
		this._unmaskedValue = t, this._value = n, this._rawInputValue = r, this.el.value !== i && (this.el.value = i), e === "auto" ? this.alignCursor() : e != null && (this.cursorPos = e), a && this._fireChangeEvents(), !this._historyChanging && (a || this.history.isEmpty) && this.history.push({
			unmaskedValue: t,
			selection: {
				start: this.selectionStart,
				end: this.cursorPos
			}
		});
	}
	updateOptions(e) {
		let { mask: t, ...n } = e, r = !this.maskEquals(t), i = this.masked.optionsIsChanged(n);
		r && (this.mask = t), i && this.masked.updateOptions(n), (r || i) && this.updateControl();
	}
	updateCursor(e) {
		e != null && (this.cursorPos = e, this._delayUpdateCursor(e));
	}
	_delayUpdateCursor(e) {
		this._abortUpdateCursor(), this._changingCursorPos = e, this._cursorChanging = setTimeout(() => {
			this.el && (this.cursorPos = this._changingCursorPos, this._abortUpdateCursor());
		}, 10);
	}
	_fireChangeEvents() {
		this._fireEvent("accept", this._inputEvent), this.masked.isComplete && this._fireEvent("complete", this._inputEvent);
	}
	_abortUpdateCursor() {
		this._cursorChanging && (clearTimeout(this._cursorChanging), delete this._cursorChanging);
	}
	alignCursor() {
		this.cursorPos = this.masked.nearestInputPos(this.masked.nearestInputPos(this.cursorPos, H.LEFT));
	}
	alignCursorFriendly() {
		this.selectionStart === this.cursorPos && this.alignCursor();
	}
	on(e, t) {
		return this._listeners[e] || (this._listeners[e] = []), this._listeners[e].push(t), this;
	}
	off(e, t) {
		if (!this._listeners[e]) return this;
		if (!t) return delete this._listeners[e], this;
		let n = this._listeners[e].indexOf(t);
		return n >= 0 && this._listeners[e].splice(n, 1), this;
	}
	_onInput(e) {
		this._inputEvent = e, this._abortUpdateCursor();
		let t = new Oa({
			value: this.el.value,
			cursorPos: this.cursorPos,
			oldValue: this.displayValue,
			oldSelection: this._selection
		}), n = this.masked.rawInputValue, r = this.masked.splice(t.startChangePos, t.removed.length, t.inserted, t.removeDirection, {
			input: !0,
			raw: !0
		}).offset, i = n === this.masked.rawInputValue ? t.removeDirection : H.NONE, a = this.masked.nearestInputPos(t.startChangePos + r, i);
		i !== H.NONE && (a = this.masked.nearestInputPos(a, H.NONE)), this.updateControl(a), delete this._inputEvent;
	}
	_onChange() {
		this.displayValue !== this.el.value && this.updateValue(), this.masked.doCommit(), this.updateControl(), this._saveSelection();
	}
	_onDrop(e) {
		e.preventDefault(), e.stopPropagation();
	}
	_onFocus(e) {
		this.alignCursorFriendly();
	}
	_onClick(e) {
		this.alignCursorFriendly();
	}
	_onUndo() {
		this._applyHistoryState(this.history.undo());
	}
	_onRedo() {
		this._applyHistoryState(this.history.redo());
	}
	_applyHistoryState(e) {
		e && (this._historyChanging = !0, this.unmaskedValue = e.unmaskedValue, this.el.select(e.selection.start, e.selection.end), this._saveSelection(), this._historyChanging = !1);
	}
	destroy() {
		this._unbindEvents(), this._listeners.length = 0, delete this.el;
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/change-details.js
var W = class e {
	static normalize(t) {
		return Array.isArray(t) ? t : [t, new e()];
	}
	constructor(e) {
		Object.assign(this, {
			inserted: "",
			rawInserted: "",
			tailShift: 0,
			skip: !1
		}, e);
	}
	aggregate(e) {
		return this.inserted += e.inserted, this.rawInserted += e.rawInserted, this.tailShift += e.tailShift, this.skip = this.skip || e.skip, this;
	}
	get offset() {
		return this.tailShift + this.inserted.length;
	}
	get consumed() {
		return !!this.rawInserted || this.skip;
	}
	equals(e) {
		return this.inserted === e.inserted && this.tailShift === e.tailShift && this.rawInserted === e.rawInserted && this.skip === e.skip;
	}
};
U.ChangeDetails = W;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/continuous-tail-details.js
var za = class {
	constructor(e, t, n) {
		e === void 0 && (e = ""), t === void 0 && (t = 0), this.value = e, this.from = t, this.stop = n;
	}
	toString() {
		return this.value;
	}
	extend(e) {
		this.value += String(e);
	}
	appendTo(e) {
		return e.append(this.toString(), { tail: !0 }).aggregate(e._appendPlaceholder());
	}
	get state() {
		return {
			value: this.value,
			from: this.from,
			stop: this.stop
		};
	}
	set state(e) {
		Object.assign(this, e);
	}
	unshift(e) {
		if (!this.value.length || e != null && this.from >= e) return "";
		let t = this.value[0];
		return this.value = this.value.slice(1), t;
	}
	shift() {
		if (!this.value.length) return "";
		let e = this.value[this.value.length - 1];
		return this.value = this.value.slice(0, -1), e;
	}
}, Ba = class e {
	constructor(t) {
		this._value = "", this._update({
			...e.DEFAULTS,
			...t
		}), this._initialized = !0;
	}
	updateOptions(e) {
		this.optionsIsChanged(e) && this.withValueRefresh(this._update.bind(this, e));
	}
	_update(e) {
		Object.assign(this, e);
	}
	get state() {
		return {
			_value: this.value,
			_rawInputValue: this.rawInputValue
		};
	}
	set state(e) {
		this._value = e._value;
	}
	reset() {
		this._value = "";
	}
	get value() {
		return this._value;
	}
	set value(e) {
		this.resolve(e, { input: !0 });
	}
	resolve(e, t) {
		t === void 0 && (t = { input: !0 }), this.reset(), this.append(e, t, ""), this.doCommit();
	}
	get unmaskedValue() {
		return this.value;
	}
	set unmaskedValue(e) {
		this.resolve(e, {});
	}
	get typedValue() {
		return this.parse ? this.parse(this.value, this) : this.unmaskedValue;
	}
	set typedValue(e) {
		this.format ? this.value = this.format(e, this) : this.unmaskedValue = String(e);
	}
	get rawInputValue() {
		return this.extractInput(0, this.displayValue.length, { raw: !0 });
	}
	set rawInputValue(e) {
		this.resolve(e, { raw: !0 });
	}
	get displayValue() {
		return this.value;
	}
	get isComplete() {
		return !0;
	}
	get isFilled() {
		return this.isComplete;
	}
	nearestInputPos(e, t) {
		return e;
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), Math.min(this.displayValue.length, t - e);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), this.displayValue.slice(e, t);
	}
	extractTail(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), new za(this.extractInput(e, t), e);
	}
	appendTail(e) {
		return Sa(e) && (e = new za(String(e))), e.appendTo(this);
	}
	_appendCharRaw(e, t) {
		return e ? (this._value += e, new W({
			inserted: e,
			rawInserted: e
		})) : new W();
	}
	_appendChar(e, t, n) {
		t === void 0 && (t = {});
		let r = this.state, i;
		if ([e, i] = this.doPrepareChar(e, t), e && (i = i.aggregate(this._appendCharRaw(e, t)), !i.rawInserted && this.autofix === "pad")) {
			let n = this.state;
			this.state = r;
			let a = this.pad(t), o = this._appendCharRaw(e, t);
			a = a.aggregate(o), o.rawInserted || a.equals(i) ? i = a : this.state = n;
		}
		if (i.inserted) {
			let e, a = this.doValidate(t) !== !1;
			if (a && n != null) {
				let t = this.state;
				if (this.overwrite === !0) {
					e = n.state;
					for (let e = 0; e < i.rawInserted.length; ++e) n.unshift(this.displayValue.length - i.tailShift);
				}
				let r = this.appendTail(n);
				if (a = r.rawInserted.length === n.toString().length, !(a && r.inserted) && this.overwrite === "shift") {
					this.state = t, e = n.state;
					for (let e = 0; e < i.rawInserted.length; ++e) n.shift();
					r = this.appendTail(n), a = r.rawInserted.length === n.toString().length;
				}
				a && r.inserted && (this.state = t);
			}
			a || (i = new W(), this.state = r, n && e && (n.state = e));
		}
		return i;
	}
	_appendPlaceholder() {
		return new W();
	}
	_appendEager() {
		return new W();
	}
	append(e, t, n) {
		if (!Sa(e)) throw Error("value should be string");
		let r = Sa(n) ? new za(String(n)) : n;
		t != null && t.tail && (t._beforeTailState = this.state);
		let i;
		[e, i] = this.doPrepare(e, t);
		for (let n = 0; n < e.length; ++n) {
			let a = this._appendChar(e[n], t, r);
			if (!a.rawInserted && !this.doSkipInvalid(e[n], t, r)) break;
			i.aggregate(a);
		}
		return (this.eager === !0 || this.eager === "append") && t != null && t.input && e && i.aggregate(this._appendEager()), r != null && (i.tailShift += this.appendTail(r).tailShift), i;
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), this._value = this.displayValue.slice(0, e) + this.displayValue.slice(t), new W();
	}
	withValueRefresh(e) {
		if (this._refreshing || !this._initialized) return e();
		this._refreshing = !0;
		let t = this.rawInputValue, n = this.value, r = e();
		return this.rawInputValue = t, this.value && this.value !== n && n.indexOf(this.value) === 0 && (this.append(n.slice(this.displayValue.length), {}, ""), this.doCommit()), delete this._refreshing, r;
	}
	runIsolated(e) {
		if (this._isolated || !this._initialized) return e(this);
		this._isolated = !0;
		let t = this.state, n = e(this);
		return this.state = t, delete this._isolated, n;
	}
	doSkipInvalid(e, t, n) {
		return !!this.skipInvalid;
	}
	doPrepare(e, t) {
		return t === void 0 && (t = {}), W.normalize(this.prepare ? this.prepare(e, this, t) : e);
	}
	doPrepareChar(e, t) {
		return t === void 0 && (t = {}), W.normalize(this.prepareChar ? this.prepareChar(e, this, t) : e);
	}
	doValidate(e) {
		return (!this.validate || this.validate(this.value, this, e)) && (!this.parent || this.parent.doValidate(e));
	}
	doCommit() {
		this.commit && this.commit(this.value, this);
	}
	splice(e, t, n, r, i) {
		n === void 0 && (n = ""), r === void 0 && (r = H.NONE), i === void 0 && (i = { input: !0 });
		let a = e + t, o = this.extractTail(a), s = this.eager === !0 || this.eager === "remove", c;
		s && (r = Ta(r), c = this.extractInput(0, a, { raw: !0 }));
		let l = e, u = new W();
		if (r !== H.NONE && (l = this.nearestInputPos(e, t > 1 && e !== 0 && !s ? H.NONE : r), u.tailShift = l - e), u.aggregate(this.remove(l)), s && r !== H.NONE && c === this.rawInputValue) {
			if (r === H.FORCE_LEFT) {
				let e;
				for (; c === this.rawInputValue && (e = this.displayValue.length);) u.aggregate(new W({ tailShift: -1 })).aggregate(this.remove(e - 1));
			} else r === H.FORCE_RIGHT && o.unshift();
		}
		return u.aggregate(this.append(n, i, o));
	}
	maskEquals(e) {
		return this.mask === e;
	}
	optionsIsChanged(e) {
		return !Da(this, e);
	}
	typedValueEquals(t) {
		let n = this.typedValue;
		return t === n || e.EMPTY_VALUES.includes(t) && e.EMPTY_VALUES.includes(n) || (this.format ? this.format(t, this) === this.format(this.typedValue, this) : !1);
	}
	pad(e) {
		return new W();
	}
};
Ba.DEFAULTS = { skipInvalid: !0 }, Ba.EMPTY_VALUES = [
	void 0,
	null,
	""
], U.Masked = Ba;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pattern/chunk-tail-details.js
var Va = class e {
	constructor(e, t) {
		e === void 0 && (e = []), t === void 0 && (t = 0), this.chunks = e, this.from = t;
	}
	toString() {
		return this.chunks.map(String).join("");
	}
	extend(t) {
		if (!String(t)) return;
		t = Sa(t) ? new za(String(t)) : t;
		let n = this.chunks[this.chunks.length - 1], r = n && (n.stop === t.stop || t.stop == null) && t.from === n.from + n.toString().length;
		if (t instanceof za) r ? n.extend(t.toString()) : this.chunks.push(t);
		else if (t instanceof e) {
			if (t.stop == null) {
				let e;
				for (; t.chunks.length && t.chunks[0].stop == null;) e = t.chunks.shift(), e.from += t.from, this.extend(e);
			}
			t.toString() && (t.stop = t.blockIndex, this.chunks.push(t));
		}
	}
	appendTo(t) {
		if (!(t instanceof U.MaskedPattern)) return new za(this.toString()).appendTo(t);
		let n = new W();
		for (let r = 0; r < this.chunks.length; ++r) {
			let i = this.chunks[r], a = t._mapPosToBlock(t.displayValue.length), o = i.stop, s;
			if (o != null && (!a || a.index <= o) && ((i instanceof e || t._stops.indexOf(o) >= 0) && n.aggregate(t._appendPlaceholder(o)), s = i instanceof e && t._blocks[o]), s) {
				let e = s.appendTail(i);
				n.aggregate(e);
				let r = i.toString().slice(e.rawInserted.length);
				r && n.aggregate(t.append(r, { tail: !0 }));
			} else n.aggregate(t.append(i.toString(), { tail: !0 }));
		}
		return n;
	}
	get state() {
		return {
			chunks: this.chunks.map((e) => e.state),
			from: this.from,
			stop: this.stop,
			blockIndex: this.blockIndex
		};
	}
	set state(t) {
		let { chunks: n, ...r } = t;
		Object.assign(this, r), this.chunks = n.map((t) => {
			let n = "chunks" in t ? new e() : new za();
			return n.state = t, n;
		});
	}
	unshift(e) {
		if (!this.chunks.length || e != null && this.from >= e) return "";
		let t = e == null ? e : e - this.from, n = 0;
		for (; n < this.chunks.length;) {
			let e = this.chunks[n], r = e.unshift(t);
			if (e.toString()) {
				if (!r) break;
				++n;
			} else this.chunks.splice(n, 1);
			if (r) return r;
		}
		return "";
	}
	shift() {
		if (!this.chunks.length) return "";
		let e = this.chunks.length - 1;
		for (; 0 <= e;) {
			let t = this.chunks[e], n = t.shift();
			if (t.toString()) {
				if (!n) break;
				--e;
			} else this.chunks.splice(e, 1);
			if (n) return n;
		}
		return "";
	}
}, Ha = class {
	constructor(e, t) {
		this.masked = e, this._log = [];
		let { offset: n, index: r } = e._mapPosToBlock(t) || (t < 0 ? {
			index: 0,
			offset: 0
		} : {
			index: this.masked._blocks.length,
			offset: 0
		});
		this.offset = n, this.index = r, this.ok = !1;
	}
	get block() {
		return this.masked._blocks[this.index];
	}
	get pos() {
		return this.masked._blockStartPos(this.index) + this.offset;
	}
	get state() {
		return {
			index: this.index,
			offset: this.offset,
			ok: this.ok
		};
	}
	set state(e) {
		Object.assign(this, e);
	}
	pushState() {
		this._log.push(this.state);
	}
	popState() {
		let e = this._log.pop();
		return e && (this.state = e), e;
	}
	bindBlock() {
		this.block || (this.index < 0 && (this.index = 0, this.offset = 0), this.index >= this.masked._blocks.length && (this.index = this.masked._blocks.length - 1, this.offset = this.block.displayValue.length));
	}
	_pushLeft(e) {
		for (this.pushState(), this.bindBlock(); 0 <= this.index; --this.index, this.offset = (t = this.block)?.displayValue.length || 0) {
			var t;
			if (e()) return this.ok = !0;
		}
		return this.ok = !1;
	}
	_pushRight(e) {
		for (this.pushState(), this.bindBlock(); this.index < this.masked._blocks.length; ++this.index, this.offset = 0) if (e()) return this.ok = !0;
		return this.ok = !1;
	}
	pushLeftBeforeFilled() {
		return this._pushLeft(() => {
			if (!this.block.isFixed && this.block.value && (this.offset = this.block.nearestInputPos(this.offset, H.FORCE_LEFT), this.offset !== 0)) return !0;
		});
	}
	pushLeftBeforeInput() {
		return this._pushLeft(() => {
			if (!this.block.isFixed) return this.offset = this.block.nearestInputPos(this.offset, H.LEFT), !0;
		});
	}
	pushLeftBeforeRequired() {
		return this._pushLeft(() => {
			if (!(this.block.isFixed || this.block.isOptional && !this.block.value)) return this.offset = this.block.nearestInputPos(this.offset, H.LEFT), !0;
		});
	}
	pushRightBeforeFilled() {
		return this._pushRight(() => {
			if (!this.block.isFixed && this.block.value && (this.offset = this.block.nearestInputPos(this.offset, H.FORCE_RIGHT), this.offset !== this.block.value.length)) return !0;
		});
	}
	pushRightBeforeInput() {
		return this._pushRight(() => {
			if (!this.block.isFixed) return this.offset = this.block.nearestInputPos(this.offset, H.NONE), !0;
		});
	}
	pushRightBeforeRequired() {
		return this._pushRight(() => {
			if (!(this.block.isFixed || this.block.isOptional && !this.block.value)) return this.offset = this.block.nearestInputPos(this.offset, H.NONE), !0;
		});
	}
}, Ua = class {
	constructor(e) {
		Object.assign(this, e), this._value = "", this.isFixed = !0;
	}
	get value() {
		return this._value;
	}
	get unmaskedValue() {
		return this.isUnmasking ? this.value : "";
	}
	get rawInputValue() {
		return this._isRawInput ? this.value : "";
	}
	get displayValue() {
		return this.value;
	}
	reset() {
		this._isRawInput = !1, this._value = "";
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), this._value = this._value.slice(0, e) + this._value.slice(t), this._value || (this._isRawInput = !1), new W();
	}
	nearestInputPos(e, t) {
		t === void 0 && (t = H.NONE);
		let n = this._value.length;
		switch (t) {
			case H.LEFT:
			case H.FORCE_LEFT: return 0;
			case H.NONE:
			case H.RIGHT:
			case H.FORCE_RIGHT:
			default: return n;
		}
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), this._isRawInput ? t - e : 0;
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), n === void 0 && (n = {}), n.raw && this._isRawInput && this._value.slice(e, t) || "";
	}
	get isComplete() {
		return !0;
	}
	get isFilled() {
		return !!this._value;
	}
	_appendChar(e, t) {
		if (t === void 0 && (t = {}), this.isFilled) return new W();
		let n = this.eager === !0 || this.eager === "append", r = this.char === e && (this.isUnmasking || t.input || t.raw) && (!t.raw || !n) && !t.tail, i = new W({
			inserted: this.char,
			rawInserted: r ? this.char : ""
		});
		return this._value = this.char, this._isRawInput = r && (t.raw || t.input), i;
	}
	_appendEager() {
		return this._appendChar(this.char, { tail: !0 });
	}
	_appendPlaceholder() {
		let e = new W();
		return this.isFilled || (this._value = e.inserted = this.char), e;
	}
	extractTail() {
		return new za("");
	}
	appendTail(e) {
		return Sa(e) && (e = new za(String(e))), e.appendTo(this);
	}
	append(e, t, n) {
		let r = this._appendChar(e[0], t);
		return n != null && (r.tailShift += this.appendTail(n).tailShift), r;
	}
	doCommit() {}
	get state() {
		return {
			_value: this._value,
			_rawInputValue: this.rawInputValue
		};
	}
	set state(e) {
		this._value = e._value, this._isRawInput = !!e._rawInputValue;
	}
	pad(e) {
		return this._appendPlaceholder();
	}
}, Wa = class {
	constructor(e) {
		let { parent: t, isOptional: n, placeholderChar: r, displayChar: i, lazy: a, eager: o, ...s } = e;
		this.masked = ja(s), Object.assign(this, {
			parent: t,
			isOptional: n,
			placeholderChar: r,
			displayChar: i,
			lazy: a,
			eager: o
		});
	}
	reset() {
		this.isFilled = !1, this.masked.reset();
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), e === 0 && t >= 1 ? (this.isFilled = !1, this.masked.remove(e, t)) : new W();
	}
	get value() {
		return this.masked.value || (this.isFilled && !this.isOptional ? this.placeholderChar : "");
	}
	get unmaskedValue() {
		return this.masked.unmaskedValue;
	}
	get rawInputValue() {
		return this.masked.rawInputValue;
	}
	get displayValue() {
		return this.masked.value && this.displayChar || this.value;
	}
	get isComplete() {
		return !!this.masked.value || this.isOptional;
	}
	_appendChar(e, t) {
		if (t === void 0 && (t = {}), this.isFilled) return new W();
		let n = this.masked.state, r = this.masked._appendChar(e, this.currentMaskFlags(t));
		return r.inserted && this.doValidate(t) === !1 && (r = new W(), this.masked.state = n), r.inserted || this.isOptional || this.lazy || t.input || (r.inserted = this.placeholderChar), r.skip = !r.inserted && !this.isOptional, this.isFilled = !!r.inserted, r;
	}
	append(e, t, n) {
		return this.masked.append(e, this.currentMaskFlags(t), n);
	}
	_appendPlaceholder() {
		return this.isFilled || this.isOptional ? new W() : (this.isFilled = !0, new W({ inserted: this.placeholderChar }));
	}
	_appendEager() {
		return new W();
	}
	extractTail(e, t) {
		return this.masked.extractTail(e, t);
	}
	appendTail(e) {
		return this.masked.appendTail(e);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), this.masked.extractInput(e, t, n);
	}
	nearestInputPos(e, t) {
		t === void 0 && (t = H.NONE);
		let n = this.value.length, r = Math.min(Math.max(e, 0), n);
		switch (t) {
			case H.LEFT:
			case H.FORCE_LEFT: return this.isComplete ? r : 0;
			case H.RIGHT:
			case H.FORCE_RIGHT: return this.isComplete ? r : n;
			case H.NONE:
			default: return r;
		}
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), this.value.slice(e, t).length;
	}
	doValidate(e) {
		return this.masked.doValidate(this.currentMaskFlags(e)) && (!this.parent || this.parent.doValidate(this.currentMaskFlags(e)));
	}
	doCommit() {
		this.masked.doCommit();
	}
	get state() {
		return {
			_value: this.value,
			_rawInputValue: this.rawInputValue,
			masked: this.masked.state,
			isFilled: this.isFilled
		};
	}
	set state(e) {
		this.masked.state = e.masked, this.isFilled = e.isFilled;
	}
	currentMaskFlags(e) {
		var t;
		return {
			...e,
			_beforeTailState: (e == null || (t = e._beforeTailState) == null ? void 0 : t.masked) || e?._beforeTailState
		};
	}
	pad(e) {
		return new W();
	}
};
Wa.DEFAULT_DEFINITIONS = {
	0: /\d/,
	a: /[\u0041-\u005A\u0061-\u007A\u00AA\u00B5\u00BA\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u0527\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0\u08A2-\u08AC\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0977\u0979-\u097F\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C33\u0C35-\u0C39\u0C3D\u0C58\u0C59\u0C60\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D60\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F4\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191C\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19C1-\u19C7\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FCC\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA697\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA78E\uA790-\uA793\uA7A0-\uA7AA\uA7F8-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA80-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uABC0-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/,
	"*": /./
}, U.MaskedRegExp = class extends Ba {
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let t = e.mask;
		t && (e.validate = (e) => e.search(t) >= 0), super._update(e);
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pattern.js
var Ga = class e extends Ba {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t,
			definitions: Object.assign({}, Wa.DEFAULT_DEFINITIONS, t?.definitions)
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		e.definitions = Object.assign({}, this.definitions, e.definitions), super._update(e), this._rebuildMask();
	}
	_rebuildMask() {
		let t = this.definitions;
		this._blocks = [], this.exposeBlock = void 0, this._stops = [], this._maskedBlocks = {};
		let n = this.mask;
		if (!n || !t) return;
		let r = !1, i = !1;
		for (let a = 0; a < n.length; ++a) {
			if (this.blocks) {
				let e = n.slice(a), t = Object.keys(this.blocks).filter((t) => e.indexOf(t) === 0);
				t.sort((e, t) => t.length - e.length);
				let r = t[0];
				if (r) {
					let { expose: e, repeat: t, ...n } = Aa(this.blocks[r]), i = {
						lazy: this.lazy,
						eager: this.eager,
						placeholderChar: this.placeholderChar,
						displayChar: this.displayChar,
						overwrite: this.overwrite,
						autofix: this.autofix,
						...n,
						repeat: t,
						parent: this
					}, o = t == null ? ja(i) : new U.RepeatBlock(i);
					o && (this._blocks.push(o), e && (this.exposeBlock = o), this._maskedBlocks[r] || (this._maskedBlocks[r] = []), this._maskedBlocks[r].push(this._blocks.length - 1)), a += r.length - 1;
					continue;
				}
			}
			let o = n[a], s = o in t;
			if (o === e.STOP_CHAR) {
				this._stops.push(this._blocks.length);
				continue;
			}
			if (o === "{" || o === "}") {
				r = !r;
				continue;
			}
			if (o === "[" || o === "]") {
				i = !i;
				continue;
			}
			if (o === e.ESCAPE_CHAR) {
				if (++a, o = n[a], !o) break;
				s = !1;
			}
			let c = s ? new Wa({
				isOptional: i,
				lazy: this.lazy,
				eager: this.eager,
				placeholderChar: this.placeholderChar,
				displayChar: this.displayChar,
				...Aa(t[o]),
				parent: this
			}) : new Ua({
				char: o,
				eager: this.eager,
				isUnmasking: r
			});
			this._blocks.push(c);
		}
	}
	get state() {
		return {
			...super.state,
			_blocks: this._blocks.map((e) => e.state)
		};
	}
	set state(e) {
		if (!e) {
			this.reset();
			return;
		}
		let { _blocks: t, ...n } = e;
		this._blocks.forEach((e, n) => e.state = t[n]), super.state = n;
	}
	reset() {
		super.reset(), this._blocks.forEach((e) => e.reset());
	}
	get isComplete() {
		return this.exposeBlock ? this.exposeBlock.isComplete : this._blocks.every((e) => e.isComplete);
	}
	get isFilled() {
		return this._blocks.every((e) => e.isFilled);
	}
	get isFixed() {
		return this._blocks.every((e) => e.isFixed);
	}
	get isOptional() {
		return this._blocks.every((e) => e.isOptional);
	}
	doCommit() {
		this._blocks.forEach((e) => e.doCommit()), super.doCommit();
	}
	get unmaskedValue() {
		return this.exposeBlock ? this.exposeBlock.unmaskedValue : this._blocks.reduce((e, t) => e += t.unmaskedValue, "");
	}
	set unmaskedValue(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.unmaskedValue = e, this.appendTail(t), this.doCommit();
		} else super.unmaskedValue = e;
	}
	get value() {
		return this.exposeBlock ? this.exposeBlock.value : this._blocks.reduce((e, t) => e += t.value, "");
	}
	set value(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.value = e, this.appendTail(t), this.doCommit();
		} else super.value = e;
	}
	get typedValue() {
		return this.exposeBlock ? this.exposeBlock.typedValue : super.typedValue;
	}
	set typedValue(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.typedValue = e, this.appendTail(t), this.doCommit();
		} else super.typedValue = e;
	}
	get displayValue() {
		return this._blocks.reduce((e, t) => e += t.displayValue, "");
	}
	appendTail(e) {
		return super.appendTail(e).aggregate(this._appendPlaceholder());
	}
	_appendEager() {
		let e = new W(), t = this._mapPosToBlock(this.displayValue.length)?.index;
		if (t == null) return e;
		this._blocks[t].isFilled && ++t;
		for (let n = t; n < this._blocks.length; ++n) {
			let t = this._blocks[n]._appendEager();
			if (!t.inserted) break;
			e.aggregate(t);
		}
		return e;
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = this._mapPosToBlock(this.displayValue.length), r = new W();
		if (!n) return r;
		for (let a = n.index, o; o = this._blocks[a]; ++a) {
			var i;
			let n = o._appendChar(e, {
				...t,
				_beforeTailState: (i = t._beforeTailState) == null || (i = i._blocks) == null ? void 0 : i[a]
			});
			if (r.aggregate(n), n.consumed) break;
		}
		return r;
	}
	extractTail(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = new Va();
		return e === t || this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			let a = e.extractTail(r, i);
			a.stop = this._findStopBefore(t), a.from = this._blockStartPos(t), a instanceof Va && (a.blockIndex = t), n.extend(a);
		}), n;
	}
	extractInput(e, t, n) {
		if (e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), n === void 0 && (n = {}), e === t) return "";
		let r = "";
		return this._forEachBlocksInRange(e, t, (e, t, i, a) => {
			r += e.extractInput(i, a, n);
		}), r;
	}
	_findStopBefore(e) {
		let t;
		for (let n = 0; n < this._stops.length; ++n) {
			let r = this._stops[n];
			if (r <= e) t = r;
			else break;
		}
		return t;
	}
	_appendPlaceholder(e) {
		let t = new W();
		if (this.lazy && e == null) return t;
		let n = this._mapPosToBlock(this.displayValue.length);
		if (!n) return t;
		let r = n.index, i = e ?? this._blocks.length;
		return this._blocks.slice(r, i).forEach((n) => {
			n.lazy && e == null || t.aggregate(n._appendPlaceholder(n._blocks?.length));
		}), t;
	}
	_mapPosToBlock(e) {
		let t = "";
		for (let n = 0; n < this._blocks.length; ++n) {
			let r = this._blocks[n], i = t.length;
			if (t += r.displayValue, e <= t.length) return {
				index: n,
				offset: e - i
			};
		}
	}
	_blockStartPos(e) {
		return this._blocks.slice(0, e).reduce((e, t) => e += t.displayValue.length, 0);
	}
	_forEachBlocksInRange(e, t, n) {
		t === void 0 && (t = this.displayValue.length);
		let r = this._mapPosToBlock(e);
		if (r) {
			let e = this._mapPosToBlock(t), i = e && r.index === e.index, a = r.offset, o = e && i ? e.offset : this._blocks[r.index].displayValue.length;
			if (n(this._blocks[r.index], r.index, a, o), e && !i) {
				for (let t = r.index + 1; t < e.index; ++t) n(this._blocks[t], t, 0, this._blocks[t].displayValue.length);
				n(this._blocks[e.index], e.index, 0, e.offset);
			}
		}
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = super.remove(e, t);
		return this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			n.aggregate(e.remove(r, i));
		}), n;
	}
	nearestInputPos(e, t) {
		if (t === void 0 && (t = H.NONE), !this._blocks.length) return 0;
		let n = new Ha(this, e);
		if (t === H.NONE) return n.pushRightBeforeInput() || (n.popState(), n.pushLeftBeforeInput()) ? n.pos : this.displayValue.length;
		if (t === H.LEFT || t === H.FORCE_LEFT) {
			if (t === H.LEFT) {
				if (n.pushRightBeforeFilled(), n.ok && n.pos === e) return e;
				n.popState();
			}
			if (n.pushLeftBeforeInput(), n.pushLeftBeforeRequired(), n.pushLeftBeforeFilled(), t === H.LEFT) {
				if (n.pushRightBeforeInput(), n.pushRightBeforeRequired(), n.ok && n.pos <= e || (n.popState(), n.ok && n.pos <= e)) return n.pos;
				n.popState();
			}
			return n.ok ? n.pos : t === H.FORCE_LEFT ? 0 : (n.popState(), n.ok || (n.popState(), n.ok) ? n.pos : 0);
		}
		return t === H.RIGHT || t === H.FORCE_RIGHT ? (n.pushRightBeforeInput(), n.pushRightBeforeRequired(), n.pushRightBeforeFilled() ? n.pos : t === H.FORCE_RIGHT ? this.displayValue.length : (n.popState(), n.ok || (n.popState(), n.ok) ? n.pos : this.nearestInputPos(e, H.LEFT))) : e;
	}
	totalInputPositions(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = 0;
		return this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			n += e.totalInputPositions(r, i);
		}), n;
	}
	maskedBlock(e) {
		return this.maskedBlocks(e)[0];
	}
	maskedBlocks(e) {
		let t = this._maskedBlocks[e];
		return t ? t.map((e) => this._blocks[e]) : [];
	}
	pad(e) {
		let t = new W();
		return this._forEachBlocksInRange(0, this.displayValue.length, (n) => t.aggregate(n.pad(e))), t;
	}
};
Ga.DEFAULTS = {
	...Ba.DEFAULTS,
	lazy: !0,
	placeholderChar: "_"
}, Ga.STOP_CHAR = "`", Ga.ESCAPE_CHAR = "\\", Ga.InputDefinition = Wa, Ga.FixedDefinition = Ua, U.MaskedPattern = Ga;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/range.js
var Ka = class extends Ga {
	get _matchFrom() {
		return this.maxLength - String(this.from).length;
	}
	constructor(e) {
		super(e);
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { to: t = this.to || 0, from: n = this.from || 0, maxLength: r = this.maxLength || 0, autofix: i = this.autofix, ...a } = e;
		this.to = t, this.from = n, this.maxLength = Math.max(String(t).length, r), this.autofix = i;
		let o = String(this.from).padStart(this.maxLength, "0"), s = String(this.to).padStart(this.maxLength, "0"), c = 0;
		for (; c < s.length && s[c] === o[c];) ++c;
		a.mask = s.slice(0, c).replace(/0/g, "\\0") + "0".repeat(this.maxLength - c), super._update(a);
	}
	get isComplete() {
		return super.isComplete && !!this.value;
	}
	boundaries(e) {
		let t = "", n = "", [, r, i] = e.match(/^(\D*)(\d*)(\D*)/) || [];
		return i && (t = "0".repeat(r.length) + i, n = "9".repeat(r.length) + i), t = t.padEnd(this.maxLength, "0"), n = n.padEnd(this.maxLength, "9"), [t, n];
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let n;
		return [e, n] = super.doPrepareChar(e.replace(/\D/g, ""), t), e || (n.skip = !this.isComplete), [e, n];
	}
	_appendCharRaw(e, t) {
		if (t === void 0 && (t = {}), !this.autofix || this.value.length + 1 > this.maxLength) return super._appendCharRaw(e, t);
		let n = String(this.from).padStart(this.maxLength, "0"), r = String(this.to).padStart(this.maxLength, "0"), [i, a] = this.boundaries(this.value + e);
		return Number(a) < this.from ? super._appendCharRaw(n[this.value.length], t) : Number(i) > this.to ? !t.tail && this.autofix === "pad" && this.value.length + 1 < this.maxLength ? super._appendCharRaw(n[this.value.length], t).aggregate(this._appendCharRaw(e, t)) : super._appendCharRaw(r[this.value.length], t) : super._appendCharRaw(e, t);
	}
	doValidate(e) {
		let t = this.value;
		if (t.search(/[^0]/) === -1 && t.length <= this._matchFrom) return !0;
		let [n, r] = this.boundaries(t);
		return this.from <= Number(r) && Number(n) <= this.to && super.doValidate(e);
	}
	pad(e) {
		let t = new W();
		if (this.value.length === this.maxLength) return t;
		let n = this.value, r = this.maxLength - this.value.length;
		if (r) {
			this.reset();
			for (let n = 0; n < r; ++n) t.aggregate(super._appendCharRaw("0", e));
			n.split("").forEach((e) => this._appendCharRaw(e));
		}
		return t;
	}
};
U.MaskedRange = Ka;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/date.js
var qa = "d{.}`m{.}`Y", Ja = class e extends Ga {
	static extractPatternOptions(e) {
		let { mask: t, pattern: n, ...r } = e;
		return {
			...r,
			mask: Sa(t) ? t : n
		};
	}
	constructor(t) {
		super(e.extractPatternOptions({
			...e.DEFAULTS,
			...t
		}));
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(t) {
		let { mask: n, pattern: r, blocks: i, ...a } = {
			...e.DEFAULTS,
			...t
		}, o = Object.assign({}, e.GET_DEFAULT_BLOCKS());
		t.min && (o.Y.from = t.min.getFullYear()), t.max && (o.Y.to = t.max.getFullYear()), t.min && t.max && o.Y.from === o.Y.to && (o.m.from = t.min.getMonth() + 1, o.m.to = t.max.getMonth() + 1, o.m.from === o.m.to && (o.d.from = t.min.getDate(), o.d.to = t.max.getDate())), Object.assign(o, this.blocks, i), super._update({
			...a,
			mask: Sa(n) ? n : r,
			blocks: o
		});
	}
	doValidate(e) {
		let t = this.date;
		return super.doValidate(e) && (!this.isComplete || this.isDateExist(this.value) && t != null && (this.min == null || this.min <= t) && (this.max == null || t <= this.max));
	}
	isDateExist(e) {
		return this.format(this.parse(e, this), this).indexOf(e) >= 0;
	}
	get date() {
		return this.typedValue;
	}
	set date(e) {
		this.typedValue = e;
	}
	get typedValue() {
		return this.isComplete ? super.typedValue : null;
	}
	set typedValue(e) {
		super.typedValue = e;
	}
	maskEquals(e) {
		return e === Date || super.maskEquals(e);
	}
	optionsIsChanged(t) {
		return super.optionsIsChanged(e.extractPatternOptions(t));
	}
};
Ja.GET_DEFAULT_BLOCKS = () => ({
	d: {
		mask: Ka,
		from: 1,
		to: 31,
		maxLength: 2
	},
	m: {
		mask: Ka,
		from: 1,
		to: 12,
		maxLength: 2
	},
	Y: {
		mask: Ka,
		from: 1900,
		to: 9999
	}
}), Ja.DEFAULTS = {
	...Ga.DEFAULTS,
	mask: Date,
	pattern: qa,
	format: (e, t) => e ? [
		String(e.getDate()).padStart(2, "0"),
		String(e.getMonth() + 1).padStart(2, "0"),
		e.getFullYear()
	].join(".") : "",
	parse: (e, t) => {
		let [n, r, i] = e.split(".").map(Number);
		return new Date(i, r - 1, n);
	}
}, U.MaskedDate = Ja;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/dynamic.js
var Ya = class e extends Ba {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		}), this.currentMask = void 0;
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update(e), "mask" in e && (this.exposeMask = void 0, this.compiledMasks = Array.isArray(e.mask) ? e.mask.map((e) => {
			let { expose: t, ...n } = Aa(e), r = ja({
				overwrite: this._overwrite,
				eager: this._eager,
				skipInvalid: this._skipInvalid,
				...n
			});
			return t && (this.exposeMask = r), r;
		}) : []);
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = this._applyDispatch(e, t);
		return this.currentMask && n.aggregate(this.currentMask._appendChar(e, this.currentMaskFlags(t))), n;
	}
	_applyDispatch(e, t, n) {
		e === void 0 && (e = ""), t === void 0 && (t = {}), n === void 0 && (n = "");
		let r = t.tail && t._beforeTailState != null ? t._beforeTailState._value : this.value, i = this.rawInputValue, a = t.tail && t._beforeTailState != null ? t._beforeTailState._rawInputValue : i, o = i.slice(a.length), s = this.currentMask, c = new W(), l = s?.state;
		return this.currentMask = this.doDispatch(e, { ...t }, n), this.currentMask && (this.currentMask === s ? l && (this.currentMask.state = l) : (this.currentMask.reset(), a && (this.currentMask.append(a, { raw: !0 }), c.tailShift = this.currentMask.value.length - r.length), o && (c.tailShift += this.currentMask.append(o, {
			raw: !0,
			tail: !0
		}).tailShift))), c;
	}
	_appendPlaceholder() {
		let e = this._applyDispatch();
		return this.currentMask && e.aggregate(this.currentMask._appendPlaceholder()), e;
	}
	_appendEager() {
		let e = this._applyDispatch();
		return this.currentMask && e.aggregate(this.currentMask._appendEager()), e;
	}
	appendTail(e) {
		let t = new W();
		return e && t.aggregate(this._applyDispatch("", {}, e)), t.aggregate(this.currentMask ? this.currentMask.appendTail(e) : super.appendTail(e));
	}
	currentMaskFlags(e) {
		return {
			...e,
			_beforeTailState: e._beforeTailState?.currentMaskRef === this.currentMask && e._beforeTailState?.currentMask || e._beforeTailState
		};
	}
	doDispatch(e, t, n) {
		return t === void 0 && (t = {}), n === void 0 && (n = ""), this.dispatch(e, this, t, n);
	}
	doValidate(e) {
		return super.doValidate(e) && (!this.currentMask || this.currentMask.doValidate(this.currentMaskFlags(e)));
	}
	doPrepare(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepare(e, t);
		if (this.currentMask) {
			let e;
			[n, e] = super.doPrepare(n, this.currentMaskFlags(t)), r = r.aggregate(e);
		}
		return [n, r];
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepareChar(e, t);
		if (this.currentMask) {
			let e;
			[n, e] = super.doPrepareChar(n, this.currentMaskFlags(t)), r = r.aggregate(e);
		}
		return [n, r];
	}
	reset() {
		var e;
		(e = this.currentMask) == null || e.reset(), this.compiledMasks.forEach((e) => e.reset());
	}
	get value() {
		return this.exposeMask ? this.exposeMask.value : this.currentMask ? this.currentMask.value : "";
	}
	set value(e) {
		this.exposeMask ? (this.exposeMask.value = e, this.currentMask = this.exposeMask, this._applyDispatch()) : super.value = e;
	}
	get unmaskedValue() {
		return this.exposeMask ? this.exposeMask.unmaskedValue : this.currentMask ? this.currentMask.unmaskedValue : "";
	}
	set unmaskedValue(e) {
		this.exposeMask ? (this.exposeMask.unmaskedValue = e, this.currentMask = this.exposeMask, this._applyDispatch()) : super.unmaskedValue = e;
	}
	get typedValue() {
		return this.exposeMask ? this.exposeMask.typedValue : this.currentMask ? this.currentMask.typedValue : "";
	}
	set typedValue(e) {
		if (this.exposeMask) {
			this.exposeMask.typedValue = e, this.currentMask = this.exposeMask, this._applyDispatch();
			return;
		}
		let t = String(e);
		this.currentMask && (this.currentMask.typedValue = e, t = this.currentMask.unmaskedValue), this.unmaskedValue = t;
	}
	get displayValue() {
		return this.currentMask ? this.currentMask.displayValue : "";
	}
	get isComplete() {
		return !!this.currentMask?.isComplete;
	}
	get isFilled() {
		return !!this.currentMask?.isFilled;
	}
	remove(e, t) {
		let n = new W();
		return this.currentMask && n.aggregate(this.currentMask.remove(e, t)).aggregate(this._applyDispatch()), n;
	}
	get state() {
		return {
			...super.state,
			_rawInputValue: this.rawInputValue,
			compiledMasks: this.compiledMasks.map((e) => e.state),
			currentMaskRef: this.currentMask,
			currentMask: this.currentMask?.state
		};
	}
	set state(e) {
		let { compiledMasks: t, currentMaskRef: n, currentMask: r, ...i } = e;
		t && this.compiledMasks.forEach((e, n) => e.state = t[n]), n != null && (this.currentMask = n, this.currentMask.state = r), super.state = i;
	}
	extractInput(e, t, n) {
		return this.currentMask ? this.currentMask.extractInput(e, t, n) : "";
	}
	extractTail(e, t) {
		return this.currentMask ? this.currentMask.extractTail(e, t) : super.extractTail(e, t);
	}
	doCommit() {
		this.currentMask && this.currentMask.doCommit(), super.doCommit();
	}
	nearestInputPos(e, t) {
		return this.currentMask ? this.currentMask.nearestInputPos(e, t) : super.nearestInputPos(e, t);
	}
	get overwrite() {
		return this.currentMask ? this.currentMask.overwrite : this._overwrite;
	}
	set overwrite(e) {
		this._overwrite = e;
	}
	get eager() {
		return this.currentMask ? this.currentMask.eager : this._eager;
	}
	set eager(e) {
		this._eager = e;
	}
	get skipInvalid() {
		return this.currentMask ? this.currentMask.skipInvalid : this._skipInvalid;
	}
	set skipInvalid(e) {
		this._skipInvalid = e;
	}
	get autofix() {
		return this.currentMask ? this.currentMask.autofix : this._autofix;
	}
	set autofix(e) {
		this._autofix = e;
	}
	maskEquals(e) {
		return Array.isArray(e) ? this.compiledMasks.every((t, n) => {
			if (!e[n]) return;
			let { mask: r, ...i } = e[n];
			return Da(t, i) && t.maskEquals(r);
		}) : super.maskEquals(e);
	}
	typedValueEquals(e) {
		return !!this.currentMask?.typedValueEquals(e);
	}
};
Ya.DEFAULTS = {
	...Ba.DEFAULTS,
	dispatch: (e, t, n, r) => {
		if (!t.compiledMasks.length) return;
		let i = t.rawInputValue, a = t.compiledMasks.map((a, o) => {
			let s = t.currentMask === a, c = s ? a.displayValue.length : a.nearestInputPos(a.displayValue.length, H.FORCE_LEFT);
			return a.rawInputValue === i ? s || a.remove(c) : (a.reset(), a.append(i, { raw: !0 })), a.append(e, t.currentMaskFlags(n)), a.appendTail(r), {
				index: o,
				weight: a.rawInputValue.length,
				totalInputPositions: a.totalInputPositions(0, Math.max(c, a.nearestInputPos(a.displayValue.length, H.FORCE_LEFT)))
			};
		});
		return a.sort((e, t) => t.weight - e.weight || t.totalInputPositions - e.totalInputPositions), t.compiledMasks[a[0].index];
	}
}, U.MaskedDynamic = Ya;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/enum.js
var Xa = class e extends Ga {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { enum: t, ...n } = e;
		if (t) {
			let e = t.map((e) => e.length), r = Math.min(...e), i = Math.max(...e) - r;
			n.mask = "*".repeat(r), i && (n.mask += "[" + "*".repeat(i) + "]"), this.enum = t;
		}
		super._update(n);
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = Math.min(this.nearestInputPos(0, H.FORCE_RIGHT), this.value.length), r = this.enum.filter((t) => this.matchValue(t, this.unmaskedValue + e, n));
		if (r.length) {
			r.length === 1 && this._forEachBlocksInRange(0, this.value.length, (e, n) => {
				let i = r[0][n];
				n >= this.value.length || i === e.value || (e.reset(), e._appendChar(i, t));
			});
			let e = super._appendCharRaw(r[0][this.value.length], t);
			return r.length === 1 && r[0].slice(this.unmaskedValue.length).split("").forEach((t) => e.aggregate(super._appendCharRaw(t))), e;
		}
		return new W({ skip: !this.isComplete });
	}
	extractTail(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), new za("", e);
	}
	remove(e, t) {
		if (e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), e === t) return new W();
		let n = Math.min(super.nearestInputPos(0, H.FORCE_RIGHT), this.value.length), r;
		for (r = e; r >= 0 && !(this.enum.filter((e) => this.matchValue(e, this.value.slice(n, r), n)).length > 1); --r);
		let i = super.remove(r, t);
		return i.tailShift += r - e, i;
	}
	get isComplete() {
		return this.enum.indexOf(this.value) >= 0;
	}
};
Xa.DEFAULTS = {
	...Ga.DEFAULTS,
	matchValue: (e, t, n) => e.indexOf(t, n) === n
}, U.MaskedEnum = Xa, U.MaskedFunction = class extends Ba {
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update({
			...e,
			validate: e.mask
		});
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/number.js
var Za, Qa = class e extends Ba {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update(e), this._updateRegExps();
	}
	_updateRegExps() {
		let e = "^" + (this.allowNegative ? "[+|\\-]?" : ""), t = (this.scale ? "(" + Ea(this.radix) + "\\d{0," + this.scale + "})?" : "") + "$";
		this._numberRegExp = RegExp(e + "\\d*" + t), this._mapToRadixRegExp = RegExp("[" + this.mapToRadix.map(Ea).join("") + "]", "g"), this._thousandsSeparatorRegExp = new RegExp(Ea(this.thousandsSeparator), "g");
	}
	_removeThousandsSeparators(e) {
		return e.replace(this._thousandsSeparatorRegExp, "");
	}
	_insertThousandsSeparators(e) {
		let t = e.split(this.radix);
		return t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, this.thousandsSeparator), t.join(this.radix);
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepareChar(this._removeThousandsSeparators(this.scale && this.mapToRadix.length && (t.input && t.raw || !t.input && !t.raw) ? e.replace(this._mapToRadixRegExp, this.radix) : e), t);
		return e && !n && (r.skip = !0), n && !this.allowPositive && !this.value && n !== "-" && r.aggregate(this._appendChar("-")), [n, r];
	}
	_separatorsCount(e, t) {
		t === void 0 && (t = !1);
		let n = 0;
		for (let r = 0; r < e; ++r) this._value.indexOf(this.thousandsSeparator, r) === r && (++n, t && (e += this.thousandsSeparator.length));
		return n;
	}
	_separatorsCountFromSlice(e) {
		return e === void 0 && (e = this._value), this._separatorsCount(this._removeThousandsSeparators(e).length, !0);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), [e, t] = this._adjustRangeWithSeparators(e, t), this._removeThousandsSeparators(super.extractInput(e, t, n));
	}
	_appendCharRaw(t, n) {
		n === void 0 && (n = {});
		let r = n.tail && n._beforeTailState ? n._beforeTailState._value : this._value, i = this._separatorsCountFromSlice(r);
		this._value = this._removeThousandsSeparators(this.value);
		let a = this._value;
		this._value += t;
		let o = this.number, s = !isNaN(o), c = !1;
		if (s) {
			let t;
			this.min != null && this.min < 0 && this.number < this.min && (t = this.min), this.max != null && this.max > 0 && this.number > this.max && (t = this.max), t != null && (this.autofix ? (this._value = this.format(t, this).replace(e.UNMASKED_RADIX, this.radix), c ||= a === this._value && !n.tail) : s = !1), s &&= !!this._value.match(this._numberRegExp);
		}
		let l;
		s ? l = new W({
			inserted: this._value.slice(a.length),
			rawInserted: c ? "" : t,
			skip: c
		}) : (this._value = a, l = new W()), this._value = this._insertThousandsSeparators(this._value);
		let u = n.tail && n._beforeTailState ? n._beforeTailState._value : this._value, d = this._separatorsCountFromSlice(u);
		return l.tailShift += (d - i) * this.thousandsSeparator.length, l;
	}
	_findSeparatorAround(e) {
		if (this.thousandsSeparator) {
			let t = e - this.thousandsSeparator.length + 1, n = this.value.indexOf(this.thousandsSeparator, t);
			if (n <= e) return n;
		}
		return -1;
	}
	_adjustRangeWithSeparators(e, t) {
		let n = this._findSeparatorAround(e);
		n >= 0 && (e = n);
		let r = this._findSeparatorAround(t);
		return r >= 0 && (t = r + this.thousandsSeparator.length), [e, t];
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), [e, t] = this._adjustRangeWithSeparators(e, t);
		let n = this.value.slice(0, e), r = this.value.slice(t), i = this._separatorsCount(n.length);
		return this._value = this._insertThousandsSeparators(this._removeThousandsSeparators(n + r)), new W({ tailShift: (this._separatorsCountFromSlice(n) - i) * this.thousandsSeparator.length });
	}
	nearestInputPos(e, t) {
		if (!this.thousandsSeparator) return e;
		switch (t) {
			case H.NONE:
			case H.LEFT:
			case H.FORCE_LEFT: {
				let n = this._findSeparatorAround(e - 1);
				if (n >= 0) {
					let r = n + this.thousandsSeparator.length;
					if (e < r || this.value.length <= r || t === H.FORCE_LEFT) return n;
				}
				break;
			}
			case H.RIGHT:
			case H.FORCE_RIGHT: {
				let t = this._findSeparatorAround(e);
				if (t >= 0) return t + this.thousandsSeparator.length;
			}
		}
		return e;
	}
	doCommit() {
		if (this.value) {
			let e = this.number, t = e;
			this.min != null && (t = Math.max(t, this.min)), this.max != null && (t = Math.min(t, this.max)), t !== e && (this.unmaskedValue = this.format(t, this));
			let n = this.value;
			this.normalizeZeros && (n = this._normalizeZeros(n)), this.padFractionalZeros && this.scale > 0 && (n = this._padFractionalZeros(n)), this._value = n;
		}
		super.doCommit();
	}
	_normalizeZeros(e) {
		let t = this._removeThousandsSeparators(e).split(this.radix);
		return t[0] = t[0].replace(/^(\D*)(0*)(\d*)/, (e, t, n, r) => t + r), e.length && !/\d$/.test(t[0]) && (t[0] += "0"), t.length > 1 && (t[1] = t[1].replace(/0*$/, ""), t[1].length || (t.length = 1)), this._insertThousandsSeparators(t.join(this.radix));
	}
	_padFractionalZeros(e) {
		if (!e) return e;
		let t = e.split(this.radix);
		return t.length < 2 && t.push(""), t[1] = t[1].padEnd(this.scale, "0"), t.join(this.radix);
	}
	doSkipInvalid(t, n, r) {
		n === void 0 && (n = {});
		let i = this.scale === 0 && t !== this.thousandsSeparator && (t === this.radix || t === e.UNMASKED_RADIX || this.mapToRadix.includes(t));
		return super.doSkipInvalid(t, n, r) && !i;
	}
	get unmaskedValue() {
		return this._removeThousandsSeparators(this._normalizeZeros(this.value)).replace(this.radix, e.UNMASKED_RADIX);
	}
	set unmaskedValue(e) {
		super.unmaskedValue = e;
	}
	get typedValue() {
		return this.parse(this.unmaskedValue, this);
	}
	set typedValue(t) {
		this.rawInputValue = this.format(t, this).replace(e.UNMASKED_RADIX, this.radix);
	}
	get number() {
		return this.typedValue;
	}
	set number(e) {
		this.typedValue = e;
	}
	get allowNegative() {
		return this.min != null && this.min < 0 || this.max != null && this.max < 0;
	}
	get allowPositive() {
		return this.min != null && this.min > 0 || this.max != null && this.max > 0;
	}
	typedValueEquals(t) {
		return (super.typedValueEquals(t) || e.EMPTY_VALUES.includes(t) && e.EMPTY_VALUES.includes(this.typedValue)) && (t !== 0 || this.value !== "");
	}
};
Za = Qa, Qa.UNMASKED_RADIX = ".", Qa.EMPTY_VALUES = [...Ba.EMPTY_VALUES, 0], Qa.DEFAULTS = {
	...Ba.DEFAULTS,
	mask: Number,
	radix: ",",
	thousandsSeparator: "",
	mapToRadix: [Za.UNMASKED_RADIX],
	min: -(2 ** 53 - 1),
	max: 2 ** 53 - 1,
	scale: 2,
	normalizeZeros: !0,
	padFractionalZeros: !1,
	parse: Number,
	format: (e) => e.toLocaleString("en-US", {
		useGrouping: !1,
		maximumFractionDigits: 20
	})
}, U.MaskedNumber = Qa;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pipe.js
var $a = {
	MASKED: "value",
	UNMASKED: "unmaskedValue",
	TYPED: "typedValue"
};
function eo(e, t, n) {
	t === void 0 && (t = $a.MASKED), n === void 0 && (n = $a.MASKED);
	let r = ja(e);
	return (e) => r.runIsolated((r) => (r[t] = e, r[n]));
}
function to(e, t, n, r) {
	return eo(t, n, r)(e);
}
U.PIPE_TYPE = $a, U.createPipe = eo, U.pipe = to, U.RepeatBlock = class extends Ga {
	get repeatFrom() {
		return (Array.isArray(this.repeat) ? this.repeat[0] : this.repeat === Infinity ? 0 : this.repeat) ?? 0;
	}
	get repeatTo() {
		return (Array.isArray(this.repeat) ? this.repeat[1] : this.repeat) ?? Infinity;
	}
	constructor(e) {
		super(e);
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { repeat: t, ...n } = Aa(e);
		this._blockOpts = Object.assign({}, this._blockOpts, n);
		let r = ja(this._blockOpts);
		this.repeat = t ?? r.repeat ?? this.repeat ?? Infinity, super._update({
			mask: "m".repeat(Math.max(this.repeatTo === Infinity && this._blocks?.length || 0, this.repeatFrom)),
			blocks: { m: r },
			eager: r.eager,
			overwrite: r.overwrite,
			skipInvalid: r.skipInvalid,
			lazy: r.lazy,
			placeholderChar: r.placeholderChar,
			displayChar: r.displayChar
		});
	}
	_allocateBlock(e) {
		if (e < this._blocks.length) return this._blocks[e];
		if (this.repeatTo === Infinity || this._blocks.length < this.repeatTo) return this._blocks.push(ja(this._blockOpts)), this.mask += "m", this._blocks[this._blocks.length - 1];
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = new W();
		for (let s = (r = (i = this._mapPosToBlock(this.displayValue.length))?.index) ?? Math.max(this._blocks.length - 1, 0), c, l; c = (a = this._blocks[s]) ?? (l = !l && this._allocateBlock(s)); ++s) {
			var r, i, a, o;
			let u = c._appendChar(e, {
				...t,
				_beforeTailState: (o = t._beforeTailState) == null || (o = o._blocks) == null ? void 0 : o[s]
			});
			if (u.skip && l) {
				this._blocks.pop(), this.mask = this.mask.slice(1);
				break;
			}
			if (n.aggregate(u), u.consumed) break;
		}
		return n;
	}
	_trimEmptyTail(e, t) {
		e === void 0 && (e = 0);
		let n = Math.max(this._mapPosToBlock(e)?.index || 0, this.repeatFrom, 0), r;
		t != null && (r = this._mapPosToBlock(t)?.index), r ??= this._blocks.length - 1;
		let i = 0;
		for (let e = r; n <= e && !this._blocks[e].unmaskedValue; --e, ++i);
		i && (this._blocks.splice(r - i + 1, i), this.mask = this.mask.slice(i));
	}
	reset() {
		super.reset(), this._trimEmptyTail();
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = super.remove(e, t);
		return this._trimEmptyTail(e, t), n;
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t == null && this.repeatTo === Infinity ? Infinity : super.totalInputPositions(e, t);
	}
	get state() {
		return super.state;
	}
	set state(e) {
		this._blocks.length = e._blocks.length, this.mask = this.mask.slice(0, this._blocks.length), super.state = e;
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/index.js
try {
	globalThis.IMask = U;
} catch {}
// node_modules/.pnpm/react-imask@7.6.1_react@18.3.1/node_modules/react-imask/esm/mixin.js
var no = {
	mask: B.default.oneOfType([
		B.default.array,
		B.default.func,
		B.default.string,
		B.default.instanceOf(RegExp),
		B.default.oneOf([
			Date,
			Number,
			U.Masked
		]),
		B.default.instanceOf(U.Masked)
	]),
	value: B.default.any,
	unmask: B.default.oneOfType([B.default.bool, B.default.oneOf(["typed"])]),
	prepare: B.default.func,
	prepareChar: B.default.func,
	validate: B.default.func,
	commit: B.default.func,
	overwrite: B.default.oneOfType([B.default.bool, B.default.oneOf(["shift"])]),
	eager: B.default.oneOfType([B.default.bool, B.default.oneOf(["append", "remove"])]),
	skipInvalid: B.default.bool,
	onAccept: B.default.func,
	onComplete: B.default.func,
	placeholderChar: B.default.string,
	displayChar: B.default.string,
	lazy: B.default.bool,
	definitions: B.default.object,
	blocks: B.default.object,
	enum: B.default.arrayOf(B.default.string),
	maxLength: B.default.number,
	from: B.default.number,
	to: B.default.number,
	pattern: B.default.string,
	format: B.default.func,
	parse: B.default.func,
	autofix: B.default.oneOfType([B.default.bool, B.default.oneOf(["pad"])]),
	radix: B.default.string,
	thousandsSeparator: B.default.string,
	mapToRadix: B.default.arrayOf(B.default.string),
	scale: B.default.number,
	normalizeZeros: B.default.bool,
	padFractionalZeros: B.default.bool,
	min: B.default.oneOfType([B.default.number, B.default.instanceOf(Date)]),
	max: B.default.oneOfType([B.default.number, B.default.instanceOf(Date)]),
	dispatch: B.default.func,
	inputRef: B.default.oneOfType([B.default.func, B.default.shape({ current: B.default.object })])
}, ro = Object.keys(no).filter((e) => e !== "value"), io = [
	"value",
	"unmask",
	"onAccept",
	"onComplete",
	"inputRef"
], ao = ro.filter((e) => io.indexOf(e) < 0);
function oo(e) {
	var t = class extends T.Component {
		constructor(e) {
			super(e), this._inputRef = this._inputRef.bind(this);
		}
		componentDidMount() {
			this.props.mask && this.initMask();
		}
		componentDidUpdate() {
			let e = this.props, t = this._extractMaskOptionsFromProps(e);
			if (t.mask) this.maskRef ? (this.maskRef.updateOptions(t), "value" in e && e.value !== void 0 && (this.maskValue = e.value)) : this.initMask(t);
			else if (this.destroyMask(), "value" in e && e.value !== void 0) {
				var n;
				(n = this.element) != null && n.isContentEditable && this.element.tagName !== "INPUT" && this.element.tagName !== "TEXTAREA" ? this.element.textContent = e.value : this.element.value = e.value;
			}
		}
		componentWillUnmount() {
			this.destroyMask();
		}
		_inputRef(e) {
			this.element = e, this.props.inputRef && (Object.prototype.hasOwnProperty.call(this.props.inputRef, "current") ? this.props.inputRef.current = e : this.props.inputRef(e));
		}
		initMask(e) {
			e === void 0 && (e = this._extractMaskOptionsFromProps(this.props)), this.maskRef = U(this.element, e).on("accept", this._onAccept.bind(this)).on("complete", this._onComplete.bind(this)), "value" in this.props && this.props.value !== void 0 && (this.maskValue = this.props.value);
		}
		destroyMask() {
			this.maskRef && (this.maskRef.destroy(), delete this.maskRef);
		}
		_extractMaskOptionsFromProps(e) {
			let { ...t } = e;
			return Object.keys(t).filter((e) => ao.indexOf(e) < 0).forEach((e) => {
				delete t[e];
			}), t;
		}
		_extractNonMaskProps(e) {
			let { ...t } = e;
			return ro.forEach((e) => {
				e !== "maxLength" && delete t[e];
			}), "defaultValue" in t || (t.defaultValue = e.mask ? "" : t.value), delete t.value, t;
		}
		get maskValue() {
			return this.maskRef ? this.props.unmask === "typed" ? this.maskRef.typedValue : this.props.unmask ? this.maskRef.unmaskedValue : this.maskRef.value : "";
		}
		set maskValue(e) {
			this.maskRef && (e = e == null && this.props.unmask !== "typed" ? "" : e, this.props.unmask === "typed" ? this.maskRef.typedValue = e : this.props.unmask ? this.maskRef.unmaskedValue = e : this.maskRef.value = e);
		}
		_onAccept(e) {
			this.props.onAccept && this.maskRef && this.props.onAccept(this.maskValue, this.maskRef, e);
		}
		_onComplete(e) {
			this.props.onComplete && this.maskRef && this.props.onComplete(this.maskValue, this.maskRef, e);
		}
		render() {
			return T.createElement(e, {
				...this._extractNonMaskProps(this.props),
				inputRef: this._inputRef
			});
		}
	};
	let n = (t.displayName = void 0, t.propTypes = void 0, t);
	return n.displayName = "IMask(" + (e.displayName || e.name || "Component") + ")", n.propTypes = no, T.forwardRef((e, t) => T.createElement(n, {
		...e,
		ref: t
	}));
}
// node_modules/.pnpm/react-imask@7.6.1_react@18.3.1/node_modules/react-imask/esm/input.js
var so = oo((e) => {
	let { inputRef: t, ...n } = e;
	return T.createElement("input", {
		...n,
		ref: t
	});
}), co = T.forwardRef((e, t) => T.createElement(so, {
	...e,
	ref: t
})), lo = (e = {}) => Object.entries(e).reduce((e, [t, n]) => (n !== void 0 && (e[t] = n), e), {}), uo = (...e) => (t) => {
	e.filter((e) => typeof e == "function").forEach((e) => e(t));
}, fo = ({ defaultValue: e, value: t }) => {
	let [n, r] = (0, T.useState)(!!e || e === 0);
	return [!!t || t === 0 || n, (e) => r(!!e.target.value)];
}, po = (e, t) => {
	let [n, r] = (0, T.useState)(t || []), i = (e) => (r((t) => [...t, e]), e), a = () => {
		let t = sa(`${e}-`);
		return i(t);
	}, o = (e) => {
		r((t) => t.filter((t) => t !== e));
	};
	return [n, (e) => {
		let [t, n] = (0, T.useState)(e);
		return (0, T.useEffect)(() => (e ? i(e) : t || n(a()), () => o(t)), [t, e]), t;
	}];
}, mo = (e) => e, ho = /*#__PURE__*/ T.createContext({
	getControlProps: mo,
	useSetIsControlGroupEffect: () => {},
	getLabelProps: mo,
	getDescriptorProps: mo,
	hasFormGroupProvider: !1
}), go = () => T.useContext(ho);
function _o(e) {
	let [t, n] = (0, T.useState)(e);
	return [t, (e) => {
		(0, T.useEffect)(() => n(e), [e]);
	}];
}
function vo({ children: e, controlId: t, isInvalid: n, isValid: r, size: i }) {
	let a = (0, T.useMemo)(() => t || sa("form-field"), [t]), [o, s] = po(a), [c, l] = po(a), [u, d] = _o(!1), f = {
		getControlProps: (0, T.useCallback)((e) => {
			let t = u ? c : void 0;
			return lo({
				...e,
				"aria-describedby": (0, E.default)(e["aria-describedby"], o) || void 0,
				"aria-labelledby": (0, E.default)(e["aria-labelledby"], t) || void 0,
				id: a
			});
		}, [
			u,
			o,
			c,
			a
		]),
		getLabelProps: (e) => {
			let t = l(e?.id);
			return u ? {
				...e,
				id: t
			} : {
				...e,
				htmlFor: a
			};
		},
		getDescriptorProps: (e) => {
			let t = s(e?.id);
			return {
				...e,
				id: t
			};
		},
		useSetIsControlGroupEffect: d,
		isControlGroup: u,
		controlId: a,
		isInvalid: n,
		isValid: r,
		size: i,
		hasFormGroupProvider: !0
	};
	return /*#__PURE__*/ T.createElement(ho.Provider, { value: f }, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/constants.js
var yo = {
	SMALL: "sm",
	LARGE: "lg"
}, bo = {
	DEFAULT: "default",
	VALID: "valid",
	INVALID: "invalid",
	WARNING: "warning",
	CRITERIA_EMPTY: "criteria-empty",
	CRITERIA_VALID: "criteria-valid",
	CRITERIA_INVALID: "criteria-invalid"
}, xo = {
	[bo.DEFAULT]: null,
	[bo.VALID]: da,
	[bo.INVALID]: pa,
	[bo.WARNING]: _a,
	[bo.CRITERIA_EMPTY]: ga,
	[bo.CRITERIA_VALID]: fa,
	[bo.CRITERIA_INVALID]: ua
}, So = ({ isInvalid: e, isValid: t }) => t ? bo.VALID : e ? bo.INVALID : bo.DEFAULT;
function Co({ type: e, customIcon: t }) {
	if (t) return t;
	let n = xo[e];
	return n ? /*#__PURE__*/ T.createElement(ca, { src: n }) : null;
}
Co.propTypes = {
	type: B.default.oneOf(Object.values(bo)),
	customIcon: B.default.node
}, Co.defaultProps = {
	type: void 0,
	customIcon: void 0
};
function wo({ children: e, type: t, icon: n, muted: r, hasIcon: i, ...a }) {
	let o = (0, E.default)(a.className, "pgn__form-text", `pgn__form-text-${t}`, { "text-muted": r });
	return /*#__PURE__*/ T.createElement("div", {
		...a,
		className: o
	}, i && /*#__PURE__*/ T.createElement(Co, {
		customIcon: n,
		type: t
	}), /*#__PURE__*/ T.createElement("div", null, e));
}
wo.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	hasIcon: B.default.bool,
	type: B.default.oneOf([
		"default",
		"valid",
		"invalid",
		"warning",
		"criteria-empty",
		"criteria-valid",
		"criteria-invalid"
	]),
	icon: B.default.node,
	muted: B.default.bool
}, wo.defaultProps = {
	hasIcon: !0,
	type: "default",
	icon: void 0,
	className: void 0,
	muted: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlFeedback.js
function To({ children: e, ...t }) {
	let { getDescriptorProps: n, isInvalid: r, isValid: i } = go(), a = n(t), o = (0, E.default)("pgn__form-control-description", t.className), s = t.type || So({
		isInvalid: r,
		isValid: i
	});
	return /*#__PURE__*/ T.createElement(wo, {
		...a,
		className: o,
		type: s
	}, e);
}
To.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	hasIcon: B.default.bool,
	type: B.default.oneOf([
		"default",
		"valid",
		"invalid",
		"warning",
		"criteria-empty",
		"criteria-valid",
		"criteria-invalid"
	]),
	icon: B.default.node,
	muted: B.default.bool
}, To.defaultProps = {
	hasIcon: !0,
	type: void 0,
	icon: void 0,
	className: void 0,
	muted: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlFloatingLabel.js
function Eo({ children: e }) {
	let { controlId: t } = go();
	return /*#__PURE__*/ T.createElement("div", { className: "pgn__form-control-floating-label" }, /*#__PURE__*/ T.createElement("div", { className: "pgn__form-control-floating-label-content" }, /*#__PURE__*/ T.createElement("label", {
		className: "pgn__form-control-floating-label-text",
		htmlFor: t
	}, e)));
}
Eo.propTypes = { children: B.default.node.isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlDecorator.js
function Do({ children: e, location: t }) {
	return /*#__PURE__*/ T.createElement("div", { className: `pgn__form-control-decorator pgn__form-control-decorator-${t}` }, e);
}
Do.propTypes = {
	children: B.default.node.isRequired,
	location: B.default.oneOf(["leading", "trailing"])
}, Do.defaultProps = { location: "leading" };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlDecoratorGroup.js
function Oo({ children: e, leadingElement: t, trailingElement: n, floatingLabel: r, className: i, ...a }) {
	let o = go(a), s = a.size || o.size;
	return /*#__PURE__*/ T.createElement("div", {
		className: (0, E.default)("pgn__form-control-decorator-group", {
			"has-prepended-node": !!t,
			"has-appended-node": !!n,
			"has-leading-element": !!t,
			"has-trailing-element": !!n,
			"has-floating-label": !!r,
			"pgn__form-control-decorator-group-lg": s === yo.LARGE,
			"pgn__form-control-decorator-group-sm": s === yo.SMALL
		}, i),
		...a
	}, e, t && /*#__PURE__*/ T.createElement(Do, { location: "leading" }, t), n && /*#__PURE__*/ T.createElement(Do, { location: "trailing" }, n), r && /*#__PURE__*/ T.createElement(Eo, null, r));
}
Oo.propTypes = {
	children: B.default.node.isRequired,
	leadingElement: B.default.node,
	trailingElement: B.default.node,
	floatingLabel: B.default.node,
	className: B.default.string,
	size: B.default.oneOf([yo.SMALL, yo.LARGE])
}, Oo.defaultProps = {
	leadingElement: void 0,
	trailingElement: void 0,
	floatingLabel: void 0,
	className: void 0,
	size: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControl.js
var ko = /*#__PURE__*/ T.forwardRef(({ as: e, className: t, controlClassName: n, leadingElement: r, trailingElement: i, floatingLabel: a, autoResize: o, onChange: s, inputMask: c, ...l }, u) => {
	let { isInvalid: d, isValid: f, getControlProps: p, ...m } = go(), h = T.useRef(), g = u || h, _ = l.size || m.size, [v, y] = fo({
		defaultValue: l.defaultValue,
		value: l.value
	}), b = (0, T.useCallback)(() => {
		e === "textarea" && o && (!g.current.initialHeight && !g.current.offsets && (g.current.initialHeight = g.current.offsetHeight, g.current.offsets = g.current.offsetHeight - g.current.clientHeight), g.current.style.height = `${g.current.initialHeight}px`, g.current.style.height = `${g.current.scrollHeight + g.current.offsets}px`);
	}, [
		e,
		o,
		g
	]);
	(0, T.useEffect)(() => {
		b();
	}, [b]);
	let x = p({
		...l,
		onBlur: uo(y, l.onBlur)
	});
	return /*#__PURE__*/ T.createElement(Oo, {
		size: _,
		leadingElement: r,
		trailingElement: i,
		floatingLabel: a,
		className: t
	}, /*#__PURE__*/ T.createElement(Vr, {
		as: c ? co : e,
		ref: g,
		size: _,
		isInvalid: d,
		isValid: f,
		className: (0, E.default)(n, { "has-value": v }),
		onChange: (e) => {
			b(), s && s(e);
		},
		mask: c,
		...x
	}));
});
ko.Feedback = To, ko.Description = To, ko.propTypes = {
	className: B.default.string,
	as: B.default.elementType,
	onChange: B.default.func,
	defaultValue: B.default.oneOfType([B.default.string, B.default.number]),
	value: B.default.oneOfType([B.default.string, B.default.number]),
	id: B.default.string,
	controlClassName: B.default.string,
	size: B.default.oneOf(["sm", "lg"]),
	leadingElement: B.default.node,
	trailingElement: B.default.node,
	floatingLabel: B.default.node,
	plaintext: B.default.bool,
	isValid: B.default.bool,
	isInvalid: B.default.bool,
	autoResize: B.default.bool,
	inputMask: B.default.string
}, ko.defaultProps = {
	as: "input",
	className: void 0,
	id: void 0,
	controlClassName: void 0,
	onChange: void 0,
	defaultValue: void 0,
	value: void 0,
	size: void 0,
	leadingElement: void 0,
	trailingElement: void 0,
	floatingLabel: void 0,
	plaintext: !1,
	isValid: void 0,
	isInvalid: void 0,
	autoResize: !1,
	inputMask: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormLabel.js
function Ao({ children: e, isInline: t = !1, ...n }) {
	let { size: r, isControlGroup: i, getLabelProps: a } = go(), o = (0, E.default)("pgn__form-label", {
		"pgn__form-label-inline": t,
		"pgn__form-label-lg": r === yo.LARGE,
		"pgn__form-label-sm": r === yo.SMALL
	}, n.className), s = a({
		...n,
		className: o
	}), c = i ? "p" : "label";
	return /*#__PURE__*/ T.createElement(c, s, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormGroup.js
function jo({ children: e, controlId: t, isInvalid: n = !1, isValid: r = !1, size: i, as: a, ...o }) {
	return /*#__PURE__*/ T.createElement(a ?? "div", {
		...o,
		className: (0, E.default)("pgn__form-group", o.className)
	}, /*#__PURE__*/ T.createElement(vo, {
		controlId: t,
		isInvalid: n,
		isValid: r,
		size: i
	}, e));
}
var Mo = /*#__PURE__*/ T.createContext({
	getRadioControlProps: (e) => e,
	hasRadioSetProvider: !1
}), No = () => (0, T.useContext)(Mo);
function Po({ children: e, name: t, onBlur: n, onFocus: r, onChange: i, value: a, defaultValue: o }) {
	let s = !o && a !== void 0, c = {
		name: t,
		value: a,
		defaultValue: o,
		getRadioControlProps: (e) => ({
			...e,
			name: t,
			/* istanbul ignore next */
			onBlur: e.onBlur ? uo(n, e.onBlur) : n,
			/* istanbul ignore next */
			onFocus: e.onFocus ? uo(r, e.onFocus) : r,
			/* istanbul ignore next */
			onChange: e.onChange ? uo(i, e.onChange) : i,
			checked: s ? a === e.value : void 0,
			defaultChecked: s ? void 0 : o === e.value
		}),
		onBlur: n,
		onFocus: r,
		onChange: i,
		hasRadioSetProvider: !0
	};
	return /*#__PURE__*/ T.createElement(Mo.Provider, { value: c }, e);
}
Po.propTypes = {
	children: B.default.node.isRequired,
	name: B.default.string.isRequired,
	onBlur: B.default.func,
	onFocus: B.default.func,
	onChange: B.default.func,
	value: B.default.string,
	defaultValue: B.default.string
}, Po.defaultProps = {
	onBlur: void 0,
	onFocus: void 0,
	onChange: void 0,
	value: void 0,
	defaultValue: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormRadio.js
var Fo = /*#__PURE__*/ T.forwardRef((e, t) => {
	let { getControlProps: n } = go(), { getRadioControlProps: r, hasRadioSetProvider: i } = No(), a = n({
		...e,
		className: (0, E.default)("pgn__form-radio-input", e.className)
	});
	return i && (a = r(a)), /*#__PURE__*/ T.createElement("input", {
		...a,
		type: "radio",
		ref: t
	});
});
Fo.propTypes = { className: B.default.string }, Fo.defaultProps = { className: void 0 };
var Io = /*#__PURE__*/ T.forwardRef(({ children: e, className: t, controlClassName: n, labelClassName: r, description: i, isInvalid: a, isValid: o, ...s }, c) => /*#__PURE__*/ T.createElement(vo, {
	controlId: s.id,
	isInvalid: a,
	isValid: o
}, /*#__PURE__*/ T.createElement("div", { className: (0, E.default)("pgn__form-radio", t, {
	"pgn__form-control-valid": o,
	"pgn__form-control-invalid": a,
	"pgn__form-control-disabled": s.disabled
}) }, /*#__PURE__*/ T.createElement(Fo, {
	ref: c,
	className: n,
	...s
}), /*#__PURE__*/ T.createElement("div", null, /*#__PURE__*/ T.createElement(Ao, { className: r }, e), i && /*#__PURE__*/ T.createElement(To, { hasIcon: !1 }, i)))));
Io.propTypes = {
	id: B.default.string,
	children: B.default.node.isRequired,
	className: B.default.string,
	controlClassName: B.default.string,
	labelClassName: B.default.string,
	description: B.default.node,
	isInvalid: B.default.bool,
	isValid: B.default.bool,
	disabled: B.default.bool
}, Io.defaultProps = {
	id: void 0,
	className: void 0,
	controlClassName: void 0,
	labelClassName: void 0,
	description: void 0,
	isInvalid: !1,
	isValid: !1,
	disabled: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlSet.js
function Lo({ as: e, className: t, isInline: n, children: r, ...i }) {
	return /*#__PURE__*/ T.createElement(e, {
		className: (0, E.default)(t, {
			"pgn__form-control-set": !n,
			"pgn__form-control-set-inline": n
		}),
		...i
	}, r);
}
Lo.propTypes = {
	as: B.default.elementType,
	className: B.default.string,
	isInline: B.default.bool,
	children: B.default.node
}, Lo.defaultProps = {
	as: "div",
	className: void 0,
	isInline: !1,
	children: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormRadioSet.js
function Ro({ children: e, name: t, value: n, defaultValue: r, isInline: i, onChange: a, onFocus: o, onBlur: s, ...c }) {
	let { getControlProps: l, useSetIsControlGroupEffect: u } = go();
	u(!0);
	let d = l(c);
	return /*#__PURE__*/ T.createElement(Po, {
		name: t,
		value: n,
		defaultValue: r,
		onFocus: o,
		onBlur: s,
		onChange: a
	}, /*#__PURE__*/ T.createElement(Lo, {
		role: "radiogroup",
		isInline: i,
		...d
	}, e));
}
Ro.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	name: B.default.string.isRequired,
	value: B.default.string,
	defaultValue: B.default.string,
	isInline: B.default.bool,
	onChange: B.default.func,
	onFocus: B.default.func,
	onBlur: B.default.func
}, Ro.defaultProps = {
	className: void 0,
	value: void 0,
	defaultValue: void 0,
	isInline: !1,
	onChange: void 0,
	onFocus: void 0,
	onBlur: void 0
};
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/rng.js
var zo, Bo = /* @__PURE__ */ new Uint8Array(16);
function Vo() {
	if (!zo && (zo = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !zo)) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
	return zo(Bo);
}
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/stringify.js
var G = [];
for (let e = 0; e < 256; ++e) G.push((e + 256).toString(16).slice(1));
function Ho(e, t = 0) {
	return G[e[t + 0]] + G[e[t + 1]] + G[e[t + 2]] + G[e[t + 3]] + "-" + G[e[t + 4]] + G[e[t + 5]] + "-" + G[e[t + 6]] + G[e[t + 7]] + "-" + G[e[t + 8]] + G[e[t + 9]] + "-" + G[e[t + 10]] + G[e[t + 11]] + G[e[t + 12]] + G[e[t + 13]] + G[e[t + 14]] + G[e[t + 15]];
}
var Uo = { randomUUID: typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/v4.js
function Wo(e, t, n) {
	if (Uo.randomUUID && !t && !e) return Uo.randomUUID();
	e ||= {};
	let r = e.random || (e.rng || Vo)();
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		n ||= 0;
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return Ho(r);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/utils/propTypes/utils.js
var Go = (e, t, n) => ((r, i, a, ...o) => t(r) && r[i] === void 0 ? /* @__PURE__ */ Error(`${a}: ${i} is required when ${n}`) : e(r, i, a, ...o)), Ko = (e, t) => t.every((t) => e[t] !== void 0), qo = (e, t) => Go(e, (e) => Array.isArray(t) ? Ko(e, t) : e[t] === !0, `${t} ${Array.isArray(t) ? "are defined" : "is truthy"}`), Jo = /*#__PURE__*/ T.forwardRef(({ className: e, screenReaderText: t, ...n }, r) => {
	let i = {
		...n,
		className: (0, E.default)("pgn__spinner", e),
		role: t ? "status" : void 0
	};
	return /*#__PURE__*/ T.createElement(Si, {
		...i,
		ref: r
	}, t && /*#__PURE__*/ T.createElement("span", { className: "sr-only" }, t));
});
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useArrowKeyNavigationHook.js
function Yo({ event: e, currentIndex: t, activeElement: n }) {
	t !== -1 && (n.click(), e.preventDefault());
}
function Xo({ event: e, currentIndex: t, availableElements: n }) {
	t === -1 && n[0].focus();
	let r;
	(e.key === "ArrowDown" || e.key === "ArrowRight") && (r = n[(t + 1) % n.length]), (e.key === "ArrowUp" || e.key === "ArrowLeft") && (r = t - 1 < 0 ? n[t - 1 + n.length] : n[t - 1]), e.key === "End" && (r = n[n.length - 1]), e.key === "Home" && ([r] = n), r?.focus(), e.preventDefault();
}
function Zo({ event: e, ignoredKeys: t = [], parentNode: n, selectors: r = "a,button,input" }) {
	if (!n) return;
	let { key: i } = e;
	if (![
		"ArrowUp",
		"ArrowDown",
		"ArrowRight",
		"ArrowLeft",
		"Enter",
		"Home",
		"End"
	].includes(i) || t.includes(i)) return;
	let { activeElement: a } = document;
	if (!n.contains(a)) return;
	let o = n.querySelectorAll(r);
	if (!o.length) return;
	let s = Array.from(o).findIndex((e) => e === a);
	i === "Enter" && a && Yo({
		event: e,
		currentIndex: s,
		activeElement: a
	}), Xo({
		event: e,
		currentIndex: s,
		availableElements: o
	});
}
function Qo(e = {}) {
	let { selectors: t, ignoredKeys: n } = e, r = (0, T.useRef)();
	return (0, T.useEffect)(() => {
		let e = (e) => {
			Zo({
				event: e,
				ignoredKeys: n,
				parentNode: r.current,
				selectors: t
			});
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [n, t]), r;
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/messages.js
var $o = ji({
	iconButtonOpened: {
		id: "pgn.FormAutosuggest.iconButtonOpened",
		defaultMessage: "Open the options menu",
		description: "A message shown in case when the autosuggest menu is closed."
	},
	iconButtonClosed: {
		id: "pgn.FormAutosuggest.iconButtonClosed",
		defaultMessage: "Close the options menu",
		description: "A message shown in case when the autosuggest menu is opened."
	}
}), es = /*#__PURE__*/ (0, T.forwardRef)(({ children: e, arrowKeyNavigationSelector: t, ignoredArrowKeysNames: n, screenReaderText: r, value: i, isLoading: a, isValueRequired: o, valueRequiredErrorMessageText: s, isSelectionRequired: c, selectionRequiredErrorMessageText: l, hasCustomError: u, customErrorMessageText: d, onChange: f, helpMessage: p, ...m }, h) => {
	let g = Ei(), _ = (0, T.useRef)(), v = Qo({
		selectors: t,
		ignoredKeys: n
	}), [y, b] = (0, T.useState)(!1), [x, S] = (0, T.useState)(!1), [C, w] = (0, T.useState)(!1), [E, D] = (0, T.useState)(!1), [O, k] = (0, T.useState)(i?.userProvidedText || ""), [A, j] = (0, T.useState)([]), [M, N] = (0, T.useState)(null), [P, F] = (0, T.useState)(!0), [ee, I] = (0, T.useState)(""), L = (e) => {
		N(e);
	}, R = () => {
		j([]), b(!1), N(null);
	}, te = (e, t) => {
		let n = e.currentTarget.getAttribute("data-value"), r = e.currentTarget.id;
		w(!0), D(!0), k(n), f && (!i || i && n !== i.selectionValue) && f({
			userProvidedText: n,
			selectionValue: n,
			selectionId: r
		}), R(), t && t(e);
	};
	function ne(t = "") {
		let n = T.Children.map(e, (e) => {
			let { children: t, onClick: n, ...r } = e.props, i = e.props.id ?? Wo();
			return /*#__PURE__*/ T.cloneElement(e, {
				...r,
				children: t,
				"data-value": t,
				onClick: (e) => te(e, n),
				id: i,
				onFocus: () => L(i)
			});
		});
		return t.length > 0 && (n = n.filter((e) => e.props.children.toLowerCase().includes(t.toLowerCase()))), n;
	}
	let re = () => {
		j(ne(O)), F(!0), I(""), b(!0);
	}, ie = /*#__PURE__*/ T.createElement(ba, {
		className: "pgn__form-autosuggest__icon-button",
		"data-testid": "autosuggest-iconbutton",
		tabIndex: "-1",
		src: y ? ha : ma,
		iconAs: ca,
		size: "sm",
		variant: "secondary",
		alt: y ? g.formatMessage($o.iconButtonClosed) : g.formatMessage($o.iconButtonOpened),
		onClick: () => {
			y ? R() : re();
		}
	}), ae = () => {
		S(!0);
	}, oe = () => {
		u ? (F(!1), I(d)) : o && !C ? (F(!1), I(s)) : C && c && !E ? (F(!1), I(l)) : (F(!0), I(""));
	};
	(0, T.useImperativeHandle)(h, () => ({ updateErrorStateAndErrorMessage: oe }));
	let se = () => {
		S(!1), R(), oe();
	}, ce = (e) => {
		x && (e.key === "Escape" ? (e.preventDefault(), _ && _.current.focus(), R()) : e.key === "Tab" && se());
	}, le = (e) => {
		v.current && !v.current.contains(e.target) && x && se();
	};
	(0, T.useEffect)(() => (document.addEventListener("keydown", ce), document.addEventListener("click", le, !0), () => {
		document.removeEventListener("click", le, !0), document.removeEventListener("keydown", ce);
	})), (0, T.useEffect)(() => {
		k(i ? i.userProvidedText ?? "" : ""), w(!!i && !!i.userProvidedText), D(!!i && !!i.selectionValue);
	}, [i]);
	let ue = () => {
		re();
	}, de = (e) => {
		let t = e.target.value;
		if (!t.length) {
			k(""), w(!1), D(!1), j([]), R(), f && f({
				userProvidedText: "",
				selectionValue: "",
				selectionId: ""
			});
			return;
		}
		w(!0);
		let n = ne(t);
		j(n);
		let r = n.find((e) => e.props.children.toLowerCase() === t.toLowerCase());
		r ? (D(!0), k(r.props.children), f && f({
			userProvidedText: r.props.children,
			selectionValue: r.props.children,
			selectionId: r.props.id
		})) : (D(!1), k(t), f && f({
			userProvidedText: t,
			selectionValue: "",
			selectionId: ""
		}));
	}, { getControlProps: fe } = go(), pe = fe(m);
	return /*#__PURE__*/ T.createElement("div", {
		className: "pgn__form-autosuggest__wrapper",
		ref: v,
		onFocus: ae
	}, /*#__PURE__*/ T.createElement("div", {
		"aria-live": "assertive",
		className: "sr-only",
		"data-testid": "autosuggest-screen-reader-options-count"
	}, `${A.length} options found`), /*#__PURE__*/ T.createElement(vo, {
		controlId: pe.id,
		isInvalid: !P
	}, /*#__PURE__*/ T.createElement(ko, {
		ref: _,
		"aria-expanded": (A.length > 0).toString(),
		"aria-owns": "pgn__form-autosuggest__dropdown-box",
		role: "combobox",
		"aria-autocomplete": "list",
		autoComplete: "off",
		value: O,
		"aria-invalid": ee,
		"aria-activedescendant": M,
		onChange: de,
		onClick: ue,
		trailingElement: ie,
		"data-testid": "autosuggest-textbox-input",
		...pe
	}), p && P && /*#__PURE__*/ T.createElement(To, { type: "default" }, p), !P && /*#__PURE__*/ T.createElement(To, {
		type: "invalid",
		"feedback-for": pe.name
	}, ee)), /*#__PURE__*/ T.createElement("ul", {
		id: "pgn__form-autosuggest__dropdown-box",
		className: "pgn__form-autosuggest__dropdown",
		role: "listbox"
	}, a ? /*#__PURE__*/ T.createElement("div", { className: "pgn__form-autosuggest__dropdown-loading" }, /*#__PURE__*/ T.createElement(Jo, {
		animation: "border",
		variant: "dark",
		screenReaderText: r,
		"data-testid": "autosuggest-loading-spinner"
	})) : A.length > 0 && A));
});
es.defaultProps = {
	arrowKeyNavigationSelector: "a:not(:disabled),li:not(:disabled, .btn-icon),input:not(:disabled)",
	ignoredArrowKeysNames: ["ArrowRight", "ArrowLeft"],
	isLoading: !1,
	className: null,
	floatingLabel: null,
	onChange: null,
	helpMessage: "",
	placeholder: "",
	value: null,
	isValueRequired: !1,
	valueRequiredErrorMessageText: null,
	isSelectionRequired: !1,
	selectionRequiredErrorMessageText: null,
	hasCustomError: !1,
	customErrorMessageText: null,
	readOnly: !1,
	children: null,
	name: "form-autosuggest",
	screenReaderText: "loading"
}, es.propTypes = {
	arrowKeyNavigationSelector: B.default.string,
	ignoredArrowKeysNames: B.default.arrayOf(B.default.string),
	isLoading: B.default.bool,
	className: B.default.string,
	floatingLabel: B.default.string,
	onChange: B.default.func,
	helpMessage: B.default.string,
	placeholder: B.default.string,
	value: B.default.shape({
		userProvidedText: B.default.string,
		selectionValue: B.default.string,
		selectionId: B.default.string
	}),
	isValueRequired: B.default.bool,
	valueRequiredErrorMessageText: qo(B.default.string, "isValueRequired"),
	isSelectionRequired: B.default.bool,
	selectionRequiredErrorMessageText: qo(B.default.string, "isSelectionRequired"),
	hasCustomError: B.default.bool,
	customErrorMessageText: qo(B.default.string, "hasCustomError"),
	name: B.default.string,
	readOnly: B.default.bool,
	children: B.default.node,
	screenReaderText: B.default.string
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Menu/MenuItem.js
function ts({ as: e = "button", children: t, defaultSelected: n = !1, iconAfter: r, iconBefore: i, ...a }) {
	let o = (0, E.default)(a.className, "pgn__menu-item");
	return /*#__PURE__*/ (0, T.createElement)(e, {
		...a,
		className: o
	}, /*#__PURE__*/ T.createElement(T.Fragment, null, i && /*#__PURE__*/ T.createElement(ca, {
		className: "btn-icon-before",
		src: i
	}), /*#__PURE__*/ T.createElement("span", { className: "pgn__menu-item-text" }, t), /*#__PURE__*/ T.createElement("span", { className: "pgn__menu-item-content-spacer" }), r && /*#__PURE__*/ T.createElement(ca, {
		className: "btn-icon-after",
		src: r
	})));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormAutosuggestOption.js
function ns({ children: e, className: t, onClick: n, ...r }) {
	return /*#__PURE__*/ T.createElement(ts, {
		as: "li",
		"data-testid": "autosuggest-optionitem",
		role: "option",
		tabIndex: "-1",
		onClick: n,
		className: (0, E.default)(t, "dropdown-item"),
		...r
	}, e);
}
ns.defaultProps = {
	className: null,
	children: null,
	onClick: null
}, ns.propTypes = {
	className: B.default.string,
	children: B.default.string,
	onClick: B.default.func
};
var rs = /*#__PURE__*/ T.createContext({
	getCheckboxControlProps: (e) => e,
	hasCheckboxSetProvider: !1
}), is = () => (0, T.useContext)(rs);
function as({ children: e, name: t, onBlur: n, onFocus: r, onChange: i, value: a, defaultValue: o }) {
	let s = !o && Array.isArray(a), c = {
		name: t,
		value: a,
		defaultValue: o,
		getCheckboxControlProps: (e) => ({
			...e,
			name: t,
			/* istanbul ignore next */
			onBlur: e.onBlur ? uo(n, e.onBlur) : n,
			/* istanbul ignore next */
			onFocus: e.onFocus ? uo(r, e.onFocus) : r,
			/* istanbul ignore next */
			onChange: e.onChange ? uo(i, e.onChange) : i,
			checked: s ? a.includes(e.value) : void 0,
			defaultChecked: s ? void 0 : o && o.includes(e.value)
		}),
		onBlur: n,
		onFocus: r,
		onChange: i,
		hasCheckboxSetProvider: !0
	};
	return /*#__PURE__*/ T.createElement(rs.Provider, { value: c }, e);
}
as.propTypes = {
	children: B.default.node.isRequired,
	name: B.default.string,
	onBlur: B.default.func,
	onFocus: B.default.func,
	onChange: B.default.func,
	value: B.default.arrayOf(B.default.string),
	defaultValue: B.default.arrayOf(B.default.string)
}, as.defaultProps = {
	onBlur: void 0,
	name: void 0,
	onFocus: void 0,
	onChange: void 0,
	value: void 0,
	defaultValue: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormCheckbox.js
var os = /*#__PURE__*/ T.forwardRef(({ isIndeterminate: e, ...t }, n) => {
	let { getCheckboxControlProps: r, hasCheckboxSetProvider: i } = is(), a = T.useRef(), o = n || a, { getControlProps: s } = go(), c = s({
		...t,
		className: (0, E.default)("pgn__form-checkbox-input", t.className)
	});
	return i && (c = r(c)), T.useEffect(() => {
		o.current && (o.current.indeterminate = e);
	}, [o, e]), /*#__PURE__*/ T.createElement("input", {
		type: "checkbox",
		...c,
		ref: o
	});
});
os.propTypes = {
	isIndeterminate: B.default.bool,
	className: B.default.string
}, os.defaultProps = {
	isIndeterminate: !1,
	className: void 0
};
var ss = /*#__PURE__*/ T.forwardRef(({ children: e, className: t, controlClassName: n, labelClassName: r, description: i, isInvalid: a, isValid: o, controlAs: s, floatLabelLeft: c, ...l }, u) => {
	let { hasCheckboxSetProvider: d } = is(), { hasFormGroupProvider: f, useSetIsControlGroupEffect: p, getControlProps: m } = go();
	p(!0);
	let h = f && !d ? {
		...m({}),
		role: "group"
	} : {}, g = /*#__PURE__*/ T.createElement(s, {
		...l,
		className: n,
		ref: u
	});
	return /*#__PURE__*/ T.createElement(vo, {
		controlId: l.id,
		isInvalid: a,
		isValid: o
	}, /*#__PURE__*/ T.createElement("div", {
		className: (0, E.default)("pgn__form-checkbox", t, {
			"pgn__form-control-valid": o,
			"pgn__form-control-invalid": a,
			"pgn__form-control-disabled": l.disabled,
			"pgn__form-control-label-left": !!c
		}),
		...h
	}, g, /*#__PURE__*/ T.createElement("div", null, /*#__PURE__*/ T.createElement(Ao, { className: r }, e), i && /*#__PURE__*/ T.createElement(To, { hasIcon: !1 }, i))));
});
ss.propTypes = {
	id: B.default.string,
	children: B.default.node.isRequired,
	className: B.default.string,
	controlClassName: B.default.string,
	labelClassName: B.default.string,
	description: B.default.node,
	isInvalid: B.default.bool,
	isValid: B.default.bool,
	controlAs: B.default.elementType,
	floatLabelLeft: B.default.bool,
	disabled: B.default.bool
}, ss.defaultProps = {
	id: void 0,
	className: void 0,
	controlClassName: void 0,
	labelClassName: void 0,
	description: void 0,
	isInvalid: !1,
	isValid: !1,
	controlAs: os,
	floatLabelLeft: !1,
	disabled: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormSwitch.js
var cs = /*#__PURE__*/ T.forwardRef(({ isIndeterminate: e, ...t }, n) => {
	let r = T.useRef(), i = n || r, { getControlProps: a } = go(), o = a({
		...t,
		className: (0, E.default)("pgn__form-switch-input", t.className)
	});
	return T.useEffect(() => {
		i.current && (i.current.indeterminate = e);
	}, [i, e]), /*#__PURE__*/ T.createElement("input", {
		type: "checkbox",
		...o,
		ref: i
	});
});
cs.propTypes = {
	isIndeterminate: B.default.bool,
	className: B.default.string
}, cs.defaultProps = {
	isIndeterminate: !1,
	className: void 0
};
var ls = /*#__PURE__*/ T.forwardRef(({ children: e, className: t, helperText: n, ...r }, i) => /*#__PURE__*/ T.createElement("div", { className: "d-inline-flex flex-column" }, /*#__PURE__*/ T.createElement(ss, {
	className: (0, E.default)("pgn__form-switch", t),
	...r,
	role: "switch",
	ref: i,
	controlAs: cs,
	isValid: null,
	isInvalid: null,
	description: null
}, e), n && /*#__PURE__*/ T.createElement("div", { className: "pgn__form-switch-helper-text" }, n)));
ls.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	labelClassName: B.default.string,
	helperText: B.default.node,
	floatLabelLeft: B.default.bool
}, ls.defaultProps = {
	className: void 0,
	labelClassName: void 0,
	helperText: void 0,
	floatLabelLeft: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormCheckboxSet.js
function us({ children: e, name: t, value: n, defaultValue: r, isInline: i, onChange: a, onFocus: o, onBlur: s, ...c }) {
	let { getControlProps: l, useSetIsControlGroupEffect: u } = go();
	u(!0);
	let d = l(c);
	return /*#__PURE__*/ T.createElement(as, {
		name: t,
		value: n,
		defaultValue: r,
		onFocus: o,
		onBlur: s,
		onChange: a
	}, /*#__PURE__*/ T.createElement(Lo, {
		role: "group",
		isInline: i,
		...d
	}, e));
}
us.propTypes = {
	children: B.default.node.isRequired,
	className: B.default.string,
	name: B.default.string.isRequired,
	value: B.default.arrayOf(B.default.string),
	defaultValue: B.default.arrayOf(B.default.string),
	isInline: B.default.bool,
	onChange: B.default.func,
	onFocus: B.default.func,
	onBlur: B.default.func
}, us.defaultProps = {
	className: void 0,
	value: void 0,
	defaultValue: void 0,
	isInline: !1,
	onChange: void 0,
	onFocus: void 0,
	onBlur: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormSwitchSet.js
var ds = us, K = $r;
K.Control = ko, K.Radio = Io, K.RadioSet = Ro, K.Autosuggest = es, K.AutosuggestOption = ns, K.Checkbox = ss, K.CheckboxSet = us, K.Switch = ls, K.SwitchSet = ds, K.Label = Ao, K.Group = jo, K.Text = wo;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalContext.js
var fs = /*#__PURE__*/ T.createContext({
	onClose: () => {},
	isOpen: !1,
	isBlocking: !1
});
function ps({ onClose: e, isOpen: t, isBlocking: n = !1, children: r = null }) {
	let i = (0, T.useMemo)(() => ({
		onClose: e,
		isOpen: t,
		isBlocking: n
	}), [
		e,
		t,
		n
	]);
	return /*#__PURE__*/ T.createElement(fs.Provider, { value: i }, r);
}
// node_modules/.pnpm/react-remove-scroll-bar@2.3.8_@types+react@18.3.31_react@18.3.1/node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var ms = "right-scroll-bar-position", hs = "width-before-scroll-bar", gs = "with-scroll-bars-hidden", _s = "--removed-body-scroll-bar-size";
// node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@18.3.31_react@18.3.1/node_modules/use-callback-ref/dist/es2015/assignRef.js
function vs(e, t) {
	return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
// node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@18.3.31_react@18.3.1/node_modules/use-callback-ref/dist/es2015/useRef.js
function ys(e, t) {
	var n = (0, T.useState)(function() {
		return {
			value: e,
			callback: t,
			facade: {
				get current() {
					return n.value;
				},
				set current(e) {
					var t = n.value;
					t !== e && (n.value = e, n.callback(e, t));
				}
			}
		};
	})[0];
	return n.callback = t, n.facade;
}
// node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@18.3.31_react@18.3.1/node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var bs = typeof window < "u" ? T.useLayoutEffect : T.useEffect, xs = /* @__PURE__ */ new WeakMap();
function Ss(e, t) {
	var n = ys(t || null, function(t) {
		return e.forEach(function(e) {
			return vs(e, t);
		});
	});
	return bs(function() {
		var t = xs.get(n);
		if (t) {
			var r = new Set(t), i = new Set(e), a = n.current;
			r.forEach(function(e) {
				i.has(e) || vs(e, null);
			}), i.forEach(function(e) {
				r.has(e) || vs(e, a);
			});
		}
		xs.set(n, e);
	}, [e]), n;
}
// node_modules/.pnpm/use-sidecar@1.1.3_@types+react@18.3.31_react@18.3.1/node_modules/use-sidecar/dist/es2015/medium.js
function Cs(e) {
	return e;
}
function ws(e, t) {
	t === void 0 && (t = Cs);
	var n = [], r = !1;
	return {
		read: function() {
			if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			return n.length ? n[n.length - 1] : e;
		},
		useMedium: function(e) {
			var i = t(e, r);
			return n.push(i), function() {
				n = n.filter(function(e) {
					return e !== i;
				});
			};
		},
		assignSyncMedium: function(e) {
			for (r = !0; n.length;) {
				var t = n;
				n = [], t.forEach(e);
			}
			n = {
				push: function(t) {
					return e(t);
				},
				filter: function() {
					return n;
				}
			};
		},
		assignMedium: function(e) {
			r = !0;
			var t = [];
			if (n.length) {
				var i = n;
				n = [], i.forEach(e), t = n;
			}
			var a = function() {
				var n = t;
				t = [], n.forEach(e);
			}, o = function() {
				return Promise.resolve().then(a);
			};
			o(), n = {
				push: function(e) {
					t.push(e), o();
				},
				filter: function(e) {
					return t = t.filter(e), n;
				}
			};
		}
	};
}
function Ts(e, t) {
	return t === void 0 && (t = Cs), ws(e, t);
}
function Es(e) {
	e === void 0 && (e = {});
	var t = ws(null);
	return t.options = l({
		async: !0,
		ssr: !1
	}, e), t;
}
// node_modules/.pnpm/use-sidecar@1.1.3_@types+react@18.3.31_react@18.3.1/node_modules/use-sidecar/dist/es2015/exports.js
var Ds = function(e) {
	var t = e.sideCar, n = _(e, ["sideCar"]);
	if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
	var r = t.read();
	if (!r) throw Error("Sidecar medium not found");
	return T.createElement(r, l({}, n));
};
Ds.isSideCarExport = !0;
function Os(e, t) {
	return e.useMedium(t), Ds;
}
// node_modules/.pnpm/react-remove-scroll@2.7.2_@types+react@18.3.31_react@18.3.1/node_modules/react-remove-scroll/dist/es2015/medium.js
var ks = Es(), As = function() {}, js = T.forwardRef(function(e, t) {
	var n = T.useRef(null), r = T.useState({
		onScrollCapture: As,
		onWheelCapture: As,
		onTouchMoveCapture: As
	}), i = r[0], a = r[1], o = e.forwardProps, s = e.children, c = e.className, u = e.removeScrollBar, d = e.enabled, f = e.shards, p = e.sideCar, m = e.noRelative, h = e.noIsolation, g = e.inert, v = e.allowPinchZoom, y = e.as, b = y === void 0 ? "div" : y, x = e.gapMode, S = _(e, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]), C = p, w = Ss([n, t]), E = l(l({}, S), i);
	return T.createElement(T.Fragment, null, d && T.createElement(C, {
		sideCar: ks,
		removeScrollBar: u,
		shards: f,
		noRelative: m,
		noIsolation: h,
		inert: g,
		setCallbacks: a,
		allowPinchZoom: !!v,
		lockRef: n,
		gapMode: x
	}), o ? T.cloneElement(T.Children.only(s), l(l({}, E), { ref: w })) : T.createElement(b, l({}, E, {
		className: c,
		ref: w
	}), s));
});
js.defaultProps = {
	enabled: !0,
	removeScrollBar: !0,
	inert: !1
}, js.classNames = {
	fullWidth: hs,
	zeroRight: ms
};
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/constants.js
var Ms = "data-focus-lock", Ns = "data-focus-lock-disabled", Ps = "data-no-focus-lock", Fs = "data-autofocus-inside", Is = "data-no-autofocus", Ls = {
	width: "1px",
	height: "0px",
	padding: 0,
	overflow: "hidden",
	position: "fixed",
	top: "1px",
	left: "1px"
}, Rs = Ts({}, function(e) {
	return {
		target: e.target,
		currentTarget: e.currentTarget
	};
}), zs = Ts(), Bs = Ts(), Vs = Es({
	async: !0,
	ssr: typeof document < "u"
}), Hs = /*#__PURE__*/ (0, T.createContext)(void 0), Us = [], Ws = /*#__PURE__*/ (0, T.forwardRef)(function(e, t) {
	var n, r = (0, T.useState)(), i = r[0], a = r[1], o = (0, T.useRef)(), s = (0, T.useRef)(!1), c = (0, T.useRef)(null), l = (0, T.useState)({})[1], u = e.children, d = e.disabled, f = d !== void 0 && d, p = e.noFocusGuards, m = p !== void 0 && p, h = e.persistentFocus, g = h !== void 0 && h, _ = e.crossFrame, v = _ === void 0 || _, y = e.autoFocus, b = y === void 0 || y;
	e.allowTextSelection;
	var x = e.group, S = e.className, w = e.whiteList, E = e.hasPositiveIndices, D = e.shards, O = D === void 0 ? Us : D, k = e.as, A = k === void 0 ? "div" : k, j = e.lockProps, M = j === void 0 ? {} : j, N = e.sideCar, P = e.returnFocus, F = P !== void 0 && P, ee = e.focusOptions, I = e.onActivation, L = e.onDeactivation, R = (0, T.useState)({})[0], te = (0, T.useCallback)(function(e) {
		var t = e.captureFocusRestore;
		if (!c.current) {
			var n = document?.activeElement;
			c.current = n, n !== document.body && (c.current = t(n));
		}
		o.current && I && I(o.current), s.current = !0, l();
	}, [I]), ne = (0, T.useCallback)(function() {
		s.current = !1, L && L(o.current), l();
	}, [L]), re = (0, T.useCallback)(function(e) {
		var t = c.current;
		if (t) {
			var n = (typeof t == "function" ? t() : t) || document.body, r = typeof F == "function" ? F(n) : F;
			if (r) {
				var i = typeof r == "object" ? r : void 0;
				c.current = null, e ? Promise.resolve().then(function() {
					return n.focus(i);
				}) : n.focus(i);
			}
		}
	}, [F]), ie = (0, T.useCallback)(function(e) {
		s.current && Rs.useMedium(e);
	}, []), ae = zs.useMedium, oe = (0, T.useCallback)(function(e) {
		o.current !== e && (o.current = e, a(e));
	}, []), se = C((n = {}, n[Ns] = f && "disabled", n[Ms] = x, n), M), ce = m !== !0, le = ce && m !== "tail", ue = Ss([t, oe]), de = (0, T.useMemo)(function() {
		return {
			observed: o,
			shards: O,
			enabled: !f,
			get active() {
				return s.current;
			}
		};
	}, [
		f,
		s,
		O,
		o
	]);
	return /*#__PURE__*/ T.createElement(T.Fragment, null, ce && [/*#__PURE__*/ T.createElement("div", {
		key: "guard-first",
		"data-focus-guard": !0,
		tabIndex: f ? -1 : 0,
		style: Ls
	}), E ? /*#__PURE__*/ T.createElement("div", {
		key: "guard-nearest",
		"data-focus-guard": !0,
		tabIndex: f ? -1 : 1,
		style: Ls
	}) : null], !f && /*#__PURE__*/ T.createElement(N, {
		id: R,
		sideCar: Vs,
		observed: i,
		disabled: f,
		persistentFocus: g,
		crossFrame: v,
		autoFocus: b,
		whiteList: w,
		shards: O,
		onActivation: te,
		onDeactivation: ne,
		returnFocus: re,
		focusOptions: ee,
		noFocusGuards: m
	}), /*#__PURE__*/ T.createElement(A, C({ ref: ue }, se, {
		className: S,
		onBlur: ae,
		onFocus: ie
	}), /*#__PURE__*/ T.createElement(Hs.Provider, { value: de }, u)), le && /*#__PURE__*/ T.createElement("div", {
		"data-focus-guard": !0,
		tabIndex: f ? -1 : 0,
		style: Ls
	}));
});
Ws.propTypes = {};
// node_modules/.pnpm/react-focus-lock@2.13.7_@types+react@18.3.31_react@18.3.1/node_modules/react-focus-lock/dist/es2015/util.js
function Gs(e) {
	setTimeout(e, 1);
}
var Ks = function(e) {
	return e && "current" in e ? e.current : e;
}, qs = Ws, Js = Es(), Ys = "data-focus-on-hidden", Xs = { preventScroll: !0 }, Zs = T.forwardRef(function(e, t) {
	var n = T.useState(!1), r = n[0], i = n[1], a = T.useState(null), o = a[0], s = a[1], c = e.children, u = e.autoFocus, d = e.shards, f = e.crossFrame, p = e.enabled, m = p === void 0 || p, h = e.scrollLock, g = h === void 0 || h, v = e.focusLock, y = v === void 0 || v, b = e.returnFocus, x = b === void 0 || b, S = e.inert, C = e.allowPinchZoom, w = e.sideCar, E = e.className, D = e.shouldIgnore, O = e.preventScrollOnFocus, k = e.style, A = e.as, j = e.gapMode, M = _(e, [
		"children",
		"autoFocus",
		"shards",
		"crossFrame",
		"enabled",
		"scrollLock",
		"focusLock",
		"returnFocus",
		"inert",
		"allowPinchZoom",
		"sideCar",
		"className",
		"shouldIgnore",
		"preventScrollOnFocus",
		"style",
		"as",
		"gapMode"
	]), N = w, P = l(l({}, r), {
		as: A,
		style: k,
		sideCar: w,
		shards: d,
		allowPinchZoom: C,
		gapMode: j,
		inert: S,
		enabled: m && g
	}), F = T.useCallback(function(e) {
		s(e);
	}, []), ee = T.useCallback(function() {
		s(null);
	}, []);
	return T.createElement(T.Fragment, null, T.createElement(qs, {
		ref: t,
		sideCar: w,
		disabled: !(m && y),
		returnFocus: x,
		autoFocus: u,
		shards: d,
		crossFrame: f,
		onActivation: F,
		onDeactivation: ee,
		className: E,
		whiteList: D,
		lockProps: P,
		focusOptions: O ? Xs : void 0,
		as: js
	}, c), m && T.createElement(N, l({}, M, {
		sideCar: Js,
		setLockProps: i,
		shards: d,
		activeNode: o
	})));
});
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/typeof.js
function Qs(e) {
	"@babel/helpers - typeof";
	return Qs = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, Qs(e);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function $s(e, t) {
	if (Qs(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (Qs(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function ec(e) {
	var t = $s(e, "string");
	return Qs(t) == "symbol" ? t : t + "";
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/defineProperty.js
function tc(e, t, n) {
	return (t = ec(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/.pnpm/react-clientside-effect@1.2.8_react@18.3.1/node_modules/react-clientside-effect/lib/index.es.js
function nc(e, t) {
	function n(e) {
		return e.displayName || e.name || "Component";
	}
	return function(r) {
		var i = [], a;
		function o() {
			a = e(i.map(function(e) {
				return e.props;
			})), t(a);
		}
		var s = /*#__PURE__*/ function(e) {
			j(t, e);
			function t() {
				return e.apply(this, arguments) || this;
			}
			t.peek = function() {
				return a;
			};
			var n = t.prototype;
			return n.componentDidMount = function() {
				i.push(this), o();
			}, n.componentDidUpdate = function() {
				o();
			}, n.componentWillUnmount = function() {
				var e = i.indexOf(this);
				i.splice(e, 1), o();
			}, n.render = function() {
				return /*#__PURE__*/ T.createElement(r, this.props);
			}, t;
		}(T.PureComponent);
		return tc(s, "displayName", "SideEffect(" + n(r) + ")"), s;
	};
}
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/utils/array.js
var rc = function(e) {
	for (var t = Array(e.length), n = 0; n < e.length; ++n) t[n] = e[n];
	return t;
}, ic = function(e) {
	return Array.isArray(e) ? e : [e];
}, ac = function(e) {
	return Array.isArray(e) ? e[0] : e;
}, oc = function(e) {
	if (e.nodeType !== Node.ELEMENT_NODE) return !1;
	var t = window.getComputedStyle(e, null);
	return !t || !t.getPropertyValue ? !1 : t.getPropertyValue("display") === "none" || t.getPropertyValue("visibility") === "hidden";
}, sc = function(e) {
	return e.parentNode && e.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? e.parentNode.host : e.parentNode;
}, cc = function(e) {
	return e === document || e && e.nodeType === Node.DOCUMENT_NODE;
}, lc = function(e) {
	return e.hasAttribute("inert");
}, uc = function(e, t) {
	return !e || cc(e) || !oc(e) && !lc(e) && t(sc(e));
}, dc = function(e, t) {
	var n = e.get(t);
	if (n !== void 0) return n;
	var r = uc(t, dc.bind(void 0, e));
	return e.set(t, r), r;
}, fc = function(e, t) {
	return e && !cc(e) ? yc(e) ? t(sc(e)) : !1 : !0;
}, pc = function(e, t) {
	var n = e.get(t);
	if (n !== void 0) return n;
	var r = fc(t, pc.bind(void 0, e));
	return e.set(t, r), r;
}, mc = function(e) {
	return e.dataset;
}, hc = function(e) {
	return e.tagName === "BUTTON";
}, gc = function(e) {
	return e.tagName === "INPUT";
}, _c = function(e) {
	return gc(e) && e.type === "radio";
}, vc = function(e) {
	return !gc(e) && !hc(e) || e.type !== "hidden" && !e.disabled;
}, yc = function(e) {
	var t = e.getAttribute(Is);
	return ![
		!0,
		"true",
		""
	].includes(t);
}, bc = function(e) {
	return !!(e && mc(e)?.focusGuard);
}, xc = function(e) {
	return !bc(e);
}, Sc = function(e) {
	return !!e;
}, Cc = function(e, t) {
	var n = Math.max(0, e.tabIndex), r = Math.max(0, t.tabIndex), i = n - r, a = e.index - t.index;
	if (i) {
		if (!n) return 1;
		if (!r) return -1;
	}
	return i || a;
}, wc = function(e) {
	return e.tabIndex < 0 && !e.hasAttribute("tabindex") ? 0 : e.tabIndex;
}, Tc = function(e, t, n) {
	return rc(e).map(function(e, t) {
		var r = wc(e);
		return {
			node: e,
			index: t,
			tabIndex: n && r === -1 ? (e.dataset || {}).focusGuard ? 0 : -1 : r
		};
	}).filter(function(e) {
		return !t || e.tabIndex >= 0;
	}).sort(Cc);
}, Ec = "button:enabled,select:enabled,textarea:enabled,input:enabled,a[href],area[href],summary,iframe,object,embed,audio[controls],video[controls],[tabindex],[contenteditable],[autofocus]", Dc = `${Ec}, [data-focus-guard]`, Oc = function(e, t) {
	return rc((e.shadowRoot || e).children).reduce(function(e, n) {
		return e.concat(n.matches(t ? Dc : Ec) ? [n] : [], Oc(n));
	}, []);
}, kc = function(e, t) {
	return e instanceof HTMLIFrameElement && e.contentDocument?.body ? Ac([e.contentDocument.body], t) : [e];
}, Ac = function(e, t) {
	return e.reduce(function(e, n) {
		var r, i = Oc(n, t), a = (r = []).concat.apply(r, i.map(function(e) {
			return kc(e, t);
		}));
		return e.concat(a, n.parentNode ? rc(n.parentNode.querySelectorAll(Ec)).filter(function(e) {
			return e === n;
		}) : []);
	}, []);
}, jc = function(e) {
	return rc(e.querySelectorAll(`[${Fs}]`)).map(function(e) {
		return Ac([e]);
	}).reduce(function(e, t) {
		return e.concat(t);
	}, []);
}, Mc = function(e, t) {
	return rc(e).filter(function(e) {
		return dc(t, e);
	}).filter(function(e) {
		return vc(e);
	});
}, Nc = function(e, t) {
	return t === void 0 && (t = /* @__PURE__ */ new Map()), rc(e).filter(function(e) {
		return pc(t, e);
	});
}, Pc = function(e, t, n) {
	return Tc(Mc(Ac(e, n), t), !0, n);
}, Fc = function(e, t) {
	return Tc(Mc(Ac(e), t), !1);
}, Ic = function(e, t) {
	return Mc(jc(e), t);
}, Lc = function(e, t) {
	return e.shadowRoot ? Lc(e.shadowRoot, t) : Object.getPrototypeOf(e).contains !== void 0 && Object.getPrototypeOf(e).contains.call(e, t) ? !0 : rc(e.children).some(function(e) {
		if (e instanceof HTMLIFrameElement) {
			var n = e.contentDocument?.body;
			return n ? Lc(n, t) : !1;
		}
		return Lc(e, t);
	});
}, Rc = function(e) {
	for (var t = /* @__PURE__ */ new Set(), n = e.length, r = 0; r < n; r += 1) for (var i = r + 1; i < n; i += 1) {
		var a = e[r].compareDocumentPosition(e[i]);
		(a & Node.DOCUMENT_POSITION_CONTAINED_BY) > 0 && t.add(i), (a & Node.DOCUMENT_POSITION_CONTAINS) > 0 && t.add(r);
	}
	return e.filter(function(e, n) {
		return !t.has(n);
	});
}, zc = function(e) {
	return e.parentNode ? zc(e.parentNode) : e;
}, Bc = function(e) {
	return ic(e).filter(Boolean).reduce(function(e, t) {
		var n = t.getAttribute(Ms);
		return e.push.apply(e, n ? Rc(rc(zc(t).querySelectorAll(`[${Ms}="${n}"]:not([${Ns}="disabled"])`))) : [t]), e;
	}, []);
}, Vc = function(e) {
	try {
		return e();
	} catch {
		return;
	}
}, Hc = function(e) {
	if (e === void 0 && (e = document), e && e.activeElement) {
		var t = e.activeElement;
		return t.shadowRoot ? Hc(t.shadowRoot) : t instanceof HTMLIFrameElement && Vc(function() {
			return t.contentWindow.document;
		}) ? Hc(t.contentWindow.document) : t;
	}
}, Uc = function(e, t) {
	return e === t;
}, Wc = function(e, t) {
	return !!rc(e.querySelectorAll("iframe")).some(function(e) {
		return Uc(e, t);
	});
}, Gc = function(e, t) {
	return t === void 0 && (t = Hc(ac(e).ownerDocument)), !t || t.dataset && t.dataset.focusGuard ? !1 : Bc(e).some(function(e) {
		return Lc(e, t) || Wc(e, t);
	});
}, Kc = function(e) {
	e === void 0 && (e = document);
	var t = Hc(e);
	return t ? rc(e.querySelectorAll(`[${Ps}]`)).some(function(e) {
		return Lc(e, t);
	}) : !1;
}, qc = function(e, t) {
	return t.filter(_c).filter(function(t) {
		return t.name === e.name;
	}).filter(function(e) {
		return e.checked;
	})[0] || e;
}, Jc = function(e, t) {
	return _c(e) && e.name ? qc(e, t) : e;
}, Yc = function(e) {
	var t = /* @__PURE__ */ new Set();
	return e.forEach(function(n) {
		return t.add(Jc(n, e));
	}), e.filter(function(e) {
		return t.has(e);
	});
}, Xc = function(e) {
	return e[0] && e.length > 1 ? Jc(e[0], e) : e[0];
}, Zc = function(e, t) {
	return e.indexOf(Jc(t, e));
}, Qc = "NEW_FOCUS", $c = function(e, t, n, r, i) {
	var a = e.length, o = e[0], s = e[a - 1], c = bc(r);
	if (!(r && e.indexOf(r) >= 0)) {
		var l = r === void 0 ? -1 : n.indexOf(r), u = i ? n.indexOf(i) : l, d = i ? e.indexOf(i) : -1;
		if (l === -1) return d === -1 ? Qc : d;
		if (d === -1) return Qc;
		var f = l - u, p = n.indexOf(o), m = n.indexOf(s), h = Yc(n), g = r === void 0 ? -1 : h.indexOf(r), _ = i ? h.indexOf(i) : g, v = h.filter(function(e) {
			return e.tabIndex >= 0;
		}), y = r === void 0 ? -1 : v.indexOf(r), b = i ? v.indexOf(i) : y, x = y >= 0 && b >= 0 ? b - y : _ - g;
		if (!f && d >= 0 || t.length === 0) return d;
		var S = Zc(e, t[0]), C = Zc(e, t[t.length - 1]);
		if (l <= p && c && Math.abs(f) > 1) return C;
		if (l >= m && c && Math.abs(f) > 1) return S;
		if (f && Math.abs(x) > 1) return d;
		if (l <= p) return C;
		if (l > m) return S;
		if (f) return Math.abs(f) > 1 ? d : (a + d + f) % a;
	}
}, el = function(e) {
	return function(t) {
		var n = mc(t)?.autofocus;
		return t.autofocus || n !== void 0 && n !== "false" || e.indexOf(t) >= 0;
	};
}, tl = function(e, t, n) {
	var r = Nc(e.map(function(e) {
		return e.node;
	}).filter(el(n)));
	return r && r.length ? Xc(r) : Xc(Nc(t));
}, nl = function(e, t) {
	return t === void 0 && (t = []), t.push(e), e.parentNode && nl(e.parentNode.host || e.parentNode, t), t;
}, rl = function(e, t) {
	for (var n = nl(e), r = nl(t), i = 0; i < n.length; i += 1) {
		var a = n[i];
		if (r.indexOf(a) >= 0) return a;
	}
	return !1;
}, il = function(e, t, n) {
	var r = ic(e), i = ic(t), a = r[0], o = !1;
	return i.filter(Boolean).forEach(function(e) {
		o = rl(o || e, e) || o, n.filter(Boolean).forEach(function(e) {
			var t = rl(a, e);
			t && (o = !o || Lc(t, o) ? t : rl(t, o));
		});
	}), o;
}, al = function(e, t) {
	return e.reduce(function(e, n) {
		return e.concat(Ic(n, t));
	}, []);
}, ol = function(e, t) {
	var n = /* @__PURE__ */ new Map();
	return t.forEach(function(e) {
		return n.set(e.node, e);
	}), e.map(function(e) {
		return n.get(e);
	}).filter(Sc);
}, sl = function(e, t) {
	var n = Hc(ic(e).length > 0 ? document : ac(e).ownerDocument), r = Bc(e).filter(xc), i = il(n || e, e, r), a = /* @__PURE__ */ new Map(), o = Fc(r, a), s = o.filter(function(e) {
		var t = e.node;
		return xc(t);
	});
	if (s[0]) {
		var c = Fc([i], a).map(function(e) {
			return e.node;
		}), l = ol(c, s), u = l.map(function(e) {
			return e.node;
		}), d = l.filter(function(e) {
			return e.tabIndex >= 0;
		}).map(function(e) {
			return e.node;
		}), f = $c(u, d, c, n, t);
		if (f === "NEW_FOCUS") {
			var p = tl(o, d, al(r, a)) || tl(o, u, al(r, a));
			if (p) return { node: p };
			console.warn("focus-lock: cannot find any node to move focus into");
		} else return f === void 0 ? f : l[f];
	}
}, cl = function(e) {
	var t = Bc(e).filter(xc), n = Tc(Ac([il(e, e, t)], !0), !0, !0), r = Ac(t, !1);
	return n.map(function(e) {
		var t = e.node;
		return {
			node: t,
			index: e.index,
			lockItem: r.indexOf(t) >= 0,
			guard: bc(t)
		};
	});
}, ll = function(e, t) {
	e && ("focus" in e && e.focus(t), "contentWindow" in e && e.contentWindow && e.contentWindow.focus());
}, ul = 0, dl = !1, fl = function(e, t, n) {
	n === void 0 && (n = {});
	var r = sl(e, t);
	if (!dl && r) {
		if (ul > 2) {
			console.error("FocusLock: focus-fighting detected. Only one focus management system could be active. See https://github.com/theKashey/focus-lock/#focus-fighting"), dl = !0, setTimeout(function() {
				dl = !1;
			}, 1);
			return;
		}
		ul++, ll(r.node, n.focusOptions), ul--;
	}
};
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/return-focus.js
function pl(e) {
	if (!e) return null;
	if (typeof WeakRef > "u") return function() {
		return e || null;
	};
	var t = e ? new WeakRef(e) : null;
	return function() {
		return t?.deref() || null;
	};
}
var ml = function(e) {
	if (!e) return null;
	for (var t = [], n = e; n && n !== document.body;) t.push({
		current: pl(n),
		parent: pl(n.parentElement),
		left: pl(n.previousElementSibling),
		right: pl(n.nextElementSibling)
	}), n = n.parentElement;
	return {
		element: pl(e),
		stack: t,
		ownerDocument: e.ownerDocument
	};
}, hl = function(e) {
	if (e) for (var t = e.stack, n = e.ownerDocument, r = /* @__PURE__ */ new Map(), i = 0, a = t; i < a.length; i++) {
		var o = a[i], s = o.parent?.call(o);
		if (s && n.contains(s)) {
			for (var c = o.left?.call(o), l = o.current(), u = s.contains(l) ? l : void 0, d = o.right?.call(o), f = Pc([s], r), p = u ?? c?.nextElementSibling ?? d ?? c; p;) {
				for (var m = 0, h = f; m < h.length; m++) {
					var g = h[m];
					if (p?.contains(g.node)) return g.node;
				}
				p = p.nextElementSibling;
			}
			if (f.length) return f[0].node;
		}
	}
}, gl = function(e) {
	var t = ml(e);
	return function() {
		return hl(t);
	};
}, _l = function(e, t, n) {
	if (!e || !t) return console.error("no element or scope given"), {};
	var r = ic(t);
	if (r.every(function(t) {
		return !Lc(t, e);
	})) return console.error("Active element is not contained in the scope"), {};
	var i = n ? Pc(r, /* @__PURE__ */ new Map()) : Fc(r, /* @__PURE__ */ new Map()), a = i.findIndex(function(t) {
		return t.node === e;
	});
	if (a !== -1) return {
		prev: i[a - 1],
		next: i[a + 1],
		first: i[0],
		last: i[i.length - 1]
	};
}, vl = function(e, t) {
	var n = t ? Pc(ic(e), /* @__PURE__ */ new Map()) : Fc(ic(e), /* @__PURE__ */ new Map());
	return {
		first: n[0],
		last: n[n.length - 1]
	};
}, yl = function(e) {
	return Object.assign({
		scope: document.body,
		cycle: !0,
		onlyTabbable: !0
	}, e);
}, bl = function(e, t, n) {
	t === void 0 && (t = {});
	var r = yl(t), i = _l(e, r.scope, r.onlyTabbable);
	if (i) {
		var a = n(i, r.cycle);
		a && ll(a.node, r.focusOptions);
	}
}, xl = function(e, t) {
	t === void 0 && (t = {}), bl(e, t, function(e, t) {
		var n = e.next, r = e.first;
		return n || t && r;
	});
}, Sl = function(e, t) {
	t === void 0 && (t = {}), bl(e, t, function(e, t) {
		var n = e.prev, r = e.last;
		return n || t && r;
	});
}, Cl = function(e, t, n) {
	var r = vl(e, t.onlyTabbable ?? !0)[n];
	r && ll(r.node, t.focusOptions);
}, wl = function(e, t) {
	t === void 0 && (t = {}), Cl(e, t, "first");
}, Tl = function(e, t) {
	t === void 0 && (t = {}), Cl(e, t, "last");
}, El = function() {
	return document && document.activeElement === document.body;
}, Dl = function() {
	return El() || Kc();
}, Ol = null, q = null, kl = function() {
	return null;
}, Al = null, jl = !1, Ml = !1, Nl = function() {
	return !0;
}, Pl = function(e) {
	return (Ol.whiteList || Nl)(e);
}, Fl = function(e, t) {
	Al = {
		observerNode: e,
		portaledElement: t
	};
}, Il = function(e) {
	return Al && Al.portaledElement === e;
};
function Ll(e, t, n, r) {
	var i = null, a = e;
	do {
		var o = r[a];
		if (o.guard) o.node.dataset.focusAutoGuard && (i = o);
		else if (o.lockItem) {
			if (a !== e) return;
			i = null;
		} else break;
	} while ((a += n) !== t);
	i && (i.node.tabIndex = 0);
}
var Rl = function(e) {
	return e ? !!jl : jl === "meanwhile";
}, zl = function e(t, n, r) {
	return n && (n.host === t && (!n.activeElement || r.contains(n.activeElement)) || n.parentNode && e(t, n.parentNode, r));
}, Bl = function(e, t) {
	return t.some(function(t) {
		return zl(e, t, t);
	});
}, Vl = function(e) {
	return Fc(e, /* @__PURE__ */ new Map());
}, Hl = function(e) {
	return !Vl([e.parentNode]).some(function(t) {
		return t.node === e;
	});
}, Ul = function() {
	var e = !1;
	if (Ol) {
		var t = Ol, n = t.observed, r = t.persistentFocus, i = t.autoFocus, a = t.shards, o = t.crossFrame, s = t.focusOptions, c = t.noFocusGuards, l = n || Al && Al.portaledElement;
		if (El() && q && q !== document.body && (!document.body.contains(q) || Hl(q))) {
			var u = kl();
			u && u.focus();
		}
		var d = document && document.activeElement;
		if (l) {
			var f = [l].concat(a.map(Ks).filter(Boolean));
			if ((!d || Pl(d)) && (r || function() {
				if (!Rl(o) || !c || !q || Ml) return !1;
				var e = Vl(f), t = e.findIndex(function(e) {
					return e.node === q;
				});
				return t === 0 || t === e.length - 1;
			}() || !Dl() || !q && i) && (l && !(Gc(f) || d && Bl(d, f) || Il(d, l)) && (document && !q && d && !i ? (d.blur && d.blur(), document.body.focus()) : (e = fl(f, q, { focusOptions: s }), Al = {})), q = document && document.activeElement, q !== document.body && (kl = gl(q)), jl = !1), document && d !== document.activeElement && document.querySelector("[data-focus-auto-guard]")) {
				var p = document && document.activeElement, m = cl(f), h = m.map(function(e) {
					return e.node;
				}).indexOf(p);
				h > -1 && (m.filter(function(e) {
					var t = e.guard, n = e.node;
					return t && n.dataset.focusAutoGuard;
				}).forEach(function(e) {
					return e.node.removeAttribute("tabIndex");
				}), Ll(h, m.length, 1, m), Ll(h, -1, -1, m));
			}
		}
	}
	return e;
}, Wl = function(e) {
	Ul() && e && (e.stopPropagation(), e.preventDefault());
}, Gl = function() {
	return Gs(Ul);
}, Kl = function(e) {
	var t = e.target, n = e.currentTarget;
	n.contains(t) || Fl(n, t);
}, ql = function() {
	return null;
}, Jl = function() {
	Ml = !0;
}, Yl = function() {
	Ml = !1, jl = "just", Gs(function() {
		jl = "meanwhile";
	});
}, Xl = function() {
	document.addEventListener("focusin", Wl), document.addEventListener("focusout", Gl), window.addEventListener("focus", Jl), window.addEventListener("blur", Yl);
}, Zl = function() {
	document.removeEventListener("focusin", Wl), document.removeEventListener("focusout", Gl), window.removeEventListener("focus", Jl), window.removeEventListener("blur", Yl);
};
function Ql(e) {
	return e.filter(function(e) {
		return !e.disabled;
	});
}
var $l = {
	moveFocusInside: fl,
	focusInside: Gc,
	focusNextElement: xl,
	focusPrevElement: Sl,
	focusFirstElement: wl,
	focusLastElement: Tl,
	captureFocusRestore: gl
};
function eu(e) {
	var t = e.slice(-1)[0];
	t && !Ol && Xl();
	var n = Ol, r = n && t && t.id === n.id;
	Ol = t, n && !r && (n.onDeactivation(), e.filter(function(e) {
		return e.id === n.id;
	}).length || n.returnFocus(!t)), t ? (q = null, r && n.observed === t.observed || t.onActivation($l), Ul(!0), Gs(Ul)) : (Zl(), q = null);
}
Rs.assignSyncMedium(Kl), zs.assignMedium(Gl), Bs.assignMedium(function(e) {
	return e($l);
}), Os(Vs, nc(Ql, eu)(ql));
// node_modules/.pnpm/get-nonce@1.0.1/node_modules/get-nonce/dist/es2015/index.js
var tu = function() {
	if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
// node_modules/.pnpm/react-style-singleton@2.2.3_@types+react@18.3.31_react@18.3.1/node_modules/react-style-singleton/dist/es2015/singleton.js
function nu() {
	if (!document) return null;
	var e = document.createElement("style");
	e.type = "text/css";
	var t = tu();
	return t && e.setAttribute("nonce", t), e;
}
function ru(e, t) {
	e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function iu(e) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(e);
}
var au = function() {
	var e = 0, t = null;
	return {
		add: function(n) {
			e == 0 && (t = nu()) && (ru(t, n), iu(t)), e++;
		},
		remove: function() {
			e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
		}
	};
}, ou = function() {
	var e = au();
	return function(t, n) {
		T.useEffect(function() {
			return e.add(t), function() {
				e.remove();
			};
		}, [t && n]);
	};
}, su = function() {
	var e = ou();
	return function(t) {
		var n = t.styles, r = t.dynamic;
		return e(n, r), null;
	};
}, cu = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
}, lu = function(e) {
	return parseInt(e || "", 10) || 0;
}, uu = function(e) {
	var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], i = t[e === "padding" ? "paddingRight" : "marginRight"];
	return [
		lu(n),
		lu(r),
		lu(i)
	];
}, du = function(e) {
	if (e === void 0 && (e = "margin"), typeof window > "u") return cu;
	var t = uu(e), n = document.documentElement.clientWidth, r = window.innerWidth;
	return {
		left: t[0],
		top: t[1],
		right: t[2],
		gap: Math.max(0, r - n + t[2] - t[0])
	};
}, fu = su(), pu = "data-scroll-locked", mu = function(e, t, n, r) {
	var i = e.left, a = e.top, o = e.right, s = e.gap;
	return n === void 0 && (n = "margin"), `
  .${gs} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${pu}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
		t && `position: relative ${r};`,
		n === "margin" && `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
		n === "padding" && `padding-right: ${s}px ${r};`
	].filter(Boolean).join("")}
  }
  
  .${ms} {
    right: ${s}px ${r};
  }
  
  .${hs} {
    margin-right: ${s}px ${r};
  }
  
  .${ms} .${ms} {
    right: 0 ${r};
  }
  
  .${hs} .${hs} {
    margin-right: 0 ${r};
  }
  
  body[${pu}] {
    ${_s}: ${s}px;
  }
`;
}, hu = function() {
	var e = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(e) ? e : 0;
}, gu = function() {
	T.useEffect(function() {
		return document.body.setAttribute(pu, (hu() + 1).toString()), function() {
			var e = hu() - 1;
			e <= 0 ? document.body.removeAttribute(pu) : document.body.setAttribute(pu, e.toString());
		};
	}, []);
}, _u = function(e) {
	var t = e.noRelative, n = e.noImportant, r = e.gapMode, i = r === void 0 ? "margin" : r;
	gu();
	var a = T.useMemo(function() {
		return du(i);
	}, [i]);
	return T.createElement(fu, { styles: mu(a, !t, i, n ? "" : "!important") });
}, vu = !1;
if (typeof window < "u") try {
	var yu = Object.defineProperty({}, "passive", { get: function() {
		return vu = !0, !0;
	} });
	window.addEventListener("test", yu, yu), window.removeEventListener("test", yu, yu);
} catch {
	vu = !1;
}
var bu = vu ? { passive: !1 } : !1, xu = function(e) {
	return e.tagName === "TEXTAREA";
}, Su = function(e, t) {
	if (!(e instanceof Element)) return !1;
	var n = window.getComputedStyle(e);
	return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !xu(e) && n[t] === "visible");
}, Cu = function(e) {
	return Su(e, "overflowY");
}, wu = function(e) {
	return Su(e, "overflowX");
}, Tu = function(e, t) {
	var n = t.ownerDocument, r = t;
	do {
		if (typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host), Ou(e, r)) {
			var i = ku(e, r);
			if (i[1] > i[2]) return !0;
		}
		r = r.parentNode;
	} while (r && r !== n.body);
	return !1;
}, Eu = function(e) {
	return [
		e.scrollTop,
		e.scrollHeight,
		e.clientHeight
	];
}, Du = function(e) {
	return [
		e.scrollLeft,
		e.scrollWidth,
		e.clientWidth
	];
}, Ou = function(e, t) {
	return e === "v" ? Cu(t) : wu(t);
}, ku = function(e, t) {
	return e === "v" ? Eu(t) : Du(t);
}, Au = function(e, t) {
	return e === "h" && t === "rtl" ? -1 : 1;
}, ju = function(e, t, n, r, i) {
	var a = Au(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0;
	do {
		if (!s) break;
		var p = ku(e, s), m = p[0], h = p[1] - p[2] - a * m;
		(m || h) && Ou(e, s) && (d += h, f += m);
		var g = s.parentNode;
		s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
	} while (!c && s !== document.body || c && (t.contains(s) || t === s));
	return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l;
}, Mu = function(e) {
	return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Nu = function(e) {
	return [e.deltaX, e.deltaY];
}, Pu = function(e) {
	return e && "current" in e ? e.current : e;
}, Fu = function(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}, Iu = function(e) {
	return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, Lu = 0, Ru = [];
function zu(e) {
	var t = T.useRef([]), n = T.useRef([0, 0]), r = T.useRef(), i = T.useState(Lu++)[0], a = T.useState(su)[0], o = T.useRef(e);
	T.useEffect(function() {
		o.current = e;
	}, [e]), T.useEffect(function() {
		if (e.inert) {
			document.body.classList.add(`block-interactivity-${i}`);
			var t = m([e.lockRef.current], (e.shards || []).map(Pu), !0).filter(Boolean);
			return t.forEach(function(e) {
				return e.classList.add(`allow-interactivity-${i}`);
			}), function() {
				document.body.classList.remove(`block-interactivity-${i}`), t.forEach(function(e) {
					return e.classList.remove(`allow-interactivity-${i}`);
				});
			};
		}
	}, [
		e.inert,
		e.lockRef.current,
		e.shards
	]);
	var s = T.useCallback(function(e, t) {
		if ("touches" in e && e.touches.length === 2 || e.type === "wheel" && e.ctrlKey) return !o.current.allowPinchZoom;
		var i = Mu(e), a = n.current, s = "deltaX" in e ? e.deltaX : a[0] - i[0], c = "deltaY" in e ? e.deltaY : a[1] - i[1], l, u = e.target, d = Math.abs(s) > Math.abs(c) ? "h" : "v";
		if ("touches" in e && d === "h" && u.type === "range") return !1;
		var f = window.getSelection(), p = f && f.anchorNode;
		if (p && (p === u || p.contains(u))) return !1;
		var m = Tu(d, u);
		if (!m) return !0;
		if (m ? l = d : (l = d === "v" ? "h" : "v", m = Tu(d, u)), !m) return !1;
		if (!r.current && "changedTouches" in e && (s || c) && (r.current = l), !l) return !0;
		var h = r.current || l;
		return ju(h, t, e, h === "h" ? s : c, !0);
	}, []), c = T.useCallback(function(e) {
		var n = e;
		if (Ru.length && Ru[Ru.length - 1] === a) {
			var r = "deltaY" in n ? Nu(n) : Mu(n), i = t.current.filter(function(e) {
				return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && Fu(e.delta, r);
			})[0];
			if (i && i.should) n.cancelable && n.preventDefault();
			else if (!i) {
				var c = (o.current.shards || []).map(Pu).filter(Boolean).filter(function(e) {
					return e.contains(n.target);
				});
				(c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) && n.cancelable && n.preventDefault();
			}
		}
	}, []), l = T.useCallback(function(e, n, r, i) {
		var a = {
			name: e,
			delta: n,
			target: r,
			should: i,
			shadowParent: Bu(r)
		};
		t.current.push(a), setTimeout(function() {
			t.current = t.current.filter(function(e) {
				return e !== a;
			});
		}, 1);
	}, []), u = T.useCallback(function(e) {
		n.current = Mu(e), r.current = void 0;
	}, []), d = T.useCallback(function(t) {
		l(t.type, Nu(t), t.target, s(t, e.lockRef.current));
	}, []), f = T.useCallback(function(t) {
		l(t.type, Mu(t), t.target, s(t, e.lockRef.current));
	}, []);
	T.useEffect(function() {
		return Ru.push(a), e.setCallbacks({
			onScrollCapture: d,
			onWheelCapture: d,
			onTouchMoveCapture: f
		}), document.addEventListener("wheel", c, bu), document.addEventListener("touchmove", c, bu), document.addEventListener("touchstart", u, bu), function() {
			Ru = Ru.filter(function(e) {
				return e !== a;
			}), document.removeEventListener("wheel", c, bu), document.removeEventListener("touchmove", c, bu), document.removeEventListener("touchstart", u, bu);
		};
	}, []);
	var p = e.removeScrollBar, h = e.inert;
	return T.createElement(T.Fragment, null, h ? T.createElement(a, { styles: Iu(i) }) : null, p ? T.createElement(_u, {
		noRelative: e.noRelative,
		gapMode: e.gapMode
	}) : null);
}
function Bu(e) {
	for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
	return t;
}
Os(ks, zu);
// node_modules/.pnpm/aria-hidden@1.2.6/node_modules/aria-hidden/dist/es2015/index.js
var Vu = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, Hu = /* @__PURE__ */ new WeakMap(), Uu = /* @__PURE__ */ new WeakMap(), Wu = {}, Gu = 0, Ku = function(e) {
	return e && (e.host || Ku(e.parentNode));
}, qu = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = Ku(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, Ju = function(e, t, n, r) {
	var i = qu(t, Array.isArray(e) ? e : [e]);
	Wu[n] || (Wu[n] = /* @__PURE__ */ new WeakMap());
	var a = Wu[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (Hu.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				Hu.set(e, c), a.set(e, l), o.push(e), c === 1 && i && Uu.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), Gu++, function() {
		o.forEach(function(e) {
			var t = Hu.get(e) - 1, i = a.get(e) - 1;
			Hu.set(e, t), a.set(e, i), t || (Uu.has(e) || e.removeAttribute(r), Uu.delete(e)), i || e.removeAttribute(n);
		}), Gu--, Gu || (Hu = /* @__PURE__ */ new WeakMap(), Hu = /* @__PURE__ */ new WeakMap(), Uu = /* @__PURE__ */ new WeakMap(), Wu = {});
	};
}, Yu = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || Vu(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), Ju(r, i, n, "aria-hidden")) : function() {
		return null;
	};
}, Xu = su(), Zu = "\n [" + Ys + "] {\n   pointer-events: none !important;\n }\n", Qu = function() {
	return T.createElement(Xu, { styles: Zu });
}, $u = function(e) {
	return "current" in e ? e.current : e;
};
function ed(e) {
	var t = e.setLockProps, n = e.onEscapeKey, r = e.onClickOutside, i = e.shards, a = e.onActivation, o = e.onDeactivation, s = e.noIsolation, c = e.activeNode, l = (0, T.useRef)(null), u = (0, T.useRef)(0);
	return T.useEffect(function() {
		var e = function(e) {
			e.defaultPrevented || (e.code === "Escape" || e.key === "Escape" || e.keyCode === 27) && n && n(e);
		}, t = function(e) {
			e.defaultPrevented || e.target === l.current || e instanceof MouseEvent && e.button !== 0 || i && i.map($u).some(function(t) {
				return t && t.contains(e.target) || t === e.target;
			}) || r && r(e);
		}, a = function(e) {
			t(e), u.current = e.touches.length;
		}, o = function(e) {
			u.current = e.touches.length;
		};
		if (c) return c.ownerDocument.addEventListener("keydown", e), c.ownerDocument.addEventListener("mousedown", t), c.ownerDocument.addEventListener("touchstart", a), c.ownerDocument.addEventListener("touchend", o), function() {
			c.ownerDocument.removeEventListener("keydown", e), c.ownerDocument.removeEventListener("mousedown", t), c.ownerDocument.removeEventListener("touchstart", a), c.ownerDocument.removeEventListener("touchend", o);
		};
	}, [
		c,
		r,
		n
	]), (0, T.useEffect)(function() {
		if (c) return a && a(c), function() {
			o && o();
		};
	}, [!!c]), (0, T.useEffect)(function() {
		if (!s && c) return Yu(d([c], (i || []).map($u)), c.ownerDocument.body, Ys);
	}, [c, s]), (0, T.useEffect)(function() {
		return t({
			onMouseDown: function(e) {
				l.current = e.target;
			},
			onTouchStart: function(e) {
				l.current = e.target;
			}
		}), function() {
			t(!1);
		};
	}, []), T.createElement(Qu, null);
}
// node_modules/.pnpm/react-focus-on@3.10.2_@types+react@18.3.31_react@18.3.1/node_modules/react-focus-on/dist/es2015/sidecar.js
var td = Os(Js, ed), nd = function(e) {
	return T.createElement(td, l({}, e));
}, rd = T.forwardRef(function(e, t) {
	return T.createElement(Zs, l({}, e, {
		ref: t,
		sideCar: nd
	}));
}), id = class extends T.Component {
	constructor(e) {
		// istanbul ignore if
		if (super(e), this.rootName = "paragon-portal-root", typeof document > "u") this.rootElement = null;
		else if (document.getElementById(this.rootName)) this.rootElement = document.getElementById(this.rootName);
		else {
			let e = document.createElement("div");
			e.setAttribute("id", this.rootName), this.rootElement = document.body.appendChild(e);
		}
	}
	render() {
		// istanbul ignore next
		return this.rootElement ? /*#__PURE__*/ le.createPortal(this.props.children, this.rootElement) : null;
	}
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalLayer.js
function ad({ onClick: e }) {
	return /*#__PURE__*/ T.createElement("div", {
		className: "pgn__modal-backdrop",
		onClick: e,
		onKeyDown: e,
		"data-testid": "modal-backdrop",
		role: "presentation"
	});
}
// istanbul ignore next
function od({ children: e = null }) {
	return /*#__PURE__*/ T.createElement("div", { className: "pgn__modal-content-container" }, e);
}
function sd({ children: e, onClose: t, isOpen: n, isBlocking: r = !1, zIndex: i }) {
	if ((0, T.useEffect)(() => (n ? document.body.classList.add("pgn__hidden-scroll-padding-right") : document.body.classList.remove("pgn__hidden-scroll-padding-right"), () => {
		document.body.classList.remove("pgn__hidden-scroll-padding-right");
	}), [n]), !n) return null;
	let a = r ? void 0 : t;
	return /*#__PURE__*/ T.createElement(ps, {
		onClose: t,
		isOpen: n,
		isBlocking: r
	}, /*#__PURE__*/ T.createElement(id, null, /*#__PURE__*/ T.createElement(rd, {
		allowPinchZoom: !0,
		scrollLock: !0,
		enabled: n,
		onEscapeKey: a,
		onClickOutside: a,
		className: (0, E.default)("pgn__modal-layer", i ? `zindex-${i}` : "")
	}, /*#__PURE__*/ T.createElement(od, null, /*#__PURE__*/ T.createElement(ad, { onClick: a }), e))));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalCloseButton.js
var cd = /*#__PURE__*/ T.forwardRef(({ as: e, children: t, ...n }, r) => {
	let { onClose: i } = (0, T.useContext)(fs), a = e, o = {
		...n,
		className: (0, E.default)("pgn__modal-close-button", n.className),
		onClick: () => {
			i(), n.onClick && n.onClick();
		},
		ref: r
	};
	return /*#__PURE__*/ T.createElement(a, o, t);
});
cd.propTypes = {
	as: B.default.elementType,
	children: B.default.node,
	className: B.default.string,
	onClick: B.default.func
}, cd.defaultProps = {
	as: la,
	onClick: void 0,
	className: void 0,
	children: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeader.js
var ld = /*#__PURE__*/ T.forwardRef(({ as: e = "div", children: t, ...n }, r) => /*#__PURE__*/ T.createElement(e, {
	...n,
	ref: r,
	className: (0, E.default)("pgn__modal-header", n.className)
}, t));
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogTitle.js
function ud({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ T.createElement(e, {
		...n,
		className: (0, E.default)("pgn__modal-title", n.className)
	}, t);
}
ud.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, ud.defaultProps = {
	as: "h2",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogFooter.js
function dd({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ T.createElement(e, {
		...n,
		className: (0, E.default)("pgn__modal-footer", n.className)
	}, t);
}
dd.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, dd.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useIsVisibleHook.js
var fd = (e = !0) => {
	let t = (0, T.useRef)(null), [n, r] = (0, T.useState)(e);
	return (0, T.useEffect)(() => {
		try {
			if (t.current) {
				let e = new IntersectionObserver((e) => {
					e.forEach(({ isIntersecting: e }) => {
						r(e);
					});
				}, {});
				return e.observe(t.current), () => {
					e.disconnect();
				};
			}
		} catch (e) {
			if (!(e instanceof ReferenceError)) throw e;
		}
		return () => {};
	}, []), [n, t];
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogBody.js
function pd({ as: e, children: t, ...n }) {
	let [r, i] = fd(), [a, o] = fd(), s = (0, E.default)("pgn__modal-body", n.className, {
		"pgn__modal-body-scroll-top": r,
		"pgn__modal-body-scroll-bottom": a
	});
	return /*#__PURE__*/ T.createElement(e, {
		...n,
		className: s
	}, /*#__PURE__*/ T.createElement(T.Fragment, null, /*#__PURE__*/ T.createElement("div", { ref: i }), /*#__PURE__*/ T.createElement("div", { className: "pgn__modal-body-content" }, t), /*#__PURE__*/ T.createElement("div", { ref: o })));
}
pd.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, pd.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeroContent.js
function md({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ T.createElement(e, {
		...n,
		className: (0, E.default)("pgn__modal-hero-content", n.className)
	}, t);
}
md.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, md.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeroBackground.js
function hd({ as: e, backgroundSrc: t, children: n, ...r }) {
	return /*#__PURE__*/ T.createElement(e, {
		...r,
		className: (0, E.default)("pgn__modal-hero-bg", r.className),
		style: {
			backgroundImage: t ? `url(${t})` : void 0,
			...r.style
		}
	}, n);
}
hd.propTypes = {
	as: B.default.elementType,
	backgroundSrc: B.default.string,
	children: B.default.node,
	className: B.default.string,
	style: B.default.shape({})
}, hd.defaultProps = {
	as: "div",
	backgroundSrc: void 0,
	children: null,
	className: void 0,
	style: {}
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHero.js
function gd({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ T.createElement(e, {
		...n,
		className: (0, E.default)("pgn__modal-hero", n.className)
	}, t);
}
gd.propTypes = {
	as: B.default.elementType,
	children: B.default.node.isRequired,
	className: B.default.string
}, gd.defaultProps = {
	as: "div",
	className: void 0
}, gd.Content = md, gd.Background = hd;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/messages.js
var _d = ji({ closeButtonText: {
	id: "pgn.Modal.closeButon",
	defaultMessage: "Close",
	description: "Accessible name for the close button in the modal dialog"
} });
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialog.js
function vd({ children: e, title: t, isOpen: n = !1, onClose: r, size: i = "md", variant: a = "default", hasCloseButton: o = !0, closeLabel: s, isFullscreenScroll: c = !1, className: l, isFullscreenOnMobile: u = !1, isBlocking: d = !1, zIndex: f, isOverflowVisible: p }) {
	let m = Ei(), h = s || m.formatMessage(_d.closeButtonText), g = aa({ query: "(max-width: 767.98px)" }), _ = u && g;
	return /*#__PURE__*/ T.createElement(sd, {
		isOpen: n,
		onClose: r,
		isBlocking: d,
		zIndex: f
	}, /*#__PURE__*/ T.createElement("div", {
		role: "dialog",
		"aria-label": t,
		className: (0, E.default)("pgn__modal", {
			[`pgn__modal-${_ ? "fullscreen" : i}`]: i,
			[`pgn__modal-${a}`]: a,
			"pgn__modal-scroll-fullscreen": c,
			"pgn__modal-visible-overflow": p
		}, l)
	}, o && /*#__PURE__*/ T.createElement("div", { className: "pgn__modal-close-container" }, /*#__PURE__*/ T.createElement(cd, {
		as: ba,
		iconAs: ca,
		invertColors: a === "dark",
		src: pa,
		alt: h
	})), e));
}
vd.Header = ld, vd.Title = ud, vd.Footer = dd, vd.CloseButton = cd, vd.Body = pd, vd.Hero = gd;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/StandardModal.js
var yd = "Close";
function bd({ children: e, footerNode: t, beforeBodyNode: n, afterBodyNode: r, ...i }) {
	return /*#__PURE__*/ T.createElement(vd, { ...i }, /*#__PURE__*/ T.createElement(vd.Header, null, /*#__PURE__*/ T.createElement(vd.Title, null, i.title)), n, /*#__PURE__*/ T.createElement(vd.Body, null, e), r, t && /*#__PURE__*/ T.createElement(vd.Footer, null, t));
}
bd.propTypes = {
	children: B.default.node.isRequired,
	title: B.default.string.isRequired,
	onClose: B.default.func.isRequired,
	isOpen: B.default.bool,
	hasCloseButton: B.default.bool,
	size: B.default.oneOf([
		"sm",
		"md",
		"lg",
		"xl",
		"fullscreen"
	]),
	variant: B.default.oneOf([
		"default",
		"warning",
		"danger",
		"success",
		"dark"
	]),
	closeLabel: B.default.string,
	className: B.default.string,
	isFullscreenScroll: B.default.bool,
	footerNode: B.default.node,
	beforeBodyNode: B.default.node,
	afterBodyNode: B.default.node
}, bd.defaultProps = {
	isOpen: !1,
	hasCloseButton: !0,
	size: "md",
	variant: "default",
	closeLabel: yd,
	className: void 0,
	isFullscreenScroll: !1,
	footerNode: null,
	beforeBodyNode: null,
	afterBodyNode: null
};
// node_modules/.pnpm/deepmerge@2.2.1/node_modules/deepmerge/dist/es.js
var xd = function(e) {
	return Sd(e) && !Cd(e);
};
function Sd(e) {
	return !!e && typeof e == "object";
}
function Cd(e) {
	var t = Object.prototype.toString.call(e);
	return t === "[object RegExp]" || t === "[object Date]" || Td(e);
}
var wd = typeof Symbol == "function" && Symbol.for ? Symbol.for("react.element") : 60103;
function Td(e) {
	return e.$$typeof === wd;
}
function Ed(e) {
	return Array.isArray(e) ? [] : {};
}
function Dd(e, t) {
	return t.clone !== !1 && t.isMergeableObject(e) ? Ad(Ed(e), e, t) : e;
}
function Od(e, t, n) {
	return e.concat(t).map(function(e) {
		return Dd(e, n);
	});
}
function kd(e, t, n) {
	var r = {};
	return n.isMergeableObject(e) && Object.keys(e).forEach(function(t) {
		r[t] = Dd(e[t], n);
	}), Object.keys(t).forEach(function(i) {
		r[i] = !n.isMergeableObject(t[i]) || !e[i] ? Dd(t[i], n) : Ad(e[i], t[i], n);
	}), r;
}
function Ad(e, t, n) {
	n ||= {}, n.arrayMerge = n.arrayMerge || Od, n.isMergeableObject = n.isMergeableObject || xd;
	var r = Array.isArray(t);
	return r === Array.isArray(e) ? r ? n.arrayMerge(e, t, n) : kd(e, t, n) : Dd(t, n);
}
Ad.all = function(e, t) {
	if (!Array.isArray(e)) throw Error("first argument should be an array");
	return e.reduce(function(e, n) {
		return Ad(e, n, t);
	}, {});
};
var jd = Ad, Md = typeof globalThis == "object" && globalThis && globalThis.Object === Object && globalThis, Nd = typeof self == "object" && self && self.Object === Object && self, Pd = Md || Nd || Function("return this")(), Fd = Pd.Symbol, Id = Object.prototype, Ld = Id.hasOwnProperty, Rd = Id.toString, zd = Fd ? Fd.toStringTag : void 0;
function Bd(e) {
	var t = Ld.call(e, zd), n = e[zd];
	try {
		e[zd] = void 0;
		var r = !0;
	} catch {}
	var i = Rd.call(e);
	return r && (t ? e[zd] = n : delete e[zd]), i;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
var Vd = Object.prototype.toString;
function Hd(e) {
	return Vd.call(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetTag.js
var Ud = "[object Null]", Wd = "[object Undefined]", Gd = Fd ? Fd.toStringTag : void 0;
function Kd(e) {
	return e == null ? e === void 0 ? Wd : Ud : Gd && Gd in Object(e) ? Bd(e) : Hd(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overArg.js
function qd(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getPrototype.js
var Jd = qd(Object.getPrototypeOf, Object);
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObjectLike.js
function Yd(e) {
	return typeof e == "object" && !!e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isPlainObject.js
var Xd = "[object Object]", Zd = Function.prototype, Qd = Object.prototype, $d = Zd.toString, ef = Qd.hasOwnProperty, tf = $d.call(Object);
function nf(e) {
	if (!Yd(e) || Kd(e) != Xd) return !1;
	var t = Jd(e);
	if (t === null) return !0;
	var n = ef.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && $d.call(n) == tf;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheClear.js
function rf() {
	this.__data__ = [], this.size = 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/eq.js
function af(e, t) {
	return e === t || e !== e && t !== t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assocIndexOf.js
function of(e, t) {
	for (var n = e.length; n--;) if (af(e[n][0], t)) return n;
	return -1;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheDelete.js
var sf = Array.prototype.splice;
function cf(e) {
	var t = this.__data__, n = of(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : sf.call(t, n, 1), --this.size, !0);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheGet.js
function lf(e) {
	var t = this.__data__, n = of(t, e);
	return n < 0 ? void 0 : t[n][1];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheHas.js
function uf(e) {
	return of(this.__data__, e) > -1;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheSet.js
function df(e, t) {
	var n = this.__data__, r = of(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_ListCache.js
function ff(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
ff.prototype.clear = rf, ff.prototype.delete = cf, ff.prototype.get = lf, ff.prototype.has = uf, ff.prototype.set = df;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackClear.js
function pf() {
	this.__data__ = new ff(), this.size = 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackDelete.js
function mf(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackGet.js
function hf(e) {
	return this.__data__.get(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackHas.js
function gf(e) {
	return this.__data__.has(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
function _f(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isFunction.js
var vf = "[object AsyncFunction]", yf = "[object Function]", bf = "[object GeneratorFunction]", xf = "[object Proxy]";
function Sf(e) {
	if (!_f(e)) return !1;
	var t = Kd(e);
	return t == yf || t == bf || t == vf || t == xf;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_coreJsData.js
var Cf = Pd["__core-js_shared__"], wf = function() {
	var e = /[^.]+$/.exec(Cf && Cf.keys && Cf.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function Tf(e) {
	return !!wf && wf in e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toSource.js
var Ef = Function.prototype.toString;
function Df(e) {
	if (e != null) {
		try {
			return Ef.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNative.js
var Of = /[\\^$.*+?()[\]{}|]/g, kf = /^\[object .+?Constructor\]$/, Af = Function.prototype, jf = Object.prototype, Mf = Af.toString, Nf = jf.hasOwnProperty, Pf = RegExp("^" + Mf.call(Nf).replace(Of, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Ff(e) {
	return !_f(e) || Tf(e) ? !1 : (Sf(e) ? Pf : kf).test(Df(e));
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getValue.js
function If(e, t) {
	return e?.[t];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getNative.js
function Lf(e, t) {
	var n = If(e, t);
	return Ff(n) ? n : void 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Map.js
var Rf = Lf(Pd, "Map"), zf = Lf(Object, "create");
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashClear.js
function Bf() {
	this.__data__ = zf ? zf(null) : {}, this.size = 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashDelete.js
function Vf(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashGet.js
var Hf = "__lodash_hash_undefined__", Uf = Object.prototype.hasOwnProperty;
function Wf(e) {
	var t = this.__data__;
	if (zf) {
		var n = t[e];
		return n === Hf ? void 0 : n;
	}
	return Uf.call(t, e) ? t[e] : void 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashHas.js
var Gf = Object.prototype.hasOwnProperty;
function Kf(e) {
	var t = this.__data__;
	return zf ? t[e] !== void 0 : Gf.call(t, e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashSet.js
var qf = "__lodash_hash_undefined__";
function Jf(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = zf && t === void 0 ? qf : t, this;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Hash.js
function Yf(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Yf.prototype.clear = Bf, Yf.prototype.delete = Vf, Yf.prototype.get = Wf, Yf.prototype.has = Kf, Yf.prototype.set = Jf;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheClear.js
function Xf() {
	this.size = 0, this.__data__ = {
		hash: new Yf(),
		map: new (Rf || ff)(),
		string: new Yf()
	};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKeyable.js
function Zf(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMapData.js
function Qf(e, t) {
	var n = e.__data__;
	return Zf(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheDelete.js
function $f(e) {
	var t = Qf(this, e).delete(e);
	return this.size -= +!!t, t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheGet.js
function ep(e) {
	return Qf(this, e).get(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheHas.js
function tp(e) {
	return Qf(this, e).has(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheSet.js
function np(e, t) {
	var n = Qf(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_MapCache.js
function rp(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
rp.prototype.clear = Xf, rp.prototype.delete = $f, rp.prototype.get = ep, rp.prototype.has = tp, rp.prototype.set = np;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackSet.js
var ip = 200;
function ap(e, t) {
	var n = this.__data__;
	if (n instanceof ff) {
		var r = n.__data__;
		if (!Rf || r.length < ip - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new rp(r);
	}
	return n.set(e, t), this.size = n.size, this;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Stack.js
function op(e) {
	var t = this.__data__ = new ff(e);
	this.size = t.size;
}
op.prototype.clear = pf, op.prototype.delete = mf, op.prototype.get = hf, op.prototype.has = gf, op.prototype.set = ap;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayEach.js
function sp(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_defineProperty.js
var cp = function() {
	try {
		var e = Lf(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignValue.js
function lp(e, t, n) {
	t == "__proto__" && cp ? cp(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignValue.js
var up = Object.prototype.hasOwnProperty;
function dp(e, t, n) {
	var r = e[t];
	(!(up.call(e, t) && af(r, n)) || n === void 0 && !(t in e)) && lp(e, t, n);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyObject.js
function fp(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? lp(n, s, c) : dp(n, s, c);
	}
	return n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTimes.js
function pp(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsArguments.js
var mp = "[object Arguments]";
function hp(e) {
	return Yd(e) && Kd(e) == mp;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArguments.js
var gp = Object.prototype, _p = gp.hasOwnProperty, vp = gp.propertyIsEnumerable, yp = hp(function() {
	return arguments;
}()) ? hp : function(e) {
	return Yd(e) && _p.call(e, "callee") && !vp.call(e, "callee");
}, bp = Array.isArray;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubFalse.js
function xp() {
	return !1;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isBuffer.js
var Sp = typeof exports == "object" && exports && !exports.nodeType && exports, Cp = Sp && typeof module == "object" && module && !module.nodeType && module, wp = Cp && Cp.exports === Sp ? Pd.Buffer : void 0, Tp = (wp ? wp.isBuffer : void 0) || xp, Ep = 9007199254740991, Dp = /^(?:0|[1-9]\d*)$/;
function Op(e, t) {
	var n = typeof e;
	return t ??= Ep, !!t && (n == "number" || n != "symbol" && Dp.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isLength.js
var kp = 9007199254740991;
function Ap(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= kp;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsTypedArray.js
var jp = "[object Arguments]", Mp = "[object Array]", Np = "[object Boolean]", Pp = "[object Date]", Fp = "[object Error]", Ip = "[object Function]", Lp = "[object Map]", Rp = "[object Number]", zp = "[object Object]", Bp = "[object RegExp]", Vp = "[object Set]", Hp = "[object String]", Up = "[object WeakMap]", Wp = "[object ArrayBuffer]", Gp = "[object DataView]", Kp = "[object Float32Array]", qp = "[object Float64Array]", Jp = "[object Int8Array]", Yp = "[object Int16Array]", Xp = "[object Int32Array]", Zp = "[object Uint8Array]", Qp = "[object Uint8ClampedArray]", $p = "[object Uint16Array]", em = "[object Uint32Array]", J = {};
J[Kp] = J[qp] = J[Jp] = J[Yp] = J[Xp] = J[Zp] = J[Qp] = J[$p] = J[em] = !0, J[jp] = J[Mp] = J[Wp] = J[Np] = J[Gp] = J[Pp] = J[Fp] = J[Ip] = J[Lp] = J[Rp] = J[zp] = J[Bp] = J[Vp] = J[Hp] = J[Up] = !1;
function tm(e) {
	return Yd(e) && Ap(e.length) && !!J[Kd(e)];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnary.js
function nm(e) {
	return function(t) {
		return e(t);
	};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nodeUtil.js
var rm = typeof exports == "object" && exports && !exports.nodeType && exports, im = rm && typeof module == "object" && module && !module.nodeType && module, am = im && im.exports === rm && Md.process, om = function() {
	try {
		return im && im.require && im.require("util").types || am && am.binding && am.binding("util");
	} catch {}
}(), sm = om && om.isTypedArray, cm = sm ? nm(sm) : tm, lm = Object.prototype.hasOwnProperty;
function um(e, t) {
	var n = bp(e), r = !n && yp(e), i = !n && !r && Tp(e), a = !n && !r && !i && cm(e), o = n || r || i || a, s = o ? pp(e.length, String) : [], c = s.length;
	for (var l in e) (t || lm.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Op(l, c))) && s.push(l);
	return s;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isPrototype.js
var dm = Object.prototype;
function fm(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || dm);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeys.js
var pm = qd(Object.keys, Object), mm = Object.prototype.hasOwnProperty;
function hm(e) {
	if (!fm(e)) return pm(e);
	var t = [];
	for (var n in Object(e)) mm.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLike.js
function gm(e) {
	return e != null && Ap(e.length) && !Sf(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keys.js
function _m(e) {
	return gm(e) ? um(e) : hm(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssign.js
function vm(e, t) {
	return e && fp(t, _m(t), e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeysIn.js
function ym(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeysIn.js
var bm = Object.prototype.hasOwnProperty;
function xm(e) {
	if (!_f(e)) return ym(e);
	var t = fm(e), n = [];
	for (var r in e) (r != "constructor" || !t && bm.call(e, r)) && n.push(r);
	return n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keysIn.js
function Sm(e) {
	return gm(e) ? um(e, !0) : xm(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignIn.js
function Cm(e, t) {
	return e && fp(t, Sm(t), e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneBuffer.js
var wm = typeof exports == "object" && exports && !exports.nodeType && exports, Tm = wm && typeof module == "object" && module && !module.nodeType && module, Em = Tm && Tm.exports === wm ? Pd.Buffer : void 0, Dm = Em ? Em.allocUnsafe : void 0;
function Om(e, t) {
	if (t) return e.slice();
	var n = e.length, r = Dm ? Dm(n) : new e.constructor(n);
	return e.copy(r), r;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyArray.js
function km(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayFilter.js
function Am(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubArray.js
function jm() {
	return [];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbols.js
var Mm = Object.prototype.propertyIsEnumerable, Nm = Object.getOwnPropertySymbols, Pm = Nm ? function(e) {
	return e == null ? [] : (e = Object(e), Am(Nm(e), function(t) {
		return Mm.call(e, t);
	}));
} : jm;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbols.js
function Fm(e, t) {
	return fp(e, Pm(e), t);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayPush.js
function Im(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbolsIn.js
var Lm = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) Im(t, Pm(e)), e = Jd(e);
	return t;
} : jm;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbolsIn.js
function Rm(e, t) {
	return fp(e, Lm(e), t);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetAllKeys.js
function zm(e, t, n) {
	var r = t(e);
	return bp(e) ? r : Im(r, n(e));
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeys.js
function Bm(e) {
	return zm(e, _m, Pm);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeysIn.js
function Vm(e) {
	return zm(e, Sm, Lm);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_DataView.js
var Hm = Lf(Pd, "DataView"), Um = Lf(Pd, "Promise"), Wm = Lf(Pd, "Set"), Gm = Lf(Pd, "WeakMap"), Km = "[object Map]", qm = "[object Object]", Jm = "[object Promise]", Ym = "[object Set]", Xm = "[object WeakMap]", Zm = "[object DataView]", Qm = Df(Hm), $m = Df(Rf), eh = Df(Um), th = Df(Wm), nh = Df(Gm), rh = Kd;
(Hm && rh(new Hm(/* @__PURE__ */ new ArrayBuffer(1))) != Zm || Rf && rh(new Rf()) != Km || Um && rh(Um.resolve()) != Jm || Wm && rh(new Wm()) != Ym || Gm && rh(new Gm()) != Xm) && (rh = function(e) {
	var t = Kd(e), n = t == qm ? e.constructor : void 0, r = n ? Df(n) : "";
	if (r) switch (r) {
		case Qm: return Zm;
		case $m: return Km;
		case eh: return Jm;
		case th: return Ym;
		case nh: return Xm;
	}
	return t;
});
var ih = rh, ah = Object.prototype.hasOwnProperty;
function oh(e) {
	var t = e.length, n = new e.constructor(t);
	return t && typeof e[0] == "string" && ah.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Uint8Array.js
var sh = Pd.Uint8Array;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneArrayBuffer.js
function ch(e) {
	var t = new e.constructor(e.byteLength);
	return new sh(t).set(new sh(e)), t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneDataView.js
function lh(e, t) {
	var n = t ? ch(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneRegExp.js
var uh = /\w*$/;
function dh(e) {
	var t = new e.constructor(e.source, uh.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneSymbol.js
var fh = Fd ? Fd.prototype : void 0, ph = fh ? fh.valueOf : void 0;
function mh(e) {
	return ph ? Object(ph.call(e)) : {};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneTypedArray.js
function hh(e, t) {
	var n = t ? ch(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneByTag.js
var gh = "[object Boolean]", _h = "[object Date]", vh = "[object Map]", yh = "[object Number]", bh = "[object RegExp]", xh = "[object Set]", Sh = "[object String]", Ch = "[object Symbol]", wh = "[object ArrayBuffer]", Th = "[object DataView]", Eh = "[object Float32Array]", Dh = "[object Float64Array]", Oh = "[object Int8Array]", kh = "[object Int16Array]", Ah = "[object Int32Array]", jh = "[object Uint8Array]", Mh = "[object Uint8ClampedArray]", Nh = "[object Uint16Array]", Ph = "[object Uint32Array]";
function Fh(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case wh: return ch(e);
		case gh:
		case _h: return new r(+e);
		case Th: return lh(e, n);
		case Eh:
		case Dh:
		case Oh:
		case kh:
		case Ah:
		case jh:
		case Mh:
		case Nh:
		case Ph: return hh(e, n);
		case vh: return new r();
		case yh:
		case Sh: return new r(e);
		case bh: return dh(e);
		case xh: return new r();
		case Ch: return mh(e);
	}
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseCreate.js
var Ih = Object.create, Lh = function() {
	function e() {}
	return function(t) {
		if (!_f(t)) return {};
		if (Ih) return Ih(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneObject.js
function Rh(e) {
	return typeof e.constructor == "function" && !fm(e) ? Lh(Jd(e)) : {};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMap.js
var zh = "[object Map]";
function Bh(e) {
	return Yd(e) && ih(e) == zh;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isMap.js
var Vh = om && om.isMap, Hh = Vh ? nm(Vh) : Bh, Uh = "[object Set]";
function Wh(e) {
	return Yd(e) && ih(e) == Uh;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSet.js
var Gh = om && om.isSet, Kh = Gh ? nm(Gh) : Wh, qh = 1, Jh = 2, Yh = 4, Xh = "[object Arguments]", Zh = "[object Array]", Qh = "[object Boolean]", $h = "[object Date]", eg = "[object Error]", tg = "[object Function]", ng = "[object GeneratorFunction]", rg = "[object Map]", ig = "[object Number]", ag = "[object Object]", og = "[object RegExp]", sg = "[object Set]", cg = "[object String]", lg = "[object Symbol]", ug = "[object WeakMap]", dg = "[object ArrayBuffer]", fg = "[object DataView]", pg = "[object Float32Array]", mg = "[object Float64Array]", hg = "[object Int8Array]", gg = "[object Int16Array]", _g = "[object Int32Array]", vg = "[object Uint8Array]", yg = "[object Uint8ClampedArray]", bg = "[object Uint16Array]", xg = "[object Uint32Array]", Y = {};
Y[Xh] = Y[Zh] = Y[dg] = Y[fg] = Y[Qh] = Y[$h] = Y[pg] = Y[mg] = Y[hg] = Y[gg] = Y[_g] = Y[rg] = Y[ig] = Y[ag] = Y[og] = Y[sg] = Y[cg] = Y[lg] = Y[vg] = Y[yg] = Y[bg] = Y[xg] = !0, Y[eg] = Y[tg] = Y[ug] = !1;
function Sg(e, t, n, r, i, a) {
	var o, s = t & qh, c = t & Jh, l = t & Yh;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!_f(e)) return e;
	var u = bp(e);
	if (u) {
		if (o = oh(e), !s) return km(e, o);
	} else {
		var d = ih(e), f = d == tg || d == ng;
		if (Tp(e)) return Om(e, s);
		if (d == ag || d == Xh || f && !i) {
			if (o = c || f ? {} : Rh(e), !s) return c ? Rm(e, Cm(o, e)) : Fm(e, vm(o, e));
		} else {
			if (!Y[d]) return i ? e : {};
			o = Fh(e, d, s);
		}
	}
	a ||= new op();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), Kh(e) ? e.forEach(function(r) {
		o.add(Sg(r, t, n, r, e, a));
	}) : Hh(e) && e.forEach(function(r, i) {
		o.set(i, Sg(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? Vm : Bm : c ? Sm : _m)(e);
	return sp(m || e, function(r, i) {
		m && (i = r, r = e[i]), dp(o, i, Sg(r, t, n, i, e, a));
	}), o;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/cloneDeep.js
var Cg = 1, wg = 4;
function Tg(e) {
	return Sg(e, Cg | wg);
}
// node_modules/.pnpm/tiny-warning@1.0.3/node_modules/tiny-warning/dist/tiny-warning.esm.js
var Eg = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	var n = Array.isArray, r = Object.keys, i = Object.prototype.hasOwnProperty, a = typeof Element < "u";
	function o(e, t) {
		if (e === t) return !0;
		if (e && t && typeof e == "object" && typeof t == "object") {
			var s = n(e), c = n(t), l, u, d;
			if (s && c) {
				if (u = e.length, u != t.length) return !1;
				for (l = u; l-- !== 0;) if (!o(e[l], t[l])) return !1;
				return !0;
			}
			if (s != c) return !1;
			var f = e instanceof Date, p = t instanceof Date;
			if (f != p) return !1;
			if (f && p) return e.getTime() == t.getTime();
			var m = e instanceof RegExp, h = t instanceof RegExp;
			if (m != h) return !1;
			if (m && h) return e.toString() == t.toString();
			var g = r(e);
			if (u = g.length, u !== r(t).length) return !1;
			for (l = u; l-- !== 0;) if (!i.call(t, g[l])) return !1;
			if (a && e instanceof Element && t instanceof Element) return e === t;
			for (l = u; l-- !== 0;) if (d = g[l], !(d === "_owner" && e.$$typeof) && !o(e[d], t[d])) return !1;
			return !0;
		}
		return e !== e && t !== t;
	}
	t.exports = function(e, t) {
		try {
			return o(e, t);
		} catch (e) {
			if (e.message && e.message.match(/stack|recursion/i) || e.number === -2146828260) return console.warn("Warning: react-fast-compare does not handle circular references.", e.name, e.message), !1;
			throw e;
		}
	};
})))()), Dg = 4;
function Og(e) {
	return Sg(e, Dg);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayMap.js
function kg(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSymbol.js
var Ag = "[object Symbol]";
function jg(e) {
	return typeof e == "symbol" || Yd(e) && Kd(e) == Ag;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/memoize.js
var Mg = "Expected a function";
function Ng(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(Mg);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Ng.Cache || rp)(), n;
}
Ng.Cache = rp;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_memoizeCapped.js
var Pg = 500;
function Fg(e) {
	var t = Ng(e, function(e) {
		return n.size === Pg && n.clear(), e;
	}), n = t.cache;
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToPath.js
var Ig = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Lg = /\\(\\)?/g, Rg = Fg(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(Ig, function(e, n, r, i) {
		t.push(r ? i.replace(Lg, "$1") : n || e);
	}), t;
}), zg = 1 / 0;
function Bg(e) {
	if (typeof e == "string" || jg(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -zg ? "-0" : t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseToString.js
var Vg = 1 / 0, Hg = Fd ? Fd.prototype : void 0, Ug = Hg ? Hg.toString : void 0;
function Wg(e) {
	if (typeof e == "string") return e;
	if (bp(e)) return kg(e, Wg) + "";
	if (jg(e)) return Ug ? Ug.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Vg ? "-0" : t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toString.js
function Gg(e) {
	return e == null ? "" : Wg(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toPath.js
function Kg(e) {
	return bp(e) ? kg(e, Bg) : jg(e) ? [e] : km(Rg(Gg(e)));
}
x();
function X() {
	return X = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, X.apply(this, arguments);
}
function qg(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
function Jg(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
function Yg(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
var Xg = /*#__PURE__*/ (0, T.createContext)(void 0);
Xg.displayName = "FormikContext";
var Zg = Xg.Provider;
Xg.Consumer;
function Qg() {
	return (0, T.useContext)(Xg);
}
var $g = function(e) {
	return Array.isArray(e) && e.length === 0;
}, Z = function(e) {
	return typeof e == "function";
}, e_ = function(e) {
	return typeof e == "object" && !!e;
}, t_ = function(e) {
	return String(Math.floor(Number(e))) === e;
}, n_ = function(e) {
	return Object.prototype.toString.call(e) === "[object String]";
}, r_ = function(e) {
	return T.Children.count(e) === 0;
}, i_ = function(e) {
	return e_(e) && Z(e.then);
};
function Q(e, t, n, r) {
	r === void 0 && (r = 0);
	for (var i = Kg(t); e && r < i.length;) e = e[i[r++]];
	return r !== i.length && !e || e === void 0 ? n : e;
}
function a_(e, t, n) {
	for (var r = Og(e), i = r, a = 0, o = Kg(t); a < o.length - 1; a++) {
		var s = o[a], c = Q(e, o.slice(0, a + 1));
		if (c && (e_(c) || Array.isArray(c))) i = i[s] = Og(c);
		else {
			var l = o[a + 1];
			i = i[s] = t_(l) && Number(l) >= 0 ? [] : {};
		}
	}
	return (a === 0 ? e : i)[o[a]] === n ? e : (n === void 0 ? delete i[o[a]] : i[o[a]] = n, a === 0 && n === void 0 && delete r[o[a]], r);
}
function o_(e, t, n, r) {
	n === void 0 && (n = /* @__PURE__ */ new WeakMap()), r === void 0 && (r = {});
	for (var i = 0, a = Object.keys(e); i < a.length; i++) {
		var o = a[i], s = e[o];
		e_(s) ? n.get(s) || (n.set(s, !0), r[o] = Array.isArray(s) ? [] : {}, o_(s, t, n, r[o])) : r[o] = t;
	}
	return r;
}
function s_(e, t) {
	switch (t.type) {
		case "SET_VALUES": return X({}, e, { values: t.payload });
		case "SET_TOUCHED": return X({}, e, { touched: t.payload });
		case "SET_ERRORS": return (0, Eg.default)(e.errors, t.payload) ? e : X({}, e, { errors: t.payload });
		case "SET_STATUS": return X({}, e, { status: t.payload });
		case "SET_ISSUBMITTING": return X({}, e, { isSubmitting: t.payload });
		case "SET_ISVALIDATING": return X({}, e, { isValidating: t.payload });
		case "SET_FIELD_VALUE": return X({}, e, { values: a_(e.values, t.payload.field, t.payload.value) });
		case "SET_FIELD_TOUCHED": return X({}, e, { touched: a_(e.touched, t.payload.field, t.payload.value) });
		case "SET_FIELD_ERROR": return X({}, e, { errors: a_(e.errors, t.payload.field, t.payload.value) });
		case "RESET_FORM": return X({}, e, t.payload);
		case "SET_FORMIK_STATE": return t.payload(e);
		case "SUBMIT_ATTEMPT": return X({}, e, {
			touched: o_(e.values, !0),
			isSubmitting: !0,
			submitCount: e.submitCount + 1
		});
		case "SUBMIT_FAILURE": return X({}, e, { isSubmitting: !1 });
		case "SUBMIT_SUCCESS": return X({}, e, { isSubmitting: !1 });
		default: return e;
	}
}
var c_ = {}, l_ = {};
function u_(e) {
	var t = e.validateOnChange, n = t === void 0 || t, r = e.validateOnBlur, i = r === void 0 || r, a = e.validateOnMount, o = a !== void 0 && a, s = e.isInitialValid, c = e.enableReinitialize, l = c !== void 0 && c, u = e.onSubmit, d = Jg(e, [
		"validateOnChange",
		"validateOnBlur",
		"validateOnMount",
		"isInitialValid",
		"enableReinitialize",
		"onSubmit"
	]), f = X({
		validateOnChange: n,
		validateOnBlur: i,
		validateOnMount: o,
		onSubmit: u
	}, d), p = (0, T.useRef)(f.initialValues), m = (0, T.useRef)(f.initialErrors || c_), h = (0, T.useRef)(f.initialTouched || l_), g = (0, T.useRef)(f.initialStatus), _ = (0, T.useRef)(!1), v = (0, T.useRef)({});
	(0, T.useEffect)(function() {
		return _.current = !0, function() {
			_.current = !1;
		};
	}, []);
	var y = (0, T.useState)(0)[1], b = (0, T.useRef)({
		values: Tg(f.initialValues),
		errors: Tg(f.initialErrors) || c_,
		touched: Tg(f.initialTouched) || l_,
		status: Tg(f.initialStatus),
		isSubmitting: !1,
		isValidating: !1,
		submitCount: 0
	}), x = b.current, S = (0, T.useCallback)(function(e) {
		var t = b.current;
		b.current = s_(t, e), t !== b.current && y(function(e) {
			return e + 1;
		});
	}, []), C = (0, T.useCallback)(function(e, t) {
		return new Promise(function(n, r) {
			var i = f.validate(e, t);
			i == null ? n(c_) : i_(i) ? i.then(function(e) {
				n(e || c_);
			}, function(e) {
				r(e);
			}) : n(i);
		});
	}, [f.validate]), w = (0, T.useCallback)(function(e, t) {
		var n = f.validationSchema, r = Z(n) ? n(t) : n, i = t && r.validateAt ? r.validateAt(t, e) : p_(e, r);
		return new Promise(function(e, t) {
			i.then(function() {
				e(c_);
			}, function(n) {
				n.name === "ValidationError" ? e(f_(n)) : t(n);
			});
		});
	}, [f.validationSchema]), E = (0, T.useCallback)(function(e, t) {
		return new Promise(function(n) {
			return n(v.current[e].validate(t));
		});
	}, []), D = (0, T.useCallback)(function(e) {
		var t = Object.keys(v.current).filter(function(e) {
			return Z(v.current[e].validate);
		}), n = t.length > 0 ? t.map(function(t) {
			return E(t, Q(e, t));
		}) : [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
		return Promise.all(n).then(function(e) {
			return e.reduce(function(e, n, r) {
				return n === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || n && (e = a_(e, t[r], n)), e;
			}, {});
		});
	}, [E]), O = (0, T.useCallback)(function(e) {
		return Promise.all([
			D(e),
			f.validationSchema ? w(e) : {},
			f.validate ? C(e) : {}
		]).then(function(e) {
			var t = e[0], n = e[1], r = e[2];
			return jd.all([
				t,
				n,
				r
			], { arrayMerge: h_ });
		});
	}, [
		f.validate,
		f.validationSchema,
		D,
		C,
		w
	]), k = y_(function(e) {
		return e === void 0 && (e = x.values), S({
			type: "SET_ISVALIDATING",
			payload: !0
		}), O(e).then(function(e) {
			return _.current && (S({
				type: "SET_ISVALIDATING",
				payload: !1
			}), S({
				type: "SET_ERRORS",
				payload: e
			})), e;
		});
	});
	(0, T.useEffect)(function() {
		o && _.current === !0 && (0, Eg.default)(p.current, f.initialValues) && k(p.current);
	}, [o, k]);
	var A = (0, T.useCallback)(function(e) {
		var t = e && e.values ? e.values : p.current, n = e && e.errors ? e.errors : m.current ? m.current : f.initialErrors || {}, r = e && e.touched ? e.touched : h.current ? h.current : f.initialTouched || {}, i = e && e.status ? e.status : g.current ? g.current : f.initialStatus;
		p.current = t, m.current = n, h.current = r, g.current = i;
		var a = function() {
			S({
				type: "RESET_FORM",
				payload: {
					isSubmitting: !!e && !!e.isSubmitting,
					errors: n,
					touched: r,
					status: i,
					values: t,
					isValidating: !!e && !!e.isValidating,
					submitCount: e && e.submitCount && typeof e.submitCount == "number" ? e.submitCount : 0
				}
			});
		};
		if (f.onReset) {
			var o = f.onReset(x.values, ue);
			i_(o) ? o.then(a) : a();
		} else a();
	}, [
		f.initialErrors,
		f.initialStatus,
		f.initialTouched,
		f.onReset
	]);
	(0, T.useEffect)(function() {
		_.current === !0 && !(0, Eg.default)(p.current, f.initialValues) && l && (p.current = f.initialValues, A(), o && k(p.current));
	}, [
		l,
		f.initialValues,
		A,
		o,
		k
	]), (0, T.useEffect)(function() {
		l && _.current === !0 && !(0, Eg.default)(m.current, f.initialErrors) && (m.current = f.initialErrors || c_, S({
			type: "SET_ERRORS",
			payload: f.initialErrors || c_
		}));
	}, [l, f.initialErrors]), (0, T.useEffect)(function() {
		l && _.current === !0 && !(0, Eg.default)(h.current, f.initialTouched) && (h.current = f.initialTouched || l_, S({
			type: "SET_TOUCHED",
			payload: f.initialTouched || l_
		}));
	}, [l, f.initialTouched]), (0, T.useEffect)(function() {
		l && _.current === !0 && !(0, Eg.default)(g.current, f.initialStatus) && (g.current = f.initialStatus, S({
			type: "SET_STATUS",
			payload: f.initialStatus
		}));
	}, [
		l,
		f.initialStatus,
		f.initialTouched
	]);
	var j = y_(function(e) {
		if (v.current[e] && Z(v.current[e].validate)) {
			var t = Q(x.values, e), n = v.current[e].validate(t);
			return i_(n) ? (S({
				type: "SET_ISVALIDATING",
				payload: !0
			}), n.then(function(e) {
				return e;
			}).then(function(t) {
				S({
					type: "SET_FIELD_ERROR",
					payload: {
						field: e,
						value: t
					}
				}), S({
					type: "SET_ISVALIDATING",
					payload: !1
				});
			})) : (S({
				type: "SET_FIELD_ERROR",
				payload: {
					field: e,
					value: n
				}
			}), Promise.resolve(n));
		}
		return f.validationSchema ? (S({
			type: "SET_ISVALIDATING",
			payload: !0
		}), w(x.values, e).then(function(e) {
			return e;
		}).then(function(t) {
			S({
				type: "SET_FIELD_ERROR",
				payload: {
					field: e,
					value: Q(t, e)
				}
			}), S({
				type: "SET_ISVALIDATING",
				payload: !1
			});
		})) : Promise.resolve();
	}), M = (0, T.useCallback)(function(e, t) {
		var n = t.validate;
		v.current[e] = { validate: n };
	}, []), N = (0, T.useCallback)(function(e) {
		delete v.current[e];
	}, []), P = y_(function(e, t) {
		return S({
			type: "SET_TOUCHED",
			payload: e
		}), (t === void 0 ? i : t) ? k(x.values) : Promise.resolve();
	}), F = (0, T.useCallback)(function(e) {
		S({
			type: "SET_ERRORS",
			payload: e
		});
	}, []), ee = y_(function(e, t) {
		var r = Z(e) ? e(x.values) : e;
		return S({
			type: "SET_VALUES",
			payload: r
		}), (t === void 0 ? n : t) ? k(r) : Promise.resolve();
	}), I = (0, T.useCallback)(function(e, t) {
		S({
			type: "SET_FIELD_ERROR",
			payload: {
				field: e,
				value: t
			}
		});
	}, []), L = y_(function(e, t, r) {
		var i = Z(t) ? t(Q(x.values, e)) : t;
		return S({
			type: "SET_FIELD_VALUE",
			payload: {
				field: e,
				value: i
			}
		}), (r === void 0 ? n : r) ? k(a_(x.values, e, i)) : Promise.resolve();
	}), R = (0, T.useCallback)(function(e, t) {
		var n = t, r = e, i;
		if (!n_(e)) {
			e.persist && e.persist();
			var a = e.target ? e.target : e.currentTarget, o = a.type, s = a.name, c = a.id, l = a.value, u = a.checked;
			a.outerHTML;
			var d = a.options, f = a.multiple;
			n = t || s || c, r = /number|range/.test(o) ? (i = parseFloat(l), isNaN(i) ? "" : i) : /checkbox/.test(o) ? __(Q(x.values, n), u, l) : d && f ? g_(d) : l;
		}
		n && L(n, r);
	}, [L, x.values]), te = y_(function(e) {
		if (n_(e)) return function(t) {
			return R(t, e);
		};
		R(e);
	}), ne = y_(function(e, t, n) {
		return t === void 0 && (t = !0), S({
			type: "SET_FIELD_TOUCHED",
			payload: {
				field: e,
				value: t
			}
		}), (n === void 0 ? i : n) ? k(x.values) : Promise.resolve();
	}), re = (0, T.useCallback)(function(e, t) {
		e.persist && e.persist();
		var n = e.target, r = n.name, i = n.id;
		n.outerHTML, ne(t || r || i, !0);
	}, [ne]), ie = y_(function(e) {
		if (n_(e)) return function(t) {
			return re(t, e);
		};
		re(e);
	}), ae = (0, T.useCallback)(function(e) {
		Z(e) ? S({
			type: "SET_FORMIK_STATE",
			payload: e
		}) : S({
			type: "SET_FORMIK_STATE",
			payload: function() {
				return e;
			}
		});
	}, []), oe = (0, T.useCallback)(function(e) {
		S({
			type: "SET_STATUS",
			payload: e
		});
	}, []), se = (0, T.useCallback)(function(e) {
		S({
			type: "SET_ISSUBMITTING",
			payload: e
		});
	}, []), ce = y_(function() {
		return S({ type: "SUBMIT_ATTEMPT" }), k().then(function(e) {
			var t = e instanceof Error;
			if (!t && Object.keys(e).length === 0) {
				var n;
				try {
					if (n = de(), n === void 0) return;
				} catch (e) {
					throw e;
				}
				return Promise.resolve(n).then(function(e) {
					return _.current && S({ type: "SUBMIT_SUCCESS" }), e;
				}).catch(function(e) {
					if (_.current) throw S({ type: "SUBMIT_FAILURE" }), e;
				});
			}
			if (_.current && (S({ type: "SUBMIT_FAILURE" }), t)) throw e;
		});
	}), le = y_(function(e) {
		e && e.preventDefault && Z(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && Z(e.stopPropagation) && e.stopPropagation(), ce().catch(function(e) {
			console.warn("Warning: An unhandled error was caught from submitForm()", e);
		});
	}), ue = {
		resetForm: A,
		validateForm: k,
		validateField: j,
		setErrors: F,
		setFieldError: I,
		setFieldTouched: ne,
		setFieldValue: L,
		setStatus: oe,
		setSubmitting: se,
		setTouched: P,
		setValues: ee,
		setFormikState: ae,
		submitForm: ce
	}, de = y_(function() {
		return u(x.values, ue);
	}), fe = y_(function(e) {
		e && e.preventDefault && Z(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && Z(e.stopPropagation) && e.stopPropagation(), A();
	}), pe = (0, T.useCallback)(function(e) {
		return {
			value: Q(x.values, e),
			error: Q(x.errors, e),
			touched: !!Q(x.touched, e),
			initialValue: Q(p.current, e),
			initialTouched: !!Q(h.current, e),
			initialError: Q(m.current, e)
		};
	}, [
		x.errors,
		x.touched,
		x.values
	]), me = (0, T.useCallback)(function(e) {
		return {
			setValue: function(t, n) {
				return L(e, t, n);
			},
			setTouched: function(t, n) {
				return ne(e, t, n);
			},
			setError: function(t) {
				return I(e, t);
			}
		};
	}, [
		L,
		ne,
		I
	]), z = (0, T.useCallback)(function(e) {
		var t = e_(e), n = t ? e.name : e, r = Q(x.values, n), i = {
			name: n,
			value: r,
			onChange: te,
			onBlur: ie
		};
		if (t) {
			var a = e.type, o = e.value, s = e.as, c = e.multiple;
			a === "checkbox" ? o === void 0 ? i.checked = !!r : (i.checked = !!(Array.isArray(r) && ~r.indexOf(o)), i.value = o) : a === "radio" ? (i.checked = r === o, i.value = o) : s === "select" && c && (i.value = i.value || [], i.multiple = !0);
		}
		return i;
	}, [
		ie,
		te,
		x.values
	]), he = (0, T.useMemo)(function() {
		return !(0, Eg.default)(p.current, x.values);
	}, [p.current, x.values]), ge = (0, T.useMemo)(function() {
		return s === void 0 || he ? x.errors && Object.keys(x.errors).length === 0 : s !== !1 && Z(s) ? s(f) : s;
	}, [
		s,
		he,
		x.errors,
		f
	]);
	return X({}, x, {
		initialValues: p.current,
		initialErrors: m.current,
		initialTouched: h.current,
		initialStatus: g.current,
		handleBlur: ie,
		handleChange: te,
		handleReset: fe,
		handleSubmit: le,
		resetForm: A,
		setErrors: F,
		setFormikState: ae,
		setFieldTouched: ne,
		setFieldValue: L,
		setFieldError: I,
		setStatus: oe,
		setSubmitting: se,
		setTouched: P,
		setValues: ee,
		submitForm: ce,
		validateForm: k,
		validateField: j,
		isValid: ge,
		dirty: he,
		unregisterField: N,
		registerField: M,
		getFieldProps: z,
		getFieldMeta: pe,
		getFieldHelpers: me,
		validateOnBlur: i,
		validateOnChange: n,
		validateOnMount: o
	});
}
function d_(e) {
	var t = u_(e), n = e.component, r = e.children, i = e.render, a = e.innerRef;
	return (0, T.useImperativeHandle)(a, function() {
		return t;
	}), (0, T.createElement)(Zg, { value: t }, n ? (0, T.createElement)(n, t) : i ? i(t) : r ? Z(r) ? r(t) : r_(r) ? null : T.Children.only(r) : null);
}
function f_(e) {
	var t = {};
	if (e.inner) {
		if (e.inner.length === 0) return a_(t, e.path, e.message);
		for (var n = e.inner, r = Array.isArray(n), i = 0, n = r ? n : n[Symbol.iterator]();;) {
			var a;
			if (r) {
				if (i >= n.length) break;
				a = n[i++];
			} else {
				if (i = n.next(), i.done) break;
				a = i.value;
			}
			var o = a;
			Q(t, o.path) || (t = a_(t, o.path, o.message));
		}
	}
	return t;
}
function p_(e, t, n, r) {
	n === void 0 && (n = !1);
	var i = m_(e);
	return t[n ? "validateSync" : "validate"](i, {
		abortEarly: !1,
		context: r || i
	});
}
function m_(e) {
	var t = Array.isArray(e) ? [] : {};
	for (var n in e) if (Object.prototype.hasOwnProperty.call(e, n)) {
		var r = String(n);
		t[r] = Array.isArray(e[r]) === !0 ? e[r].map(function(e) {
			return Array.isArray(e) === !0 || nf(e) ? m_(e) : e === "" ? void 0 : e;
		}) : nf(e[r]) ? m_(e[r]) : e[r] === "" ? void 0 : e[r];
	}
	return t;
}
function h_(e, t, n) {
	var r = e.slice();
	return t.forEach(function(t, i) {
		r[i] === void 0 ? r[i] = n.clone !== !1 && n.isMergeableObject(t) ? jd(Array.isArray(t) ? [] : {}, t, n) : t : n.isMergeableObject(t) ? r[i] = jd(e[i], t, n) : e.indexOf(t) === -1 && r.push(t);
	}), r;
}
function g_(e) {
	return Array.from(e).filter(function(e) {
		return e.selected;
	}).map(function(e) {
		return e.value;
	});
}
function __(e, t, n) {
	if (typeof e == "boolean") return !!t;
	var r = [], i = !1, a = -1;
	if (Array.isArray(e)) r = e, a = e.indexOf(n), i = a >= 0;
	else if (!n || n == "true" || n == "false") return !!t;
	return t && n && !i ? r.concat(n) : i ? r.slice(0, a).concat(r.slice(a + 1)) : r;
}
var v_ = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? T.useLayoutEffect : T.useEffect;
function y_(e) {
	var t = (0, T.useRef)(e);
	return v_(function() {
		t.current = e;
	}), (0, T.useCallback)(function() {
		var e = [...arguments];
		return t.current.apply(void 0, e);
	}, []);
}
function b_(e) {
	var t = Qg(), n = t.getFieldProps, r = t.getFieldMeta, i = t.getFieldHelpers, a = t.registerField, o = t.unregisterField, s = e_(e) ? e : { name: e }, c = s.name, l = s.validate;
	(0, T.useEffect)(function() {
		return c && a(c, { validate: l }), function() {
			c && o(c);
		};
	}, [
		a,
		o,
		c,
		l
	]);
	var u = (0, T.useMemo)(function() {
		return i(c);
	}, [i, c]);
	return [
		n(s),
		r(c),
		u
	];
}
function x_(e) {
	var t = e.validate, n = e.name, r = e.render, i = e.children, a = e.as, o = e.component, s = e.className, c = Jg(e, [
		"validate",
		"name",
		"render",
		"children",
		"as",
		"component",
		"className"
	]), l = Jg(Qg(), ["validate", "validationSchema"]), u = l.registerField, d = l.unregisterField;
	(0, T.useEffect)(function() {
		return u(n, { validate: t }), function() {
			d(n);
		};
	}, [
		u,
		d,
		n,
		t
	]);
	var f = l.getFieldProps(X({ name: n }, c)), p = l.getFieldMeta(n), m = {
		field: f,
		form: l
	};
	if (r) return r(X({}, m, { meta: p }));
	if (Z(i)) return i(X({}, m, { meta: p }));
	if (o) {
		if (typeof o == "string") {
			var h = c.innerRef, g = Jg(c, ["innerRef"]);
			return (0, T.createElement)(o, X({ ref: h }, f, g, { className: s }), i);
		}
		return (0, T.createElement)(o, X({
			field: f,
			form: l
		}, c, { className: s }), i);
	}
	var _ = a || "input";
	if (typeof _ == "string") {
		var v = c.innerRef, y = Jg(c, ["innerRef"]);
		return (0, T.createElement)(_, X({ ref: v }, f, y, { className: s }), i);
	}
	return (0, T.createElement)(_, X({}, f, c, { className: s }), i);
}
var S_ = /*#__PURE__*/ (0, T.forwardRef)(function(e, t) {
	var n = e.action, r = Jg(e, ["action"]), i = n ?? "#", a = Qg(), o = a.handleReset, s = a.handleSubmit;
	return (0, T.createElement)("form", X({
		onSubmit: s,
		ref: t,
		onReset: o,
		action: i
	}, r));
});
S_.displayName = "Form";
var C_ = function(e, t, n) {
	var r = D_(e), i = r[t];
	return r.splice(t, 1), r.splice(n, 0, i), r;
}, w_ = function(e, t, n) {
	var r = D_(e), i = r[t];
	return r[t] = r[n], r[n] = i, r;
}, T_ = function(e, t, n) {
	var r = D_(e);
	return r.splice(t, 0, n), r;
}, E_ = function(e, t, n) {
	var r = D_(e);
	return r[t] = n, r;
}, D_ = function(e) {
	if (!e) return [];
	if (Array.isArray(e)) return [].concat(e);
	var t = Object.keys(e).map(function(e) {
		return parseInt(e);
	}).reduce(function(e, t) {
		return t > e ? t : e;
	}, 0);
	return Array.from(X({}, e, { length: t + 1 }));
}, O_ = function(e, t) {
	var n = typeof e == "function" ? e : t;
	return function(e) {
		return Array.isArray(e) || e_(e) ? n(D_(e)) : e;
	};
}, k_ = /*#__PURE__*/ function(e) {
	qg(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.updateArrayField = function(e, t, r) {
			var i = n.props, a = i.name, o = i.formik.setFormikState;
			o(function(n) {
				var i = O_(r, e), o = O_(t, e), s = a_(n.values, a, e(Q(n.values, a))), c = r ? i(Q(n.errors, a)) : void 0, l = t ? o(Q(n.touched, a)) : void 0;
				return $g(c) && (c = void 0), $g(l) && (l = void 0), X({}, n, {
					values: s,
					errors: r ? a_(n.errors, a, c) : n.errors,
					touched: t ? a_(n.touched, a, l) : n.touched
				});
			});
		}, n.push = function(e) {
			return n.updateArrayField(function(t) {
				return [].concat(D_(t), [Tg(e)]);
			}, !1, !1);
		}, n.handlePush = function(e) {
			return function() {
				return n.push(e);
			};
		}, n.swap = function(e, t) {
			return n.updateArrayField(function(n) {
				return w_(n, e, t);
			}, !0, !0);
		}, n.handleSwap = function(e, t) {
			return function() {
				return n.swap(e, t);
			};
		}, n.move = function(e, t) {
			return n.updateArrayField(function(n) {
				return C_(n, e, t);
			}, !0, !0);
		}, n.handleMove = function(e, t) {
			return function() {
				return n.move(e, t);
			};
		}, n.insert = function(e, t) {
			return n.updateArrayField(function(n) {
				return T_(n, e, t);
			}, function(t) {
				return T_(t, e, null);
			}, function(t) {
				return T_(t, e, null);
			});
		}, n.handleInsert = function(e, t) {
			return function() {
				return n.insert(e, t);
			};
		}, n.replace = function(e, t) {
			return n.updateArrayField(function(n) {
				return E_(n, e, t);
			}, !1, !1);
		}, n.handleReplace = function(e, t) {
			return function() {
				return n.replace(e, t);
			};
		}, n.unshift = function(e) {
			var t = -1;
			return n.updateArrayField(function(n) {
				var r = n ? [e].concat(n) : [e];
				return t = r.length, r;
			}, function(e) {
				return e ? [null].concat(e) : [null];
			}, function(e) {
				return e ? [null].concat(e) : [null];
			}), t;
		}, n.handleUnshift = function(e) {
			return function() {
				return n.unshift(e);
			};
		}, n.handleRemove = function(e) {
			return function() {
				return n.remove(e);
			};
		}, n.handlePop = function() {
			return function() {
				return n.pop();
			};
		}, n.remove = n.remove.bind(Yg(n)), n.pop = n.pop.bind(Yg(n)), n;
	}
	var n = t.prototype;
	return n.componentDidUpdate = function(e) {
		this.props.validateOnChange && this.props.formik.validateOnChange && !(0, Eg.default)(Q(e.formik.values, e.name), Q(this.props.formik.values, this.props.name)) && this.props.formik.validateForm(this.props.formik.values);
	}, n.remove = function(e) {
		var t;
		return this.updateArrayField(function(n) {
			var r = n ? D_(n) : [];
			return t ||= r[e], Z(r.splice) && r.splice(e, 1), Z(r.every) && r.every(function(e) {
				return e === void 0;
			}) ? [] : r;
		}, !0, !0), t;
	}, n.pop = function() {
		var e;
		return this.updateArrayField(function(t) {
			var n = t.slice();
			return e ||= n && n.pop && n.pop(), n;
		}, !0, !0), e;
	}, n.render = function() {
		var e = {
			push: this.push,
			pop: this.pop,
			swap: this.swap,
			move: this.move,
			insert: this.insert,
			replace: this.replace,
			unshift: this.unshift,
			remove: this.remove,
			handlePush: this.handlePush,
			handlePop: this.handlePop,
			handleSwap: this.handleSwap,
			handleMove: this.handleMove,
			handleInsert: this.handleInsert,
			handleReplace: this.handleReplace,
			handleUnshift: this.handleUnshift,
			handleRemove: this.handleRemove
		}, t = this.props, n = t.component, r = t.render, i = t.children, a = t.name, o = t.formik, s = Jg(o, ["validate", "validationSchema"]), c = X({}, e, {
			form: s,
			name: a
		});
		return n ? (0, T.createElement)(n, c) : r ? r(c) : i ? typeof i == "function" ? i(c) : r_(i) ? null : T.Children.only(i) : null;
	}, t;
}(T.Component);
k_.defaultProps = { validateOnChange: !0 };
// src/lib/context.ts
var A_ = (0, T.createContext)(null), j_ = () => (0, T.useContext)(A_), $ = s(), M_ = ({ fileTypes: e, onFileSelect: t, onError: n, onClose: r }) => {
	let [i, a] = (0, T.useState)(null), { element: o } = (0, T.useContext)(b), s = j_(), c = (0, T.useRef)(null), l = o.getAttribute("data-usage-id");
	if ((0, T.useEffect)(() => {
		let e = async ({ data: e, source: t }) => {
			if (t === c.current?.contentWindow && e.type === "org.openedx.assets.selected.v1") try {
				e.data.length === 0 ? a(null) : a(e.data[0].externalUrl), n(null);
			} catch {
				n("Invalid response from server.");
			}
		};
		return window.addEventListener("message", e), () => window.removeEventListener("message", e);
	}, [n]), !s?.file_picker_url) return null;
	let u = new URL(s.file_picker_url);
	return u.searchParams.set("multiSelect", "false"), u.searchParams.set("embedded", "true"), e && u.searchParams.set("fileTypes", e.join(",")), u.searchParams.set("usageKey", l), /* @__PURE__ */ (0, $.jsx)(bd, {
		title: "File Picker",
		size: "xl",
		isOpen: !0,
		className: "bg-light-200",
		onClose: r,
		footerNode: /* @__PURE__ */ (0, $.jsxs)(D, { children: [
			/* @__PURE__ */ (0, $.jsx)(D.Spacer, {}),
			/* @__PURE__ */ (0, $.jsx)(la, {
				variant: "tertiary",
				onClick: r,
				children: "Cancel"
			}),
			/* @__PURE__ */ (0, $.jsx)(la, {
				disabled: !i,
				onClick: async () => {
					await t(i);
				},
				children: "Use Selected File"
			})
		] }),
		isOverflowVisible: !0,
		children: /* @__PURE__ */ (0, $.jsx)("iframe", {
			title: "File Picker",
			ref: c,
			width: "100%",
			height: "800",
			src: u.toString()
		})
	});
}, N_ = ({ children: e, setValue: t, fileTypes: n = null }) => {
	let [r, i] = (0, T.useState)(!1), [a, o] = (0, T.useState)(null), s = j_(), c = (0, T.useCallback)(async (e) => {
		try {
			await t(e), o(null);
		} catch (e) {
			o(e.message);
		}
		i(!1);
	}, [t]);
	return s?.file_picker_url ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsxs)(oi, { children: [e, /* @__PURE__ */ (0, $.jsx)(oi.Append, { children: /* @__PURE__ */ (0, $.jsx)(la, {
			variant: "outline-secondary",
			onClick: () => i(!0),
			children: "Select File"
		}) })] }),
		a && /* @__PURE__ */ (0, $.jsx)(K.Control.Feedback, {
			type: "default",
			children: a
		}),
		r && /* @__PURE__ */ (0, $.jsx)(M_, {
			fileTypes: n,
			onFileSelect: c,
			onError: o,
			onClose: () => i(!1)
		})
	] }) : e;
}, P_ = () => {
	let [e] = b_("variant"), [t] = b_("image_position"), [n, , { setValue: r }] = b_("media_url"), [o] = b_("description"), [s] = b_("description_alignment"), c = e.value !== y.section, l = e.value === y.section, d = {
		xs: 12,
		sm: c ? 8 : 12,
		lg: c ? 10 : 12
	};
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: "cover-editor-form",
		children: /* @__PURE__ */ (0, $.jsxs)(u, {
			className: "cover-editor-grid",
			children: [
				/* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-display-name",
					xs: 12,
					children: [
						/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Display Name" }),
						/* @__PURE__ */ (0, $.jsx)(x_, {
							as: K.Control,
							name: "display_name"
						}),
						/* @__PURE__ */ (0, $.jsx)(K.Text, {
							muted: !0,
							children: "The label for this block, shown only in studio."
						})
					]
				}),
				/* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-variant",
					xs: 12,
					sm: 6,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Variant" }), /* @__PURE__ */ (0, $.jsxs)(K.Control, {
						as: "select",
						...e,
						children: [
							/* @__PURE__ */ (0, $.jsx)("option", {
								value: y.section,
								children: "Lesson cover"
							}),
							/* @__PURE__ */ (0, $.jsx)("option", {
								value: y.course,
								children: "Course Cover"
							}),
							/* @__PURE__ */ (0, $.jsx)("option", {
								value: y.separator,
								children: "Separator"
							})
						]
					})]
				}),
				e.value === y.separator && /* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-text-alignment",
					xs: 12,
					sm: 6,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Text alignment" }), /* @__PURE__ */ (0, $.jsxs)(K.Control, {
						as: "select",
						...s,
						value: s.value ?? a.center,
						children: [
							/* @__PURE__ */ (0, $.jsx)("option", {
								value: a.top,
								children: "Top"
							}),
							/* @__PURE__ */ (0, $.jsx)("option", {
								value: a.bottom,
								children: "Bottom"
							}),
							/* @__PURE__ */ (0, $.jsx)("option", {
								value: a.left,
								children: "Left"
							}),
							/* @__PURE__ */ (0, $.jsx)("option", {
								value: a.right,
								children: "Right"
							}),
							/* @__PURE__ */ (0, $.jsx)("option", {
								value: a.center,
								children: "Center"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-media-url",
					xs: 12,
					sm: 6,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Image URL" }), /* @__PURE__ */ (0, $.jsx)(N_, {
						setValue: (e) => r(e),
						fileTypes: ["image"],
						children: /* @__PURE__ */ (0, $.jsx)(x_, {
							as: K.Control,
							name: "media_url",
							value: n.value
						})
					})]
				}),
				/* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-media-alt-text",
					xs: 12,
					children: [
						/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Image Alt Text" }),
						/* @__PURE__ */ (0, $.jsx)(x_, {
							as: K.Control,
							name: "media_alt_text"
						}),
						/* @__PURE__ */ (0, $.jsx)(K.Text, {
							muted: !0,
							children: "Provide a description of your image for use with screen readers."
						})
					]
				}),
				l && /* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-image-position",
					xs: 12,
					sm: 6,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Image Position" }), /* @__PURE__ */ (0, $.jsxs)(K.Control, {
						as: "select",
						...t,
						children: [/* @__PURE__ */ (0, $.jsx)("option", {
							value: g.right,
							children: "Image Right"
						}), /* @__PURE__ */ (0, $.jsx)("option", {
							value: g.left,
							children: "Image Left"
						})]
					})]
				}),
				/* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-top-header",
					...d,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Top Header" }), /* @__PURE__ */ (0, $.jsx)(x_, {
						as: K.Control,
						name: "top_header"
					})]
				}),
				c && /* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-top-header-color",
					xs: 12,
					sm: 4,
					lg: 2,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Color" }), /* @__PURE__ */ (0, $.jsx)(x_, {
						as: K.Control,
						name: "top_header_color",
						type: "color",
						"aria-label": "Top header color"
					})]
				}),
				/* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-main-header",
					...d,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Main Header" }), /* @__PURE__ */ (0, $.jsx)(x_, {
						as: K.Control,
						name: "main_header"
					})]
				}),
				c && /* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-main-header-color",
					xs: 12,
					sm: 4,
					lg: 2,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Color" }), /* @__PURE__ */ (0, $.jsx)(x_, {
						as: K.Control,
						name: "main_header_color",
						type: "color",
						"aria-label": "Main header color"
					})]
				}),
				/* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-subheader",
					...d,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Subheader" }), /* @__PURE__ */ (0, $.jsx)(x_, {
						as: K.Control,
						name: "subheader"
					})]
				}),
				c && /* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-subheader-color",
					xs: 12,
					sm: 4,
					lg: 2,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Color" }), /* @__PURE__ */ (0, $.jsx)(x_, {
						as: K.Control,
						name: "subheader_color",
						type: "color",
						"aria-label": "Subheader color"
					})]
				}),
				/* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-description",
					...d,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Description" }), /* @__PURE__ */ (0, $.jsx)(K.Control, {
						as: "textarea",
						...o
					})]
				}),
				c && /* @__PURE__ */ (0, $.jsxs)(K.Group, {
					className: "cover-editor-field",
					as: i,
					controlId: "cover-form-description-color",
					xs: 12,
					sm: 4,
					lg: 2,
					children: [/* @__PURE__ */ (0, $.jsx)(K.Label, { children: "Color" }), /* @__PURE__ */ (0, $.jsx)(x_, {
						as: K.Control,
						name: "description_color",
						type: "color",
						"aria-label": "Description color"
					})]
				})
			]
		})
	});
}, F_ = () => {
	let { runtime: e } = (0, T.useContext)(b), t = Qg();
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: "react-studio-block",
		children: /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "cover-block-editor editor-with-buttons",
			children: [/* @__PURE__ */ (0, $.jsx)("div", {
				className: "wrapper-comp-settings is-active cover-editor-body",
				children: /* @__PURE__ */ (0, $.jsx)(P_, {})
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: "xblock-actions cover-editor-actions",
				children: /* @__PURE__ */ (0, $.jsxs)(D, { children: [
					/* @__PURE__ */ (0, $.jsx)(D.Spacer, {}),
					/* @__PURE__ */ (0, $.jsx)(la, {
						variant: "tertiary",
						onClick: () => e.notify("cancel", {}),
						children: "Cancel"
					}),
					/* @__PURE__ */ (0, $.jsx)(la, {
						variant: "primary",
						onClick: t.submitForm,
						children: "Save"
					})
				] })
			})]
		})
	});
}, I_ = (e) => {
	let { runtime: t } = (0, T.useContext)(b), n = f("studio_save");
	return /* @__PURE__ */ (0, $.jsx)(d_, {
		initialValues: e,
		onSubmit: (e) => v({
			saveUrl: n,
			data: e,
			runtime: t,
			errorMessage: "Failed to save cover block configuration"
		}),
		children: /* @__PURE__ */ (0, $.jsx)(F_, {})
	});
}, L_ = ".wrapper.xblock-iframe-content .xblock-v1-studio_view{display:flex}.xblock-root,.xblock-root .react-studio-block,.xblock-root .react-studio-block .container-fluid{height:100%}.react-studio-block{flex-grow:1}.react-studio-block *,.react-studio-block :before,.react-studio-block :after{box-sizing:border-box}.react-studio-block{margin-bottom:0!important}.xblock-actions{border-top:1px solid var(--pgn-color-gray-200);background:var(--pgn-color-white);z-index:1;justify-content:flex-end;gap:.5em;padding:.75em 1em;display:flex;position:sticky;bottom:0;box-shadow:0 -2px 6px #0000000d}.react-colorful{-webkit-user-select:none;user-select:none;cursor:default;flex-direction:column;width:200px;height:200px;display:flex;position:relative}.react-colorful__saturation{background-image:linear-gradient(#0000,#000),linear-gradient(90deg,#fff,#fff0);border-color:#0000 #0000 #000;border-bottom-style:solid;border-bottom-width:12px;border-radius:8px 8px 0 0;flex-grow:1;position:relative}.react-colorful__pointer-fill,.react-colorful__alpha-gradient{content:\"\";pointer-events:none;border-radius:inherit;position:absolute;inset:0}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px #0000000d}.react-colorful__hue,.react-colorful__alpha{height:24px;position:relative}.react-colorful__hue{background:linear-gradient(90deg,red 0%,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red 100%)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{border-radius:inherit;touch-action:none;outline:none;position:absolute;inset:0}.react-colorful__pointer{z-index:1;box-sizing:border-box;background-color:#fff;border:2px solid #fff;border-radius:50%;width:28px;height:28px;position:absolute;transform:translate(-50%,-50%);box-shadow:0 2px 4px #0003}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%)scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url(\"data:image/svg+xml,<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"16\\\" height=\\\"16\\\" fill-opacity=\\\".05\\\"><rect x=\\\"8\\\" width=\\\"8\\\" height=\\\"8\\\"/><rect y=\\\"8\\\" width=\\\"8\\\" height=\\\"8\\\"/></svg>\")}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}.cover-block-editor{flex-direction:column;justify-content:space-between;display:flex}.cover-editor-body,.cover-editor-form{padding:var(--cover-studio-stack-padding,16px)}.cover-editor-grid{row-gap:var(--cover-studio-field-gap,16px)}.cover-editor-field{margin-bottom:var(--cover-studio-field-gap,16px)}.cover-editor-actions{padding:var(--cover-studio-actions-padding,16px)}", R_ = (e, t, n) => {
	h({
		runtime: e,
		element: t,
		config: n.config,
		styles: L_
	})(/* @__PURE__ */ (0, $.jsx)(A_.Provider, {
		value: n.config,
		children: /* @__PURE__ */ (0, $.jsx)(I_, { ...n.data })
	}));
};
export { R_ as renderBlock };
