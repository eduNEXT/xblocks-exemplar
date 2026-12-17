import { n as e, t } from "./rolldown-runtime-CYdcPHCu.js";
import { $ as n, A as r, B as i, C as a, D as o, E as s, F as c, G as l, H as u, I as d, J as f, K as p, L as m, M as h, N as g, O as _, P as v, Q as y, R as b, S as x, T as S, U as C, V as w, W as T, X as E, Y as D, Z as O, _ as k, a as A, at as j, b as ee, c as te, ct as M, d as ne, et as N, f as P, g as re, h as ie, i as ae, it as oe, j as se, k as ce, l as le, lt as ue, m as de, n as fe, nt as F, o as pe, ot as me, p as he, q as ge, r as _e, rt as ve, s as ye, st as be, t as xe, tt as Se, u as Ce, v as we, w as Te, x as Ee, y as De, z as Oe } from "./Stack-CnyBVjdk.js";
// node_modules/.pnpm/react-intl@6.8.9_react@18.3.1_typescript@5.9.3/node_modules/react-intl/lib/src/components/message.js
var I = /* @__PURE__ */ e(ue());
function ke(e, t) {
	var n = e.values, r = j(e, ["values"]), i = t.values, a = j(t, ["values"]);
	return N(i, n) && N(r, a);
}
function Ae(e) {
	var t = y(), n = t.formatMessage, r = t.textComponent, i = r === void 0 ? I.Fragment : r, a = e.id, o = e.description, s = e.defaultMessage, c = e.values, l = e.children, u = e.tagName, d = u === void 0 ? i : u, f = e.ignoreTag, p = n({
		id: a,
		description: o,
		defaultMessage: s
	}, c, { ignoreTag: f });
	return typeof l == "function" ? l(Array.isArray(p) ? p : [p]) : d ? I.createElement(d, null, I.Children.toArray(p)) : I.createElement(I.Fragment, null, p);
}
Ae.displayName = "FormattedMessage";
var je = I.memo(Ae, ke);
je.displayName = "MemoizedFormattedMessage";
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/ActionRow/index.js
var Me = /* @__PURE__ */ e(M()), Ne = /* @__PURE__ */ e(n()), L = E(), R = /* @__PURE__ */ e(C());
function Pe({ as: e = "div", isStacked: t = !1, children: n, ...r }) {
	return /*#__PURE__*/ I.createElement(e, {
		...r,
		className: (0, R.default)(r.className, {
			"pgn__action-row": !t,
			"pgn__action-row-stacked": t
		})
	}, n);
}
function Fe() {
	return /*#__PURE__*/ I.createElement("span", { className: "pgn__action-row-spacer" });
}
Pe.Spacer = Fe;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/SelectableContext.js
var Ie = /*#__PURE__*/ I.createContext(null), Le = function(e, t) {
	return t === void 0 && (t = null), e == null ? t || null : String(e);
}, z = /* @__PURE__ */ e(c()), Re = [
	"label",
	"onClick",
	"className"
], ze = {
	label: z.default.string.isRequired,
	onClick: z.default.func
}, Be = { label: "Close" }, Ve = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.label, r = e.onClick, i = e.className, a = w(e, Re);
	return /*#__PURE__*/ I.createElement("button", u({
		ref: t,
		type: "button",
		className: (0, R.default)("close", i),
		onClick: r
	}, a), /*#__PURE__*/ I.createElement("span", { "aria-hidden": "true" }, "×"), /*#__PURE__*/ I.createElement("span", { className: "sr-only" }, n));
});
Ve.displayName = "CloseButton", Ve.propTypes = ze, Ve.defaultProps = Be;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/divWithClassName.js
var He = (function(e) {
	return /*#__PURE__*/ I.forwardRef(function(t, n) {
		return /*#__PURE__*/ I.createElement("div", u({}, t, {
			ref: n,
			className: (0, R.default)(t.className, e)
		}));
	});
}), Ue = /-(.)/g;
function We(e) {
	return e.replace(Ue, function(e, t) {
		return t.toUpperCase();
	});
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/createWithBsPrefix.js
var Ge = [
	"className",
	"bsPrefix",
	"as"
], Ke = function(e) {
	return e[0].toUpperCase() + We(e).slice(1);
};
function qe(e, t) {
	var n = t === void 0 ? {} : t, r = n.displayName, i = r === void 0 ? Ke(e) : r, a = n.Component, o = n.defaultProps, s = /*#__PURE__*/ I.forwardRef(function(t, n) {
		var r = t.className, i = t.bsPrefix, o = t.as, s = o === void 0 ? a || "div" : o, c = w(t, Ge), l = d(i, e);
		return /*#__PURE__*/ I.createElement(s, u({
			ref: n,
			className: (0, R.default)(r, l)
		}, c));
	});
	return s.defaultProps = o, s.displayName = i, s;
}
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Alert.js
var Je = [
	"bsPrefix",
	"show",
	"closeLabel",
	"className",
	"children",
	"variant",
	"onClose",
	"dismissible",
	"transition"
], Ye = He("h4");
Ye.displayName = "DivStyledAsH4";
var Xe = qe("alert-heading", { Component: Ye }), Ze = qe("alert-link", { Component: se }), Qe = {
	show: !0,
	transition: h,
	closeLabel: "Close alert"
}, $e = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = b(e, { show: "onClose" }), r = n.bsPrefix, i = n.show, a = n.closeLabel, o = n.className, s = n.children, c = n.variant, l = n.onClose, f = n.dismissible, p = n.transition, m = w(n, Je), _ = d(r, "alert"), v = g(function(e) {
		l && l(!1, e);
	}), y = p === !0 ? h : p, x = /*#__PURE__*/ I.createElement("div", u({ role: "alert" }, y ? void 0 : m, {
		ref: t,
		className: (0, R.default)(o, _, c && _ + "-" + c, f && _ + "-dismissible")
	}), f && /*#__PURE__*/ I.createElement(Ve, {
		onClick: v,
		label: a
	}), s);
	return y ? /*#__PURE__*/ I.createElement(y, u({ unmountOnExit: !0 }, m, {
		ref: void 0,
		in: i
	}), x) : i ? x : null;
});
$e.displayName = "Alert", $e.defaultProps = Qe, $e.Link = Ze, $e.Heading = Xe;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/CardContext.js
var et = /*#__PURE__*/ I.createContext(null);
et.displayName = "CardContext";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/ElementChildren.js
function tt(e, t) {
	var n = 0;
	return I.Children.map(e, function(e) {
		return /*#__PURE__*/ I.isValidElement(e) ? t(e, n++) : e;
	});
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/matches.js
var nt;
function rt(e, t) {
	if (!nt) {
		var n = document.body, r = n.matches || n.matchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector || n.msMatchesSelector;
		nt = function(e, t) {
			return r.call(e, t);
		};
	}
	return nt(e, t);
}
// node_modules/.pnpm/dom-helpers@5.2.1/node_modules/dom-helpers/esm/querySelectorAll.js
var it = Function.prototype.bind.call(Function.prototype.call, [].slice);
function at(e, t) {
	return it(e.querySelectorAll(t));
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/usePrevious.js
function ot(e) {
	let t = (0, I.useRef)(null);
	return (0, I.useEffect)(() => {
		t.current = e;
	}), t.current;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useForceUpdate.js
function st() {
	let [, e] = (0, I.useReducer)((e) => !e, !1);
	return e;
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useEventListener.js
function ct(e, t, n, r = !1) {
	let i = g(n);
	(0, I.useEffect)(() => {
		let n = typeof e == "function" ? e() : e;
		return n.addEventListener(t, i, r), () => n.removeEventListener(t, i, r);
	}, [e]);
}
// node_modules/.pnpm/@restart+hooks@0.4.16_react@18.3.1/node_modules/@restart/hooks/esm/useGlobalListener.js
function lt(e, t, n = !1) {
	return ct((0, I.useCallback)(() => document, []), e, t, n);
}
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/DropdownContext.js
var ut = /*#__PURE__*/ I.createContext(null), dt = function() {};
function ft(e) {
	e === void 0 && (e = {});
	var t = (0, I.useContext)(ut), n = _(), r = n[0], i = n[1], a = (0, I.useRef)(!1), o = e, s = o.flip, c = o.offset, l = o.rootCloseEvent, d = o.fixed, f = d !== void 0 && d, p = o.popperConfig, m = p === void 0 ? {} : p, h = o.usePopper, g = h === void 0 ? !!t : h, v = t?.show == null ? !!e.show : t.show, y = t?.alignEnd == null ? e.alignEnd : t.alignEnd;
	v && !a.current && (a.current = !0);
	var b = function(e) {
		t?.toggle(!1, e);
	}, x = t || {}, S = x.drop, C = x.setMenu, w = x.menuElement, T = x.toggleElement, E = y ? "bottom-end" : "bottom-start";
	S === "up" ? E = y ? "top-end" : "top-start" : S === "right" ? E = y ? "right-end" : "right-start" : S === "left" && (E = y ? "left-end" : "left-start");
	var D = re(T, w, he({
		placement: E,
		enabled: !!(g && v),
		enableEvents: v,
		offset: c,
		flip: s,
		fixed: f,
		arrowElement: r,
		popperConfig: m
	})), O = u({
		ref: C || dt,
		"aria-labelledby": T?.id
	}, D.attributes.popper, { style: D.styles.popper }), k = {
		show: v,
		alignEnd: y,
		hasShown: a.current,
		toggle: t?.toggle,
		popper: g ? D : null,
		arrowProps: g ? u({ ref: i }, D.attributes.arrow, { style: D.styles.arrow }) : {}
	};
	return de(w, b, {
		clickTrigger: l,
		disabled: !v
	}), [O, k];
}
var pt = {
	children: z.default.func.isRequired,
	show: z.default.bool,
	alignEnd: z.default.bool,
	flip: z.default.bool,
	usePopper: z.default.oneOf([!0, !1]),
	popperConfig: z.default.object,
	rootCloseEvent: z.default.string
}, mt = { usePopper: !0 };
function ht(e) {
	var t = e.children, n = ft(w(e, ["children"])), r = n[0], i = n[1];
	return /*#__PURE__*/ I.createElement(I.Fragment, null, i.hasShown ? t(r, i) : null);
}
ht.displayName = "ReactOverlaysDropdownMenu", ht.propTypes = pt, ht.defaultProps = mt;
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/DropdownToggle.js
var gt = function() {};
function _t() {
	var e = (0, I.useContext)(ut) || {}, t = e.show, n = t !== void 0 && t, r = e.toggle, i = r === void 0 ? gt : r, a = e.setToggle, o = (0, I.useCallback)(function(e) {
		i(!n, e);
	}, [n, i]);
	return [{
		ref: a || gt,
		onClick: o,
		"aria-haspopup": !0,
		"aria-expanded": !!n
	}, {
		show: n,
		toggle: i
	}];
}
var vt = { children: z.default.func.isRequired };
function yt(e) {
	var t = e.children, n = _t(), r = n[0], i = n[1];
	return /*#__PURE__*/ I.createElement(I.Fragment, null, t(r, i));
}
yt.displayName = "ReactOverlaysDropdownToggle", yt.propTypes = vt;
// node_modules/.pnpm/react-overlays@5.2.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-overlays/esm/Dropdown.js
var bt = {
	children: z.default.node,
	drop: z.default.oneOf([
		"up",
		"left",
		"right",
		"down"
	]),
	focusFirstItemOnShow: z.default.oneOf([
		!1,
		!0,
		"keyboard"
	]),
	itemSelector: z.default.string,
	alignEnd: z.default.bool,
	show: z.default.bool,
	defaultShow: z.default.bool,
	onToggle: z.default.func
};
function xt() {
	var e = st(), t = (0, I.useRef)(null);
	return [t, (0, I.useCallback)(function(n) {
		t.current = n, e();
	}, [e])];
}
function St(e) {
	var t = e.drop, n = e.alignEnd, r = e.defaultShow, i = e.show, a = e.onToggle, o = e.itemSelector, s = o === void 0 ? "* > *" : o, c = e.focusFirstItemOnShow, l = e.children, u = Oe(i, r, a), d = u[0], f = u[1], p = xt(), m = p[0], h = p[1], _ = m.current, y = xt(), b = y[0], x = y[1], S = b.current, C = ot(d), w = (0, I.useRef)(null), T = (0, I.useRef)(!1), E = (0, I.useCallback)(function(e, t) {
		f(e, t);
	}, [f]), D = (0, I.useMemo)(function() {
		return {
			toggle: E,
			drop: t,
			show: d,
			alignEnd: n,
			menuElement: _,
			toggleElement: S,
			setMenu: h,
			setToggle: x
		};
	}, [
		E,
		t,
		d,
		n,
		_,
		S,
		h,
		x
	]);
	_ && C && !d && (T.current = _.contains(document.activeElement));
	var O = g(function() {
		S && S.focus && S.focus();
	}), k = g(function() {
		var e = w.current, t = c;
		if (t ??= m.current && rt(m.current, "[role=menu]") ? "keyboard" : !1, !(t === !1 || t === "keyboard" && !/^key.+$/.test(e))) {
			var n = at(m.current, s)[0];
			n && n.focus && n.focus();
		}
	});
	(0, I.useEffect)(function() {
		d ? k() : T.current && (T.current = !1, O());
	}, [
		d,
		T,
		O,
		k
	]), (0, I.useEffect)(function() {
		w.current = null;
	});
	var A = function(e, t) {
		if (!m.current) return null;
		var n = at(m.current, s), r = n.indexOf(e) + t;
		return r = Math.max(0, Math.min(r, n.length)), n[r];
	};
	return lt("keydown", function(e) {
		var t = e.key, n = e.target, r = m.current?.contains(n), i = b.current?.contains(n);
		if (!(/input|textarea/i.test(n.tagName) && (t === " " || t !== "Escape" && r)) && (r || i) && (m.current || t !== "Tab")) switch (w.current = e.type, t) {
			case "ArrowUp":
				var a = A(n, -1);
				a && a.focus && a.focus(), e.preventDefault();
				return;
			case "ArrowDown":
				if (e.preventDefault(), !d) f(!0, e);
				else {
					var o = A(n, 1);
					o && o.focus && o.focus();
				}
				return;
			case "Tab":
				v(document, "keyup", function(t) {
					var n;
					(t.key === "Tab" && !t.target || !((n = m.current) != null && n.contains(t.target))) && f(!1, e);
				}, { once: !0 });
				break;
			case "Escape": e.preventDefault(), e.stopPropagation(), f(!1, e);
		}
	}), /*#__PURE__*/ I.createElement(ut.Provider, { value: D }, l);
}
St.displayName = "ReactOverlaysDropdown", St.propTypes = bt, St.Menu = ht, St.Toggle = yt;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavContext.js
var Ct = /*#__PURE__*/ I.createContext(null);
Ct.displayName = "NavContext";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/DropdownItem.js
var wt = [
	"bsPrefix",
	"className",
	"children",
	"eventKey",
	"disabled",
	"href",
	"onClick",
	"onSelect",
	"active",
	"as"
], Tt = {
	as: se,
	disabled: !1
}, Et = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.children, a = e.eventKey, o = e.disabled, s = e.href, c = e.onClick, l = e.onSelect, f = e.active, p = e.as, m = w(e, wt), h = d(n, "dropdown-item"), _ = (0, I.useContext)(Ie), v = ((0, I.useContext)(Ct) || {}).activeKey, y = Le(a, s), b = f == null && y != null ? Le(v) === y : f, x = g(function(e) {
		o || (c && c(e), _ && _(y, e), l && l(y, e));
	});
	return /*#__PURE__*/ I.createElement(p, u({}, m, {
		ref: t,
		href: s,
		disabled: o,
		className: (0, R.default)(r, h, b && "active", o && "disabled"),
		onClick: x
	}), i);
});
Et.displayName = "DropdownItem", Et.defaultProps = Tt;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavbarContext.js
var Dt = /*#__PURE__*/ I.createContext(null);
Dt.displayName = "NavbarContext", i();
function Ot(e, t) {
	return e;
}
ie();
var kt = [
	"bsPrefix",
	"className",
	"align",
	"alignRight",
	"rootCloseEvent",
	"flip",
	"show",
	"renderOnMount",
	"as",
	"popperConfig"
], At = z.default.oneOf(["left", "right"]);
z.default.oneOfType([
	At,
	z.default.shape({ sm: At }),
	z.default.shape({ md: At }),
	z.default.shape({ lg: At }),
	z.default.shape({ xl: At })
]);
var jt = {
	align: "left",
	alignRight: !1,
	flip: !0
}, Mt = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.align, a = e.alignRight, o = e.rootCloseEvent, s = e.flip, c = e.show, l = e.renderOnMount, f = e.as, p = f === void 0 ? "div" : f, m = e.popperConfig, h = w(e, kt), g = (0, I.useContext)(Dt), _ = d(n, "dropdown-menu"), v = ne(), y = v[0], b = v[1], x = [];
	if (i) {
		if (typeof i == "object") {
			var S = Object.keys(i);
			if (S.length) {
				var C = S[0], T = i[C];
				a = T === "left", x.push(_ + "-" + C + "-" + T);
			}
		} else i === "right" && (a = !0);
	}
	var E = ft({
		flip: s,
		rootCloseEvent: o,
		show: c,
		alignEnd: a,
		usePopper: !g && x.length === 0,
		popperConfig: u({}, m, { modifiers: b.concat(m?.modifiers || []) })
	}), D = E[0], O = E[1], k = O.hasShown, A = O.popper, j = O.show, ee = O.alignEnd, te = O.toggle;
	if (D.ref = P(y, P(Ot(t, "DropdownMenu"), D.ref)), !k && !l) return null;
	typeof p != "string" && (D.show = j, D.close = function() {
		return te?.(!1);
	}, D.alignRight = ee);
	var M = h.style;
	return A != null && A.placement && (M = u({}, h.style, D.style), h["x-placement"] = A.placement), /*#__PURE__*/ I.createElement(p, u({}, h, D, {
		style: M,
		className: R.default.apply(void 0, [
			r,
			_,
			j && "show",
			ee && _ + "-right"
		].concat(x))
	}));
});
Mt.displayName = "DropdownMenu", Mt.defaultProps = jt, Ce();
var Nt = [
	"bsPrefix",
	"split",
	"className",
	"childBsPrefix",
	"as"
], Pt = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, i = e.split, a = e.className, o = e.childBsPrefix, s = e.as, c = s === void 0 ? r : s, l = w(e, Nt), f = d(n, "dropdown-toggle");
	o !== void 0 && (l.bsPrefix = o);
	var p = _t()[0];
	return p.ref = P(p.ref, Ot(t, "DropdownToggle")), /*#__PURE__*/ I.createElement(c, u({ className: (0, R.default)(a, f, i && f + "-split") }, p, l));
});
Pt.displayName = "DropdownToggle";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Dropdown.js
var Ft = [
	"bsPrefix",
	"drop",
	"show",
	"className",
	"alignRight",
	"onSelect",
	"onToggle",
	"focusFirstItemOnShow",
	"as",
	"navbar"
], It = qe("dropdown-header", { defaultProps: { role: "heading" } }), Lt = qe("dropdown-divider", { defaultProps: { role: "separator" } }), Rt = qe("dropdown-item-text", { Component: "span" }), zt = { navbar: !1 }, Bt = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = b(e, { show: "onToggle" }), r = n.bsPrefix, i = n.drop, a = n.show, o = n.className, s = n.alignRight, c = n.onSelect, l = n.onToggle, f = n.focusFirstItemOnShow, p = n.as, m = p === void 0 ? "div" : p;
	n.navbar;
	var h = w(n, Ft), _ = (0, I.useContext)(Ie), v = d(r, "dropdown"), y = g(function(e, t, n) {
		n === void 0 && (n = t.type), t.currentTarget === document && (n !== "keydown" || t.key === "Escape") && (n = "rootClose"), l && l(e, t, { source: n });
	}), x = g(function(e, t) {
		_ && _(e, t), c && c(e, t), y(!1, t, "select");
	});
	return /*#__PURE__*/ I.createElement(Ie.Provider, { value: x }, /*#__PURE__*/ I.createElement(St, {
		drop: i,
		show: a,
		alignEnd: s,
		onToggle: y,
		focusFirstItemOnShow: f,
		itemSelector: "." + v + "-item:not(.disabled):not(:disabled)"
	}, /*#__PURE__*/ I.createElement(m, u({}, h, {
		ref: t,
		className: (0, R.default)(o, a && "show", (!i || i === "down") && v, i === "up" && "dropup", i === "right" && "dropright", i === "left" && "dropleft")
	}))));
});
Bt.displayName = "Dropdown", Bt.defaultProps = zt, Bt.Divider = Lt, Bt.Header = It, Bt.Item = Et, Bt.ItemText = Rt, Bt.Menu = Mt, Bt.Toggle = Pt;
// node_modules/.pnpm/prop-types-extra@1.1.1_react@18.3.1/node_modules/prop-types-extra/lib/utils/createChainableTypeChecker.js
var Vt = /* @__PURE__ */ t(((e, t) => {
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
}));
(/* @__PURE__ */ t(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = i;
	var n = r(Vt());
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
})))();
var Ht = [
	"as",
	"className",
	"type",
	"tooltip"
], Ut = {
	type: z.default.string,
	tooltip: z.default.bool,
	as: z.default.elementType
}, Wt = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "div" : n, i = e.className, a = e.type, o = a === void 0 ? "valid" : a, s = e.tooltip, c = s !== void 0 && s, l = w(e, Ht);
	return /*#__PURE__*/ I.createElement(r, u({}, l, {
		ref: t,
		className: (0, R.default)(i, o + "-" + (c ? "tooltip" : "feedback"))
	}));
});
Wt.displayName = "Feedback", Wt.propTypes = Ut;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormContext.js
var Gt = /*#__PURE__*/ I.createContext({ controlId: void 0 }), Kt = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"type",
	"isValid",
	"isInvalid",
	"isStatic",
	"as"
], qt = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.className, o = e.type, s = o === void 0 ? "checkbox" : o, c = e.isValid, l = c !== void 0 && c, f = e.isInvalid, p = f !== void 0 && f, m = e.isStatic, h = e.as, g = h === void 0 ? "input" : h, _ = w(e, Kt), v = (0, I.useContext)(Gt), y = v.controlId, b = v.custom ? [i, "custom-control-input"] : [r, "form-check-input"], x = b[0], S = b[1];
	return r = d(x, S), /*#__PURE__*/ I.createElement(g, u({}, _, {
		ref: t,
		type: s,
		id: n || y,
		className: (0, R.default)(a, r, l && "is-valid", p && "is-invalid", m && "position-static")
	}));
});
qt.displayName = "FormCheckInput";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormCheckLabel.js
var Jt = [
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"htmlFor"
], Yt = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.className, a = e.htmlFor, o = w(e, Jt), s = (0, I.useContext)(Gt), c = s.controlId, l = s.custom ? [r, "custom-control-label"] : [n, "form-check-label"], f = l[0], p = l[1];
	return n = d(f, p), /*#__PURE__*/ I.createElement("label", u({}, o, {
		ref: t,
		htmlFor: a || c,
		className: (0, R.default)(i, n)
	}));
});
Yt.displayName = "FormCheckLabel";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormCheck.js
var Xt = [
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
], Zt = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.inline, o = a !== void 0 && a, s = e.disabled, c = s !== void 0 && s, l = e.isValid, f = l !== void 0 && l, p = e.isInvalid, m = p !== void 0 && p, h = e.feedbackTooltip, g = h !== void 0 && h, _ = e.feedback, v = e.className, y = e.style, b = e.title, x = b === void 0 ? "" : b, S = e.type, C = S === void 0 ? "checkbox" : S, T = e.label, E = e.children, D = e.custom, O = e.as, k = O === void 0 ? "input" : O, A = w(e, Xt), j = C === "switch" || D, ee = j ? [i, "custom-control"] : [r, "form-check"], te = ee[0], M = ee[1];
	r = d(te, M);
	var ne = (0, I.useContext)(Gt).controlId, N = (0, I.useMemo)(function() {
		return {
			controlId: n || ne,
			custom: j
		};
	}, [
		ne,
		j,
		n
	]), P = j || T != null && T !== !1 && !E, re = /*#__PURE__*/ I.createElement(qt, u({}, A, {
		type: C === "switch" ? "checkbox" : C,
		ref: t,
		isValid: f,
		isInvalid: m,
		isStatic: !P,
		disabled: c,
		as: k
	}));
	return /*#__PURE__*/ I.createElement(Gt.Provider, { value: N }, /*#__PURE__*/ I.createElement("div", {
		style: y,
		className: (0, R.default)(v, r, j && "custom-" + C, o && r + "-inline")
	}, E || /*#__PURE__*/ I.createElement(I.Fragment, null, re, P && /*#__PURE__*/ I.createElement(Yt, { title: x }, T), (f || m) && /*#__PURE__*/ I.createElement(Wt, {
		type: f ? "valid" : "invalid",
		tooltip: g
	}, _))));
});
Zt.displayName = "FormCheck", Zt.Input = qt, Zt.Label = Yt;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFileInput.js
var Qt = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"isValid",
	"isInvalid",
	"lang",
	"as"
], $t = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.className, o = e.isValid, s = e.isInvalid, c = e.lang, l = e.as, f = l === void 0 ? "input" : l, p = w(e, Qt), m = (0, I.useContext)(Gt), h = m.controlId, g = m.custom, _ = "file", v = g ? [i, "custom-file-input"] : [r, "form-control-file"], y = v[0], b = v[1];
	return r = d(y, b), /*#__PURE__*/ I.createElement(f, u({}, p, {
		ref: t,
		id: n || h,
		type: _,
		lang: c,
		className: (0, R.default)(a, r, o && "is-valid", s && "is-invalid")
	}));
});
$t.displayName = "FormFileInput";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFileLabel.js
var en = [
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"htmlFor"
], tn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.className, a = e.htmlFor, o = w(e, en), s = (0, I.useContext)(Gt), c = s.controlId, l = s.custom ? [r, "custom-file-label"] : [n, "form-file-label"], f = l[0], p = l[1];
	return n = d(f, p), /*#__PURE__*/ I.createElement("label", u({}, o, {
		ref: t,
		htmlFor: a || c,
		className: (0, R.default)(i, n),
		"data-browse": o["data-browse"]
	}));
});
tn.displayName = "FormFileLabel";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormFile.js
var nn = [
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
], rn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.disabled, o = a !== void 0 && a, s = e.isValid, c = s !== void 0 && s, l = e.isInvalid, f = l !== void 0 && l, p = e.feedbackTooltip, m = p !== void 0 && p, h = e.feedback, g = e.className, _ = e.style, v = e.label, y = e.children, b = e.custom, x = e.lang, S = e["data-browse"], C = e.as, T = C === void 0 ? "div" : C, E = e.inputAs, D = E === void 0 ? "input" : E, O = w(e, nn), k = b ? [i, "custom"] : [r, "form-file"], A = k[0], j = k[1];
	r = d(A, j);
	var ee = "file", te = (0, I.useContext)(Gt).controlId, M = (0, I.useMemo)(function() {
		return {
			controlId: n || te,
			custom: b
		};
	}, [
		te,
		b,
		n
	]), ne = v != null && v !== !1 && !y, N = /*#__PURE__*/ I.createElement($t, u({}, O, {
		ref: t,
		isValid: c,
		isInvalid: f,
		disabled: o,
		as: D,
		lang: x
	}));
	return /*#__PURE__*/ I.createElement(Gt.Provider, { value: M }, /*#__PURE__*/ I.createElement(T, {
		style: _,
		className: (0, R.default)(g, r, b && "custom-" + ee)
	}, y || /*#__PURE__*/ I.createElement(I.Fragment, null, b ? /*#__PURE__*/ I.createElement(I.Fragment, null, N, ne && /*#__PURE__*/ I.createElement(tn, { "data-browse": S }, v)) : /*#__PURE__*/ I.createElement(I.Fragment, null, ne && /*#__PURE__*/ I.createElement(tn, null, v), N), (c || f) && /*#__PURE__*/ I.createElement(Wt, {
		type: c ? "valid" : "invalid",
		tooltip: m
	}, h))));
});
rn.displayName = "FormFile", rn.Input = $t, rn.Label = tn;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormControl.js
var an = [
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
], on = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.type, a = e.size, o = e.htmlSize, s = e.id, c = e.className, l = e.isValid, f = l !== void 0 && l, p = e.isInvalid, m = p !== void 0 && p, h = e.plaintext, g = e.readOnly, _ = e.custom, v = e.as, y = v === void 0 ? "input" : v, b = w(e, an), x = (0, I.useContext)(Gt).controlId, S = _ ? [r, "custom"] : [n, "form-control"], C = S[0], T = S[1];
	n = d(C, T);
	var E;
	if (h) {
		var D;
		E = (D = {}, D[n + "-plaintext"] = !0, D);
	} else if (i === "file") {
		var O;
		E = (O = {}, O[n + "-file"] = !0, O);
	} else if (i === "range") {
		var k;
		E = (k = {}, k[n + "-range"] = !0, k);
	} else if (y === "select" && _) {
		var A;
		E = (A = {}, A[n + "-select"] = !0, A[n + "-select-" + a] = a, A);
	} else {
		var j;
		E = (j = {}, j[n] = !0, j[n + "-" + a] = a, j);
	}
	return /*#__PURE__*/ I.createElement(y, u({}, b, {
		type: i,
		size: o,
		ref: t,
		readOnly: g,
		id: s || x,
		className: (0, R.default)(c, E, f && "is-valid", m && "is-invalid")
	}));
});
on.displayName = "FormControl";
var sn = Object.assign(on, { Feedback: Wt }), cn = [
	"bsPrefix",
	"className",
	"children",
	"controlId",
	"as"
], ln = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.children, a = e.controlId, o = e.as, s = o === void 0 ? "div" : o, c = w(e, cn);
	n = d(n, "form-group");
	var l = (0, I.useMemo)(function() {
		return { controlId: a };
	}, [a]);
	return /*#__PURE__*/ I.createElement(Gt.Provider, { value: l }, /*#__PURE__*/ I.createElement(s, u({}, c, {
		ref: t,
		className: (0, R.default)(r, n)
	}), i));
});
ln.displayName = "FormGroup";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormLabel.js
var un = [
	"as",
	"bsPrefix",
	"column",
	"srOnly",
	"className",
	"htmlFor"
], dn = {
	column: !1,
	srOnly: !1
}, fn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "label" : n, i = e.bsPrefix, a = e.column, o = e.srOnly, s = e.className, c = e.htmlFor, l = w(e, un), f = (0, I.useContext)(Gt).controlId;
	i = d(i, "form-label");
	var p = "col-form-label";
	typeof a == "string" && (p = p + " " + p + "-" + a);
	var m = (0, R.default)(s, i, o && "sr-only", a && p);
	return c ||= f, a ? /*#__PURE__*/ I.createElement(ce, u({
		ref: t,
		as: "label",
		className: m,
		htmlFor: c
	}, l)) : /*#__PURE__*/ I.createElement(r, u({
		ref: t,
		className: m,
		htmlFor: c
	}, l));
});
fn.displayName = "FormLabel", fn.defaultProps = dn;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/FormText.js
var pn = [
	"bsPrefix",
	"className",
	"as",
	"muted"
], mn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.as, a = i === void 0 ? "small" : i, o = e.muted, s = w(e, pn);
	return n = d(n, "form-text"), /*#__PURE__*/ I.createElement(a, u({}, s, {
		ref: t,
		className: (0, R.default)(r, n, o && "text-muted")
	}));
});
mn.displayName = "FormText";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Switch.js
var hn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	return /*#__PURE__*/ I.createElement(Zt, u({}, e, {
		ref: t,
		type: "switch"
	}));
});
hn.displayName = "Switch", hn.Input = Zt.Input, hn.Label = Zt.Label;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Form.js
var gn = [
	"bsPrefix",
	"inline",
	"className",
	"validated",
	"as"
], _n = qe("form-row"), vn = { inline: !1 }, yn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.inline, i = e.className, a = e.validated, o = e.as, s = o === void 0 ? "form" : o, c = w(e, gn);
	return n = d(n, "form"), /*#__PURE__*/ I.createElement(s, u({}, c, {
		ref: t,
		className: (0, R.default)(i, a && "was-validated", r && n + "-inline")
	}));
});
yn.displayName = "Form", yn.defaultProps = vn, yn.Row = _n, yn.Group = ln, yn.Control = sn, yn.Check = Zt, yn.File = rn, yn.Switch = hn, yn.Label = fn, yn.Text = mn;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/InputGroup.js
var bn = [
	"bsPrefix",
	"size",
	"hasValidation",
	"className",
	"as"
], xn = qe("input-group-append"), Sn = qe("input-group-prepend"), Cn = qe("input-group-text", { Component: "span" }), wn = function(e) {
	return /*#__PURE__*/ I.createElement(Cn, null, /*#__PURE__*/ I.createElement("input", u({ type: "checkbox" }, e)));
}, Tn = function(e) {
	return /*#__PURE__*/ I.createElement(Cn, null, /*#__PURE__*/ I.createElement("input", u({ type: "radio" }, e)));
}, En = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.size, i = e.hasValidation, a = e.className, o = e.as, s = o === void 0 ? "div" : o, c = w(e, bn);
	return n = d(n, "input-group"), /*#__PURE__*/ I.createElement(s, u({ ref: t }, c, { className: (0, R.default)(a, n, r && n + "-" + r, i && "has-validation") }));
});
En.displayName = "InputGroup", En.Text = Cn, En.Radio = Tn, En.Checkbox = wn, En.Append = xn, En.Prepend = Sn;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/TabContext.js
var Dn = /*#__PURE__*/ I.createContext(null), On = [
	"as",
	"onSelect",
	"activeKey",
	"role",
	"onKeyDown"
], kn = function() {}, An = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "ul" : n, i = e.onSelect, a = e.activeKey, o = e.role, s = e.onKeyDown, c = w(e, On), l = st(), d = (0, I.useRef)(!1), f = (0, I.useContext)(Ie), p = (0, I.useContext)(Dn), m, h;
	p && (o ||= "tablist", a = p.activeKey, m = p.getControlledId, h = p.getControllerId);
	var g = (0, I.useRef)(null), _ = function(e) {
		var t = g.current;
		if (!t) return null;
		var n = at(t, "[data-rb-event-key]:not(.disabled)"), r = t.querySelector(".active");
		if (!r) return null;
		var i = n.indexOf(r);
		if (i === -1) return null;
		var a = i + e;
		return a >= n.length && (a = 0), a < 0 && (a = n.length - 1), n[a];
	}, v = function(e, t) {
		e != null && (i && i(e, t), f && f(e, t));
	}, y = function(e) {
		s && s(e);
		var t;
		switch (e.key) {
			case "ArrowLeft":
			case "ArrowUp":
				t = _(-1);
				break;
			case "ArrowRight":
			case "ArrowDown":
				t = _(1);
				break;
			default: return;
		}
		t && (e.preventDefault(), v(t.dataset.rbEventKey, e), d.current = !0, l());
	};
	(0, I.useEffect)(function() {
		if (g.current && d.current) {
			var e = g.current.querySelector("[data-rb-event-key].active");
			e && e.focus();
		}
		d.current = !1;
	});
	var b = P(t, g);
	return /*#__PURE__*/ I.createElement(Ie.Provider, { value: v }, /*#__PURE__*/ I.createElement(Ct.Provider, { value: {
		role: o,
		activeKey: Le(a),
		getControlledId: m || kn,
		getControllerId: h || kn
	} }, /*#__PURE__*/ I.createElement(r, u({}, c, {
		onKeyDown: y,
		ref: b,
		role: o
	}))));
}), jn = [
	"active",
	"className",
	"eventKey",
	"onSelect",
	"onClick",
	"as"
], Mn = { disabled: !1 }, Nn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.active, r = e.className, i = e.eventKey, a = e.onSelect, o = e.onClick, s = e.as, c = w(e, jn), l = Le(i, c.href), d = (0, I.useContext)(Ie), f = (0, I.useContext)(Ct), p = n;
	if (f) {
		!c.role && f.role === "tablist" && (c.role = "tab");
		var m = f.getControllerId(l), h = f.getControlledId(l);
		c["data-rb-event-key"] = l, c.id = m || c.id, c["aria-controls"] = h || c["aria-controls"], p = n == null && l != null ? f.activeKey === l : n;
	}
	c.role === "tab" && (c.disabled && (c.tabIndex = -1, c["aria-disabled"] = !0), c["aria-selected"] = p);
	var _ = g(function(e) {
		o && o(e), l != null && (a && a(l, e), d && d(l, e));
	});
	return /*#__PURE__*/ I.createElement(s, u({}, c, {
		ref: t,
		onClick: _,
		className: (0, R.default)(r, p && "active")
	}));
});
Nn.defaultProps = Mn;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavItem.js
var Pn = [
	"bsPrefix",
	"className",
	"children",
	"as"
], Fn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.children, a = e.as, o = a === void 0 ? "div" : a, s = w(e, Pn);
	return n = d(n, "nav-item"), /*#__PURE__*/ I.createElement(o, u({}, s, {
		ref: t,
		className: (0, R.default)(r, n)
	}), i);
});
Fn.displayName = "NavItem";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavLink.js
var In = [
	"bsPrefix",
	"disabled",
	"className",
	"href",
	"eventKey",
	"onSelect",
	"as"
], Ln = {
	disabled: !1,
	as: se
}, Rn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.disabled, i = e.className, a = e.href, o = e.eventKey, s = e.onSelect, c = e.as, l = w(e, In);
	return n = d(n, "nav-link"), /*#__PURE__*/ I.createElement(Nn, u({}, l, {
		href: a,
		ref: t,
		eventKey: o,
		as: c,
		disabled: r,
		onSelect: s,
		className: (0, R.default)(i, n, r && "disabled")
	}));
});
Rn.displayName = "NavLink", Rn.defaultProps = Ln;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Nav.js
var zn = [
	"as",
	"bsPrefix",
	"variant",
	"fill",
	"justify",
	"navbar",
	"navbarScroll",
	"className",
	"children",
	"activeKey"
], Bn = {
	justify: !1,
	fill: !1
}, Vn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n, r = b(e, { activeKey: "onSelect" }), i = r.as, a = i === void 0 ? "div" : i, o = r.bsPrefix, s = r.variant, c = r.fill, l = r.justify, f = r.navbar, p = r.navbarScroll, m = r.className, h = r.children, g = r.activeKey, _ = w(r, zn), v = d(o, "nav"), y, x, S = !1, C = (0, I.useContext)(Dt), T = (0, I.useContext)(et);
	return C ? (y = C.bsPrefix, S = f ?? !0) : T && (x = T.cardHeaderBsPrefix), /*#__PURE__*/ I.createElement(An, u({
		as: a,
		ref: t,
		activeKey: g,
		className: (0, R.default)(m, (n = {}, n[v] = !S, n[y + "-nav"] = S, n[y + "-nav-scroll"] = S && p, n[x + "-" + s] = !!x, n[v + "-" + s] = !!s, n[v + "-fill"] = c, n[v + "-justified"] = l, n))
	}, _), h);
});
Vn.displayName = "Nav", Vn.defaultProps = Bn, Vn.Item = Fn, Vn.Link = Rn;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/NavDropdown.js
var Hn = [
	"id",
	"title",
	"children",
	"bsPrefix",
	"className",
	"rootCloseEvent",
	"menuRole",
	"disabled",
	"active",
	"renderMenuOnMount"
], Un = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.id, r = e.title, i = e.children, a = e.bsPrefix, o = e.className, s = e.rootCloseEvent, c = e.menuRole, l = e.disabled, f = e.active, p = e.renderMenuOnMount, m = w(e, Hn), h = d(void 0, "nav-item");
	return /*#__PURE__*/ I.createElement(Bt, u({ ref: t }, m, { className: (0, R.default)(o, h) }), /*#__PURE__*/ I.createElement(Bt.Toggle, {
		id: n,
		eventKey: null,
		active: f,
		disabled: l,
		childBsPrefix: a,
		as: Rn
	}, r), /*#__PURE__*/ I.createElement(Bt.Menu, {
		role: c,
		renderOnMount: p,
		rootCloseEvent: s
	}, i));
});
Un.displayName = "NavDropdown", Un.Item = Bt.Item, Un.ItemText = Bt.ItemText, Un.Divider = Bt.Divider, Un.Header = Bt.Header;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/ProgressBar.js
var Wn = [
	"min",
	"now",
	"max",
	"label",
	"srOnly",
	"striped",
	"animated",
	"className",
	"style",
	"variant",
	"bsPrefix"
], Gn = ["isChild"], Kn = [
	"min",
	"now",
	"max",
	"label",
	"srOnly",
	"striped",
	"animated",
	"bsPrefix",
	"variant",
	"className",
	"children"
], qn = 1e3, Jn = {
	min: 0,
	max: 100,
	animated: !1,
	isChild: !1,
	srOnly: !1,
	striped: !1
};
function Yn(e, t, n) {
	var r = (e - t) / (n - t) * 100;
	return Math.round(r * qn) / qn;
}
function Xn(e, t) {
	var n, r = e.min, i = e.now, a = e.max, o = e.label, s = e.srOnly, c = e.striped, l = e.animated, d = e.className, f = e.style, p = e.variant, m = e.bsPrefix, h = w(e, Wn);
	return /*#__PURE__*/ I.createElement("div", u({ ref: t }, h, {
		role: "progressbar",
		className: (0, R.default)(d, m + "-bar", (n = {}, n["bg-" + p] = p, n[m + "-bar-animated"] = l, n[m + "-bar-striped"] = l || c, n)),
		style: u({ width: Yn(i, r, a) + "%" }, f),
		"aria-valuenow": i,
		"aria-valuemin": r,
		"aria-valuemax": a
	}), s ? /*#__PURE__*/ I.createElement("span", { className: "sr-only" }, o) : o);
}
var Zn = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.isChild, r = w(e, Gn);
	if (r.bsPrefix = d(r.bsPrefix, "progress"), n) return Xn(r, t);
	var i = r.min, a = r.now, o = r.max, s = r.label, c = r.srOnly, l = r.striped, f = r.animated, p = r.bsPrefix, m = r.variant, h = r.className, g = r.children, _ = w(r, Kn);
	return /*#__PURE__*/ I.createElement("div", u({ ref: t }, _, { className: (0, R.default)(h, p) }), g ? tt(g, function(e) {
		return /*#__PURE__*/ (0, I.cloneElement)(e, { isChild: !0 });
	}) : Xn({
		min: i,
		now: a,
		max: o,
		label: s,
		srOnly: c,
		striped: l,
		animated: f,
		bsPrefix: p,
		variant: m
	}, t));
});
Zn.displayName = "ProgressBar", Zn.defaultProps = Jn;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Spinner.js
var Qn = [
	"bsPrefix",
	"variant",
	"animation",
	"size",
	"children",
	"as",
	"className"
], $n = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.variant, i = e.animation, a = e.size, o = e.children, s = e.as, c = s === void 0 ? "div" : s, l = e.className, f = w(e, Qn);
	n = d(n, "spinner");
	var p = n + "-" + i;
	return /*#__PURE__*/ I.createElement(c, u({ ref: t }, f, { className: (0, R.default)(l, p, a && p + "-" + a, r && "text-" + r) }), o);
});
$n.displayName = "Spinner";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/TabContainer.js
var er = function(e) {
	var t = b(e, { activeKey: "onSelect" }), n = t.id, r = t.generateChildId, i = t.onSelect, a = t.activeKey, o = t.transition, s = t.mountOnEnter, c = t.unmountOnExit, l = t.children, u = (0, I.useMemo)(function() {
		return r || function(e, t) {
			return n ? n + "-" + t + "-" + e : null;
		};
	}, [n, r]), d = (0, I.useMemo)(function() {
		return {
			onSelect: i,
			activeKey: a,
			transition: o,
			mountOnEnter: s || !1,
			unmountOnExit: c || !1,
			getControlledId: function(e) {
				return u(e, "tabpane");
			},
			getControllerId: function(e) {
				return u(e, "tab");
			}
		};
	}, [
		i,
		a,
		o,
		s,
		c,
		u
	]);
	return /*#__PURE__*/ I.createElement(Dn.Provider, { value: d }, /*#__PURE__*/ I.createElement(Ie.Provider, { value: i || null }, l));
}, tr = [
	"bsPrefix",
	"as",
	"className"
], nr = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.as, i = r === void 0 ? "div" : r, a = e.className, o = w(e, tr), s = d(n, "tab-content");
	return /*#__PURE__*/ I.createElement(i, u({ ref: t }, o, { className: (0, R.default)(a, s) }));
}), rr = [
	"activeKey",
	"getControlledId",
	"getControllerId"
], ir = [
	"bsPrefix",
	"className",
	"active",
	"onEnter",
	"onEntering",
	"onEntered",
	"onExit",
	"onExiting",
	"onExited",
	"mountOnEnter",
	"unmountOnExit",
	"transition",
	"as",
	"eventKey"
];
function ar(e) {
	var t = (0, I.useContext)(Dn);
	if (!t) return e;
	var n = t.activeKey, r = t.getControlledId, i = t.getControllerId, a = w(t, rr), o = e.transition !== !1 && a.transition !== !1, s = Le(e.eventKey);
	return u({}, e, {
		active: e.active == null && s != null ? Le(n) === s : e.active,
		id: r(e.eventKey),
		"aria-labelledby": i(e.eventKey),
		transition: o && (e.transition || a.transition || h),
		mountOnEnter: e.mountOnEnter == null ? a.mountOnEnter : e.mountOnEnter,
		unmountOnExit: e.unmountOnExit == null ? a.unmountOnExit : e.unmountOnExit
	});
}
var or = /*#__PURE__*/ I.forwardRef(function(e, t) {
	var n = ar(e), r = n.bsPrefix, i = n.className, a = n.active, o = n.onEnter, s = n.onEntering, c = n.onEntered, l = n.onExit, f = n.onExiting, p = n.onExited, m = n.mountOnEnter, h = n.unmountOnExit, g = n.transition, _ = n.as, v = _ === void 0 ? "div" : _;
	n.eventKey;
	var y = w(n, ir), b = d(r, "tab-pane");
	if (!a && !g && h) return null;
	var x = /*#__PURE__*/ I.createElement(v, u({}, y, {
		ref: t,
		role: "tabpanel",
		"aria-hidden": !a,
		className: (0, R.default)(i, b, { active: a })
	}));
	return g && (x = /*#__PURE__*/ I.createElement(g, {
		in: a,
		onEnter: o,
		onEntering: s,
		onEntered: c,
		onExit: l,
		onExiting: f,
		onExited: p,
		mountOnEnter: m,
		unmountOnExit: h
	}, x)), /*#__PURE__*/ I.createElement(Dn.Provider, { value: null }, /*#__PURE__*/ I.createElement(Ie.Provider, { value: null }, x));
});
or.displayName = "TabPane";
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Alert/index.js
var sr = /*#__PURE__*/ (0, I.forwardRef)(({ children: e, icon: t, actions: n, dismissible: r = !1, onClose: i = () => {}, closeLabel: a, stacked: o = !1, show: s = !0, ...c }, l) => {
	let [u, d] = (0, I.useState)(o), f = le({ maxWidth: pe.extraSmall.maxWidth });
	(0, I.useEffect)(() => {
		d(f ? !0 : o);
	}, [f, o]);
	let p = (0, I.useCallback)((e) => {
		let t = {
			size: "sm",
			key: e.props.children
		};
		return /*#__PURE__*/ (0, I.cloneElement)(e, t);
	}, []);
	return /*#__PURE__*/ I.createElement($e, {
		...c,
		className: (0, R.default)("alert-content", c.className),
		show: s,
		ref: l
	}, t && /*#__PURE__*/ I.createElement(ye, {
		src: t,
		className: "alert-icon"
	}), /*#__PURE__*/ I.createElement("div", { className: (0, R.default)({
		"pgn__alert-message-wrapper": !u,
		"pgn__alert-message-wrapper-stacked": u
	}) }, /*#__PURE__*/ I.createElement("div", { className: "alert-message-content" }, e), (r || n && n.length > 0) && /*#__PURE__*/ I.createElement(Pe, { className: "pgn__alert-actions" }, /*#__PURE__*/ I.createElement(Pe.Spacer, null), r && /*#__PURE__*/ I.createElement(A, {
		size: "sm",
		variant: "tertiary",
		onClick: i
	}, a || /*#__PURE__*/ I.createElement(je, {
		id: "pgn.Alert.closeLabel",
		defaultMessage: "Dismiss",
		description: "Label of a close button on Alert component"
	})), n && n.map(p))));
}), cr = He("h4");
cr.displayName = "DivStyledAsH4";
function lr({ as: e = cr, bsPrefix: t = "alert-heading", ...n }) {
	return /*#__PURE__*/ I.createElement($e.Heading, {
		as: e,
		bsPrefix: t,
		...n
	});
}
function ur({ as: e = "a", bsPrefix: t = "alert-link", ...n }) {
	return /*#__PURE__*/ I.createElement($e.Link, {
		as: e,
		bsPrefix: t,
		...n
	});
}
sr.Heading = lr, sr.Link = ur;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Annotation/index.js
var dr = /*#__PURE__*/ I.forwardRef(({ className: e, variant: t = "success", children: n, arrowPlacement: r = "bottom", ...i }, a) => /*#__PURE__*/ I.createElement("span", {
	className: (0, R.default)(e, "pgn__annotation", `pgn__annotation-${t}-${r}`),
	ref: a,
	...i
}, n)), fr = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z",
	fill: "currentColor"
})), pr = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2Zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59Z",
	fill: "currentColor"
})), mr = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z",
	fill: "currentColor"
})), hr = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9Z",
	fill: "currentColor"
})), gr = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z",
	fill: "currentColor"
})), _r = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "m14.06 9.02.92.92L5.92 19H5v-.92l9.06-9.06ZM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83a.996.996 0 0 0 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29Zm-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75Z",
	fill: "currentColor"
})), vr = (e) => /*#__PURE__*/ I.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M5 10h4v6h6v-6h4l-7-7-7 7zm0 8v2h14v-2H5z",
	fill: "currentColor"
})), yr = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z",
	fill: "currentColor"
})), br = (e) => /*#__PURE__*/ I.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z",
	fill: "currentColor"
})), xr = (e) => /*#__PURE__*/ I.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z",
	fill: "currentColor"
})), Sr = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8Z",
	fill: "currentColor"
})), Cr = (e) => /*#__PURE__*/ I.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ I.createElement("path", {
	xmlns: "http://www.w3.org/2000/svg",
	d: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
	fill: "currentColor"
}));
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/utils.js
function wr(e) {
	return typeof e == "string" || e instanceof String;
}
function Tr(e) {
	var t;
	return typeof e == "object" && !!e && (e == null || (t = e.constructor) == null ? void 0 : t.name) === "Object";
}
function Er(e, t) {
	return Array.isArray(t) ? Er(e, (e, n) => t.includes(n)) : Object.entries(e).reduce((e, n) => {
		let [r, i] = n;
		return t(i, r) && (e[r] = i), e;
	}, {});
}
var B = {
	NONE: "NONE",
	LEFT: "LEFT",
	FORCE_LEFT: "FORCE_LEFT",
	RIGHT: "RIGHT",
	FORCE_RIGHT: "FORCE_RIGHT"
};
function Dr(e) {
	switch (e) {
		case B.LEFT: return B.FORCE_LEFT;
		case B.RIGHT: return B.FORCE_RIGHT;
		default: return e;
	}
}
function Or(e) {
	return e.replace(/([.*+?^=!:${}()|[\]/\\])/g, "\\$1");
}
function kr(e, t) {
	if (t === e) return !0;
	let n = Array.isArray(t), r = Array.isArray(e), i;
	if (n && r) {
		if (t.length != e.length) return !1;
		for (i = 0; i < t.length; i++) if (!kr(t[i], e[i])) return !1;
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
		for (i = 0; i < s.length; i++) if (!kr(e[s[i]], t[s[i]])) return !1;
		return !0;
	}
	return t && e && typeof t == "function" && typeof e == "function" ? t.toString() === e.toString() : !1;
}
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/action-details.js
var Ar = class {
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
		return !this.removedCount || this.insertedCount ? B.NONE : (this.oldSelection.end === this.cursorPos || this.oldSelection.start === this.cursorPos) && this.oldSelection.end === this.oldSelection.start ? B.RIGHT : B.LEFT;
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/holder.js
function V(e, t) {
	return new V.InputMask(e, t);
}
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/factory.js
function jr(e) {
	if (e == null) throw Error("mask property should be defined");
	return e instanceof RegExp ? V.MaskedRegExp : wr(e) ? V.MaskedPattern : e === Date ? V.MaskedDate : e === Number ? V.MaskedNumber : Array.isArray(e) || e === Array ? V.MaskedDynamic : V.Masked && e.prototype instanceof V.Masked ? e : V.Masked && e instanceof V.Masked ? e.constructor : e instanceof Function ? V.MaskedFunction : (console.warn("Mask not found for mask", e), V.Masked);
}
function Mr(e) {
	if (!e) throw Error("Options in not defined");
	if (V.Masked) {
		if (e.prototype instanceof V.Masked) return { mask: e };
		let { mask: t = void 0, ...n } = e instanceof V.Masked ? { mask: e } : Tr(e) && e.mask instanceof V.Masked ? e : {};
		if (t) {
			let e = t.mask;
			return {
				...Er(t, (e, t) => !t.startsWith("_")),
				mask: t.constructor,
				_mask: e,
				...n
			};
		}
	}
	return Tr(e) ? { ...e } : { mask: e };
}
function Nr(e) {
	if (V.Masked && e instanceof V.Masked) return e;
	let t = Mr(e), n = jr(t.mask);
	if (!n) throw Error("Masked class is not found for provided mask " + t.mask + ", appropriate module needs to be imported manually before creating mask.");
	return t.mask === n && delete t.mask, t._mask && (t.mask = t._mask, delete t._mask), new n(t);
}
V.createMask = Nr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/mask-element.js
var Pr = class {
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
V.MaskElement = Pr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-mask-element.js
var Fr = 90, Ir = 89, Lr = class extends Pr {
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
		if (this._handlers.redo && (e.keyCode === Fr && e.shiftKey && (e.metaKey || e.ctrlKey) || e.keyCode === Ir && e.ctrlKey)) return e.preventDefault(), this._handlers.redo(e);
		if (this._handlers.undo && e.keyCode === Fr && (e.metaKey || e.ctrlKey)) return e.preventDefault(), this._handlers.undo(e);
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
V.HTMLMaskElement = Lr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-input-mask-element.js
var Rr = class extends Lr {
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
V.HTMLMaskElement = Lr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/html-contenteditable-mask-element.js
var zr = class extends Lr {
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
V.HTMLContenteditableMaskElement = zr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/controls/input-history.js
var Br = class e {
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
Br.MAX_LENGTH = 100, V.InputMask = class {
	constructor(e, t) {
		this.el = e instanceof Pr ? e : e.isContentEditable && e.tagName !== "INPUT" && e.tagName !== "TEXTAREA" ? new zr(e) : new Rr(e), this.masked = Nr(t), this._listeners = {}, this._value = "", this._unmaskedValue = "", this._rawInputValue = "", this.history = new Br(), this._saveSelection = this._saveSelection.bind(this), this._onInput = this._onInput.bind(this), this._onChange = this._onChange.bind(this), this._onDrop = this._onDrop.bind(this), this._onFocus = this._onFocus.bind(this), this._onClick = this._onClick.bind(this), this._onUndo = this._onUndo.bind(this), this._onRedo = this._onRedo.bind(this), this.alignCursor = this.alignCursor.bind(this), this.alignCursorFriendly = this.alignCursorFriendly.bind(this), this._bindEvents(), this.updateValue(), this._onChange();
	}
	maskEquals(e) {
		return e == null || this.masked?.maskEquals(e);
	}
	get mask() {
		return this.masked.mask;
	}
	set mask(e) {
		if (this.maskEquals(e)) return;
		if (!(e instanceof V.Masked) && this.masked.constructor === jr(e)) {
			this.masked.updateOptions({ mask: e });
			return;
		}
		let t = e instanceof V.Masked ? e : Nr({ mask: e });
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
		this.cursorPos = this.masked.nearestInputPos(this.masked.nearestInputPos(this.cursorPos, B.LEFT));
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
		let t = new Ar({
			value: this.el.value,
			cursorPos: this.cursorPos,
			oldValue: this.displayValue,
			oldSelection: this._selection
		}), n = this.masked.rawInputValue, r = this.masked.splice(t.startChangePos, t.removed.length, t.inserted, t.removeDirection, {
			input: !0,
			raw: !0
		}).offset, i = n === this.masked.rawInputValue ? t.removeDirection : B.NONE, a = this.masked.nearestInputPos(t.startChangePos + r, i);
		i !== B.NONE && (a = this.masked.nearestInputPos(a, B.NONE)), this.updateControl(a), delete this._inputEvent;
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
var H = class e {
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
V.ChangeDetails = H;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/core/continuous-tail-details.js
var Vr = class {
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
}, Hr = class e {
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
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), new Vr(this.extractInput(e, t), e);
	}
	appendTail(e) {
		return wr(e) && (e = new Vr(String(e))), e.appendTo(this);
	}
	_appendCharRaw(e, t) {
		return e ? (this._value += e, new H({
			inserted: e,
			rawInserted: e
		})) : new H();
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
			a || (i = new H(), this.state = r, n && e && (n.state = e));
		}
		return i;
	}
	_appendPlaceholder() {
		return new H();
	}
	_appendEager() {
		return new H();
	}
	append(e, t, n) {
		if (!wr(e)) throw Error("value should be string");
		let r = wr(n) ? new Vr(String(n)) : n;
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
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), this._value = this.displayValue.slice(0, e) + this.displayValue.slice(t), new H();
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
		return t === void 0 && (t = {}), H.normalize(this.prepare ? this.prepare(e, this, t) : e);
	}
	doPrepareChar(e, t) {
		return t === void 0 && (t = {}), H.normalize(this.prepareChar ? this.prepareChar(e, this, t) : e);
	}
	doValidate(e) {
		return (!this.validate || this.validate(this.value, this, e)) && (!this.parent || this.parent.doValidate(e));
	}
	doCommit() {
		this.commit && this.commit(this.value, this);
	}
	splice(e, t, n, r, i) {
		n === void 0 && (n = ""), r === void 0 && (r = B.NONE), i === void 0 && (i = { input: !0 });
		let a = e + t, o = this.extractTail(a), s = this.eager === !0 || this.eager === "remove", c;
		s && (r = Dr(r), c = this.extractInput(0, a, { raw: !0 }));
		let l = e, u = new H();
		if (r !== B.NONE && (l = this.nearestInputPos(e, t > 1 && e !== 0 && !s ? B.NONE : r), u.tailShift = l - e), u.aggregate(this.remove(l)), s && r !== B.NONE && c === this.rawInputValue) {
			if (r === B.FORCE_LEFT) {
				let e;
				for (; c === this.rawInputValue && (e = this.displayValue.length);) u.aggregate(new H({ tailShift: -1 })).aggregate(this.remove(e - 1));
			} else r === B.FORCE_RIGHT && o.unshift();
		}
		return u.aggregate(this.append(n, i, o));
	}
	maskEquals(e) {
		return this.mask === e;
	}
	optionsIsChanged(e) {
		return !kr(this, e);
	}
	typedValueEquals(t) {
		let n = this.typedValue;
		return t === n || e.EMPTY_VALUES.includes(t) && e.EMPTY_VALUES.includes(n) || (this.format ? this.format(t, this) === this.format(this.typedValue, this) : !1);
	}
	pad(e) {
		return new H();
	}
};
Hr.DEFAULTS = { skipInvalid: !0 }, Hr.EMPTY_VALUES = [
	void 0,
	null,
	""
], V.Masked = Hr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pattern/chunk-tail-details.js
var Ur = class e {
	constructor(e, t) {
		e === void 0 && (e = []), t === void 0 && (t = 0), this.chunks = e, this.from = t;
	}
	toString() {
		return this.chunks.map(String).join("");
	}
	extend(t) {
		if (!String(t)) return;
		t = wr(t) ? new Vr(String(t)) : t;
		let n = this.chunks[this.chunks.length - 1], r = n && (n.stop === t.stop || t.stop == null) && t.from === n.from + n.toString().length;
		if (t instanceof Vr) r ? n.extend(t.toString()) : this.chunks.push(t);
		else if (t instanceof e) {
			if (t.stop == null) {
				let e;
				for (; t.chunks.length && t.chunks[0].stop == null;) e = t.chunks.shift(), e.from += t.from, this.extend(e);
			}
			t.toString() && (t.stop = t.blockIndex, this.chunks.push(t));
		}
	}
	appendTo(t) {
		if (!(t instanceof V.MaskedPattern)) return new Vr(this.toString()).appendTo(t);
		let n = new H();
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
			let n = "chunks" in t ? new e() : new Vr();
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
}, Wr = class {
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
			if (!this.block.isFixed && this.block.value && (this.offset = this.block.nearestInputPos(this.offset, B.FORCE_LEFT), this.offset !== 0)) return !0;
		});
	}
	pushLeftBeforeInput() {
		return this._pushLeft(() => {
			if (!this.block.isFixed) return this.offset = this.block.nearestInputPos(this.offset, B.LEFT), !0;
		});
	}
	pushLeftBeforeRequired() {
		return this._pushLeft(() => {
			if (!(this.block.isFixed || this.block.isOptional && !this.block.value)) return this.offset = this.block.nearestInputPos(this.offset, B.LEFT), !0;
		});
	}
	pushRightBeforeFilled() {
		return this._pushRight(() => {
			if (!this.block.isFixed && this.block.value && (this.offset = this.block.nearestInputPos(this.offset, B.FORCE_RIGHT), this.offset !== this.block.value.length)) return !0;
		});
	}
	pushRightBeforeInput() {
		return this._pushRight(() => {
			if (!this.block.isFixed) return this.offset = this.block.nearestInputPos(this.offset, B.NONE), !0;
		});
	}
	pushRightBeforeRequired() {
		return this._pushRight(() => {
			if (!(this.block.isFixed || this.block.isOptional && !this.block.value)) return this.offset = this.block.nearestInputPos(this.offset, B.NONE), !0;
		});
	}
}, Gr = class {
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
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), this._value = this._value.slice(0, e) + this._value.slice(t), this._value || (this._isRawInput = !1), new H();
	}
	nearestInputPos(e, t) {
		t === void 0 && (t = B.NONE);
		let n = this._value.length;
		switch (t) {
			case B.LEFT:
			case B.FORCE_LEFT: return 0;
			case B.NONE:
			case B.RIGHT:
			case B.FORCE_RIGHT:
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
		if (t === void 0 && (t = {}), this.isFilled) return new H();
		let n = this.eager === !0 || this.eager === "append", r = this.char === e && (this.isUnmasking || t.input || t.raw) && (!t.raw || !n) && !t.tail, i = new H({
			inserted: this.char,
			rawInserted: r ? this.char : ""
		});
		return this._value = this.char, this._isRawInput = r && (t.raw || t.input), i;
	}
	_appendEager() {
		return this._appendChar(this.char, { tail: !0 });
	}
	_appendPlaceholder() {
		let e = new H();
		return this.isFilled || (this._value = e.inserted = this.char), e;
	}
	extractTail() {
		return new Vr("");
	}
	appendTail(e) {
		return wr(e) && (e = new Vr(String(e))), e.appendTo(this);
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
}, Kr = class {
	constructor(e) {
		let { parent: t, isOptional: n, placeholderChar: r, displayChar: i, lazy: a, eager: o, ...s } = e;
		this.masked = Nr(s), Object.assign(this, {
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
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), e === 0 && t >= 1 ? (this.isFilled = !1, this.masked.remove(e, t)) : new H();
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
		if (t === void 0 && (t = {}), this.isFilled) return new H();
		let n = this.masked.state, r = this.masked._appendChar(e, this.currentMaskFlags(t));
		return r.inserted && this.doValidate(t) === !1 && (r = new H(), this.masked.state = n), r.inserted || this.isOptional || this.lazy || t.input || (r.inserted = this.placeholderChar), r.skip = !r.inserted && !this.isOptional, this.isFilled = !!r.inserted, r;
	}
	append(e, t, n) {
		return this.masked.append(e, this.currentMaskFlags(t), n);
	}
	_appendPlaceholder() {
		return this.isFilled || this.isOptional ? new H() : (this.isFilled = !0, new H({ inserted: this.placeholderChar }));
	}
	_appendEager() {
		return new H();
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
		t === void 0 && (t = B.NONE);
		let n = this.value.length, r = Math.min(Math.max(e, 0), n);
		switch (t) {
			case B.LEFT:
			case B.FORCE_LEFT: return this.isComplete ? r : 0;
			case B.RIGHT:
			case B.FORCE_RIGHT: return this.isComplete ? r : n;
			case B.NONE:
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
		return new H();
	}
};
Kr.DEFAULT_DEFINITIONS = {
	0: /\d/,
	a: /[\u0041-\u005A\u0061-\u007A\u00AA\u00B5\u00BA\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u0527\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0\u08A2-\u08AC\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0977\u0979-\u097F\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C33\u0C35-\u0C39\u0C3D\u0C58\u0C59\u0C60\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D60\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F4\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191C\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19C1-\u19C7\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FCC\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA697\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA78E\uA790-\uA793\uA7A0-\uA7AA\uA7F8-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA80-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uABC0-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/,
	"*": /./
}, V.MaskedRegExp = class extends Hr {
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let t = e.mask;
		t && (e.validate = (e) => e.search(t) >= 0), super._update(e);
	}
};
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pattern.js
var qr = class e extends Hr {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t,
			definitions: Object.assign({}, Kr.DEFAULT_DEFINITIONS, t?.definitions)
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
					let { expose: e, repeat: t, ...n } = Mr(this.blocks[r]), i = {
						lazy: this.lazy,
						eager: this.eager,
						placeholderChar: this.placeholderChar,
						displayChar: this.displayChar,
						overwrite: this.overwrite,
						autofix: this.autofix,
						...n,
						repeat: t,
						parent: this
					}, o = t == null ? Nr(i) : new V.RepeatBlock(i);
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
			let c = s ? new Kr({
				isOptional: i,
				lazy: this.lazy,
				eager: this.eager,
				placeholderChar: this.placeholderChar,
				displayChar: this.displayChar,
				...Mr(t[o]),
				parent: this
			}) : new Gr({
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
		let e = new H(), t = this._mapPosToBlock(this.displayValue.length)?.index;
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
		let n = this._mapPosToBlock(this.displayValue.length), r = new H();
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
		let n = new Ur();
		return e === t || this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			let a = e.extractTail(r, i);
			a.stop = this._findStopBefore(t), a.from = this._blockStartPos(t), a instanceof Ur && (a.blockIndex = t), n.extend(a);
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
		let t = new H();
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
		if (t === void 0 && (t = B.NONE), !this._blocks.length) return 0;
		let n = new Wr(this, e);
		if (t === B.NONE) return n.pushRightBeforeInput() || (n.popState(), n.pushLeftBeforeInput()) ? n.pos : this.displayValue.length;
		if (t === B.LEFT || t === B.FORCE_LEFT) {
			if (t === B.LEFT) {
				if (n.pushRightBeforeFilled(), n.ok && n.pos === e) return e;
				n.popState();
			}
			if (n.pushLeftBeforeInput(), n.pushLeftBeforeRequired(), n.pushLeftBeforeFilled(), t === B.LEFT) {
				if (n.pushRightBeforeInput(), n.pushRightBeforeRequired(), n.ok && n.pos <= e || (n.popState(), n.ok && n.pos <= e)) return n.pos;
				n.popState();
			}
			return n.ok ? n.pos : t === B.FORCE_LEFT ? 0 : (n.popState(), n.ok || (n.popState(), n.ok) ? n.pos : 0);
		}
		return t === B.RIGHT || t === B.FORCE_RIGHT ? (n.pushRightBeforeInput(), n.pushRightBeforeRequired(), n.pushRightBeforeFilled() ? n.pos : t === B.FORCE_RIGHT ? this.displayValue.length : (n.popState(), n.ok || (n.popState(), n.ok) ? n.pos : this.nearestInputPos(e, B.LEFT))) : e;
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
		let t = new H();
		return this._forEachBlocksInRange(0, this.displayValue.length, (n) => t.aggregate(n.pad(e))), t;
	}
};
qr.DEFAULTS = {
	...Hr.DEFAULTS,
	lazy: !0,
	placeholderChar: "_"
}, qr.STOP_CHAR = "`", qr.ESCAPE_CHAR = "\\", qr.InputDefinition = Kr, qr.FixedDefinition = Gr, V.MaskedPattern = qr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/range.js
var Jr = class extends qr {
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
		let t = new H();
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
V.MaskedRange = Jr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/date.js
var Yr = "d{.}`m{.}`Y", Xr = class e extends qr {
	static extractPatternOptions(e) {
		let { mask: t, pattern: n, ...r } = e;
		return {
			...r,
			mask: wr(t) ? t : n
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
			mask: wr(n) ? n : r,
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
Xr.GET_DEFAULT_BLOCKS = () => ({
	d: {
		mask: Jr,
		from: 1,
		to: 31,
		maxLength: 2
	},
	m: {
		mask: Jr,
		from: 1,
		to: 12,
		maxLength: 2
	},
	Y: {
		mask: Jr,
		from: 1900,
		to: 9999
	}
}), Xr.DEFAULTS = {
	...qr.DEFAULTS,
	mask: Date,
	pattern: Yr,
	format: (e, t) => e ? [
		String(e.getDate()).padStart(2, "0"),
		String(e.getMonth() + 1).padStart(2, "0"),
		e.getFullYear()
	].join(".") : "",
	parse: (e, t) => {
		let [n, r, i] = e.split(".").map(Number);
		return new Date(i, r - 1, n);
	}
}, V.MaskedDate = Xr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/dynamic.js
var Zr = class e extends Hr {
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
			let { expose: t, ...n } = Mr(e), r = Nr({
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
		let r = t.tail && t._beforeTailState != null ? t._beforeTailState._value : this.value, i = this.rawInputValue, a = t.tail && t._beforeTailState != null ? t._beforeTailState._rawInputValue : i, o = i.slice(a.length), s = this.currentMask, c = new H(), l = s?.state;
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
		let t = new H();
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
		let n = new H();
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
			return kr(t, i) && t.maskEquals(r);
		}) : super.maskEquals(e);
	}
	typedValueEquals(e) {
		return !!this.currentMask?.typedValueEquals(e);
	}
};
Zr.DEFAULTS = {
	...Hr.DEFAULTS,
	dispatch: (e, t, n, r) => {
		if (!t.compiledMasks.length) return;
		let i = t.rawInputValue, a = t.compiledMasks.map((a, o) => {
			let s = t.currentMask === a, c = s ? a.displayValue.length : a.nearestInputPos(a.displayValue.length, B.FORCE_LEFT);
			return a.rawInputValue === i ? s || a.remove(c) : (a.reset(), a.append(i, { raw: !0 })), a.append(e, t.currentMaskFlags(n)), a.appendTail(r), {
				index: o,
				weight: a.rawInputValue.length,
				totalInputPositions: a.totalInputPositions(0, Math.max(c, a.nearestInputPos(a.displayValue.length, B.FORCE_LEFT)))
			};
		});
		return a.sort((e, t) => t.weight - e.weight || t.totalInputPositions - e.totalInputPositions), t.compiledMasks[a[0].index];
	}
}, V.MaskedDynamic = Zr;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/enum.js
var Qr = class e extends qr {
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
		let n = Math.min(this.nearestInputPos(0, B.FORCE_RIGHT), this.value.length), r = this.enum.filter((t) => this.matchValue(t, this.unmaskedValue + e, n));
		if (r.length) {
			r.length === 1 && this._forEachBlocksInRange(0, this.value.length, (e, n) => {
				let i = r[0][n];
				n >= this.value.length || i === e.value || (e.reset(), e._appendChar(i, t));
			});
			let e = super._appendCharRaw(r[0][this.value.length], t);
			return r.length === 1 && r[0].slice(this.unmaskedValue.length).split("").forEach((t) => e.aggregate(super._appendCharRaw(t))), e;
		}
		return new H({ skip: !this.isComplete });
	}
	extractTail(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), new Vr("", e);
	}
	remove(e, t) {
		if (e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), e === t) return new H();
		let n = Math.min(super.nearestInputPos(0, B.FORCE_RIGHT), this.value.length), r;
		for (r = e; r >= 0 && !(this.enum.filter((e) => this.matchValue(e, this.value.slice(n, r), n)).length > 1); --r);
		let i = super.remove(r, t);
		return i.tailShift += r - e, i;
	}
	get isComplete() {
		return this.enum.indexOf(this.value) >= 0;
	}
};
Qr.DEFAULTS = {
	...qr.DEFAULTS,
	matchValue: (e, t, n) => e.indexOf(t, n) === n
}, V.MaskedEnum = Qr, V.MaskedFunction = class extends Hr {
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
var $r, ei = class e extends Hr {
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
		let e = "^" + (this.allowNegative ? "[+|\\-]?" : ""), t = (this.scale ? "(" + Or(this.radix) + "\\d{0," + this.scale + "})?" : "") + "$";
		this._numberRegExp = RegExp(e + "\\d*" + t), this._mapToRadixRegExp = RegExp("[" + this.mapToRadix.map(Or).join("") + "]", "g"), this._thousandsSeparatorRegExp = new RegExp(Or(this.thousandsSeparator), "g");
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
		s ? l = new H({
			inserted: this._value.slice(a.length),
			rawInserted: c ? "" : t,
			skip: c
		}) : (this._value = a, l = new H()), this._value = this._insertThousandsSeparators(this._value);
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
		return this._value = this._insertThousandsSeparators(this._removeThousandsSeparators(n + r)), new H({ tailShift: (this._separatorsCountFromSlice(n) - i) * this.thousandsSeparator.length });
	}
	nearestInputPos(e, t) {
		if (!this.thousandsSeparator) return e;
		switch (t) {
			case B.NONE:
			case B.LEFT:
			case B.FORCE_LEFT: {
				let n = this._findSeparatorAround(e - 1);
				if (n >= 0) {
					let r = n + this.thousandsSeparator.length;
					if (e < r || this.value.length <= r || t === B.FORCE_LEFT) return n;
				}
				break;
			}
			case B.RIGHT:
			case B.FORCE_RIGHT: {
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
$r = ei, ei.UNMASKED_RADIX = ".", ei.EMPTY_VALUES = [...Hr.EMPTY_VALUES, 0], ei.DEFAULTS = {
	...Hr.DEFAULTS,
	mask: Number,
	radix: ",",
	thousandsSeparator: "",
	mapToRadix: [$r.UNMASKED_RADIX],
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
}, V.MaskedNumber = ei;
// node_modules/.pnpm/imask@7.6.1/node_modules/imask/esm/masked/pipe.js
var ti = {
	MASKED: "value",
	UNMASKED: "unmaskedValue",
	TYPED: "typedValue"
};
function ni(e, t, n) {
	t === void 0 && (t = ti.MASKED), n === void 0 && (n = ti.MASKED);
	let r = Nr(e);
	return (e) => r.runIsolated((r) => (r[t] = e, r[n]));
}
function ri(e, t, n, r) {
	return ni(t, n, r)(e);
}
V.PIPE_TYPE = ti, V.createPipe = ni, V.pipe = ri, V.RepeatBlock = class extends qr {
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
		let { repeat: t, ...n } = Mr(e);
		this._blockOpts = Object.assign({}, this._blockOpts, n);
		let r = Nr(this._blockOpts);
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
		if (this.repeatTo === Infinity || this._blocks.length < this.repeatTo) return this._blocks.push(Nr(this._blockOpts)), this.mask += "m", this._blocks[this._blocks.length - 1];
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = new H();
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
	globalThis.IMask = V;
} catch {}
// node_modules/.pnpm/react-imask@7.6.1_react@18.3.1/node_modules/react-imask/esm/mixin.js
var ii = {
	mask: z.default.oneOfType([
		z.default.array,
		z.default.func,
		z.default.string,
		z.default.instanceOf(RegExp),
		z.default.oneOf([
			Date,
			Number,
			V.Masked
		]),
		z.default.instanceOf(V.Masked)
	]),
	value: z.default.any,
	unmask: z.default.oneOfType([z.default.bool, z.default.oneOf(["typed"])]),
	prepare: z.default.func,
	prepareChar: z.default.func,
	validate: z.default.func,
	commit: z.default.func,
	overwrite: z.default.oneOfType([z.default.bool, z.default.oneOf(["shift"])]),
	eager: z.default.oneOfType([z.default.bool, z.default.oneOf(["append", "remove"])]),
	skipInvalid: z.default.bool,
	onAccept: z.default.func,
	onComplete: z.default.func,
	placeholderChar: z.default.string,
	displayChar: z.default.string,
	lazy: z.default.bool,
	definitions: z.default.object,
	blocks: z.default.object,
	enum: z.default.arrayOf(z.default.string),
	maxLength: z.default.number,
	from: z.default.number,
	to: z.default.number,
	pattern: z.default.string,
	format: z.default.func,
	parse: z.default.func,
	autofix: z.default.oneOfType([z.default.bool, z.default.oneOf(["pad"])]),
	radix: z.default.string,
	thousandsSeparator: z.default.string,
	mapToRadix: z.default.arrayOf(z.default.string),
	scale: z.default.number,
	normalizeZeros: z.default.bool,
	padFractionalZeros: z.default.bool,
	min: z.default.oneOfType([z.default.number, z.default.instanceOf(Date)]),
	max: z.default.oneOfType([z.default.number, z.default.instanceOf(Date)]),
	dispatch: z.default.func,
	inputRef: z.default.oneOfType([z.default.func, z.default.shape({ current: z.default.object })])
}, ai = Object.keys(ii).filter((e) => e !== "value"), oi = [
	"value",
	"unmask",
	"onAccept",
	"onComplete",
	"inputRef"
], si = ai.filter((e) => oi.indexOf(e) < 0);
function ci(e) {
	var t = class extends I.Component {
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
			e === void 0 && (e = this._extractMaskOptionsFromProps(this.props)), this.maskRef = V(this.element, e).on("accept", this._onAccept.bind(this)).on("complete", this._onComplete.bind(this)), "value" in this.props && this.props.value !== void 0 && (this.maskValue = this.props.value);
		}
		destroyMask() {
			this.maskRef && (this.maskRef.destroy(), delete this.maskRef);
		}
		_extractMaskOptionsFromProps(e) {
			let { ...t } = e;
			return Object.keys(t).filter((e) => si.indexOf(e) < 0).forEach((e) => {
				delete t[e];
			}), t;
		}
		_extractNonMaskProps(e) {
			let { ...t } = e;
			return ai.forEach((e) => {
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
			return I.createElement(e, {
				...this._extractNonMaskProps(this.props),
				inputRef: this._inputRef
			});
		}
	};
	let n = (t.displayName = void 0, t.propTypes = void 0, t);
	return n.displayName = "IMask(" + (e.displayName || e.name || "Component") + ")", n.propTypes = ii, I.forwardRef((e, t) => I.createElement(n, {
		...e,
		ref: t
	}));
}
// node_modules/.pnpm/react-imask@7.6.1_react@18.3.1/node_modules/react-imask/esm/input.js
var li = ci((e) => {
	let { inputRef: t, ...n } = e;
	return I.createElement("input", {
		...n,
		ref: t
	});
}), ui = I.forwardRef((e, t) => I.createElement(li, {
	...e,
	ref: t
})), di = (e = {}) => Object.entries(e).reduce((e, [t, n]) => (n !== void 0 && (e[t] = n), e), {}), fi = (...e) => (t) => {
	e.filter((e) => typeof e == "function").forEach((e) => e(t));
}, pi = ({ defaultValue: e, value: t }) => {
	let [n, r] = (0, I.useState)(!!e || e === 0);
	return [!!t || t === 0 || n, (e) => r(!!e.target.value)];
}, mi = (e, t) => {
	let [n, r] = (0, I.useState)(t || []), i = (e) => (r((t) => [...t, e]), e), a = () => {
		let t = te(`${e}-`);
		return i(t);
	}, o = (e) => {
		r((t) => t.filter((t) => t !== e));
	};
	return [n, (e) => {
		let [t, n] = (0, I.useState)(e);
		return (0, I.useEffect)(() => (e ? i(e) : t || n(a()), () => o(t)), [t, e]), t;
	}];
}, hi = (e) => e, gi = /*#__PURE__*/ I.createContext({
	getControlProps: hi,
	useSetIsControlGroupEffect: () => {},
	getLabelProps: hi,
	getDescriptorProps: hi,
	hasFormGroupProvider: !1
}), _i = () => I.useContext(gi);
function vi(e) {
	let [t, n] = (0, I.useState)(e);
	return [t, (e) => {
		(0, I.useEffect)(() => n(e), [e]);
	}];
}
function yi({ children: e, controlId: t, isInvalid: n, isValid: r, size: i }) {
	let a = (0, I.useMemo)(() => t || te("form-field"), [t]), [o, s] = mi(a), [c, l] = mi(a), [u, d] = vi(!1), f = {
		getControlProps: (0, I.useCallback)((e) => {
			let t = u ? c : void 0;
			return di({
				...e,
				"aria-describedby": (0, R.default)(e["aria-describedby"], o) || void 0,
				"aria-labelledby": (0, R.default)(e["aria-labelledby"], t) || void 0,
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
	return /*#__PURE__*/ I.createElement(gi.Provider, { value: f }, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/constants.js
var bi = {
	SMALL: "sm",
	LARGE: "lg"
}, xi = {
	DEFAULT: "default",
	VALID: "valid",
	INVALID: "invalid",
	WARNING: "warning",
	CRITERIA_EMPTY: "criteria-empty",
	CRITERIA_VALID: "criteria-valid",
	CRITERIA_INVALID: "criteria-invalid"
}, Si = {
	[xi.DEFAULT]: null,
	[xi.VALID]: mr,
	[xi.INVALID]: gr,
	[xi.WARNING]: Cr,
	[xi.CRITERIA_EMPTY]: Sr,
	[xi.CRITERIA_VALID]: hr,
	[xi.CRITERIA_INVALID]: pr
}, Ci = ({ isInvalid: e, isValid: t }) => t ? xi.VALID : e ? xi.INVALID : xi.DEFAULT;
function wi({ type: e, customIcon: t }) {
	if (t) return t;
	let n = Si[e];
	return n ? /*#__PURE__*/ I.createElement(ye, { src: n }) : null;
}
wi.propTypes = {
	type: z.default.oneOf(Object.values(xi)),
	customIcon: z.default.node
}, wi.defaultProps = {
	type: void 0,
	customIcon: void 0
};
function Ti({ children: e, type: t, icon: n, muted: r, hasIcon: i, ...a }) {
	let o = (0, R.default)(a.className, "pgn__form-text", `pgn__form-text-${t}`, { "text-muted": r });
	return /*#__PURE__*/ I.createElement("div", {
		...a,
		className: o
	}, i && /*#__PURE__*/ I.createElement(wi, {
		customIcon: n,
		type: t
	}), /*#__PURE__*/ I.createElement("div", null, e));
}
Ti.propTypes = {
	children: z.default.node.isRequired,
	className: z.default.string,
	hasIcon: z.default.bool,
	type: z.default.oneOf([
		"default",
		"valid",
		"invalid",
		"warning",
		"criteria-empty",
		"criteria-valid",
		"criteria-invalid"
	]),
	icon: z.default.node,
	muted: z.default.bool
}, Ti.defaultProps = {
	hasIcon: !0,
	type: "default",
	icon: void 0,
	className: void 0,
	muted: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlFeedback.js
function Ei({ children: e, ...t }) {
	let { getDescriptorProps: n, isInvalid: r, isValid: i } = _i(), a = n(t), o = (0, R.default)("pgn__form-control-description", t.className), s = t.type || Ci({
		isInvalid: r,
		isValid: i
	});
	return /*#__PURE__*/ I.createElement(Ti, {
		...a,
		className: o,
		type: s
	}, e);
}
Ei.propTypes = {
	children: z.default.node.isRequired,
	className: z.default.string,
	hasIcon: z.default.bool,
	type: z.default.oneOf([
		"default",
		"valid",
		"invalid",
		"warning",
		"criteria-empty",
		"criteria-valid",
		"criteria-invalid"
	]),
	icon: z.default.node,
	muted: z.default.bool
}, Ei.defaultProps = {
	hasIcon: !0,
	type: void 0,
	icon: void 0,
	className: void 0,
	muted: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlFloatingLabel.js
function Di({ children: e }) {
	let { controlId: t } = _i();
	return /*#__PURE__*/ I.createElement("div", { className: "pgn__form-control-floating-label" }, /*#__PURE__*/ I.createElement("div", { className: "pgn__form-control-floating-label-content" }, /*#__PURE__*/ I.createElement("label", {
		className: "pgn__form-control-floating-label-text",
		htmlFor: t
	}, e)));
}
Di.propTypes = { children: z.default.node.isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlDecorator.js
function Oi({ children: e, location: t }) {
	return /*#__PURE__*/ I.createElement("div", { className: `pgn__form-control-decorator pgn__form-control-decorator-${t}` }, e);
}
Oi.propTypes = {
	children: z.default.node.isRequired,
	location: z.default.oneOf(["leading", "trailing"])
}, Oi.defaultProps = { location: "leading" };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControlDecoratorGroup.js
function ki({ children: e, leadingElement: t, trailingElement: n, floatingLabel: r, className: i, ...a }) {
	let o = _i(a), s = a.size || o.size;
	return /*#__PURE__*/ I.createElement("div", {
		className: (0, R.default)("pgn__form-control-decorator-group", {
			"has-prepended-node": !!t,
			"has-appended-node": !!n,
			"has-leading-element": !!t,
			"has-trailing-element": !!n,
			"has-floating-label": !!r,
			"pgn__form-control-decorator-group-lg": s === bi.LARGE,
			"pgn__form-control-decorator-group-sm": s === bi.SMALL
		}, i),
		...a
	}, e, t && /*#__PURE__*/ I.createElement(Oi, { location: "leading" }, t), n && /*#__PURE__*/ I.createElement(Oi, { location: "trailing" }, n), r && /*#__PURE__*/ I.createElement(Di, null, r));
}
ki.propTypes = {
	children: z.default.node.isRequired,
	leadingElement: z.default.node,
	trailingElement: z.default.node,
	floatingLabel: z.default.node,
	className: z.default.string,
	size: z.default.oneOf([bi.SMALL, bi.LARGE])
}, ki.defaultProps = {
	leadingElement: void 0,
	trailingElement: void 0,
	floatingLabel: void 0,
	className: void 0,
	size: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormControl.js
var Ai = /*#__PURE__*/ I.forwardRef(({ as: e, className: t, controlClassName: n, leadingElement: r, trailingElement: i, floatingLabel: a, autoResize: o, onChange: s, inputMask: c, ...l }, u) => {
	let { isInvalid: d, isValid: f, getControlProps: p, ...m } = _i(), h = I.useRef(), g = u || h, _ = l.size || m.size, [v, y] = pi({
		defaultValue: l.defaultValue,
		value: l.value
	}), b = (0, I.useCallback)(() => {
		e === "textarea" && o && (!g.current.initialHeight && !g.current.offsets && (g.current.initialHeight = g.current.offsetHeight, g.current.offsets = g.current.offsetHeight - g.current.clientHeight), g.current.style.height = `${g.current.initialHeight}px`, g.current.style.height = `${g.current.scrollHeight + g.current.offsets}px`);
	}, [
		e,
		o,
		g
	]);
	(0, I.useEffect)(() => {
		b();
	}, [b]);
	let x = p({
		...l,
		onBlur: fi(y, l.onBlur)
	});
	return /*#__PURE__*/ I.createElement(ki, {
		size: _,
		leadingElement: r,
		trailingElement: i,
		floatingLabel: a,
		className: t
	}, /*#__PURE__*/ I.createElement(sn, {
		as: c ? ui : e,
		ref: g,
		size: _,
		isInvalid: d,
		isValid: f,
		className: (0, R.default)(n, { "has-value": v }),
		onChange: (e) => {
			b(), s && s(e);
		},
		mask: c,
		...x
	}));
});
Ai.Feedback = Ei, Ai.Description = Ei, Ai.propTypes = {
	className: z.default.string,
	as: z.default.elementType,
	onChange: z.default.func,
	defaultValue: z.default.oneOfType([z.default.string, z.default.number]),
	value: z.default.oneOfType([z.default.string, z.default.number]),
	id: z.default.string,
	controlClassName: z.default.string,
	size: z.default.oneOf(["sm", "lg"]),
	leadingElement: z.default.node,
	trailingElement: z.default.node,
	floatingLabel: z.default.node,
	plaintext: z.default.bool,
	isValid: z.default.bool,
	isInvalid: z.default.bool,
	autoResize: z.default.bool,
	inputMask: z.default.string
}, Ai.defaultProps = {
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
function ji({ children: e, isInline: t = !1, ...n }) {
	let { size: r, isControlGroup: i, getLabelProps: a } = _i(), o = (0, R.default)("pgn__form-label", {
		"pgn__form-label-inline": t,
		"pgn__form-label-lg": r === bi.LARGE,
		"pgn__form-label-sm": r === bi.SMALL
	}, n.className), s = a({
		...n,
		className: o
	}), c = i ? "p" : "label";
	return /*#__PURE__*/ I.createElement(c, s, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormGroup.js
function Mi({ children: e, controlId: t, isInvalid: n = !1, isValid: r = !1, size: i, as: a, ...o }) {
	return /*#__PURE__*/ I.createElement(a ?? "div", {
		...o,
		className: (0, R.default)("pgn__form-group", o.className)
	}, /*#__PURE__*/ I.createElement(yi, {
		controlId: t,
		isInvalid: n,
		isValid: r,
		size: i
	}, e));
}
var Ni = /*#__PURE__*/ I.createContext({
	getRadioControlProps: (e) => e,
	hasRadioSetProvider: !1
}), Pi = () => (0, I.useContext)(Ni);
function Fi({ children: e, name: t, onBlur: n, onFocus: r, onChange: i, value: a, defaultValue: o }) {
	let s = !o && a !== void 0, c = {
		name: t,
		value: a,
		defaultValue: o,
		getRadioControlProps: (e) => ({
			...e,
			name: t,
			/* istanbul ignore next */
			onBlur: e.onBlur ? fi(n, e.onBlur) : n,
			/* istanbul ignore next */
			onFocus: e.onFocus ? fi(r, e.onFocus) : r,
			/* istanbul ignore next */
			onChange: e.onChange ? fi(i, e.onChange) : i,
			checked: s ? a === e.value : void 0,
			defaultChecked: s ? void 0 : o === e.value
		}),
		onBlur: n,
		onFocus: r,
		onChange: i,
		hasRadioSetProvider: !0
	};
	return /*#__PURE__*/ I.createElement(Ni.Provider, { value: c }, e);
}
Fi.propTypes = {
	children: z.default.node.isRequired,
	name: z.default.string.isRequired,
	onBlur: z.default.func,
	onFocus: z.default.func,
	onChange: z.default.func,
	value: z.default.string,
	defaultValue: z.default.string
}, Fi.defaultProps = {
	onBlur: void 0,
	onFocus: void 0,
	onChange: void 0,
	value: void 0,
	defaultValue: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormRadio.js
var Ii = /*#__PURE__*/ I.forwardRef((e, t) => {
	let { getControlProps: n } = _i(), { getRadioControlProps: r, hasRadioSetProvider: i } = Pi(), a = n({
		...e,
		className: (0, R.default)("pgn__form-radio-input", e.className)
	});
	return i && (a = r(a)), /*#__PURE__*/ I.createElement("input", {
		...a,
		type: "radio",
		ref: t
	});
});
Ii.propTypes = { className: z.default.string }, Ii.defaultProps = { className: void 0 };
var Li = /*#__PURE__*/ I.forwardRef(({ children: e, className: t, controlClassName: n, labelClassName: r, description: i, isInvalid: a, isValid: o, ...s }, c) => /*#__PURE__*/ I.createElement(yi, {
	controlId: s.id,
	isInvalid: a,
	isValid: o
}, /*#__PURE__*/ I.createElement("div", { className: (0, R.default)("pgn__form-radio", t, {
	"pgn__form-control-valid": o,
	"pgn__form-control-invalid": a,
	"pgn__form-control-disabled": s.disabled
}) }, /*#__PURE__*/ I.createElement(Ii, {
	ref: c,
	className: n,
	...s
}), /*#__PURE__*/ I.createElement("div", null, /*#__PURE__*/ I.createElement(ji, { className: r }, e), i && /*#__PURE__*/ I.createElement(Ei, { hasIcon: !1 }, i)))));
Li.propTypes = {
	id: z.default.string,
	children: z.default.node.isRequired,
	className: z.default.string,
	controlClassName: z.default.string,
	labelClassName: z.default.string,
	description: z.default.node,
	isInvalid: z.default.bool,
	isValid: z.default.bool,
	disabled: z.default.bool
}, Li.defaultProps = {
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
function Ri({ as: e, className: t, isInline: n, children: r, ...i }) {
	return /*#__PURE__*/ I.createElement(e, {
		className: (0, R.default)(t, {
			"pgn__form-control-set": !n,
			"pgn__form-control-set-inline": n
		}),
		...i
	}, r);
}
Ri.propTypes = {
	as: z.default.elementType,
	className: z.default.string,
	isInline: z.default.bool,
	children: z.default.node
}, Ri.defaultProps = {
	as: "div",
	className: void 0,
	isInline: !1,
	children: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormRadioSet.js
function zi({ children: e, name: t, value: n, defaultValue: r, isInline: i, onChange: a, onFocus: o, onBlur: s, ...c }) {
	let { getControlProps: l, useSetIsControlGroupEffect: u } = _i();
	u(!0);
	let d = l(c);
	return /*#__PURE__*/ I.createElement(Fi, {
		name: t,
		value: n,
		defaultValue: r,
		onFocus: o,
		onBlur: s,
		onChange: a
	}, /*#__PURE__*/ I.createElement(Ri, {
		role: "radiogroup",
		isInline: i,
		...d
	}, e));
}
zi.propTypes = {
	children: z.default.node.isRequired,
	className: z.default.string,
	name: z.default.string.isRequired,
	value: z.default.string,
	defaultValue: z.default.string,
	isInline: z.default.bool,
	onChange: z.default.func,
	onFocus: z.default.func,
	onBlur: z.default.func
}, zi.defaultProps = {
	className: void 0,
	value: void 0,
	defaultValue: void 0,
	isInline: !1,
	onChange: void 0,
	onFocus: void 0,
	onBlur: void 0
};
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/rng.js
var Bi, Vi = /* @__PURE__ */ new Uint8Array(16);
function Hi() {
	if (!Bi && (Bi = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !Bi)) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
	return Bi(Vi);
}
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/stringify.js
var Ui = [];
for (let e = 0; e < 256; ++e) Ui.push((e + 256).toString(16).slice(1));
function Wi(e, t = 0) {
	return Ui[e[t + 0]] + Ui[e[t + 1]] + Ui[e[t + 2]] + Ui[e[t + 3]] + "-" + Ui[e[t + 4]] + Ui[e[t + 5]] + "-" + Ui[e[t + 6]] + Ui[e[t + 7]] + "-" + Ui[e[t + 8]] + Ui[e[t + 9]] + "-" + Ui[e[t + 10]] + Ui[e[t + 11]] + Ui[e[t + 12]] + Ui[e[t + 13]] + Ui[e[t + 14]] + Ui[e[t + 15]];
}
var Gi = { randomUUID: typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
// node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/v4.js
function Ki(e, t, n) {
	if (Gi.randomUUID && !t && !e) return Gi.randomUUID();
	e ||= {};
	let r = e.random || (e.rng || Hi)();
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		n ||= 0;
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return Wi(r);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/utils/propTypes/utils.js
var qi = (e, t, n) => ((r, i, a, ...o) => t(r) && r[i] === void 0 ? /* @__PURE__ */ Error(`${a}: ${i} is required when ${n}`) : e(r, i, a, ...o)), Ji = (e, t) => t.every((t) => e[t] !== void 0), Yi = (e, t) => qi(e, (e) => Array.isArray(t) ? Ji(e, t) : e[t] === !0, `${t} ${Array.isArray(t) ? "are defined" : "is truthy"}`), Xi = /*#__PURE__*/ I.forwardRef(({ className: e, screenReaderText: t, ...n }, r) => {
	let i = {
		...n,
		className: (0, R.default)("pgn__spinner", e),
		role: t ? "status" : void 0
	};
	return /*#__PURE__*/ I.createElement($n, {
		...i,
		ref: r
	}, t && /*#__PURE__*/ I.createElement("span", { className: "sr-only" }, t));
});
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useArrowKeyNavigationHook.js
function Zi({ event: e, currentIndex: t, activeElement: n }) {
	t !== -1 && (n.click(), e.preventDefault());
}
function Qi({ event: e, currentIndex: t, availableElements: n }) {
	t === -1 && n[0].focus();
	let r;
	(e.key === "ArrowDown" || e.key === "ArrowRight") && (r = n[(t + 1) % n.length]), (e.key === "ArrowUp" || e.key === "ArrowLeft") && (r = t - 1 < 0 ? n[t - 1 + n.length] : n[t - 1]), e.key === "End" && (r = n[n.length - 1]), e.key === "Home" && ([r] = n), r?.focus(), e.preventDefault();
}
function $i({ event: e, ignoredKeys: t = [], parentNode: n, selectors: r = "a,button,input" }) {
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
	i === "Enter" && a && Zi({
		event: e,
		currentIndex: s,
		activeElement: a
	}), Qi({
		event: e,
		currentIndex: s,
		availableElements: o
	});
}
function ea(e = {}) {
	let { selectors: t, ignoredKeys: n } = e, r = (0, I.useRef)();
	return (0, I.useEffect)(() => {
		let e = (e) => {
			$i({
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
var ta = O({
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
}), na = /*#__PURE__*/ (0, I.forwardRef)(({ children: e, arrowKeyNavigationSelector: t, ignoredArrowKeysNames: n, screenReaderText: r, value: i, isLoading: a, isValueRequired: o, valueRequiredErrorMessageText: s, isSelectionRequired: c, selectionRequiredErrorMessageText: l, hasCustomError: u, customErrorMessageText: d, onChange: f, helpMessage: p, ...m }, h) => {
	let g = y(), _ = (0, I.useRef)(), v = ea({
		selectors: t,
		ignoredKeys: n
	}), [b, x] = (0, I.useState)(!1), [S, C] = (0, I.useState)(!1), [w, T] = (0, I.useState)(!1), [E, D] = (0, I.useState)(!1), [O, k] = (0, I.useState)(i?.userProvidedText || ""), [A, j] = (0, I.useState)([]), [ee, te] = (0, I.useState)(null), [M, ne] = (0, I.useState)(!0), [N, P] = (0, I.useState)(""), re = (e) => {
		te(e);
	}, ie = () => {
		j([]), x(!1), te(null);
	}, ae = (e, t) => {
		let n = e.currentTarget.getAttribute("data-value"), r = e.currentTarget.id;
		T(!0), D(!0), k(n), f && (!i || i && n !== i.selectionValue) && f({
			userProvidedText: n,
			selectionValue: n,
			selectionId: r
		}), ie(), t && t(e);
	};
	function oe(t = "") {
		let n = I.Children.map(e, (e) => {
			let { children: t, onClick: n, ...r } = e.props, i = e.props.id ?? Ki();
			return /*#__PURE__*/ I.cloneElement(e, {
				...r,
				children: t,
				"data-value": t,
				onClick: (e) => ae(e, n),
				id: i,
				onFocus: () => re(i)
			});
		});
		return t.length > 0 && (n = n.filter((e) => e.props.children.toLowerCase().includes(t.toLowerCase()))), n;
	}
	let se = () => {
		j(oe(O)), ne(!0), P(""), x(!0);
	}, ce = /*#__PURE__*/ I.createElement(fe, {
		className: "pgn__form-autosuggest__icon-button",
		"data-testid": "autosuggest-iconbutton",
		tabIndex: "-1",
		src: b ? xr : br,
		iconAs: ye,
		size: "sm",
		variant: "secondary",
		alt: b ? g.formatMessage(ta.iconButtonClosed) : g.formatMessage(ta.iconButtonOpened),
		onClick: () => {
			b ? ie() : se();
		}
	}), le = () => {
		C(!0);
	}, ue = () => {
		u ? (ne(!1), P(d)) : o && !w ? (ne(!1), P(s)) : w && c && !E ? (ne(!1), P(l)) : (ne(!0), P(""));
	};
	(0, I.useImperativeHandle)(h, () => ({ updateErrorStateAndErrorMessage: ue }));
	let de = () => {
		C(!1), ie(), ue();
	}, F = (e) => {
		S && (e.key === "Escape" ? (e.preventDefault(), _ && _.current.focus(), ie()) : e.key === "Tab" && de());
	}, pe = (e) => {
		v.current && !v.current.contains(e.target) && S && de();
	};
	(0, I.useEffect)(() => (document.addEventListener("keydown", F), document.addEventListener("click", pe, !0), () => {
		document.removeEventListener("click", pe, !0), document.removeEventListener("keydown", F);
	})), (0, I.useEffect)(() => {
		k(i ? i.userProvidedText ?? "" : ""), T(!!i && !!i.userProvidedText), D(!!i && !!i.selectionValue);
	}, [i]);
	let me = () => {
		se();
	}, he = (e) => {
		let t = e.target.value;
		if (!t.length) {
			k(""), T(!1), D(!1), j([]), ie(), f && f({
				userProvidedText: "",
				selectionValue: "",
				selectionId: ""
			});
			return;
		}
		T(!0);
		let n = oe(t);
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
	}, { getControlProps: ge } = _i(), _e = ge(m);
	return /*#__PURE__*/ I.createElement("div", {
		className: "pgn__form-autosuggest__wrapper",
		ref: v,
		onFocus: le
	}, /*#__PURE__*/ I.createElement("div", {
		"aria-live": "assertive",
		className: "sr-only",
		"data-testid": "autosuggest-screen-reader-options-count"
	}, `${A.length} options found`), /*#__PURE__*/ I.createElement(yi, {
		controlId: _e.id,
		isInvalid: !M
	}, /*#__PURE__*/ I.createElement(Ai, {
		ref: _,
		"aria-expanded": (A.length > 0).toString(),
		"aria-owns": "pgn__form-autosuggest__dropdown-box",
		role: "combobox",
		"aria-autocomplete": "list",
		autoComplete: "off",
		value: O,
		"aria-invalid": N,
		"aria-activedescendant": ee,
		onChange: he,
		onClick: me,
		trailingElement: ce,
		"data-testid": "autosuggest-textbox-input",
		..._e
	}), p && M && /*#__PURE__*/ I.createElement(Ei, { type: "default" }, p), !M && /*#__PURE__*/ I.createElement(Ei, {
		type: "invalid",
		"feedback-for": _e.name
	}, N)), /*#__PURE__*/ I.createElement("ul", {
		id: "pgn__form-autosuggest__dropdown-box",
		className: "pgn__form-autosuggest__dropdown",
		role: "listbox"
	}, a ? /*#__PURE__*/ I.createElement("div", { className: "pgn__form-autosuggest__dropdown-loading" }, /*#__PURE__*/ I.createElement(Xi, {
		animation: "border",
		variant: "dark",
		screenReaderText: r,
		"data-testid": "autosuggest-loading-spinner"
	})) : A.length > 0 && A));
});
na.defaultProps = {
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
}, na.propTypes = {
	arrowKeyNavigationSelector: z.default.string,
	ignoredArrowKeysNames: z.default.arrayOf(z.default.string),
	isLoading: z.default.bool,
	className: z.default.string,
	floatingLabel: z.default.string,
	onChange: z.default.func,
	helpMessage: z.default.string,
	placeholder: z.default.string,
	value: z.default.shape({
		userProvidedText: z.default.string,
		selectionValue: z.default.string,
		selectionId: z.default.string
	}),
	isValueRequired: z.default.bool,
	valueRequiredErrorMessageText: Yi(z.default.string, "isValueRequired"),
	isSelectionRequired: z.default.bool,
	selectionRequiredErrorMessageText: Yi(z.default.string, "isSelectionRequired"),
	hasCustomError: z.default.bool,
	customErrorMessageText: Yi(z.default.string, "hasCustomError"),
	name: z.default.string,
	readOnly: z.default.bool,
	children: z.default.node,
	screenReaderText: z.default.string
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Menu/MenuItem.js
function ra({ as: e = "button", children: t, defaultSelected: n = !1, iconAfter: r, iconBefore: i, ...a }) {
	let o = (0, R.default)(a.className, "pgn__menu-item");
	return /*#__PURE__*/ (0, I.createElement)(e, {
		...a,
		className: o
	}, /*#__PURE__*/ I.createElement(I.Fragment, null, i && /*#__PURE__*/ I.createElement(ye, {
		className: "btn-icon-before",
		src: i
	}), /*#__PURE__*/ I.createElement("span", { className: "pgn__menu-item-text" }, t), /*#__PURE__*/ I.createElement("span", { className: "pgn__menu-item-content-spacer" }), r && /*#__PURE__*/ I.createElement(ye, {
		className: "btn-icon-after",
		src: r
	})));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormAutosuggestOption.js
function ia({ children: e, className: t, onClick: n, ...r }) {
	return /*#__PURE__*/ I.createElement(ra, {
		as: "li",
		"data-testid": "autosuggest-optionitem",
		role: "option",
		tabIndex: "-1",
		onClick: n,
		className: (0, R.default)(t, "dropdown-item"),
		...r
	}, e);
}
ia.defaultProps = {
	className: null,
	children: null,
	onClick: null
}, ia.propTypes = {
	className: z.default.string,
	children: z.default.string,
	onClick: z.default.func
};
var aa = /*#__PURE__*/ I.createContext({
	getCheckboxControlProps: (e) => e,
	hasCheckboxSetProvider: !1
}), oa = () => (0, I.useContext)(aa);
function sa({ children: e, name: t, onBlur: n, onFocus: r, onChange: i, value: a, defaultValue: o }) {
	let s = !o && Array.isArray(a), c = {
		name: t,
		value: a,
		defaultValue: o,
		getCheckboxControlProps: (e) => ({
			...e,
			name: t,
			/* istanbul ignore next */
			onBlur: e.onBlur ? fi(n, e.onBlur) : n,
			/* istanbul ignore next */
			onFocus: e.onFocus ? fi(r, e.onFocus) : r,
			/* istanbul ignore next */
			onChange: e.onChange ? fi(i, e.onChange) : i,
			checked: s ? a.includes(e.value) : void 0,
			defaultChecked: s ? void 0 : o && o.includes(e.value)
		}),
		onBlur: n,
		onFocus: r,
		onChange: i,
		hasCheckboxSetProvider: !0
	};
	return /*#__PURE__*/ I.createElement(aa.Provider, { value: c }, e);
}
sa.propTypes = {
	children: z.default.node.isRequired,
	name: z.default.string,
	onBlur: z.default.func,
	onFocus: z.default.func,
	onChange: z.default.func,
	value: z.default.arrayOf(z.default.string),
	defaultValue: z.default.arrayOf(z.default.string)
}, sa.defaultProps = {
	onBlur: void 0,
	name: void 0,
	onFocus: void 0,
	onChange: void 0,
	value: void 0,
	defaultValue: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormCheckbox.js
var ca = /*#__PURE__*/ I.forwardRef(({ isIndeterminate: e, ...t }, n) => {
	let { getCheckboxControlProps: r, hasCheckboxSetProvider: i } = oa(), a = I.useRef(), o = n || a, { getControlProps: s } = _i(), c = s({
		...t,
		className: (0, R.default)("pgn__form-checkbox-input", t.className)
	});
	return i && (c = r(c)), I.useEffect(() => {
		o.current && (o.current.indeterminate = e);
	}, [o, e]), /*#__PURE__*/ I.createElement("input", {
		type: "checkbox",
		...c,
		ref: o
	});
});
ca.propTypes = {
	isIndeterminate: z.default.bool,
	className: z.default.string
}, ca.defaultProps = {
	isIndeterminate: !1,
	className: void 0
};
var la = /*#__PURE__*/ I.forwardRef(({ children: e, className: t, controlClassName: n, labelClassName: r, description: i, isInvalid: a, isValid: o, controlAs: s, floatLabelLeft: c, ...l }, u) => {
	let { hasCheckboxSetProvider: d } = oa(), { hasFormGroupProvider: f, useSetIsControlGroupEffect: p, getControlProps: m } = _i();
	p(!0);
	let h = f && !d ? {
		...m({}),
		role: "group"
	} : {}, g = /*#__PURE__*/ I.createElement(s, {
		...l,
		className: n,
		ref: u
	});
	return /*#__PURE__*/ I.createElement(yi, {
		controlId: l.id,
		isInvalid: a,
		isValid: o
	}, /*#__PURE__*/ I.createElement("div", {
		className: (0, R.default)("pgn__form-checkbox", t, {
			"pgn__form-control-valid": o,
			"pgn__form-control-invalid": a,
			"pgn__form-control-disabled": l.disabled,
			"pgn__form-control-label-left": !!c
		}),
		...h
	}, g, /*#__PURE__*/ I.createElement("div", null, /*#__PURE__*/ I.createElement(ji, { className: r }, e), i && /*#__PURE__*/ I.createElement(Ei, { hasIcon: !1 }, i))));
});
la.propTypes = {
	id: z.default.string,
	children: z.default.node.isRequired,
	className: z.default.string,
	controlClassName: z.default.string,
	labelClassName: z.default.string,
	description: z.default.node,
	isInvalid: z.default.bool,
	isValid: z.default.bool,
	controlAs: z.default.elementType,
	floatLabelLeft: z.default.bool,
	disabled: z.default.bool
}, la.defaultProps = {
	id: void 0,
	className: void 0,
	controlClassName: void 0,
	labelClassName: void 0,
	description: void 0,
	isInvalid: !1,
	isValid: !1,
	controlAs: ca,
	floatLabelLeft: !1,
	disabled: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormSwitch.js
var ua = /*#__PURE__*/ I.forwardRef(({ isIndeterminate: e, ...t }, n) => {
	let r = I.useRef(), i = n || r, { getControlProps: a } = _i(), o = a({
		...t,
		className: (0, R.default)("pgn__form-switch-input", t.className)
	});
	return I.useEffect(() => {
		i.current && (i.current.indeterminate = e);
	}, [i, e]), /*#__PURE__*/ I.createElement("input", {
		type: "checkbox",
		...o,
		ref: i
	});
});
ua.propTypes = {
	isIndeterminate: z.default.bool,
	className: z.default.string
}, ua.defaultProps = {
	isIndeterminate: !1,
	className: void 0
};
var da = /*#__PURE__*/ I.forwardRef(({ children: e, className: t, helperText: n, ...r }, i) => /*#__PURE__*/ I.createElement("div", { className: "d-inline-flex flex-column" }, /*#__PURE__*/ I.createElement(la, {
	className: (0, R.default)("pgn__form-switch", t),
	...r,
	role: "switch",
	ref: i,
	controlAs: ua,
	isValid: null,
	isInvalid: null,
	description: null
}, e), n && /*#__PURE__*/ I.createElement("div", { className: "pgn__form-switch-helper-text" }, n)));
da.propTypes = {
	children: z.default.node.isRequired,
	className: z.default.string,
	labelClassName: z.default.string,
	helperText: z.default.node,
	floatLabelLeft: z.default.bool
}, da.defaultProps = {
	className: void 0,
	labelClassName: void 0,
	helperText: void 0,
	floatLabelLeft: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormCheckboxSet.js
function fa({ children: e, name: t, value: n, defaultValue: r, isInline: i, onChange: a, onFocus: o, onBlur: s, ...c }) {
	let { getControlProps: l, useSetIsControlGroupEffect: u } = _i();
	u(!0);
	let d = l(c);
	return /*#__PURE__*/ I.createElement(sa, {
		name: t,
		value: n,
		defaultValue: r,
		onFocus: o,
		onBlur: s,
		onChange: a
	}, /*#__PURE__*/ I.createElement(Ri, {
		role: "group",
		isInline: i,
		...d
	}, e));
}
fa.propTypes = {
	children: z.default.node.isRequired,
	className: z.default.string,
	name: z.default.string.isRequired,
	value: z.default.arrayOf(z.default.string),
	defaultValue: z.default.arrayOf(z.default.string),
	isInline: z.default.bool,
	onChange: z.default.func,
	onFocus: z.default.func,
	onBlur: z.default.func
}, fa.defaultProps = {
	className: void 0,
	value: void 0,
	defaultValue: void 0,
	isInline: !1,
	onChange: void 0,
	onFocus: void 0,
	onBlur: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Form/FormSwitchSet.js
var pa = fa, U = yn;
U.Control = Ai, U.Radio = Li, U.RadioSet = zi, U.Autosuggest = na, U.AutosuggestOption = ia, U.Checkbox = la, U.CheckboxSet = fa, U.Switch = da, U.SwitchSet = pa, U.Label = ji, U.Group = Mi, U.Text = Ti;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalContext.js
var ma = /*#__PURE__*/ I.createContext({
	onClose: () => {},
	isOpen: !1,
	isBlocking: !1
});
function ha({ onClose: e, isOpen: t, isBlocking: n = !1, children: r = null }) {
	let i = (0, I.useMemo)(() => ({
		onClose: e,
		isOpen: t,
		isBlocking: n
	}), [
		e,
		t,
		n
	]);
	return /*#__PURE__*/ I.createElement(ma.Provider, { value: i }, r);
}
// node_modules/.pnpm/react-remove-scroll-bar@2.3.8_@types+react@18.3.31_react@18.3.1/node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var ga = "right-scroll-bar-position", _a = "width-before-scroll-bar", va = "with-scroll-bars-hidden", ya = "--removed-body-scroll-bar-size";
// node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@18.3.31_react@18.3.1/node_modules/use-callback-ref/dist/es2015/assignRef.js
function ba(e, t) {
	return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
// node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@18.3.31_react@18.3.1/node_modules/use-callback-ref/dist/es2015/useRef.js
function xa(e, t) {
	var n = (0, I.useState)(function() {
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
var Sa = typeof window < "u" ? I.useLayoutEffect : I.useEffect, Ca = /* @__PURE__ */ new WeakMap();
function wa(e, t) {
	var n = xa(t || null, function(t) {
		return e.forEach(function(e) {
			return ba(e, t);
		});
	});
	return Sa(function() {
		var t = Ca.get(n);
		if (t) {
			var r = new Set(t), i = new Set(e), a = n.current;
			r.forEach(function(e) {
				i.has(e) || ba(e, null);
			}), i.forEach(function(e) {
				r.has(e) || ba(e, a);
			});
		}
		Ca.set(n, e);
	}, [e]), n;
}
// node_modules/.pnpm/use-sidecar@1.1.3_@types+react@18.3.31_react@18.3.1/node_modules/use-sidecar/dist/es2015/medium.js
function Ta(e) {
	return e;
}
function Ea(e, t) {
	t === void 0 && (t = Ta);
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
function Da(e, t) {
	return t === void 0 && (t = Ta), Ea(e, t);
}
function Oa(e) {
	e === void 0 && (e = {});
	var t = Ea(null);
	return t.options = Se({
		async: !0,
		ssr: !1
	}, e), t;
}
// node_modules/.pnpm/use-sidecar@1.1.3_@types+react@18.3.31_react@18.3.1/node_modules/use-sidecar/dist/es2015/exports.js
var ka = function(e) {
	var t = e.sideCar, n = j(e, ["sideCar"]);
	if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
	var r = t.read();
	if (!r) throw Error("Sidecar medium not found");
	return I.createElement(r, Se({}, n));
};
ka.isSideCarExport = !0;
function Aa(e, t) {
	return e.useMedium(t), ka;
}
// node_modules/.pnpm/react-remove-scroll@2.7.2_@types+react@18.3.31_react@18.3.1/node_modules/react-remove-scroll/dist/es2015/medium.js
var ja = Oa(), Ma = function() {}, Na = I.forwardRef(function(e, t) {
	var n = I.useRef(null), r = I.useState({
		onScrollCapture: Ma,
		onWheelCapture: Ma,
		onTouchMoveCapture: Ma
	}), i = r[0], a = r[1], o = e.forwardProps, s = e.children, c = e.className, l = e.removeScrollBar, u = e.enabled, d = e.shards, f = e.sideCar, p = e.noRelative, m = e.noIsolation, h = e.inert, g = e.allowPinchZoom, _ = e.as, v = _ === void 0 ? "div" : _, y = e.gapMode, b = j(e, [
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
	]), x = f, S = wa([n, t]), C = Se(Se({}, b), i);
	return I.createElement(I.Fragment, null, u && I.createElement(x, {
		sideCar: ja,
		removeScrollBar: l,
		shards: d,
		noRelative: p,
		noIsolation: m,
		inert: h,
		setCallbacks: a,
		allowPinchZoom: !!g,
		lockRef: n,
		gapMode: y
	}), o ? I.cloneElement(I.Children.only(s), Se(Se({}, C), { ref: S })) : I.createElement(v, Se({}, C, {
		className: c,
		ref: S
	}), s));
});
Na.defaultProps = {
	enabled: !0,
	removeScrollBar: !0,
	inert: !1
}, Na.classNames = {
	fullWidth: _a,
	zeroRight: ga
};
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/constants.js
var Pa = "data-focus-lock", Fa = "data-focus-lock-disabled", Ia = "data-no-focus-lock", La = "data-autofocus-inside", Ra = "data-no-autofocus", za = {
	width: "1px",
	height: "0px",
	padding: 0,
	overflow: "hidden",
	position: "fixed",
	top: "1px",
	left: "1px"
}, Ba = Da({}, function(e) {
	return {
		target: e.target,
		currentTarget: e.currentTarget
	};
}), Va = Da(), Ha = Da(), Ua = Oa({
	async: !0,
	ssr: typeof document < "u"
}), Wa = /*#__PURE__*/ (0, I.createContext)(void 0), Ga = [], Ka = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	var n, r = (0, I.useState)(), i = r[0], a = r[1], o = (0, I.useRef)(), s = (0, I.useRef)(!1), c = (0, I.useRef)(null), l = (0, I.useState)({})[1], d = e.children, f = e.disabled, p = f !== void 0 && f, m = e.noFocusGuards, h = m !== void 0 && m, g = e.persistentFocus, _ = g !== void 0 && g, v = e.crossFrame, y = v === void 0 || v, b = e.autoFocus, x = b === void 0 || b;
	e.allowTextSelection;
	var S = e.group, C = e.className, w = e.whiteList, T = e.hasPositiveIndices, E = e.shards, D = E === void 0 ? Ga : E, O = e.as, k = O === void 0 ? "div" : O, A = e.lockProps, j = A === void 0 ? {} : A, ee = e.sideCar, te = e.returnFocus, M = te !== void 0 && te, ne = e.focusOptions, N = e.onActivation, P = e.onDeactivation, re = (0, I.useState)({})[0], ie = (0, I.useCallback)(function(e) {
		var t = e.captureFocusRestore;
		if (!c.current) {
			var n = document?.activeElement;
			c.current = n, n !== document.body && (c.current = t(n));
		}
		o.current && N && N(o.current), s.current = !0, l();
	}, [N]), ae = (0, I.useCallback)(function() {
		s.current = !1, P && P(o.current), l();
	}, [P]), oe = (0, I.useCallback)(function(e) {
		var t = c.current;
		if (t) {
			var n = (typeof t == "function" ? t() : t) || document.body, r = typeof M == "function" ? M(n) : M;
			if (r) {
				var i = typeof r == "object" ? r : void 0;
				c.current = null, e ? Promise.resolve().then(function() {
					return n.focus(i);
				}) : n.focus(i);
			}
		}
	}, [M]), se = (0, I.useCallback)(function(e) {
		s.current && Ba.useMedium(e);
	}, []), ce = Va.useMedium, le = (0, I.useCallback)(function(e) {
		o.current !== e && (o.current = e, a(e));
	}, []), ue = u((n = {}, n[Fa] = p && "disabled", n[Pa] = S, n), j), de = h !== !0, fe = de && h !== "tail", F = wa([t, le]), pe = (0, I.useMemo)(function() {
		return {
			observed: o,
			shards: D,
			enabled: !p,
			get active() {
				return s.current;
			}
		};
	}, [
		p,
		s,
		D,
		o
	]);
	return /*#__PURE__*/ I.createElement(I.Fragment, null, de && [/*#__PURE__*/ I.createElement("div", {
		key: "guard-first",
		"data-focus-guard": !0,
		tabIndex: p ? -1 : 0,
		style: za
	}), T ? /*#__PURE__*/ I.createElement("div", {
		key: "guard-nearest",
		"data-focus-guard": !0,
		tabIndex: p ? -1 : 1,
		style: za
	}) : null], !p && /*#__PURE__*/ I.createElement(ee, {
		id: re,
		sideCar: Ua,
		observed: i,
		disabled: p,
		persistentFocus: _,
		crossFrame: y,
		autoFocus: x,
		whiteList: w,
		shards: D,
		onActivation: ie,
		onDeactivation: ae,
		returnFocus: oe,
		focusOptions: ne,
		noFocusGuards: h
	}), /*#__PURE__*/ I.createElement(k, u({ ref: F }, ue, {
		className: C,
		onBlur: ce,
		onFocus: se
	}), /*#__PURE__*/ I.createElement(Wa.Provider, { value: pe }, d)), fe && /*#__PURE__*/ I.createElement("div", {
		"data-focus-guard": !0,
		tabIndex: p ? -1 : 0,
		style: za
	}));
});
Ka.propTypes = {};
// node_modules/.pnpm/react-focus-lock@2.13.7_@types+react@18.3.31_react@18.3.1/node_modules/react-focus-lock/dist/es2015/util.js
function qa(e) {
	setTimeout(e, 1);
}
var Ja = function(e) {
	return e && "current" in e ? e.current : e;
}, Ya = Ka, Xa = Oa(), Za = "data-focus-on-hidden", Qa = { preventScroll: !0 }, $a = I.forwardRef(function(e, t) {
	var n = I.useState(!1), r = n[0], i = n[1], a = I.useState(null), o = a[0], s = a[1], c = e.children, l = e.autoFocus, u = e.shards, d = e.crossFrame, f = e.enabled, p = f === void 0 || f, m = e.scrollLock, h = m === void 0 || m, g = e.focusLock, _ = g === void 0 || g, v = e.returnFocus, y = v === void 0 || v, b = e.inert, x = e.allowPinchZoom, S = e.sideCar, C = e.className, w = e.shouldIgnore, T = e.preventScrollOnFocus, E = e.style, D = e.as, O = e.gapMode, k = j(e, [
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
	]), A = S, ee = Se(Se({}, r), {
		as: D,
		style: E,
		sideCar: S,
		shards: u,
		allowPinchZoom: x,
		gapMode: O,
		inert: b,
		enabled: p && h
	}), te = I.useCallback(function(e) {
		s(e);
	}, []), M = I.useCallback(function() {
		s(null);
	}, []);
	return I.createElement(I.Fragment, null, I.createElement(Ya, {
		ref: t,
		sideCar: S,
		disabled: !(p && _),
		returnFocus: y,
		autoFocus: l,
		shards: u,
		crossFrame: d,
		onActivation: te,
		onDeactivation: M,
		className: C,
		whiteList: w,
		lockProps: ee,
		focusOptions: T ? Qa : void 0,
		as: Na
	}, c), p && I.createElement(A, Se({}, k, {
		sideCar: Xa,
		setLockProps: i,
		shards: u,
		activeNode: o
	})));
});
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/typeof.js
function eo(e) {
	"@babel/helpers - typeof";
	return eo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, eo(e);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function to(e, t) {
	if (eo(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (eo(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function no(e) {
	var t = to(e, "string");
	return eo(t) == "symbol" ? t : t + "";
}
// node_modules/.pnpm/@babel+runtime@7.29.14/node_modules/@babel/runtime/helpers/esm/defineProperty.js
function ro(e, t, n) {
	return (t = no(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/.pnpm/react-clientside-effect@1.2.8_react@18.3.1/node_modules/react-clientside-effect/lib/index.es.js
function io(e, t) {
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
			m(t, e);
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
				return /*#__PURE__*/ I.createElement(r, this.props);
			}, t;
		}(I.PureComponent);
		return ro(s, "displayName", "SideEffect(" + n(r) + ")"), s;
	};
}
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/utils/array.js
var ao = function(e) {
	for (var t = Array(e.length), n = 0; n < e.length; ++n) t[n] = e[n];
	return t;
}, oo = function(e) {
	return Array.isArray(e) ? e : [e];
}, so = function(e) {
	return Array.isArray(e) ? e[0] : e;
}, co = function(e) {
	if (e.nodeType !== Node.ELEMENT_NODE) return !1;
	var t = window.getComputedStyle(e, null);
	return !t || !t.getPropertyValue ? !1 : t.getPropertyValue("display") === "none" || t.getPropertyValue("visibility") === "hidden";
}, lo = function(e) {
	return e.parentNode && e.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? e.parentNode.host : e.parentNode;
}, uo = function(e) {
	return e === document || e && e.nodeType === Node.DOCUMENT_NODE;
}, fo = function(e) {
	return e.hasAttribute("inert");
}, po = function(e, t) {
	return !e || uo(e) || !co(e) && !fo(e) && t(lo(e));
}, mo = function(e, t) {
	var n = e.get(t);
	if (n !== void 0) return n;
	var r = po(t, mo.bind(void 0, e));
	return e.set(t, r), r;
}, ho = function(e, t) {
	return e && !uo(e) ? So(e) ? t(lo(e)) : !1 : !0;
}, go = function(e, t) {
	var n = e.get(t);
	if (n !== void 0) return n;
	var r = ho(t, go.bind(void 0, e));
	return e.set(t, r), r;
}, _o = function(e) {
	return e.dataset;
}, vo = function(e) {
	return e.tagName === "BUTTON";
}, yo = function(e) {
	return e.tagName === "INPUT";
}, bo = function(e) {
	return yo(e) && e.type === "radio";
}, xo = function(e) {
	return !yo(e) && !vo(e) || e.type !== "hidden" && !e.disabled;
}, So = function(e) {
	var t = e.getAttribute(Ra);
	return ![
		!0,
		"true",
		""
	].includes(t);
}, Co = function(e) {
	return !!(e && _o(e)?.focusGuard);
}, wo = function(e) {
	return !Co(e);
}, To = function(e) {
	return !!e;
}, Eo = function(e, t) {
	var n = Math.max(0, e.tabIndex), r = Math.max(0, t.tabIndex), i = n - r, a = e.index - t.index;
	if (i) {
		if (!n) return 1;
		if (!r) return -1;
	}
	return i || a;
}, Do = function(e) {
	return e.tabIndex < 0 && !e.hasAttribute("tabindex") ? 0 : e.tabIndex;
}, Oo = function(e, t, n) {
	return ao(e).map(function(e, t) {
		var r = Do(e);
		return {
			node: e,
			index: t,
			tabIndex: n && r === -1 ? (e.dataset || {}).focusGuard ? 0 : -1 : r
		};
	}).filter(function(e) {
		return !t || e.tabIndex >= 0;
	}).sort(Eo);
}, ko = "button:enabled,select:enabled,textarea:enabled,input:enabled,a[href],area[href],summary,iframe,object,embed,audio[controls],video[controls],[tabindex],[contenteditable],[autofocus]", Ao = `${ko}, [data-focus-guard]`, jo = function(e, t) {
	return ao((e.shadowRoot || e).children).reduce(function(e, n) {
		return e.concat(n.matches(t ? Ao : ko) ? [n] : [], jo(n));
	}, []);
}, Mo = function(e, t) {
	return e instanceof HTMLIFrameElement && e.contentDocument?.body ? No([e.contentDocument.body], t) : [e];
}, No = function(e, t) {
	return e.reduce(function(e, n) {
		var r, i = jo(n, t), a = (r = []).concat.apply(r, i.map(function(e) {
			return Mo(e, t);
		}));
		return e.concat(a, n.parentNode ? ao(n.parentNode.querySelectorAll(ko)).filter(function(e) {
			return e === n;
		}) : []);
	}, []);
}, Po = function(e) {
	return ao(e.querySelectorAll(`[${La}]`)).map(function(e) {
		return No([e]);
	}).reduce(function(e, t) {
		return e.concat(t);
	}, []);
}, Fo = function(e, t) {
	return ao(e).filter(function(e) {
		return mo(t, e);
	}).filter(function(e) {
		return xo(e);
	});
}, Io = function(e, t) {
	return t === void 0 && (t = /* @__PURE__ */ new Map()), ao(e).filter(function(e) {
		return go(t, e);
	});
}, Lo = function(e, t, n) {
	return Oo(Fo(No(e, n), t), !0, n);
}, Ro = function(e, t) {
	return Oo(Fo(No(e), t), !1);
}, zo = function(e, t) {
	return Fo(Po(e), t);
}, Bo = function(e, t) {
	return e.shadowRoot ? Bo(e.shadowRoot, t) : Object.getPrototypeOf(e).contains !== void 0 && Object.getPrototypeOf(e).contains.call(e, t) ? !0 : ao(e.children).some(function(e) {
		if (e instanceof HTMLIFrameElement) {
			var n = e.contentDocument?.body;
			return n ? Bo(n, t) : !1;
		}
		return Bo(e, t);
	});
}, Vo = function(e) {
	for (var t = /* @__PURE__ */ new Set(), n = e.length, r = 0; r < n; r += 1) for (var i = r + 1; i < n; i += 1) {
		var a = e[r].compareDocumentPosition(e[i]);
		(a & Node.DOCUMENT_POSITION_CONTAINED_BY) > 0 && t.add(i), (a & Node.DOCUMENT_POSITION_CONTAINS) > 0 && t.add(r);
	}
	return e.filter(function(e, n) {
		return !t.has(n);
	});
}, Ho = function(e) {
	return e.parentNode ? Ho(e.parentNode) : e;
}, Uo = function(e) {
	return oo(e).filter(Boolean).reduce(function(e, t) {
		var n = t.getAttribute(Pa);
		return e.push.apply(e, n ? Vo(ao(Ho(t).querySelectorAll(`[${Pa}="${n}"]:not([${Fa}="disabled"])`))) : [t]), e;
	}, []);
}, Wo = function(e) {
	try {
		return e();
	} catch {
		return;
	}
}, Go = function(e) {
	if (e === void 0 && (e = document), e && e.activeElement) {
		var t = e.activeElement;
		return t.shadowRoot ? Go(t.shadowRoot) : t instanceof HTMLIFrameElement && Wo(function() {
			return t.contentWindow.document;
		}) ? Go(t.contentWindow.document) : t;
	}
}, Ko = function(e, t) {
	return e === t;
}, qo = function(e, t) {
	return !!ao(e.querySelectorAll("iframe")).some(function(e) {
		return Ko(e, t);
	});
}, Jo = function(e, t) {
	return t === void 0 && (t = Go(so(e).ownerDocument)), !t || t.dataset && t.dataset.focusGuard ? !1 : Uo(e).some(function(e) {
		return Bo(e, t) || qo(e, t);
	});
}, Yo = function(e) {
	e === void 0 && (e = document);
	var t = Go(e);
	return t ? ao(e.querySelectorAll(`[${Ia}]`)).some(function(e) {
		return Bo(e, t);
	}) : !1;
}, Xo = function(e, t) {
	return t.filter(bo).filter(function(t) {
		return t.name === e.name;
	}).filter(function(e) {
		return e.checked;
	})[0] || e;
}, Zo = function(e, t) {
	return bo(e) && e.name ? Xo(e, t) : e;
}, Qo = function(e) {
	var t = /* @__PURE__ */ new Set();
	return e.forEach(function(n) {
		return t.add(Zo(n, e));
	}), e.filter(function(e) {
		return t.has(e);
	});
}, $o = function(e) {
	return e[0] && e.length > 1 ? Zo(e[0], e) : e[0];
}, es = function(e, t) {
	return e.indexOf(Zo(t, e));
}, ts = "NEW_FOCUS", ns = function(e, t, n, r, i) {
	var a = e.length, o = e[0], s = e[a - 1], c = Co(r);
	if (!(r && e.indexOf(r) >= 0)) {
		var l = r === void 0 ? -1 : n.indexOf(r), u = i ? n.indexOf(i) : l, d = i ? e.indexOf(i) : -1;
		if (l === -1) return d === -1 ? ts : d;
		if (d === -1) return ts;
		var f = l - u, p = n.indexOf(o), m = n.indexOf(s), h = Qo(n), g = r === void 0 ? -1 : h.indexOf(r), _ = i ? h.indexOf(i) : g, v = h.filter(function(e) {
			return e.tabIndex >= 0;
		}), y = r === void 0 ? -1 : v.indexOf(r), b = i ? v.indexOf(i) : y, x = y >= 0 && b >= 0 ? b - y : _ - g;
		if (!f && d >= 0 || t.length === 0) return d;
		var S = es(e, t[0]), C = es(e, t[t.length - 1]);
		if (l <= p && c && Math.abs(f) > 1) return C;
		if (l >= m && c && Math.abs(f) > 1) return S;
		if (f && Math.abs(x) > 1) return d;
		if (l <= p) return C;
		if (l > m) return S;
		if (f) return Math.abs(f) > 1 ? d : (a + d + f) % a;
	}
}, rs = function(e) {
	return function(t) {
		var n = _o(t)?.autofocus;
		return t.autofocus || n !== void 0 && n !== "false" || e.indexOf(t) >= 0;
	};
}, is = function(e, t, n) {
	var r = Io(e.map(function(e) {
		return e.node;
	}).filter(rs(n)));
	return r && r.length ? $o(r) : $o(Io(t));
}, as = function(e, t) {
	return t === void 0 && (t = []), t.push(e), e.parentNode && as(e.parentNode.host || e.parentNode, t), t;
}, os = function(e, t) {
	for (var n = as(e), r = as(t), i = 0; i < n.length; i += 1) {
		var a = n[i];
		if (r.indexOf(a) >= 0) return a;
	}
	return !1;
}, ss = function(e, t, n) {
	var r = oo(e), i = oo(t), a = r[0], o = !1;
	return i.filter(Boolean).forEach(function(e) {
		o = os(o || e, e) || o, n.filter(Boolean).forEach(function(e) {
			var t = os(a, e);
			t && (o = !o || Bo(t, o) ? t : os(t, o));
		});
	}), o;
}, cs = function(e, t) {
	return e.reduce(function(e, n) {
		return e.concat(zo(n, t));
	}, []);
}, ls = function(e, t) {
	var n = /* @__PURE__ */ new Map();
	return t.forEach(function(e) {
		return n.set(e.node, e);
	}), e.map(function(e) {
		return n.get(e);
	}).filter(To);
}, us = function(e, t) {
	var n = Go(oo(e).length > 0 ? document : so(e).ownerDocument), r = Uo(e).filter(wo), i = ss(n || e, e, r), a = /* @__PURE__ */ new Map(), o = Ro(r, a), s = o.filter(function(e) {
		var t = e.node;
		return wo(t);
	});
	if (s[0]) {
		var c = Ro([i], a).map(function(e) {
			return e.node;
		}), l = ls(c, s), u = l.map(function(e) {
			return e.node;
		}), d = l.filter(function(e) {
			return e.tabIndex >= 0;
		}).map(function(e) {
			return e.node;
		}), f = ns(u, d, c, n, t);
		if (f === "NEW_FOCUS") {
			var p = is(o, d, cs(r, a)) || is(o, u, cs(r, a));
			if (p) return { node: p };
			console.warn("focus-lock: cannot find any node to move focus into");
		} else return f === void 0 ? f : l[f];
	}
}, ds = function(e) {
	var t = Uo(e).filter(wo), n = Oo(No([ss(e, e, t)], !0), !0, !0), r = No(t, !1);
	return n.map(function(e) {
		var t = e.node;
		return {
			node: t,
			index: e.index,
			lockItem: r.indexOf(t) >= 0,
			guard: Co(t)
		};
	});
}, fs = function(e, t) {
	e && ("focus" in e && e.focus(t), "contentWindow" in e && e.contentWindow && e.contentWindow.focus());
}, ps = 0, ms = !1, hs = function(e, t, n) {
	n === void 0 && (n = {});
	var r = us(e, t);
	if (!ms && r) {
		if (ps > 2) {
			console.error("FocusLock: focus-fighting detected. Only one focus management system could be active. See https://github.com/theKashey/focus-lock/#focus-fighting"), ms = !0, setTimeout(function() {
				ms = !1;
			}, 1);
			return;
		}
		ps++, fs(r.node, n.focusOptions), ps--;
	}
};
// node_modules/.pnpm/focus-lock@1.3.6/node_modules/focus-lock/dist/es2015/return-focus.js
function gs(e) {
	if (!e) return null;
	if (typeof WeakRef > "u") return function() {
		return e || null;
	};
	var t = e ? new WeakRef(e) : null;
	return function() {
		return t?.deref() || null;
	};
}
var _s = function(e) {
	if (!e) return null;
	for (var t = [], n = e; n && n !== document.body;) t.push({
		current: gs(n),
		parent: gs(n.parentElement),
		left: gs(n.previousElementSibling),
		right: gs(n.nextElementSibling)
	}), n = n.parentElement;
	return {
		element: gs(e),
		stack: t,
		ownerDocument: e.ownerDocument
	};
}, vs = function(e) {
	if (e) for (var t = e.stack, n = e.ownerDocument, r = /* @__PURE__ */ new Map(), i = 0, a = t; i < a.length; i++) {
		var o = a[i], s = o.parent?.call(o);
		if (s && n.contains(s)) {
			for (var c = o.left?.call(o), l = o.current(), u = s.contains(l) ? l : void 0, d = o.right?.call(o), f = Lo([s], r), p = u ?? c?.nextElementSibling ?? d ?? c; p;) {
				for (var m = 0, h = f; m < h.length; m++) {
					var g = h[m];
					if (p?.contains(g.node)) return g.node;
				}
				p = p.nextElementSibling;
			}
			if (f.length) return f[0].node;
		}
	}
}, ys = function(e) {
	var t = _s(e);
	return function() {
		return vs(t);
	};
}, bs = function(e, t, n) {
	if (!e || !t) return console.error("no element or scope given"), {};
	var r = oo(t);
	if (r.every(function(t) {
		return !Bo(t, e);
	})) return console.error("Active element is not contained in the scope"), {};
	var i = n ? Lo(r, /* @__PURE__ */ new Map()) : Ro(r, /* @__PURE__ */ new Map()), a = i.findIndex(function(t) {
		return t.node === e;
	});
	if (a !== -1) return {
		prev: i[a - 1],
		next: i[a + 1],
		first: i[0],
		last: i[i.length - 1]
	};
}, xs = function(e, t) {
	var n = t ? Lo(oo(e), /* @__PURE__ */ new Map()) : Ro(oo(e), /* @__PURE__ */ new Map());
	return {
		first: n[0],
		last: n[n.length - 1]
	};
}, Ss = function(e) {
	return Object.assign({
		scope: document.body,
		cycle: !0,
		onlyTabbable: !0
	}, e);
}, Cs = function(e, t, n) {
	t === void 0 && (t = {});
	var r = Ss(t), i = bs(e, r.scope, r.onlyTabbable);
	if (i) {
		var a = n(i, r.cycle);
		a && fs(a.node, r.focusOptions);
	}
}, ws = function(e, t) {
	t === void 0 && (t = {}), Cs(e, t, function(e, t) {
		var n = e.next, r = e.first;
		return n || t && r;
	});
}, Ts = function(e, t) {
	t === void 0 && (t = {}), Cs(e, t, function(e, t) {
		var n = e.prev, r = e.last;
		return n || t && r;
	});
}, Es = function(e, t, n) {
	var r = xs(e, t.onlyTabbable ?? !0)[n];
	r && fs(r.node, t.focusOptions);
}, Ds = function(e, t) {
	t === void 0 && (t = {}), Es(e, t, "first");
}, Os = function(e, t) {
	t === void 0 && (t = {}), Es(e, t, "last");
}, ks = function() {
	return document && document.activeElement === document.body;
}, As = function() {
	return ks() || Yo();
}, js = null, Ms = null, Ns = function() {
	return null;
}, Ps = null, Fs = !1, Is = !1, Ls = function() {
	return !0;
}, Rs = function(e) {
	return (js.whiteList || Ls)(e);
}, zs = function(e, t) {
	Ps = {
		observerNode: e,
		portaledElement: t
	};
}, Bs = function(e) {
	return Ps && Ps.portaledElement === e;
};
function Vs(e, t, n, r) {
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
var Hs = function(e) {
	return e ? !!Fs : Fs === "meanwhile";
}, Us = function e(t, n, r) {
	return n && (n.host === t && (!n.activeElement || r.contains(n.activeElement)) || n.parentNode && e(t, n.parentNode, r));
}, Ws = function(e, t) {
	return t.some(function(t) {
		return Us(e, t, t);
	});
}, Gs = function(e) {
	return Ro(e, /* @__PURE__ */ new Map());
}, Ks = function(e) {
	return !Gs([e.parentNode]).some(function(t) {
		return t.node === e;
	});
}, qs = function() {
	var e = !1;
	if (js) {
		var t = js, n = t.observed, r = t.persistentFocus, i = t.autoFocus, a = t.shards, o = t.crossFrame, s = t.focusOptions, c = t.noFocusGuards, l = n || Ps && Ps.portaledElement;
		if (ks() && Ms && Ms !== document.body && (!document.body.contains(Ms) || Ks(Ms))) {
			var u = Ns();
			u && u.focus();
		}
		var d = document && document.activeElement;
		if (l) {
			var f = [l].concat(a.map(Ja).filter(Boolean));
			if ((!d || Rs(d)) && (r || function() {
				if (!Hs(o) || !c || !Ms || Is) return !1;
				var e = Gs(f), t = e.findIndex(function(e) {
					return e.node === Ms;
				});
				return t === 0 || t === e.length - 1;
			}() || !As() || !Ms && i) && (l && !(Jo(f) || d && Ws(d, f) || Bs(d, l)) && (document && !Ms && d && !i ? (d.blur && d.blur(), document.body.focus()) : (e = hs(f, Ms, { focusOptions: s }), Ps = {})), Ms = document && document.activeElement, Ms !== document.body && (Ns = ys(Ms)), Fs = !1), document && d !== document.activeElement && document.querySelector("[data-focus-auto-guard]")) {
				var p = document && document.activeElement, m = ds(f), h = m.map(function(e) {
					return e.node;
				}).indexOf(p);
				h > -1 && (m.filter(function(e) {
					var t = e.guard, n = e.node;
					return t && n.dataset.focusAutoGuard;
				}).forEach(function(e) {
					return e.node.removeAttribute("tabIndex");
				}), Vs(h, m.length, 1, m), Vs(h, -1, -1, m));
			}
		}
	}
	return e;
}, Js = function(e) {
	qs() && e && (e.stopPropagation(), e.preventDefault());
}, Ys = function() {
	return qa(qs);
}, Xs = function(e) {
	var t = e.target, n = e.currentTarget;
	n.contains(t) || zs(n, t);
}, Zs = function() {
	return null;
}, Qs = function() {
	Is = !0;
}, $s = function() {
	Is = !1, Fs = "just", qa(function() {
		Fs = "meanwhile";
	});
}, ec = function() {
	document.addEventListener("focusin", Js), document.addEventListener("focusout", Ys), window.addEventListener("focus", Qs), window.addEventListener("blur", $s);
}, tc = function() {
	document.removeEventListener("focusin", Js), document.removeEventListener("focusout", Ys), window.removeEventListener("focus", Qs), window.removeEventListener("blur", $s);
};
function nc(e) {
	return e.filter(function(e) {
		return !e.disabled;
	});
}
var rc = {
	moveFocusInside: hs,
	focusInside: Jo,
	focusNextElement: ws,
	focusPrevElement: Ts,
	focusFirstElement: Ds,
	focusLastElement: Os,
	captureFocusRestore: ys
};
function ic(e) {
	var t = e.slice(-1)[0];
	t && !js && ec();
	var n = js, r = n && t && t.id === n.id;
	js = t, n && !r && (n.onDeactivation(), e.filter(function(e) {
		return e.id === n.id;
	}).length || n.returnFocus(!t)), t ? (Ms = null, r && n.observed === t.observed || t.onActivation(rc), qs(!0), qa(qs)) : (tc(), Ms = null);
}
Ba.assignSyncMedium(Xs), Va.assignMedium(Ys), Ha.assignMedium(function(e) {
	return e(rc);
}), Aa(Ua, io(nc, ic)(Zs));
// node_modules/.pnpm/get-nonce@1.0.1/node_modules/get-nonce/dist/es2015/index.js
var ac = function() {
	if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
// node_modules/.pnpm/react-style-singleton@2.2.3_@types+react@18.3.31_react@18.3.1/node_modules/react-style-singleton/dist/es2015/singleton.js
function oc() {
	if (!document) return null;
	var e = document.createElement("style");
	e.type = "text/css";
	var t = ac();
	return t && e.setAttribute("nonce", t), e;
}
function sc(e, t) {
	e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function cc(e) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(e);
}
var lc = function() {
	var e = 0, t = null;
	return {
		add: function(n) {
			e == 0 && (t = oc()) && (sc(t, n), cc(t)), e++;
		},
		remove: function() {
			e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
		}
	};
}, uc = function() {
	var e = lc();
	return function(t, n) {
		I.useEffect(function() {
			return e.add(t), function() {
				e.remove();
			};
		}, [t && n]);
	};
}, dc = function() {
	var e = uc();
	return function(t) {
		var n = t.styles, r = t.dynamic;
		return e(n, r), null;
	};
}, fc = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
}, pc = function(e) {
	return parseInt(e || "", 10) || 0;
}, mc = function(e) {
	var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], i = t[e === "padding" ? "paddingRight" : "marginRight"];
	return [
		pc(n),
		pc(r),
		pc(i)
	];
}, hc = function(e) {
	if (e === void 0 && (e = "margin"), typeof window > "u") return fc;
	var t = mc(e), n = document.documentElement.clientWidth, r = window.innerWidth;
	return {
		left: t[0],
		top: t[1],
		right: t[2],
		gap: Math.max(0, r - n + t[2] - t[0])
	};
}, gc = dc(), _c = "data-scroll-locked", vc = function(e, t, n, r) {
	var i = e.left, a = e.top, o = e.right, s = e.gap;
	return n === void 0 && (n = "margin"), `
  .${va} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${_c}] {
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
  
  .${ga} {
    right: ${s}px ${r};
  }
  
  .${_a} {
    margin-right: ${s}px ${r};
  }
  
  .${ga} .${ga} {
    right: 0 ${r};
  }
  
  .${_a} .${_a} {
    margin-right: 0 ${r};
  }
  
  body[${_c}] {
    ${ya}: ${s}px;
  }
`;
}, yc = function() {
	var e = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(e) ? e : 0;
}, bc = function() {
	I.useEffect(function() {
		return document.body.setAttribute(_c, (yc() + 1).toString()), function() {
			var e = yc() - 1;
			e <= 0 ? document.body.removeAttribute(_c) : document.body.setAttribute(_c, e.toString());
		};
	}, []);
}, xc = function(e) {
	var t = e.noRelative, n = e.noImportant, r = e.gapMode, i = r === void 0 ? "margin" : r;
	bc();
	var a = I.useMemo(function() {
		return hc(i);
	}, [i]);
	return I.createElement(gc, { styles: vc(a, !t, i, n ? "" : "!important") });
}, Sc = !1;
if (typeof window < "u") try {
	var Cc = Object.defineProperty({}, "passive", { get: function() {
		return Sc = !0, !0;
	} });
	window.addEventListener("test", Cc, Cc), window.removeEventListener("test", Cc, Cc);
} catch {
	Sc = !1;
}
var wc = Sc ? { passive: !1 } : !1, Tc = function(e) {
	return e.tagName === "TEXTAREA";
}, Ec = function(e, t) {
	if (!(e instanceof Element)) return !1;
	var n = window.getComputedStyle(e);
	return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !Tc(e) && n[t] === "visible");
}, Dc = function(e) {
	return Ec(e, "overflowY");
}, Oc = function(e) {
	return Ec(e, "overflowX");
}, kc = function(e, t) {
	var n = t.ownerDocument, r = t;
	do {
		if (typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host), Mc(e, r)) {
			var i = Nc(e, r);
			if (i[1] > i[2]) return !0;
		}
		r = r.parentNode;
	} while (r && r !== n.body);
	return !1;
}, Ac = function(e) {
	return [
		e.scrollTop,
		e.scrollHeight,
		e.clientHeight
	];
}, jc = function(e) {
	return [
		e.scrollLeft,
		e.scrollWidth,
		e.clientWidth
	];
}, Mc = function(e, t) {
	return e === "v" ? Dc(t) : Oc(t);
}, Nc = function(e, t) {
	return e === "v" ? Ac(t) : jc(t);
}, Pc = function(e, t) {
	return e === "h" && t === "rtl" ? -1 : 1;
}, Fc = function(e, t, n, r, i) {
	var a = Pc(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0;
	do {
		if (!s) break;
		var p = Nc(e, s), m = p[0], h = p[1] - p[2] - a * m;
		(m || h) && Mc(e, s) && (d += h, f += m);
		var g = s.parentNode;
		s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
	} while (!c && s !== document.body || c && (t.contains(s) || t === s));
	return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l;
}, Ic = function(e) {
	return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Lc = function(e) {
	return [e.deltaX, e.deltaY];
}, Rc = function(e) {
	return e && "current" in e ? e.current : e;
}, zc = function(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}, Bc = function(e) {
	return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, Vc = 0, Hc = [];
function Uc(e) {
	var t = I.useRef([]), n = I.useRef([0, 0]), r = I.useRef(), i = I.useState(Vc++)[0], a = I.useState(dc)[0], o = I.useRef(e);
	I.useEffect(function() {
		o.current = e;
	}, [e]), I.useEffect(function() {
		if (e.inert) {
			document.body.classList.add(`block-interactivity-${i}`);
			var t = me([e.lockRef.current], (e.shards || []).map(Rc), !0).filter(Boolean);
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
	var s = I.useCallback(function(e, t) {
		if ("touches" in e && e.touches.length === 2 || e.type === "wheel" && e.ctrlKey) return !o.current.allowPinchZoom;
		var i = Ic(e), a = n.current, s = "deltaX" in e ? e.deltaX : a[0] - i[0], c = "deltaY" in e ? e.deltaY : a[1] - i[1], l, u = e.target, d = Math.abs(s) > Math.abs(c) ? "h" : "v";
		if ("touches" in e && d === "h" && u.type === "range") return !1;
		var f = window.getSelection(), p = f && f.anchorNode;
		if (p && (p === u || p.contains(u))) return !1;
		var m = kc(d, u);
		if (!m) return !0;
		if (m ? l = d : (l = d === "v" ? "h" : "v", m = kc(d, u)), !m) return !1;
		if (!r.current && "changedTouches" in e && (s || c) && (r.current = l), !l) return !0;
		var h = r.current || l;
		return Fc(h, t, e, h === "h" ? s : c, !0);
	}, []), c = I.useCallback(function(e) {
		var n = e;
		if (Hc.length && Hc[Hc.length - 1] === a) {
			var r = "deltaY" in n ? Lc(n) : Ic(n), i = t.current.filter(function(e) {
				return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && zc(e.delta, r);
			})[0];
			if (i && i.should) n.cancelable && n.preventDefault();
			else if (!i) {
				var c = (o.current.shards || []).map(Rc).filter(Boolean).filter(function(e) {
					return e.contains(n.target);
				});
				(c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) && n.cancelable && n.preventDefault();
			}
		}
	}, []), l = I.useCallback(function(e, n, r, i) {
		var a = {
			name: e,
			delta: n,
			target: r,
			should: i,
			shadowParent: Wc(r)
		};
		t.current.push(a), setTimeout(function() {
			t.current = t.current.filter(function(e) {
				return e !== a;
			});
		}, 1);
	}, []), u = I.useCallback(function(e) {
		n.current = Ic(e), r.current = void 0;
	}, []), d = I.useCallback(function(t) {
		l(t.type, Lc(t), t.target, s(t, e.lockRef.current));
	}, []), f = I.useCallback(function(t) {
		l(t.type, Ic(t), t.target, s(t, e.lockRef.current));
	}, []);
	I.useEffect(function() {
		return Hc.push(a), e.setCallbacks({
			onScrollCapture: d,
			onWheelCapture: d,
			onTouchMoveCapture: f
		}), document.addEventListener("wheel", c, wc), document.addEventListener("touchmove", c, wc), document.addEventListener("touchstart", u, wc), function() {
			Hc = Hc.filter(function(e) {
				return e !== a;
			}), document.removeEventListener("wheel", c, wc), document.removeEventListener("touchmove", c, wc), document.removeEventListener("touchstart", u, wc);
		};
	}, []);
	var p = e.removeScrollBar, m = e.inert;
	return I.createElement(I.Fragment, null, m ? I.createElement(a, { styles: Bc(i) }) : null, p ? I.createElement(xc, {
		noRelative: e.noRelative,
		gapMode: e.gapMode
	}) : null);
}
function Wc(e) {
	for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
	return t;
}
Aa(ja, Uc);
// node_modules/.pnpm/aria-hidden@1.2.6/node_modules/aria-hidden/dist/es2015/index.js
var Gc = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, Kc = /* @__PURE__ */ new WeakMap(), qc = /* @__PURE__ */ new WeakMap(), Jc = {}, Yc = 0, Xc = function(e) {
	return e && (e.host || Xc(e.parentNode));
}, Zc = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = Xc(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, Qc = function(e, t, n, r) {
	var i = Zc(t, Array.isArray(e) ? e : [e]);
	Jc[n] || (Jc[n] = /* @__PURE__ */ new WeakMap());
	var a = Jc[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (Kc.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				Kc.set(e, c), a.set(e, l), o.push(e), c === 1 && i && qc.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), Yc++, function() {
		o.forEach(function(e) {
			var t = Kc.get(e) - 1, i = a.get(e) - 1;
			Kc.set(e, t), a.set(e, i), t || (qc.has(e) || e.removeAttribute(r), qc.delete(e)), i || e.removeAttribute(n);
		}), Yc--, Yc || (Kc = /* @__PURE__ */ new WeakMap(), Kc = /* @__PURE__ */ new WeakMap(), qc = /* @__PURE__ */ new WeakMap(), Jc = {});
	};
}, $c = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || Gc(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), Qc(r, i, n, "aria-hidden")) : function() {
		return null;
	};
}, el = dc(), tl = "\n [" + Za + "] {\n   pointer-events: none !important;\n }\n", nl = function() {
	return I.createElement(el, { styles: tl });
}, rl = function(e) {
	return "current" in e ? e.current : e;
};
function il(e) {
	var t = e.setLockProps, n = e.onEscapeKey, r = e.onClickOutside, i = e.shards, a = e.onActivation, o = e.onDeactivation, s = e.noIsolation, c = e.activeNode, l = (0, I.useRef)(null), u = (0, I.useRef)(0);
	return I.useEffect(function() {
		var e = function(e) {
			e.defaultPrevented || (e.code === "Escape" || e.key === "Escape" || e.keyCode === 27) && n && n(e);
		}, t = function(e) {
			e.defaultPrevented || e.target === l.current || e instanceof MouseEvent && e.button !== 0 || i && i.map(rl).some(function(t) {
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
	]), (0, I.useEffect)(function() {
		if (c) return a && a(c), function() {
			o && o();
		};
	}, [!!c]), (0, I.useEffect)(function() {
		if (!s && c) return $c(be([c], (i || []).map(rl)), c.ownerDocument.body, Za);
	}, [c, s]), (0, I.useEffect)(function() {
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
	}, []), I.createElement(nl, null);
}
// node_modules/.pnpm/react-focus-on@3.10.2_@types+react@18.3.31_react@18.3.1/node_modules/react-focus-on/dist/es2015/sidecar.js
var al = Aa(Xa, il), ol = function(e) {
	return I.createElement(al, Se({}, e));
}, sl = I.forwardRef(function(e, t) {
	return I.createElement($a, Se({}, e, {
		ref: t,
		sideCar: ol
	}));
}), cl = class extends I.Component {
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
		return this.rootElement ? /*#__PURE__*/ Me.createPortal(this.props.children, this.rootElement) : null;
	}
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalLayer.js
function ll({ onClick: e }) {
	return /*#__PURE__*/ I.createElement("div", {
		className: "pgn__modal-backdrop",
		onClick: e,
		onKeyDown: e,
		"data-testid": "modal-backdrop",
		role: "presentation"
	});
}
// istanbul ignore next
function ul({ children: e = null }) {
	return /*#__PURE__*/ I.createElement("div", { className: "pgn__modal-content-container" }, e);
}
function dl({ children: e, onClose: t, isOpen: n, isBlocking: r = !1, zIndex: i }) {
	if ((0, I.useEffect)(() => (n ? document.body.classList.add("pgn__hidden-scroll-padding-right") : document.body.classList.remove("pgn__hidden-scroll-padding-right"), () => {
		document.body.classList.remove("pgn__hidden-scroll-padding-right");
	}), [n]), !n) return null;
	let a = r ? void 0 : t;
	return /*#__PURE__*/ I.createElement(ha, {
		onClose: t,
		isOpen: n,
		isBlocking: r
	}, /*#__PURE__*/ I.createElement(cl, null, /*#__PURE__*/ I.createElement(sl, {
		allowPinchZoom: !0,
		scrollLock: !0,
		enabled: n,
		onEscapeKey: a,
		onClickOutside: a,
		className: (0, R.default)("pgn__modal-layer", i ? `zindex-${i}` : "")
	}, /*#__PURE__*/ I.createElement(ul, null, /*#__PURE__*/ I.createElement(ll, { onClick: a }), e))));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalCloseButton.js
var fl = /*#__PURE__*/ I.forwardRef(({ as: e, children: t, ...n }, r) => {
	let { onClose: i } = (0, I.useContext)(ma), a = e, o = {
		...n,
		className: (0, R.default)("pgn__modal-close-button", n.className),
		onClick: () => {
			i(), n.onClick && n.onClick();
		},
		ref: r
	};
	return /*#__PURE__*/ I.createElement(a, o, t);
});
fl.propTypes = {
	as: z.default.elementType,
	children: z.default.node,
	className: z.default.string,
	onClick: z.default.func
}, fl.defaultProps = {
	as: A,
	onClick: void 0,
	className: void 0,
	children: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeader.js
var pl = /*#__PURE__*/ I.forwardRef(({ as: e = "div", children: t, ...n }, r) => /*#__PURE__*/ I.createElement(e, {
	...n,
	ref: r,
	className: (0, R.default)("pgn__modal-header", n.className)
}, t));
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogTitle.js
function ml({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ I.createElement(e, {
		...n,
		className: (0, R.default)("pgn__modal-title", n.className)
	}, t);
}
ml.propTypes = {
	as: z.default.elementType,
	children: z.default.node.isRequired,
	className: z.default.string
}, ml.defaultProps = {
	as: "h2",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogFooter.js
function hl({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ I.createElement(e, {
		...n,
		className: (0, R.default)("pgn__modal-footer", n.className)
	}, t);
}
hl.propTypes = {
	as: z.default.elementType,
	children: z.default.node.isRequired,
	className: z.default.string
}, hl.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useIsVisibleHook.js
var gl = (e = !0) => {
	let t = (0, I.useRef)(null), [n, r] = (0, I.useState)(e);
	return (0, I.useEffect)(() => {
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
function _l({ as: e, children: t, ...n }) {
	let [r, i] = gl(), [a, o] = gl(), s = (0, R.default)("pgn__modal-body", n.className, {
		"pgn__modal-body-scroll-top": r,
		"pgn__modal-body-scroll-bottom": a
	});
	return /*#__PURE__*/ I.createElement(e, {
		...n,
		className: s
	}, /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement("div", { ref: i }), /*#__PURE__*/ I.createElement("div", { className: "pgn__modal-body-content" }, t), /*#__PURE__*/ I.createElement("div", { ref: o })));
}
_l.propTypes = {
	as: z.default.elementType,
	children: z.default.node.isRequired,
	className: z.default.string
}, _l.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeroContent.js
function vl({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ I.createElement(e, {
		...n,
		className: (0, R.default)("pgn__modal-hero-content", n.className)
	}, t);
}
vl.propTypes = {
	as: z.default.elementType,
	children: z.default.node.isRequired,
	className: z.default.string
}, vl.defaultProps = {
	as: "div",
	className: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHeroBackground.js
function yl({ as: e, backgroundSrc: t, children: n, ...r }) {
	return /*#__PURE__*/ I.createElement(e, {
		...r,
		className: (0, R.default)("pgn__modal-hero-bg", r.className),
		style: {
			backgroundImage: t ? `url(${t})` : void 0,
			...r.style
		}
	}, n);
}
yl.propTypes = {
	as: z.default.elementType,
	backgroundSrc: z.default.string,
	children: z.default.node,
	className: z.default.string,
	style: z.default.shape({})
}, yl.defaultProps = {
	as: "div",
	backgroundSrc: void 0,
	children: null,
	className: void 0,
	style: {}
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialogHero.js
function bl({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ I.createElement(e, {
		...n,
		className: (0, R.default)("pgn__modal-hero", n.className)
	}, t);
}
bl.propTypes = {
	as: z.default.elementType,
	children: z.default.node.isRequired,
	className: z.default.string
}, bl.defaultProps = {
	as: "div",
	className: void 0
}, bl.Content = vl, bl.Background = yl;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/messages.js
var xl = O({ closeButtonText: {
	id: "pgn.Modal.closeButon",
	defaultMessage: "Close",
	description: "Accessible name for the close button in the modal dialog"
} });
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalDialog.js
function Sl({ children: e, title: t, isOpen: n = !1, onClose: r, size: i = "md", variant: a = "default", hasCloseButton: o = !0, closeLabel: s, isFullscreenScroll: c = !1, className: l, isFullscreenOnMobile: u = !1, isBlocking: d = !1, zIndex: f, isOverflowVisible: p }) {
	let m = y(), h = s || m.formatMessage(xl.closeButtonText), g = le({ query: "(max-width: 767.98px)" }), _ = u && g;
	return /*#__PURE__*/ I.createElement(dl, {
		isOpen: n,
		onClose: r,
		isBlocking: d,
		zIndex: f
	}, /*#__PURE__*/ I.createElement("div", {
		role: "dialog",
		"aria-label": t,
		className: (0, R.default)("pgn__modal", {
			[`pgn__modal-${_ ? "fullscreen" : i}`]: i,
			[`pgn__modal-${a}`]: a,
			"pgn__modal-scroll-fullscreen": c,
			"pgn__modal-visible-overflow": p
		}, l)
	}, o && /*#__PURE__*/ I.createElement("div", { className: "pgn__modal-close-container" }, /*#__PURE__*/ I.createElement(fl, {
		as: fe,
		iconAs: ye,
		invertColors: a === "dark",
		src: gr,
		alt: h
	})), e));
}
Sl.Header = pl, Sl.Title = ml, Sl.Footer = hl, Sl.CloseButton = fl, Sl.Body = _l, Sl.Hero = bl;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useToggleHook.js
function Cl(e = !1, t = {}) {
	let { handleToggleOn: n, handleToggleOff: r, handleToggle: i } = t, [a, o] = (0, I.useState)(e), s = (0, I.useCallback)(() => {
		o(!0), n?.(), i?.(!0);
	}, [n, i]), c = (0, I.useCallback)(() => {
		o(!1), r?.(), i?.(!1);
	}, [r, i]);
	return [
		a,
		s,
		c,
		(0, I.useCallback)(() => {
			(a ? c : s)();
		}, [
			a,
			s,
			c
		])
	];
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Dropdown/index.js
var wl = /*#__PURE__*/ I.forwardRef(({ show: e, autoClose: t, onToggle: n, variant: r, className: i, ...a }, o) => {
	let [s, c] = I.useState(e), l = (e) => t === !1 ? e === "click" : t === "inside" ? e !== "rootClose" : t !== "outside" || e !== "select";
	return /*#__PURE__*/ I.createElement(Bt, {
		className: (0, R.default)("pgn__dropdown", `pgn__dropdown-${r}`, i),
		"data-testid": "dropdown",
		onToggle: (e, t, r) => {
			if (e) {
				c(!0), n?.(e, t, r);
				return;
			}
			let { source: i } = { ...r };
			t.currentTarget === document && (i !== "keydown" || t.key === "Escape") && (i = "rootClose"), l(i) && (c(!1), n?.(e, t, r));
		},
		ref: o,
		show: s,
		...a
	});
});
wl.propTypes = {
	autoClose: z.default.oneOfType([z.default.string, z.default.bool]),
	className: z.default.string,
	onToggle: z.default.func,
	show: z.default.bool,
	variant: z.default.oneOf(["light", "dark"])
}, wl.defaultProps = {
	autoClose: !0,
	className: "",
	onToggle: void 0,
	show: !1,
	variant: "light"
};
var Tl = /*#__PURE__*/ I.forwardRef(({ as: e, bsPrefix: t, ...n }, r) => {
	let i = e === fe ? "pgn__dropdown-toggle-iconbutton" : t;
	return /*#__PURE__*/ I.createElement(Pt, {
		...n,
		as: e,
		bsPrefix: i,
		ref: r
	});
});
Tl.propTypes = {
	as: z.default.elementType,
	bsPrefix: z.default.string,
	id: z.default.oneOfType([z.default.string, z.default.number]).isRequired
}, Tl.defaultProps = {
	as: A,
	bsPrefix: "dropdown-toggle"
}, wl.Item = /*#__PURE__*/ I.forwardRef(({ className: e, ...t }, n) => /*#__PURE__*/ I.createElement(Et, {
	className: (0, R.default)(e, "pgn__dropdown-item"),
	ref: n,
	...t
})), wl.Item.propTypes = { className: z.default.string }, wl.Item.defaultProps = { className: void 0 }, wl.Toggle = Tl, wl.Menu = Mt, wl.Header = Bt.Header, wl.Divider = Bt.Divider;
// node_modules/.pnpm/react-popper@2.3.0_@popperjs+core@2.11.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-popper/lib/esm/utils.js
var El = function(e) {
	return e.reduce(function(e, t) {
		var n = t[0];
		return e[n] = t[1], e;
	}, {});
}, Dl = typeof window < "u" && window.document && window.document.createElement ? I.useLayoutEffect : I.useEffect;
// node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/modifiers/applyStyles.js
function Ol(e) {
	var t = e.state;
	Object.keys(t.elements).forEach(function(e) {
		var n = t.styles[e] || {}, r = t.attributes[e] || {}, i = t.elements[e];
		o(i) && s(i) && (Object.assign(i.style, n), Object.keys(r).forEach(function(e) {
			var t = r[e];
			t === !1 ? i.removeAttribute(e) : i.setAttribute(e, t === !0 ? "" : t);
		}));
	});
}
function kl(e) {
	var t = e.state, n = {
		popper: {
			position: t.options.strategy,
			left: "0",
			top: "0",
			margin: "0"
		},
		arrow: { position: "absolute" },
		reference: {}
	};
	return Object.assign(t.elements.popper.style, n.popper), t.styles = n, t.elements.arrow && Object.assign(t.elements.arrow.style, n.arrow), function() {
		Object.keys(t.elements).forEach(function(e) {
			var r = t.elements[e], i = t.attributes[e] || {}, a = Object.keys(t.styles.hasOwnProperty(e) ? t.styles[e] : n[e]).reduce(function(e, t) {
				return e[t] = "", e;
			}, {});
			o(r) && s(r) && (Object.assign(r.style, a), Object.keys(i).forEach(function(e) {
				r.removeAttribute(e);
			}));
		});
	};
}
var Al = /*#__PURE__*/ k({ defaultModifiers: [
	a,
	De,
	Te,
	{
		name: "applyStyles",
		enabled: !0,
		phase: "write",
		fn: Ol,
		effect: kl,
		requires: ["computeStyles"]
	},
	ee,
	x,
	we,
	S,
	Ee
] }), jl = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	var n = typeof Element < "u", r = typeof Map == "function", i = typeof Set == "function", a = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
	function o(e, t) {
		if (e === t) return !0;
		if (e && t && typeof e == "object" && typeof t == "object") {
			if (e.constructor !== t.constructor) return !1;
			var s, c, l;
			if (Array.isArray(e)) {
				if (s = e.length, s != t.length) return !1;
				for (c = s; c-- !== 0;) if (!o(e[c], t[c])) return !1;
				return !0;
			}
			var u;
			if (r && e instanceof Map && t instanceof Map) {
				if (e.size !== t.size) return !1;
				for (u = e.entries(); !(c = u.next()).done;) if (!t.has(c.value[0])) return !1;
				for (u = e.entries(); !(c = u.next()).done;) if (!o(c.value[1], t.get(c.value[0]))) return !1;
				return !0;
			}
			if (i && e instanceof Set && t instanceof Set) {
				if (e.size !== t.size) return !1;
				for (u = e.entries(); !(c = u.next()).done;) if (!t.has(c.value[0])) return !1;
				return !0;
			}
			if (a && ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) {
				if (s = e.length, s != t.length) return !1;
				for (c = s; c-- !== 0;) if (e[c] !== t[c]) return !1;
				return !0;
			}
			if (e.constructor === RegExp) return e.source === t.source && e.flags === t.flags;
			if (e.valueOf !== Object.prototype.valueOf && typeof e.valueOf == "function" && typeof t.valueOf == "function") return e.valueOf() === t.valueOf();
			if (e.toString !== Object.prototype.toString && typeof e.toString == "function" && typeof t.toString == "function") return e.toString() === t.toString();
			if (l = Object.keys(e), s = l.length, s !== Object.keys(t).length) return !1;
			for (c = s; c-- !== 0;) if (!Object.prototype.hasOwnProperty.call(t, l[c])) return !1;
			if (n && e instanceof Element) return !1;
			for (c = s; c-- !== 0;) if ((l[c] !== "_owner" && l[c] !== "__v" && l[c] !== "__o" || !e.$$typeof) && !o(e[l[c]], t[l[c]])) return !1;
			return !0;
		}
		return e !== e && t !== t;
	}
	t.exports = function(e, t) {
		try {
			return o(e, t);
		} catch (e) {
			if ((e.message || "").match(/stack|recursion/i)) return console.warn("react-fast-compare cannot handle circular refs"), !1;
			throw e;
		}
	};
})))()), Ml = [], Nl = function(e, t, n) {
	n === void 0 && (n = {});
	var r = I.useRef(null), i = {
		onFirstUpdate: n.onFirstUpdate,
		placement: n.placement || "bottom",
		strategy: n.strategy || "absolute",
		modifiers: n.modifiers || Ml
	}, a = I.useState({
		styles: {
			popper: {
				position: i.strategy,
				left: "0",
				top: "0"
			},
			arrow: { position: "absolute" }
		},
		attributes: {}
	}), o = a[0], s = a[1], c = I.useMemo(function() {
		return {
			name: "updateState",
			enabled: !0,
			phase: "write",
			fn: function(e) {
				var t = e.state, n = Object.keys(t.elements);
				Me.flushSync(function() {
					s({
						styles: El(n.map(function(e) {
							return [e, t.styles[e] || {}];
						})),
						attributes: El(n.map(function(e) {
							return [e, t.attributes[e]];
						}))
					});
				});
			},
			requires: ["computeStyles"]
		};
	}, []), l = I.useMemo(function() {
		var e = {
			onFirstUpdate: i.onFirstUpdate,
			placement: i.placement,
			strategy: i.strategy,
			modifiers: [].concat(i.modifiers, [c, {
				name: "applyStyles",
				enabled: !1
			}])
		};
		return (0, jl.default)(r.current, e) ? r.current || e : (r.current = e, e);
	}, [
		i.onFirstUpdate,
		i.placement,
		i.strategy,
		i.modifiers,
		c
	]), u = I.useRef();
	return Dl(function() {
		u.current && u.current.setOptions(l);
	}, [l]), Dl(function() {
		if (e != null && t != null) {
			var r = (n.createPopper || Al)(e, t, l);
			return u.current = r, function() {
				r.destroy(), u.current = null;
			};
		}
	}, [
		e,
		t,
		n.createPopper
	]), {
		state: u.current ? u.current.state : null,
		styles: o.styles,
		attributes: o.attributes,
		update: u.current ? u.current.update : null,
		forceUpdate: u.current ? u.current.forceUpdate : null
	};
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/PopperElement.js
function Pl({ children: e, target: t, strategy: n, placement: r, modifiers: i }) {
	let [a, o] = (0, I.useState)(null), { styles: s, attributes: c } = Nl(t, a, {
		modifiers: i,
		strategy: n,
		placement: r
	});
	return t ? /*#__PURE__*/ I.createElement("div", {
		ref: o,
		style: {
			...s.popper,
			zIndex: 2e3
		},
		...c.popper
	}, e) : null;
}
Pl.defaultProps = { target: void 0 }, Pl.propTypes = {
	children: z.default.node,
	target: z.default.shape({ current: z.default.shape({}) }),
	strategy: z.default.oneOf(["absolute", "fixed"]),
	placement: z.default.oneOf([
		"auto",
		"auto-start",
		"auto-end",
		"top",
		"top-start",
		"top-end",
		"bottom",
		"bottom-start",
		"bottom-end",
		"right",
		"right-start",
		"right-end",
		"left",
		"left-start",
		"left-end"
	]),
	modifiers: z.default.arrayOf(z.default.shape({}))
}, Pl.defaultProps = {
	children: void 0,
	strategy: "absolute",
	placement: "bottom-start",
	modifiers: [{
		name: "flip",
		enabled: !0
	}, {
		name: "preventOverflow",
		options: { tether: !1 }
	}]
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/ModalPopup.js
var Fl = {
	right: [-2, 10],
	left: [-2, 10]
};
function Il({ children: e, onClose: t, isOpen: n, positionRef: r, isBlocking: i, withPortal: a, placement: o, hasArrow: s, ...c }) {
	let l = a ? cl : I.Fragment, u = Fl[o] || [0, 10], d = [{
		name: "eventListeners",
		options: { scroll: !1 }
	}, {
		name: "offset",
		options: { offset: () => u }
	}], f = (e) => {
		e.type !== "touchstart" && t();
	};
	return /*#__PURE__*/ I.createElement(ha, {
		onClose: t,
		isOpen: n,
		isBlocking: i
	}, /*#__PURE__*/ I.createElement(l, null, /*#__PURE__*/ I.createElement(Pl, {
		modifiers: s ? d : null,
		target: r,
		placement: o,
		...c
	}, /*#__PURE__*/ I.createElement(sl, {
		scrollLock: !1,
		enabled: n,
		onEscapeKey: t,
		onClickOutside: f
	}, n && /*#__PURE__*/ I.createElement("div", { className: "pgn__modal-popup__tooltip" }, e, s && /*#__PURE__*/ I.createElement("div", {
		id: "arrow",
		"data-testid": "modal-popup-arrow",
		className: `pgn__modal-popup__arrow pgn__modal-popup__arrow-${o}`,
		"data-popper-arrow": ""
	}))))));
}
Il.propTypes = {
	children: z.default.node.isRequired,
	onClose: z.default.func.isRequired,
	isOpen: z.default.bool.isRequired,
	isBlocking: z.default.bool,
	withPortal: z.default.bool,
	positionRef: z.default.oneOfType([z.default.func, z.default.shape({ current: z.default.shape({}) })]),
	placement: Pl.propTypes.placement,
	hasArrow: z.default.bool
}, Il.defaultProps = {
	isBlocking: !1,
	withPortal: !1,
	placement: "bottom-start",
	positionRef: null,
	hasArrow: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Modal/StandardModal.js
var Ll = "Close";
function Rl({ children: e, footerNode: t, beforeBodyNode: n, afterBodyNode: r, ...i }) {
	return /*#__PURE__*/ I.createElement(Sl, { ...i }, /*#__PURE__*/ I.createElement(Sl.Header, null, /*#__PURE__*/ I.createElement(Sl.Title, null, i.title)), n, /*#__PURE__*/ I.createElement(Sl.Body, null, e), r, t && /*#__PURE__*/ I.createElement(Sl.Footer, null, t));
}
Rl.propTypes = {
	children: z.default.node.isRequired,
	title: z.default.string.isRequired,
	onClose: z.default.func.isRequired,
	isOpen: z.default.bool,
	hasCloseButton: z.default.bool,
	size: z.default.oneOf([
		"sm",
		"md",
		"lg",
		"xl",
		"fullscreen"
	]),
	variant: z.default.oneOf([
		"default",
		"warning",
		"danger",
		"success",
		"dark"
	]),
	closeLabel: z.default.string,
	className: z.default.string,
	isFullscreenScroll: z.default.bool,
	footerNode: z.default.node,
	beforeBodyNode: z.default.node,
	afterBodyNode: z.default.node
}, Rl.defaultProps = {
	isOpen: !1,
	hasCloseButton: !0,
	size: "md",
	variant: "default",
	closeLabel: Ll,
	className: void 0,
	isFullscreenScroll: !1,
	footerNode: null,
	beforeBodyNode: null,
	afterBodyNode: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Nav/index.js
function zl(e) {
	return /*#__PURE__*/ I.createElement(Vn, { ...e });
}
function Bl(e) {
	return /*#__PURE__*/ I.createElement(Fn, { ...e });
}
function Vl(e) {
	return /*#__PURE__*/ I.createElement(Rn, { ...e });
}
zl.propTypes = {
	cardHeaderBsPrefix: z.default.string,
	defaultActiveKey: z.default.oneOfType([z.default.string, z.default.number]),
	activeKey: z.default.oneOfType([z.default.string, z.default.number]),
	as: z.default.elementType,
	fill: z.default.bool,
	justify: z.default.bool,
	navbar: z.default.bool,
	onKeyDown: z.default.func,
	onSelect: z.default.func,
	role: z.default.string,
	variant: z.default.oneOf(["tabs", "pills"]),
	bsPrefix: z.default.string
}, Bl.propTypes = {
	role: z.default.string,
	as: z.default.elementType,
	bsPrefix: z.default.string
}, Vl.propTypes = {
	onSelect: z.default.string,
	active: z.default.bool,
	as: z.default.elementType,
	disabled: z.default.bool,
	eventKey: z.default.oneOfType([z.default.string, z.default.number]),
	href: z.default.string,
	role: z.default.string,
	bsPrefix: z.default.string
}, z.default.string.isRequired, z.default.node.isRequired, z.default.bool, z.default.bool, z.default.string, z.default.oneOf(["dark"]), z.default.func, z.default.bool, z.default.string, z.default.string, zl.defaultProps = { ...Vn.defaultProps }, { ...Un.defaultProps }, Bl.defaultProps = { ...Fn.defaultProps }, Vl.defaultProps = { ...Rn.defaultProps }, zl.Item = Bl, zl.Link = Vl;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/ProgressBar/utils.js
var Hl = (e, t = "ltr", n = !0, r = "pgn__annotation") => {
	if (!e.current || !e.current.style) return !1;
	let { children: i } = e.current, a = 0;
	for (let e = 0; e < i.length; e++) {
		let t = i[e].getBoundingClientRect();
		i[e].className.includes(r) ? a += t.width / 2 : a += n ? 0 : t.width;
	}
	return e.current.style[t === "rtl" ? "marginRight" : "marginLeft"] = `${-a}px`, !0;
}, Ul = (e, t) => t === "rtl" ? { right: `${e}%` } : { left: `${e}%` }, Wl = "pgn__annotation", Gl = 50, Kl = "warning", ql = "dark", Jl = [
	"dark",
	"warning",
	"success",
	"error"
];
function Yl(e) {
	return /*#__PURE__*/ I.createElement(Zn, { ...e });
}
function Xl({ now: e, label: t, variant: n, threshold: r, thresholdLabel: i, thresholdVariant: a, progressHint: o, thresholdHint: s, ...c }) {
	let l = I.useRef(), u = I.useRef(), d = (r || 0) - (e || 0), f = e < Gl, p = r < Gl, m = Jl.includes(n) ? n : Kl, h = Jl.includes(a) ? a : ql, g = window.getComputedStyle(document.body).getPropertyValue("direction"), _ = (0, I.useCallback)(() => {
		Hl(l, g, f, Wl), Hl(u, g, p, Wl);
	}, [
		g,
		f,
		p
	]);
	(0, I.useEffect)(() => {
		_();
		let e = new ResizeObserver(() => {
			_();
		}), t = l.current;
		return e.observe(t), () => t && e.unobserve(t);
	}, [_]);
	let v = (e) => /*#__PURE__*/ I.createElement("span", {
		className: "pgn__progress-hint",
		"data-testid": "progress-hint"
	}, e);
	return /*#__PURE__*/ I.createElement("div", { className: "pgn__progress-annotated" }, !!t && /*#__PURE__*/ I.createElement("div", {
		className: "pgn__progress-info",
		style: Ul(e, g),
		ref: l
	}, !f && v(o), /*#__PURE__*/ I.createElement(dr, { variant: m }, t), f && v(o)), /*#__PURE__*/ I.createElement(Zn, null, /*#__PURE__*/ I.createElement(Zn, {
		...c,
		now: e,
		className: (0, R.default)(`pgn__progress-bar--${m}`, d > 0 ? "pgn__progress-tick--white" : "pgn__progress-tick--black"),
		srOnly: !0
	}), !!r && /*#__PURE__*/ I.createElement(Zn, {
		now: d,
		className: `pgn__progress-bar--${h}`,
		srOnly: !0
	})), !!r && !!i && /*#__PURE__*/ I.createElement("div", {
		className: "pgn__progress-info",
		style: Ul(r, g),
		ref: u
	}, !p && v(s), /*#__PURE__*/ I.createElement(dr, {
		arrowPlacement: "top",
		variant: h
	}, i), p && v(s)));
}
Xl.propTypes = {
	now: z.default.number,
	label: z.default.node,
	variant: z.default.oneOf(Jl),
	className: z.default.string,
	threshold: z.default.number,
	thresholdLabel: z.default.node,
	thresholdVariant: z.default.oneOf(Jl),
	progressHint: z.default.node,
	thresholdHint: z.default.node
}, Xl.defaultProps = {
	now: void 0,
	label: void 0,
	variant: Kl,
	className: void 0,
	threshold: void 0,
	thresholdLabel: void 0,
	thresholdVariant: ql,
	progressHint: void 0,
	thresholdHint: void 0
}, Yl.Annotated = Xl;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Sticky/index.js
var Zl = ["top", "bottom"], Ql = /*#__PURE__*/ I.forwardRef(({ position: e, children: t, offset: n, className: r, ...i }, a) => {
	let [o, s] = (0, I.useState)(!1), c = I.useRef(), l = a || c;
	return (0, I.useLayoutEffect)(() => {
		if (l.current) {
			let t = l.current, n = window.getComputedStyle(t)[e || "top"], r = 1 + (parseInt(n, 10) || 0), i = new IntersectionObserver(([e]) => s(e.intersectionRatio < 1), {
				threshold: [1],
				rootMargin: e === "bottom" ? `0px 0px -${r}px 0px` : `-${r}px 0px 0px 0px`
			});
			return i.observe(t), () => {
				i.unobserve(t);
			};
		}
	}, [e, l]), /*#__PURE__*/ I.createElement("div", {
		className: (0, R.default)("pgn__sticky", `pgn__sticky-${e || "top"}`, n ? `pgn__sticky-offset--${n}` : "", { "pgn__sticky-shadow": o }, r),
		ref: l,
		...i
	}, t);
});
Ql.propTypes = {
	children: z.default.node.isRequired,
	position: z.default.oneOf(Zl),
	offset: z.default.oneOfType([z.default.number, z.default.string]),
	className: z.default.string
}, Ql.defaultProps = {
	position: "top",
	offset: void 0,
	className: void 0
};
// node_modules/.pnpm/file-selector@2.1.2/node_modules/file-selector/dist/es2015/file.js
var $l = /* @__PURE__ */ new Map([
	["1km", "application/vnd.1000minds.decision-model+xml"],
	["3dml", "text/vnd.in3d.3dml"],
	["3ds", "image/x-3ds"],
	["3g2", "video/3gpp2"],
	["3gp", "video/3gp"],
	["3gpp", "video/3gpp"],
	["3mf", "model/3mf"],
	["7z", "application/x-7z-compressed"],
	["7zip", "application/x-7z-compressed"],
	["123", "application/vnd.lotus-1-2-3"],
	["aab", "application/x-authorware-bin"],
	["aac", "audio/x-acc"],
	["aam", "application/x-authorware-map"],
	["aas", "application/x-authorware-seg"],
	["abw", "application/x-abiword"],
	["ac", "application/vnd.nokia.n-gage.ac+xml"],
	["ac3", "audio/ac3"],
	["acc", "application/vnd.americandynamics.acc"],
	["ace", "application/x-ace-compressed"],
	["acu", "application/vnd.acucobol"],
	["acutc", "application/vnd.acucorp"],
	["adp", "audio/adpcm"],
	["aep", "application/vnd.audiograph"],
	["afm", "application/x-font-type1"],
	["afp", "application/vnd.ibm.modcap"],
	["ahead", "application/vnd.ahead.space"],
	["ai", "application/pdf"],
	["aif", "audio/x-aiff"],
	["aifc", "audio/x-aiff"],
	["aiff", "audio/x-aiff"],
	["air", "application/vnd.adobe.air-application-installer-package+zip"],
	["ait", "application/vnd.dvb.ait"],
	["ami", "application/vnd.amiga.ami"],
	["amr", "audio/amr"],
	["apk", "application/vnd.android.package-archive"],
	["apng", "image/apng"],
	["appcache", "text/cache-manifest"],
	["application", "application/x-ms-application"],
	["apr", "application/vnd.lotus-approach"],
	["arc", "application/x-freearc"],
	["arj", "application/x-arj"],
	["asc", "application/pgp-signature"],
	["asf", "video/x-ms-asf"],
	["asm", "text/x-asm"],
	["aso", "application/vnd.accpac.simply.aso"],
	["asx", "video/x-ms-asf"],
	["atc", "application/vnd.acucorp"],
	["atom", "application/atom+xml"],
	["atomcat", "application/atomcat+xml"],
	["atomdeleted", "application/atomdeleted+xml"],
	["atomsvc", "application/atomsvc+xml"],
	["atx", "application/vnd.antix.game-component"],
	["au", "audio/x-au"],
	["avi", "video/x-msvideo"],
	["avif", "image/avif"],
	["aw", "application/applixware"],
	["azf", "application/vnd.airzip.filesecure.azf"],
	["azs", "application/vnd.airzip.filesecure.azs"],
	["azv", "image/vnd.airzip.accelerator.azv"],
	["azw", "application/vnd.amazon.ebook"],
	["b16", "image/vnd.pco.b16"],
	["bat", "application/x-msdownload"],
	["bcpio", "application/x-bcpio"],
	["bdf", "application/x-font-bdf"],
	["bdm", "application/vnd.syncml.dm+wbxml"],
	["bdoc", "application/x-bdoc"],
	["bed", "application/vnd.realvnc.bed"],
	["bh2", "application/vnd.fujitsu.oasysprs"],
	["bin", "application/octet-stream"],
	["blb", "application/x-blorb"],
	["blorb", "application/x-blorb"],
	["bmi", "application/vnd.bmi"],
	["bmml", "application/vnd.balsamiq.bmml+xml"],
	["bmp", "image/bmp"],
	["book", "application/vnd.framemaker"],
	["box", "application/vnd.previewsystems.box"],
	["boz", "application/x-bzip2"],
	["bpk", "application/octet-stream"],
	["bpmn", "application/octet-stream"],
	["bsp", "model/vnd.valve.source.compiled-map"],
	["btif", "image/prs.btif"],
	["buffer", "application/octet-stream"],
	["bz", "application/x-bzip"],
	["bz2", "application/x-bzip2"],
	["c", "text/x-c"],
	["c4d", "application/vnd.clonk.c4group"],
	["c4f", "application/vnd.clonk.c4group"],
	["c4g", "application/vnd.clonk.c4group"],
	["c4p", "application/vnd.clonk.c4group"],
	["c4u", "application/vnd.clonk.c4group"],
	["c11amc", "application/vnd.cluetrust.cartomobile-config"],
	["c11amz", "application/vnd.cluetrust.cartomobile-config-pkg"],
	["cab", "application/vnd.ms-cab-compressed"],
	["caf", "audio/x-caf"],
	["cap", "application/vnd.tcpdump.pcap"],
	["car", "application/vnd.curl.car"],
	["cat", "application/vnd.ms-pki.seccat"],
	["cb7", "application/x-cbr"],
	["cba", "application/x-cbr"],
	["cbr", "application/x-cbr"],
	["cbt", "application/x-cbr"],
	["cbz", "application/x-cbr"],
	["cc", "text/x-c"],
	["cco", "application/x-cocoa"],
	["cct", "application/x-director"],
	["ccxml", "application/ccxml+xml"],
	["cdbcmsg", "application/vnd.contact.cmsg"],
	["cda", "application/x-cdf"],
	["cdf", "application/x-netcdf"],
	["cdfx", "application/cdfx+xml"],
	["cdkey", "application/vnd.mediastation.cdkey"],
	["cdmia", "application/cdmi-capability"],
	["cdmic", "application/cdmi-container"],
	["cdmid", "application/cdmi-domain"],
	["cdmio", "application/cdmi-object"],
	["cdmiq", "application/cdmi-queue"],
	["cdr", "application/cdr"],
	["cdx", "chemical/x-cdx"],
	["cdxml", "application/vnd.chemdraw+xml"],
	["cdy", "application/vnd.cinderella"],
	["cer", "application/pkix-cert"],
	["cfs", "application/x-cfs-compressed"],
	["cgm", "image/cgm"],
	["chat", "application/x-chat"],
	["chm", "application/vnd.ms-htmlhelp"],
	["chrt", "application/vnd.kde.kchart"],
	["cif", "chemical/x-cif"],
	["cii", "application/vnd.anser-web-certificate-issue-initiation"],
	["cil", "application/vnd.ms-artgalry"],
	["cjs", "application/node"],
	["cla", "application/vnd.claymore"],
	["class", "application/octet-stream"],
	["clkk", "application/vnd.crick.clicker.keyboard"],
	["clkp", "application/vnd.crick.clicker.palette"],
	["clkt", "application/vnd.crick.clicker.template"],
	["clkw", "application/vnd.crick.clicker.wordbank"],
	["clkx", "application/vnd.crick.clicker"],
	["clp", "application/x-msclip"],
	["cmc", "application/vnd.cosmocaller"],
	["cmdf", "chemical/x-cmdf"],
	["cml", "chemical/x-cml"],
	["cmp", "application/vnd.yellowriver-custom-menu"],
	["cmx", "image/x-cmx"],
	["cod", "application/vnd.rim.cod"],
	["coffee", "text/coffeescript"],
	["com", "application/x-msdownload"],
	["conf", "text/plain"],
	["cpio", "application/x-cpio"],
	["cpp", "text/x-c"],
	["cpt", "application/mac-compactpro"],
	["crd", "application/x-mscardfile"],
	["crl", "application/pkix-crl"],
	["crt", "application/x-x509-ca-cert"],
	["crx", "application/x-chrome-extension"],
	["cryptonote", "application/vnd.rig.cryptonote"],
	["csh", "application/x-csh"],
	["csl", "application/vnd.citationstyles.style+xml"],
	["csml", "chemical/x-csml"],
	["csp", "application/vnd.commonspace"],
	["csr", "application/octet-stream"],
	["css", "text/css"],
	["cst", "application/x-director"],
	["csv", "text/csv"],
	["cu", "application/cu-seeme"],
	["curl", "text/vnd.curl"],
	["cww", "application/prs.cww"],
	["cxt", "application/x-director"],
	["cxx", "text/x-c"],
	["dae", "model/vnd.collada+xml"],
	["daf", "application/vnd.mobius.daf"],
	["dart", "application/vnd.dart"],
	["dataless", "application/vnd.fdsn.seed"],
	["davmount", "application/davmount+xml"],
	["dbf", "application/vnd.dbf"],
	["dbk", "application/docbook+xml"],
	["dcr", "application/x-director"],
	["dcurl", "text/vnd.curl.dcurl"],
	["dd2", "application/vnd.oma.dd2+xml"],
	["ddd", "application/vnd.fujixerox.ddd"],
	["ddf", "application/vnd.syncml.dmddf+xml"],
	["dds", "image/vnd.ms-dds"],
	["deb", "application/x-debian-package"],
	["def", "text/plain"],
	["deploy", "application/octet-stream"],
	["der", "application/x-x509-ca-cert"],
	["dfac", "application/vnd.dreamfactory"],
	["dgc", "application/x-dgc-compressed"],
	["dic", "text/x-c"],
	["dir", "application/x-director"],
	["dis", "application/vnd.mobius.dis"],
	["disposition-notification", "message/disposition-notification"],
	["dist", "application/octet-stream"],
	["distz", "application/octet-stream"],
	["djv", "image/vnd.djvu"],
	["djvu", "image/vnd.djvu"],
	["dll", "application/octet-stream"],
	["dmg", "application/x-apple-diskimage"],
	["dmn", "application/octet-stream"],
	["dmp", "application/vnd.tcpdump.pcap"],
	["dms", "application/octet-stream"],
	["dna", "application/vnd.dna"],
	["doc", "application/msword"],
	["docm", "application/vnd.ms-word.template.macroEnabled.12"],
	["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
	["dot", "application/msword"],
	["dotm", "application/vnd.ms-word.template.macroEnabled.12"],
	["dotx", "application/vnd.openxmlformats-officedocument.wordprocessingml.template"],
	["dp", "application/vnd.osgi.dp"],
	["dpg", "application/vnd.dpgraph"],
	["dra", "audio/vnd.dra"],
	["drle", "image/dicom-rle"],
	["dsc", "text/prs.lines.tag"],
	["dssc", "application/dssc+der"],
	["dtb", "application/x-dtbook+xml"],
	["dtd", "application/xml-dtd"],
	["dts", "audio/vnd.dts"],
	["dtshd", "audio/vnd.dts.hd"],
	["dump", "application/octet-stream"],
	["dvb", "video/vnd.dvb.file"],
	["dvi", "application/x-dvi"],
	["dwd", "application/atsc-dwd+xml"],
	["dwf", "model/vnd.dwf"],
	["dwg", "image/vnd.dwg"],
	["dxf", "image/vnd.dxf"],
	["dxp", "application/vnd.spotfire.dxp"],
	["dxr", "application/x-director"],
	["ear", "application/java-archive"],
	["ecelp4800", "audio/vnd.nuera.ecelp4800"],
	["ecelp7470", "audio/vnd.nuera.ecelp7470"],
	["ecelp9600", "audio/vnd.nuera.ecelp9600"],
	["ecma", "application/ecmascript"],
	["edm", "application/vnd.novadigm.edm"],
	["edx", "application/vnd.novadigm.edx"],
	["efif", "application/vnd.picsel"],
	["ei6", "application/vnd.pg.osasli"],
	["elc", "application/octet-stream"],
	["emf", "image/emf"],
	["eml", "message/rfc822"],
	["emma", "application/emma+xml"],
	["emotionml", "application/emotionml+xml"],
	["emz", "application/x-msmetafile"],
	["eol", "audio/vnd.digital-winds"],
	["eot", "application/vnd.ms-fontobject"],
	["eps", "application/postscript"],
	["epub", "application/epub+zip"],
	["es", "application/ecmascript"],
	["es3", "application/vnd.eszigno3+xml"],
	["esa", "application/vnd.osgi.subsystem"],
	["esf", "application/vnd.epson.esf"],
	["et3", "application/vnd.eszigno3+xml"],
	["etx", "text/x-setext"],
	["eva", "application/x-eva"],
	["evy", "application/x-envoy"],
	["exe", "application/octet-stream"],
	["exi", "application/exi"],
	["exp", "application/express"],
	["exr", "image/aces"],
	["ext", "application/vnd.novadigm.ext"],
	["ez", "application/andrew-inset"],
	["ez2", "application/vnd.ezpix-album"],
	["ez3", "application/vnd.ezpix-package"],
	["f", "text/x-fortran"],
	["f4v", "video/mp4"],
	["f77", "text/x-fortran"],
	["f90", "text/x-fortran"],
	["fbs", "image/vnd.fastbidsheet"],
	["fcdt", "application/vnd.adobe.formscentral.fcdt"],
	["fcs", "application/vnd.isac.fcs"],
	["fdf", "application/vnd.fdf"],
	["fdt", "application/fdt+xml"],
	["fe_launch", "application/vnd.denovo.fcselayout-link"],
	["fg5", "application/vnd.fujitsu.oasysgp"],
	["fgd", "application/x-director"],
	["fh", "image/x-freehand"],
	["fh4", "image/x-freehand"],
	["fh5", "image/x-freehand"],
	["fh7", "image/x-freehand"],
	["fhc", "image/x-freehand"],
	["fig", "application/x-xfig"],
	["fits", "image/fits"],
	["flac", "audio/x-flac"],
	["fli", "video/x-fli"],
	["flo", "application/vnd.micrografx.flo"],
	["flv", "video/x-flv"],
	["flw", "application/vnd.kde.kivio"],
	["flx", "text/vnd.fmi.flexstor"],
	["fly", "text/vnd.fly"],
	["fm", "application/vnd.framemaker"],
	["fnc", "application/vnd.frogans.fnc"],
	["fo", "application/vnd.software602.filler.form+xml"],
	["for", "text/x-fortran"],
	["fpx", "image/vnd.fpx"],
	["frame", "application/vnd.framemaker"],
	["fsc", "application/vnd.fsc.weblaunch"],
	["fst", "image/vnd.fst"],
	["ftc", "application/vnd.fluxtime.clip"],
	["fti", "application/vnd.anser-web-funds-transfer-initiation"],
	["fvt", "video/vnd.fvt"],
	["fxp", "application/vnd.adobe.fxp"],
	["fxpl", "application/vnd.adobe.fxp"],
	["fzs", "application/vnd.fuzzysheet"],
	["g2w", "application/vnd.geoplan"],
	["g3", "image/g3fax"],
	["g3w", "application/vnd.geospace"],
	["gac", "application/vnd.groove-account"],
	["gam", "application/x-tads"],
	["gbr", "application/rpki-ghostbusters"],
	["gca", "application/x-gca-compressed"],
	["gdl", "model/vnd.gdl"],
	["gdoc", "application/vnd.google-apps.document"],
	["geo", "application/vnd.dynageo"],
	["geojson", "application/geo+json"],
	["gex", "application/vnd.geometry-explorer"],
	["ggb", "application/vnd.geogebra.file"],
	["ggt", "application/vnd.geogebra.tool"],
	["ghf", "application/vnd.groove-help"],
	["gif", "image/gif"],
	["gim", "application/vnd.groove-identity-message"],
	["glb", "model/gltf-binary"],
	["gltf", "model/gltf+json"],
	["gml", "application/gml+xml"],
	["gmx", "application/vnd.gmx"],
	["gnumeric", "application/x-gnumeric"],
	["gpg", "application/gpg-keys"],
	["gph", "application/vnd.flographit"],
	["gpx", "application/gpx+xml"],
	["gqf", "application/vnd.grafeq"],
	["gqs", "application/vnd.grafeq"],
	["gram", "application/srgs"],
	["gramps", "application/x-gramps-xml"],
	["gre", "application/vnd.geometry-explorer"],
	["grv", "application/vnd.groove-injector"],
	["grxml", "application/srgs+xml"],
	["gsf", "application/x-font-ghostscript"],
	["gsheet", "application/vnd.google-apps.spreadsheet"],
	["gslides", "application/vnd.google-apps.presentation"],
	["gtar", "application/x-gtar"],
	["gtm", "application/vnd.groove-tool-message"],
	["gtw", "model/vnd.gtw"],
	["gv", "text/vnd.graphviz"],
	["gxf", "application/gxf"],
	["gxt", "application/vnd.geonext"],
	["gz", "application/gzip"],
	["gzip", "application/gzip"],
	["h", "text/x-c"],
	["h261", "video/h261"],
	["h263", "video/h263"],
	["h264", "video/h264"],
	["hal", "application/vnd.hal+xml"],
	["hbci", "application/vnd.hbci"],
	["hbs", "text/x-handlebars-template"],
	["hdd", "application/x-virtualbox-hdd"],
	["hdf", "application/x-hdf"],
	["heic", "image/heic"],
	["heics", "image/heic-sequence"],
	["heif", "image/heif"],
	["heifs", "image/heif-sequence"],
	["hej2", "image/hej2k"],
	["held", "application/atsc-held+xml"],
	["hh", "text/x-c"],
	["hjson", "application/hjson"],
	["hlp", "application/winhlp"],
	["hpgl", "application/vnd.hp-hpgl"],
	["hpid", "application/vnd.hp-hpid"],
	["hps", "application/vnd.hp-hps"],
	["hqx", "application/mac-binhex40"],
	["hsj2", "image/hsj2"],
	["htc", "text/x-component"],
	["htke", "application/vnd.kenameaapp"],
	["htm", "text/html"],
	["html", "text/html"],
	["hvd", "application/vnd.yamaha.hv-dic"],
	["hvp", "application/vnd.yamaha.hv-voice"],
	["hvs", "application/vnd.yamaha.hv-script"],
	["i2g", "application/vnd.intergeo"],
	["icc", "application/vnd.iccprofile"],
	["ice", "x-conference/x-cooltalk"],
	["icm", "application/vnd.iccprofile"],
	["ico", "image/x-icon"],
	["ics", "text/calendar"],
	["ief", "image/ief"],
	["ifb", "text/calendar"],
	["ifm", "application/vnd.shana.informed.formdata"],
	["iges", "model/iges"],
	["igl", "application/vnd.igloader"],
	["igm", "application/vnd.insors.igm"],
	["igs", "model/iges"],
	["igx", "application/vnd.micrografx.igx"],
	["iif", "application/vnd.shana.informed.interchange"],
	["img", "application/octet-stream"],
	["imp", "application/vnd.accpac.simply.imp"],
	["ims", "application/vnd.ms-ims"],
	["in", "text/plain"],
	["ini", "text/plain"],
	["ink", "application/inkml+xml"],
	["inkml", "application/inkml+xml"],
	["install", "application/x-install-instructions"],
	["iota", "application/vnd.astraea-software.iota"],
	["ipfix", "application/ipfix"],
	["ipk", "application/vnd.shana.informed.package"],
	["irm", "application/vnd.ibm.rights-management"],
	["irp", "application/vnd.irepository.package+xml"],
	["iso", "application/x-iso9660-image"],
	["itp", "application/vnd.shana.informed.formtemplate"],
	["its", "application/its+xml"],
	["ivp", "application/vnd.immervision-ivp"],
	["ivu", "application/vnd.immervision-ivu"],
	["jad", "text/vnd.sun.j2me.app-descriptor"],
	["jade", "text/jade"],
	["jam", "application/vnd.jam"],
	["jar", "application/java-archive"],
	["jardiff", "application/x-java-archive-diff"],
	["java", "text/x-java-source"],
	["jhc", "image/jphc"],
	["jisp", "application/vnd.jisp"],
	["jls", "image/jls"],
	["jlt", "application/vnd.hp-jlyt"],
	["jng", "image/x-jng"],
	["jnlp", "application/x-java-jnlp-file"],
	["joda", "application/vnd.joost.joda-archive"],
	["jp2", "image/jp2"],
	["jpe", "image/jpeg"],
	["jpeg", "image/jpeg"],
	["jpf", "image/jpx"],
	["jpg", "image/jpeg"],
	["jpg2", "image/jp2"],
	["jpgm", "video/jpm"],
	["jpgv", "video/jpeg"],
	["jph", "image/jph"],
	["jpm", "video/jpm"],
	["jpx", "image/jpx"],
	["js", "application/javascript"],
	["json", "application/json"],
	["json5", "application/json5"],
	["jsonld", "application/ld+json"],
	["jsonl", "application/jsonl"],
	["jsonml", "application/jsonml+json"],
	["jsx", "text/jsx"],
	["jxr", "image/jxr"],
	["jxra", "image/jxra"],
	["jxrs", "image/jxrs"],
	["jxs", "image/jxs"],
	["jxsc", "image/jxsc"],
	["jxsi", "image/jxsi"],
	["jxss", "image/jxss"],
	["kar", "audio/midi"],
	["karbon", "application/vnd.kde.karbon"],
	["kdb", "application/octet-stream"],
	["kdbx", "application/x-keepass2"],
	["key", "application/x-iwork-keynote-sffkey"],
	["kfo", "application/vnd.kde.kformula"],
	["kia", "application/vnd.kidspiration"],
	["kml", "application/vnd.google-earth.kml+xml"],
	["kmz", "application/vnd.google-earth.kmz"],
	["kne", "application/vnd.kinar"],
	["knp", "application/vnd.kinar"],
	["kon", "application/vnd.kde.kontour"],
	["kpr", "application/vnd.kde.kpresenter"],
	["kpt", "application/vnd.kde.kpresenter"],
	["kpxx", "application/vnd.ds-keypoint"],
	["ksp", "application/vnd.kde.kspread"],
	["ktr", "application/vnd.kahootz"],
	["ktx", "image/ktx"],
	["ktx2", "image/ktx2"],
	["ktz", "application/vnd.kahootz"],
	["kwd", "application/vnd.kde.kword"],
	["kwt", "application/vnd.kde.kword"],
	["lasxml", "application/vnd.las.las+xml"],
	["latex", "application/x-latex"],
	["lbd", "application/vnd.llamagraphics.life-balance.desktop"],
	["lbe", "application/vnd.llamagraphics.life-balance.exchange+xml"],
	["les", "application/vnd.hhe.lesson-player"],
	["less", "text/less"],
	["lgr", "application/lgr+xml"],
	["lha", "application/octet-stream"],
	["link66", "application/vnd.route66.link66+xml"],
	["list", "text/plain"],
	["list3820", "application/vnd.ibm.modcap"],
	["listafp", "application/vnd.ibm.modcap"],
	["litcoffee", "text/coffeescript"],
	["lnk", "application/x-ms-shortcut"],
	["log", "text/plain"],
	["lostxml", "application/lost+xml"],
	["lrf", "application/octet-stream"],
	["lrm", "application/vnd.ms-lrm"],
	["ltf", "application/vnd.frogans.ltf"],
	["lua", "text/x-lua"],
	["luac", "application/x-lua-bytecode"],
	["lvp", "audio/vnd.lucent.voice"],
	["lwp", "application/vnd.lotus-wordpro"],
	["lzh", "application/octet-stream"],
	["m1v", "video/mpeg"],
	["m2a", "audio/mpeg"],
	["m2v", "video/mpeg"],
	["m3a", "audio/mpeg"],
	["m3u", "text/plain"],
	["m3u8", "application/vnd.apple.mpegurl"],
	["m4a", "audio/x-m4a"],
	["m4p", "application/mp4"],
	["m4s", "video/iso.segment"],
	["m4u", "application/vnd.mpegurl"],
	["m4v", "video/x-m4v"],
	["m13", "application/x-msmediaview"],
	["m14", "application/x-msmediaview"],
	["m21", "application/mp21"],
	["ma", "application/mathematica"],
	["mads", "application/mads+xml"],
	["maei", "application/mmt-aei+xml"],
	["mag", "application/vnd.ecowin.chart"],
	["maker", "application/vnd.framemaker"],
	["man", "text/troff"],
	["manifest", "text/cache-manifest"],
	["map", "application/json"],
	["mar", "application/octet-stream"],
	["markdown", "text/markdown"],
	["mathml", "application/mathml+xml"],
	["mb", "application/mathematica"],
	["mbk", "application/vnd.mobius.mbk"],
	["mbox", "application/mbox"],
	["mc1", "application/vnd.medcalcdata"],
	["mcd", "application/vnd.mcd"],
	["mcurl", "text/vnd.curl.mcurl"],
	["md", "text/markdown"],
	["mdb", "application/x-msaccess"],
	["mdi", "image/vnd.ms-modi"],
	["mdx", "text/mdx"],
	["me", "text/troff"],
	["mesh", "model/mesh"],
	["meta4", "application/metalink4+xml"],
	["metalink", "application/metalink+xml"],
	["mets", "application/mets+xml"],
	["mfm", "application/vnd.mfmp"],
	["mft", "application/rpki-manifest"],
	["mgp", "application/vnd.osgeo.mapguide.package"],
	["mgz", "application/vnd.proteus.magazine"],
	["mid", "audio/midi"],
	["midi", "audio/midi"],
	["mie", "application/x-mie"],
	["mif", "application/vnd.mif"],
	["mime", "message/rfc822"],
	["mj2", "video/mj2"],
	["mjp2", "video/mj2"],
	["mjs", "application/javascript"],
	["mk3d", "video/x-matroska"],
	["mka", "audio/x-matroska"],
	["mkd", "text/x-markdown"],
	["mks", "video/x-matroska"],
	["mkv", "video/x-matroska"],
	["mlp", "application/vnd.dolby.mlp"],
	["mmd", "application/vnd.chipnuts.karaoke-mmd"],
	["mmf", "application/vnd.smaf"],
	["mml", "text/mathml"],
	["mmr", "image/vnd.fujixerox.edmics-mmr"],
	["mng", "video/x-mng"],
	["mny", "application/x-msmoney"],
	["mobi", "application/x-mobipocket-ebook"],
	["mods", "application/mods+xml"],
	["mov", "video/quicktime"],
	["movie", "video/x-sgi-movie"],
	["mp2", "audio/mpeg"],
	["mp2a", "audio/mpeg"],
	["mp3", "audio/mpeg"],
	["mp4", "video/mp4"],
	["mp4a", "audio/mp4"],
	["mp4s", "application/mp4"],
	["mp4v", "video/mp4"],
	["mp21", "application/mp21"],
	["mpc", "application/vnd.mophun.certificate"],
	["mpd", "application/dash+xml"],
	["mpe", "video/mpeg"],
	["mpeg", "video/mpeg"],
	["mpg", "video/mpeg"],
	["mpg4", "video/mp4"],
	["mpga", "audio/mpeg"],
	["mpkg", "application/vnd.apple.installer+xml"],
	["mpm", "application/vnd.blueice.multipass"],
	["mpn", "application/vnd.mophun.application"],
	["mpp", "application/vnd.ms-project"],
	["mpt", "application/vnd.ms-project"],
	["mpy", "application/vnd.ibm.minipay"],
	["mqy", "application/vnd.mobius.mqy"],
	["mrc", "application/marc"],
	["mrcx", "application/marcxml+xml"],
	["ms", "text/troff"],
	["mscml", "application/mediaservercontrol+xml"],
	["mseed", "application/vnd.fdsn.mseed"],
	["mseq", "application/vnd.mseq"],
	["msf", "application/vnd.epson.msf"],
	["msg", "application/vnd.ms-outlook"],
	["msh", "model/mesh"],
	["msi", "application/x-msdownload"],
	["msl", "application/vnd.mobius.msl"],
	["msm", "application/octet-stream"],
	["msp", "application/octet-stream"],
	["msty", "application/vnd.muvee.style"],
	["mtl", "model/mtl"],
	["mts", "model/vnd.mts"],
	["mus", "application/vnd.musician"],
	["musd", "application/mmt-usd+xml"],
	["musicxml", "application/vnd.recordare.musicxml+xml"],
	["mvb", "application/x-msmediaview"],
	["mvt", "application/vnd.mapbox-vector-tile"],
	["mwf", "application/vnd.mfer"],
	["mxf", "application/mxf"],
	["mxl", "application/vnd.recordare.musicxml"],
	["mxmf", "audio/mobile-xmf"],
	["mxml", "application/xv+xml"],
	["mxs", "application/vnd.triscape.mxs"],
	["mxu", "video/vnd.mpegurl"],
	["n-gage", "application/vnd.nokia.n-gage.symbian.install"],
	["n3", "text/n3"],
	["nb", "application/mathematica"],
	["nbp", "application/vnd.wolfram.player"],
	["nc", "application/x-netcdf"],
	["ncx", "application/x-dtbncx+xml"],
	["nfo", "text/x-nfo"],
	["ngdat", "application/vnd.nokia.n-gage.data"],
	["nitf", "application/vnd.nitf"],
	["nlu", "application/vnd.neurolanguage.nlu"],
	["nml", "application/vnd.enliven"],
	["nnd", "application/vnd.noblenet-directory"],
	["nns", "application/vnd.noblenet-sealer"],
	["nnw", "application/vnd.noblenet-web"],
	["npx", "image/vnd.net-fpx"],
	["nq", "application/n-quads"],
	["nsc", "application/x-conference"],
	["nsf", "application/vnd.lotus-notes"],
	["nt", "application/n-triples"],
	["ntf", "application/vnd.nitf"],
	["numbers", "application/x-iwork-numbers-sffnumbers"],
	["nzb", "application/x-nzb"],
	["oa2", "application/vnd.fujitsu.oasys2"],
	["oa3", "application/vnd.fujitsu.oasys3"],
	["oas", "application/vnd.fujitsu.oasys"],
	["obd", "application/x-msbinder"],
	["obgx", "application/vnd.openblox.game+xml"],
	["obj", "model/obj"],
	["oda", "application/oda"],
	["odb", "application/vnd.oasis.opendocument.database"],
	["odc", "application/vnd.oasis.opendocument.chart"],
	["odf", "application/vnd.oasis.opendocument.formula"],
	["odft", "application/vnd.oasis.opendocument.formula-template"],
	["odg", "application/vnd.oasis.opendocument.graphics"],
	["odi", "application/vnd.oasis.opendocument.image"],
	["odm", "application/vnd.oasis.opendocument.text-master"],
	["odp", "application/vnd.oasis.opendocument.presentation"],
	["ods", "application/vnd.oasis.opendocument.spreadsheet"],
	["odt", "application/vnd.oasis.opendocument.text"],
	["oga", "audio/ogg"],
	["ogex", "model/vnd.opengex"],
	["ogg", "audio/ogg"],
	["ogv", "video/ogg"],
	["ogx", "application/ogg"],
	["omdoc", "application/omdoc+xml"],
	["onepkg", "application/onenote"],
	["onetmp", "application/onenote"],
	["onetoc", "application/onenote"],
	["onetoc2", "application/onenote"],
	["opf", "application/oebps-package+xml"],
	["opml", "text/x-opml"],
	["oprc", "application/vnd.palm"],
	["opus", "audio/ogg"],
	["org", "text/x-org"],
	["osf", "application/vnd.yamaha.openscoreformat"],
	["osfpvg", "application/vnd.yamaha.openscoreformat.osfpvg+xml"],
	["osm", "application/vnd.openstreetmap.data+xml"],
	["otc", "application/vnd.oasis.opendocument.chart-template"],
	["otf", "font/otf"],
	["otg", "application/vnd.oasis.opendocument.graphics-template"],
	["oth", "application/vnd.oasis.opendocument.text-web"],
	["oti", "application/vnd.oasis.opendocument.image-template"],
	["otp", "application/vnd.oasis.opendocument.presentation-template"],
	["ots", "application/vnd.oasis.opendocument.spreadsheet-template"],
	["ott", "application/vnd.oasis.opendocument.text-template"],
	["ova", "application/x-virtualbox-ova"],
	["ovf", "application/x-virtualbox-ovf"],
	["owl", "application/rdf+xml"],
	["oxps", "application/oxps"],
	["oxt", "application/vnd.openofficeorg.extension"],
	["p", "text/x-pascal"],
	["p7a", "application/x-pkcs7-signature"],
	["p7b", "application/x-pkcs7-certificates"],
	["p7c", "application/pkcs7-mime"],
	["p7m", "application/pkcs7-mime"],
	["p7r", "application/x-pkcs7-certreqresp"],
	["p7s", "application/pkcs7-signature"],
	["p8", "application/pkcs8"],
	["p10", "application/x-pkcs10"],
	["p12", "application/x-pkcs12"],
	["pac", "application/x-ns-proxy-autoconfig"],
	["pages", "application/x-iwork-pages-sffpages"],
	["pas", "text/x-pascal"],
	["paw", "application/vnd.pawaafile"],
	["pbd", "application/vnd.powerbuilder6"],
	["pbm", "image/x-portable-bitmap"],
	["pcap", "application/vnd.tcpdump.pcap"],
	["pcf", "application/x-font-pcf"],
	["pcl", "application/vnd.hp-pcl"],
	["pclxl", "application/vnd.hp-pclxl"],
	["pct", "image/x-pict"],
	["pcurl", "application/vnd.curl.pcurl"],
	["pcx", "image/x-pcx"],
	["pdb", "application/x-pilot"],
	["pde", "text/x-processing"],
	["pdf", "application/pdf"],
	["pem", "application/x-x509-user-cert"],
	["pfa", "application/x-font-type1"],
	["pfb", "application/x-font-type1"],
	["pfm", "application/x-font-type1"],
	["pfr", "application/font-tdpfr"],
	["pfx", "application/x-pkcs12"],
	["pgm", "image/x-portable-graymap"],
	["pgn", "application/x-chess-pgn"],
	["pgp", "application/pgp"],
	["php", "application/x-httpd-php"],
	["php3", "application/x-httpd-php"],
	["php4", "application/x-httpd-php"],
	["phps", "application/x-httpd-php-source"],
	["phtml", "application/x-httpd-php"],
	["pic", "image/x-pict"],
	["pkg", "application/octet-stream"],
	["pki", "application/pkixcmp"],
	["pkipath", "application/pkix-pkipath"],
	["pkpass", "application/vnd.apple.pkpass"],
	["pl", "application/x-perl"],
	["plb", "application/vnd.3gpp.pic-bw-large"],
	["plc", "application/vnd.mobius.plc"],
	["plf", "application/vnd.pocketlearn"],
	["pls", "application/pls+xml"],
	["pm", "application/x-perl"],
	["pml", "application/vnd.ctc-posml"],
	["png", "image/png"],
	["pnm", "image/x-portable-anymap"],
	["portpkg", "application/vnd.macports.portpkg"],
	["pot", "application/vnd.ms-powerpoint"],
	["potm", "application/vnd.ms-powerpoint.presentation.macroEnabled.12"],
	["potx", "application/vnd.openxmlformats-officedocument.presentationml.template"],
	["ppa", "application/vnd.ms-powerpoint"],
	["ppam", "application/vnd.ms-powerpoint.addin.macroEnabled.12"],
	["ppd", "application/vnd.cups-ppd"],
	["ppm", "image/x-portable-pixmap"],
	["pps", "application/vnd.ms-powerpoint"],
	["ppsm", "application/vnd.ms-powerpoint.slideshow.macroEnabled.12"],
	["ppsx", "application/vnd.openxmlformats-officedocument.presentationml.slideshow"],
	["ppt", "application/powerpoint"],
	["pptm", "application/vnd.ms-powerpoint.presentation.macroEnabled.12"],
	["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
	["pqa", "application/vnd.palm"],
	["prc", "application/x-pilot"],
	["pre", "application/vnd.lotus-freelance"],
	["prf", "application/pics-rules"],
	["provx", "application/provenance+xml"],
	["ps", "application/postscript"],
	["psb", "application/vnd.3gpp.pic-bw-small"],
	["psd", "application/x-photoshop"],
	["psf", "application/x-font-linux-psf"],
	["pskcxml", "application/pskc+xml"],
	["pti", "image/prs.pti"],
	["ptid", "application/vnd.pvi.ptid1"],
	["pub", "application/x-mspublisher"],
	["pvb", "application/vnd.3gpp.pic-bw-var"],
	["pwn", "application/vnd.3m.post-it-notes"],
	["pya", "audio/vnd.ms-playready.media.pya"],
	["pyv", "video/vnd.ms-playready.media.pyv"],
	["qam", "application/vnd.epson.quickanime"],
	["qbo", "application/vnd.intu.qbo"],
	["qfx", "application/vnd.intu.qfx"],
	["qps", "application/vnd.publishare-delta-tree"],
	["qt", "video/quicktime"],
	["qwd", "application/vnd.quark.quarkxpress"],
	["qwt", "application/vnd.quark.quarkxpress"],
	["qxb", "application/vnd.quark.quarkxpress"],
	["qxd", "application/vnd.quark.quarkxpress"],
	["qxl", "application/vnd.quark.quarkxpress"],
	["qxt", "application/vnd.quark.quarkxpress"],
	["ra", "audio/x-realaudio"],
	["ram", "audio/x-pn-realaudio"],
	["raml", "application/raml+yaml"],
	["rapd", "application/route-apd+xml"],
	["rar", "application/x-rar"],
	["ras", "image/x-cmu-raster"],
	["rcprofile", "application/vnd.ipunplugged.rcprofile"],
	["rdf", "application/rdf+xml"],
	["rdz", "application/vnd.data-vision.rdz"],
	["relo", "application/p2p-overlay+xml"],
	["rep", "application/vnd.businessobjects"],
	["res", "application/x-dtbresource+xml"],
	["rgb", "image/x-rgb"],
	["rif", "application/reginfo+xml"],
	["rip", "audio/vnd.rip"],
	["ris", "application/x-research-info-systems"],
	["rl", "application/resource-lists+xml"],
	["rlc", "image/vnd.fujixerox.edmics-rlc"],
	["rld", "application/resource-lists-diff+xml"],
	["rm", "audio/x-pn-realaudio"],
	["rmi", "audio/midi"],
	["rmp", "audio/x-pn-realaudio-plugin"],
	["rms", "application/vnd.jcp.javame.midlet-rms"],
	["rmvb", "application/vnd.rn-realmedia-vbr"],
	["rnc", "application/relax-ng-compact-syntax"],
	["rng", "application/xml"],
	["roa", "application/rpki-roa"],
	["roff", "text/troff"],
	["rp9", "application/vnd.cloanto.rp9"],
	["rpm", "audio/x-pn-realaudio-plugin"],
	["rpss", "application/vnd.nokia.radio-presets"],
	["rpst", "application/vnd.nokia.radio-preset"],
	["rq", "application/sparql-query"],
	["rs", "application/rls-services+xml"],
	["rsa", "application/x-pkcs7"],
	["rsat", "application/atsc-rsat+xml"],
	["rsd", "application/rsd+xml"],
	["rsheet", "application/urc-ressheet+xml"],
	["rss", "application/rss+xml"],
	["rtf", "text/rtf"],
	["rtx", "text/richtext"],
	["run", "application/x-makeself"],
	["rusd", "application/route-usd+xml"],
	["rv", "video/vnd.rn-realvideo"],
	["s", "text/x-asm"],
	["s3m", "audio/s3m"],
	["saf", "application/vnd.yamaha.smaf-audio"],
	["sass", "text/x-sass"],
	["sbml", "application/sbml+xml"],
	["sc", "application/vnd.ibm.secure-container"],
	["scd", "application/x-msschedule"],
	["scm", "application/vnd.lotus-screencam"],
	["scq", "application/scvp-cv-request"],
	["scs", "application/scvp-cv-response"],
	["scss", "text/x-scss"],
	["scurl", "text/vnd.curl.scurl"],
	["sda", "application/vnd.stardivision.draw"],
	["sdc", "application/vnd.stardivision.calc"],
	["sdd", "application/vnd.stardivision.impress"],
	["sdkd", "application/vnd.solent.sdkm+xml"],
	["sdkm", "application/vnd.solent.sdkm+xml"],
	["sdp", "application/sdp"],
	["sdw", "application/vnd.stardivision.writer"],
	["sea", "application/octet-stream"],
	["see", "application/vnd.seemail"],
	["seed", "application/vnd.fdsn.seed"],
	["sema", "application/vnd.sema"],
	["semd", "application/vnd.semd"],
	["semf", "application/vnd.semf"],
	["senmlx", "application/senml+xml"],
	["sensmlx", "application/sensml+xml"],
	["ser", "application/java-serialized-object"],
	["setpay", "application/set-payment-initiation"],
	["setreg", "application/set-registration-initiation"],
	["sfd-hdstx", "application/vnd.hydrostatix.sof-data"],
	["sfs", "application/vnd.spotfire.sfs"],
	["sfv", "text/x-sfv"],
	["sgi", "image/sgi"],
	["sgl", "application/vnd.stardivision.writer-global"],
	["sgm", "text/sgml"],
	["sgml", "text/sgml"],
	["sh", "application/x-sh"],
	["shar", "application/x-shar"],
	["shex", "text/shex"],
	["shf", "application/shf+xml"],
	["shtml", "text/html"],
	["sid", "image/x-mrsid-image"],
	["sieve", "application/sieve"],
	["sig", "application/pgp-signature"],
	["sil", "audio/silk"],
	["silo", "model/mesh"],
	["sis", "application/vnd.symbian.install"],
	["sisx", "application/vnd.symbian.install"],
	["sit", "application/x-stuffit"],
	["sitx", "application/x-stuffitx"],
	["siv", "application/sieve"],
	["skd", "application/vnd.koan"],
	["skm", "application/vnd.koan"],
	["skp", "application/vnd.koan"],
	["skt", "application/vnd.koan"],
	["sldm", "application/vnd.ms-powerpoint.slide.macroenabled.12"],
	["sldx", "application/vnd.openxmlformats-officedocument.presentationml.slide"],
	["slim", "text/slim"],
	["slm", "text/slim"],
	["sls", "application/route-s-tsid+xml"],
	["slt", "application/vnd.epson.salt"],
	["sm", "application/vnd.stepmania.stepchart"],
	["smf", "application/vnd.stardivision.math"],
	["smi", "application/smil"],
	["smil", "application/smil"],
	["smv", "video/x-smv"],
	["smzip", "application/vnd.stepmania.package"],
	["snd", "audio/basic"],
	["snf", "application/x-font-snf"],
	["so", "application/octet-stream"],
	["spc", "application/x-pkcs7-certificates"],
	["spdx", "text/spdx"],
	["spf", "application/vnd.yamaha.smaf-phrase"],
	["spl", "application/x-futuresplash"],
	["spot", "text/vnd.in3d.spot"],
	["spp", "application/scvp-vp-response"],
	["spq", "application/scvp-vp-request"],
	["spx", "audio/ogg"],
	["sql", "application/x-sql"],
	["src", "application/x-wais-source"],
	["srt", "application/x-subrip"],
	["sru", "application/sru+xml"],
	["srx", "application/sparql-results+xml"],
	["ssdl", "application/ssdl+xml"],
	["sse", "application/vnd.kodak-descriptor"],
	["ssf", "application/vnd.epson.ssf"],
	["ssml", "application/ssml+xml"],
	["sst", "application/octet-stream"],
	["st", "application/vnd.sailingtracker.track"],
	["stc", "application/vnd.sun.xml.calc.template"],
	["std", "application/vnd.sun.xml.draw.template"],
	["stf", "application/vnd.wt.stf"],
	["sti", "application/vnd.sun.xml.impress.template"],
	["stk", "application/hyperstudio"],
	["stl", "model/stl"],
	["stpx", "model/step+xml"],
	["stpxz", "model/step-xml+zip"],
	["stpz", "model/step+zip"],
	["str", "application/vnd.pg.format"],
	["stw", "application/vnd.sun.xml.writer.template"],
	["styl", "text/stylus"],
	["stylus", "text/stylus"],
	["sub", "text/vnd.dvb.subtitle"],
	["sus", "application/vnd.sus-calendar"],
	["susp", "application/vnd.sus-calendar"],
	["sv4cpio", "application/x-sv4cpio"],
	["sv4crc", "application/x-sv4crc"],
	["svc", "application/vnd.dvb.service"],
	["svd", "application/vnd.svd"],
	["svg", "image/svg+xml"],
	["svgz", "image/svg+xml"],
	["swa", "application/x-director"],
	["swf", "application/x-shockwave-flash"],
	["swi", "application/vnd.aristanetworks.swi"],
	["swidtag", "application/swid+xml"],
	["sxc", "application/vnd.sun.xml.calc"],
	["sxd", "application/vnd.sun.xml.draw"],
	["sxg", "application/vnd.sun.xml.writer.global"],
	["sxi", "application/vnd.sun.xml.impress"],
	["sxm", "application/vnd.sun.xml.math"],
	["sxw", "application/vnd.sun.xml.writer"],
	["t", "text/troff"],
	["t3", "application/x-t3vm-image"],
	["t38", "image/t38"],
	["taglet", "application/vnd.mynfc"],
	["tao", "application/vnd.tao.intent-module-archive"],
	["tap", "image/vnd.tencent.tap"],
	["tar", "application/x-tar"],
	["tcap", "application/vnd.3gpp2.tcap"],
	["tcl", "application/x-tcl"],
	["td", "application/urc-targetdesc+xml"],
	["teacher", "application/vnd.smart.teacher"],
	["tei", "application/tei+xml"],
	["teicorpus", "application/tei+xml"],
	["tex", "application/x-tex"],
	["texi", "application/x-texinfo"],
	["texinfo", "application/x-texinfo"],
	["text", "text/plain"],
	["tfi", "application/thraud+xml"],
	["tfm", "application/x-tex-tfm"],
	["tfx", "image/tiff-fx"],
	["tga", "image/x-tga"],
	["tgz", "application/x-tar"],
	["thmx", "application/vnd.ms-officetheme"],
	["tif", "image/tiff"],
	["tiff", "image/tiff"],
	["tk", "application/x-tcl"],
	["tmo", "application/vnd.tmobile-livetv"],
	["toml", "application/toml"],
	["torrent", "application/x-bittorrent"],
	["tpl", "application/vnd.groove-tool-template"],
	["tpt", "application/vnd.trid.tpt"],
	["tr", "text/troff"],
	["tra", "application/vnd.trueapp"],
	["trig", "application/trig"],
	["trm", "application/x-msterminal"],
	["ts", "video/mp2t"],
	["tsd", "application/timestamped-data"],
	["tsv", "text/tab-separated-values"],
	["ttc", "font/collection"],
	["ttf", "font/ttf"],
	["ttl", "text/turtle"],
	["ttml", "application/ttml+xml"],
	["twd", "application/vnd.simtech-mindmapper"],
	["twds", "application/vnd.simtech-mindmapper"],
	["txd", "application/vnd.genomatix.tuxedo"],
	["txf", "application/vnd.mobius.txf"],
	["txt", "text/plain"],
	["u8dsn", "message/global-delivery-status"],
	["u8hdr", "message/global-headers"],
	["u8mdn", "message/global-disposition-notification"],
	["u8msg", "message/global"],
	["u32", "application/x-authorware-bin"],
	["ubj", "application/ubjson"],
	["udeb", "application/x-debian-package"],
	["ufd", "application/vnd.ufdl"],
	["ufdl", "application/vnd.ufdl"],
	["ulx", "application/x-glulx"],
	["umj", "application/vnd.umajin"],
	["unityweb", "application/vnd.unity"],
	["uoml", "application/vnd.uoml+xml"],
	["uri", "text/uri-list"],
	["uris", "text/uri-list"],
	["urls", "text/uri-list"],
	["usdz", "model/vnd.usdz+zip"],
	["ustar", "application/x-ustar"],
	["utz", "application/vnd.uiq.theme"],
	["uu", "text/x-uuencode"],
	["uva", "audio/vnd.dece.audio"],
	["uvd", "application/vnd.dece.data"],
	["uvf", "application/vnd.dece.data"],
	["uvg", "image/vnd.dece.graphic"],
	["uvh", "video/vnd.dece.hd"],
	["uvi", "image/vnd.dece.graphic"],
	["uvm", "video/vnd.dece.mobile"],
	["uvp", "video/vnd.dece.pd"],
	["uvs", "video/vnd.dece.sd"],
	["uvt", "application/vnd.dece.ttml+xml"],
	["uvu", "video/vnd.uvvu.mp4"],
	["uvv", "video/vnd.dece.video"],
	["uvva", "audio/vnd.dece.audio"],
	["uvvd", "application/vnd.dece.data"],
	["uvvf", "application/vnd.dece.data"],
	["uvvg", "image/vnd.dece.graphic"],
	["uvvh", "video/vnd.dece.hd"],
	["uvvi", "image/vnd.dece.graphic"],
	["uvvm", "video/vnd.dece.mobile"],
	["uvvp", "video/vnd.dece.pd"],
	["uvvs", "video/vnd.dece.sd"],
	["uvvt", "application/vnd.dece.ttml+xml"],
	["uvvu", "video/vnd.uvvu.mp4"],
	["uvvv", "video/vnd.dece.video"],
	["uvvx", "application/vnd.dece.unspecified"],
	["uvvz", "application/vnd.dece.zip"],
	["uvx", "application/vnd.dece.unspecified"],
	["uvz", "application/vnd.dece.zip"],
	["vbox", "application/x-virtualbox-vbox"],
	["vbox-extpack", "application/x-virtualbox-vbox-extpack"],
	["vcard", "text/vcard"],
	["vcd", "application/x-cdlink"],
	["vcf", "text/x-vcard"],
	["vcg", "application/vnd.groove-vcard"],
	["vcs", "text/x-vcalendar"],
	["vcx", "application/vnd.vcx"],
	["vdi", "application/x-virtualbox-vdi"],
	["vds", "model/vnd.sap.vds"],
	["vhd", "application/x-virtualbox-vhd"],
	["vis", "application/vnd.visionary"],
	["viv", "video/vnd.vivo"],
	["vlc", "application/videolan"],
	["vmdk", "application/x-virtualbox-vmdk"],
	["vob", "video/x-ms-vob"],
	["vor", "application/vnd.stardivision.writer"],
	["vox", "application/x-authorware-bin"],
	["vrml", "model/vrml"],
	["vsd", "application/vnd.visio"],
	["vsf", "application/vnd.vsf"],
	["vss", "application/vnd.visio"],
	["vst", "application/vnd.visio"],
	["vsw", "application/vnd.visio"],
	["vtf", "image/vnd.valve.source.texture"],
	["vtt", "text/vtt"],
	["vtu", "model/vnd.vtu"],
	["vxml", "application/voicexml+xml"],
	["w3d", "application/x-director"],
	["wad", "application/x-doom"],
	["wadl", "application/vnd.sun.wadl+xml"],
	["war", "application/java-archive"],
	["wasm", "application/wasm"],
	["wav", "audio/x-wav"],
	["wax", "audio/x-ms-wax"],
	["wbmp", "image/vnd.wap.wbmp"],
	["wbs", "application/vnd.criticaltools.wbs+xml"],
	["wbxml", "application/wbxml"],
	["wcm", "application/vnd.ms-works"],
	["wdb", "application/vnd.ms-works"],
	["wdp", "image/vnd.ms-photo"],
	["weba", "audio/webm"],
	["webapp", "application/x-web-app-manifest+json"],
	["webm", "video/webm"],
	["webmanifest", "application/manifest+json"],
	["webp", "image/webp"],
	["wg", "application/vnd.pmi.widget"],
	["wgt", "application/widget"],
	["wks", "application/vnd.ms-works"],
	["wm", "video/x-ms-wm"],
	["wma", "audio/x-ms-wma"],
	["wmd", "application/x-ms-wmd"],
	["wmf", "image/wmf"],
	["wml", "text/vnd.wap.wml"],
	["wmlc", "application/wmlc"],
	["wmls", "text/vnd.wap.wmlscript"],
	["wmlsc", "application/vnd.wap.wmlscriptc"],
	["wmv", "video/x-ms-wmv"],
	["wmx", "video/x-ms-wmx"],
	["wmz", "application/x-msmetafile"],
	["woff", "font/woff"],
	["woff2", "font/woff2"],
	["word", "application/msword"],
	["wpd", "application/vnd.wordperfect"],
	["wpl", "application/vnd.ms-wpl"],
	["wps", "application/vnd.ms-works"],
	["wqd", "application/vnd.wqd"],
	["wri", "application/x-mswrite"],
	["wrl", "model/vrml"],
	["wsc", "message/vnd.wfa.wsc"],
	["wsdl", "application/wsdl+xml"],
	["wspolicy", "application/wspolicy+xml"],
	["wtb", "application/vnd.webturbo"],
	["wvx", "video/x-ms-wvx"],
	["x3d", "model/x3d+xml"],
	["x3db", "model/x3d+fastinfoset"],
	["x3dbz", "model/x3d+binary"],
	["x3dv", "model/x3d-vrml"],
	["x3dvz", "model/x3d+vrml"],
	["x3dz", "model/x3d+xml"],
	["x32", "application/x-authorware-bin"],
	["x_b", "model/vnd.parasolid.transmit.binary"],
	["x_t", "model/vnd.parasolid.transmit.text"],
	["xaml", "application/xaml+xml"],
	["xap", "application/x-silverlight-app"],
	["xar", "application/vnd.xara"],
	["xav", "application/xcap-att+xml"],
	["xbap", "application/x-ms-xbap"],
	["xbd", "application/vnd.fujixerox.docuworks.binder"],
	["xbm", "image/x-xbitmap"],
	["xca", "application/xcap-caps+xml"],
	["xcs", "application/calendar+xml"],
	["xdf", "application/xcap-diff+xml"],
	["xdm", "application/vnd.syncml.dm+xml"],
	["xdp", "application/vnd.adobe.xdp+xml"],
	["xdssc", "application/dssc+xml"],
	["xdw", "application/vnd.fujixerox.docuworks"],
	["xel", "application/xcap-el+xml"],
	["xenc", "application/xenc+xml"],
	["xer", "application/patch-ops-error+xml"],
	["xfdf", "application/vnd.adobe.xfdf"],
	["xfdl", "application/vnd.xfdl"],
	["xht", "application/xhtml+xml"],
	["xhtml", "application/xhtml+xml"],
	["xhvml", "application/xv+xml"],
	["xif", "image/vnd.xiff"],
	["xl", "application/excel"],
	["xla", "application/vnd.ms-excel"],
	["xlam", "application/vnd.ms-excel.addin.macroEnabled.12"],
	["xlc", "application/vnd.ms-excel"],
	["xlf", "application/xliff+xml"],
	["xlm", "application/vnd.ms-excel"],
	["xls", "application/vnd.ms-excel"],
	["xlsb", "application/vnd.ms-excel.sheet.binary.macroEnabled.12"],
	["xlsm", "application/vnd.ms-excel.sheet.macroEnabled.12"],
	["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
	["xlt", "application/vnd.ms-excel"],
	["xltm", "application/vnd.ms-excel.template.macroEnabled.12"],
	["xltx", "application/vnd.openxmlformats-officedocument.spreadsheetml.template"],
	["xlw", "application/vnd.ms-excel"],
	["xm", "audio/xm"],
	["xml", "application/xml"],
	["xns", "application/xcap-ns+xml"],
	["xo", "application/vnd.olpc-sugar"],
	["xop", "application/xop+xml"],
	["xpi", "application/x-xpinstall"],
	["xpl", "application/xproc+xml"],
	["xpm", "image/x-xpixmap"],
	["xpr", "application/vnd.is-xpr"],
	["xps", "application/vnd.ms-xpsdocument"],
	["xpw", "application/vnd.intercon.formnet"],
	["xpx", "application/vnd.intercon.formnet"],
	["xsd", "application/xml"],
	["xsl", "application/xml"],
	["xslt", "application/xslt+xml"],
	["xsm", "application/vnd.syncml+xml"],
	["xspf", "application/xspf+xml"],
	["xul", "application/vnd.mozilla.xul+xml"],
	["xvm", "application/xv+xml"],
	["xvml", "application/xv+xml"],
	["xwd", "image/x-xwindowdump"],
	["xyz", "chemical/x-xyz"],
	["xz", "application/x-xz"],
	["yaml", "text/yaml"],
	["yang", "application/yang"],
	["yin", "application/yin+xml"],
	["yml", "text/yaml"],
	["ymp", "text/x-suse-ymp"],
	["z", "application/x-compress"],
	["z1", "application/x-zmachine"],
	["z2", "application/x-zmachine"],
	["z3", "application/x-zmachine"],
	["z4", "application/x-zmachine"],
	["z5", "application/x-zmachine"],
	["z6", "application/x-zmachine"],
	["z7", "application/x-zmachine"],
	["z8", "application/x-zmachine"],
	["zaz", "application/vnd.zzazz.deck+xml"],
	["zip", "application/zip"],
	["zir", "application/vnd.zul"],
	["zirz", "application/vnd.zul"],
	["zmm", "application/vnd.handheld-entertainment+xml"],
	["zsh", "text/x-scriptzsh"]
]);
function eu(e, t, n) {
	let r = tu(e), { webkitRelativePath: i } = e, a = typeof t == "string" ? t : typeof i == "string" && i.length > 0 ? i : `./${e.name}`;
	return typeof r.path != "string" && nu(r, "path", a), n !== void 0 && Object.defineProperty(r, "handle", {
		value: n,
		writable: !1,
		configurable: !1,
		enumerable: !0
	}), nu(r, "relativePath", a), r;
}
function tu(e) {
	let { name: t } = e;
	if (t && t.lastIndexOf(".") !== -1 && !e.type) {
		let n = t.split(".").pop().toLowerCase(), r = $l.get(n);
		r && Object.defineProperty(e, "type", {
			value: r,
			writable: !1,
			configurable: !1,
			enumerable: !0
		});
	}
	return e;
}
function nu(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !1,
		configurable: !1,
		enumerable: !0
	});
}
// node_modules/.pnpm/file-selector@2.1.2/node_modules/file-selector/dist/es2015/file-selector.js
var ru = [".DS_Store", "Thumbs.db"];
function iu(e) {
	return F(this, void 0, void 0, function* () {
		return su(e) && au(e.dataTransfer) ? uu(e.dataTransfer, e.type) : ou(e) ? cu(e) : Array.isArray(e) && e.every((e) => "getFile" in e && typeof e.getFile == "function") ? lu(e) : [];
	});
}
function au(e) {
	return su(e);
}
function ou(e) {
	return su(e) && su(e.target);
}
function su(e) {
	return typeof e == "object" && !!e;
}
function cu(e) {
	return fu(e.target.files).map((e) => eu(e));
}
function lu(e) {
	return F(this, void 0, void 0, function* () {
		return (yield Promise.all(e.map((e) => e.getFile()))).map((e) => eu(e));
	});
}
function uu(e, t) {
	return F(this, void 0, void 0, function* () {
		if (e.items) {
			let n = fu(e.items).filter((e) => e.kind === "file");
			return t === "drop" ? du(mu(yield Promise.all(n.map(pu)))) : n;
		}
		return du(fu(e.files).map((e) => eu(e)));
	});
}
function du(e) {
	return e.filter((e) => ru.indexOf(e.name) === -1);
}
function fu(e) {
	if (e === null) return [];
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		t.push(r);
	}
	return t;
}
function pu(e) {
	if (typeof e.webkitGetAsEntry != "function") return hu(e);
	let t = e.webkitGetAsEntry();
	return t && t.isDirectory ? _u(t) : hu(e, t);
}
function mu(e) {
	return e.reduce((e, t) => [...e, ...Array.isArray(t) ? mu(t) : [t]], []);
}
function hu(e, t) {
	return F(this, void 0, void 0, function* () {
		if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") {
			let t = yield e.getAsFileSystemHandle();
			if (t === null) throw Error(`${e} is not a File`);
			if (t !== void 0) {
				let e = yield t.getFile();
				return e.handle = t, eu(e);
			}
		}
		let n = e.getAsFile();
		if (!n) throw Error(`${e} is not a File`);
		return eu(n, t?.fullPath ?? void 0);
	});
}
function gu(e) {
	return F(this, void 0, void 0, function* () {
		return e.isDirectory ? _u(e) : vu(e);
	});
}
function _u(e) {
	let t = e.createReader();
	return new Promise((e, n) => {
		let r = [];
		function i() {
			t.readEntries((t) => F(this, void 0, void 0, function* () {
				if (t.length) {
					let e = Promise.all(t.map(gu));
					r.push(e), i();
				} else try {
					e(yield Promise.all(r));
				} catch (e) {
					n(e);
				}
			}), (e) => {
				n(e);
			});
		}
		i();
	});
}
function vu(e) {
	return F(this, void 0, void 0, function* () {
		return new Promise((t, n) => {
			e.file((n) => {
				t(eu(n, e.fullPath));
			}, (e) => {
				n(e);
			});
		});
	});
}
// node_modules/.pnpm/react-dropzone@14.4.1_react@18.3.1/node_modules/react-dropzone/dist/es/utils/index.js
var yu = /* @__PURE__ */ e((/* @__PURE__ */ t(((e) => {
	e.__esModule = !0, e.default = function(e, t) {
		if (e && t) {
			var n = Array.isArray(t) ? t : t.split(",");
			if (n.length === 0) return !0;
			var r = e.name || "", i = (e.type || "").toLowerCase(), a = i.replace(/\/.*$/, "");
			return n.some(function(e) {
				var t = e.trim().toLowerCase();
				return t.charAt(0) === "." ? r.toLowerCase().endsWith(t) : t.endsWith("/*") ? a === t.replace(/\/.*$/, "") : i === t;
			});
		}
		return !0;
	};
})))());
function bu(e) {
	return Cu(e) || Su(e) || ku(e) || xu();
}
function xu() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Su(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Cu(e) {
	if (Array.isArray(e)) return Au(e);
}
function wu(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Tu(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? wu(Object(n), !0).forEach(function(t) {
			Eu(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : wu(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Eu(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Du(e, t) {
	return Mu(e) || ju(e, t) || ku(e, t) || Ou();
}
function Ou() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ku(e, t) {
	if (e) {
		if (typeof e == "string") return Au(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Au(e, t);
	}
}
function Au(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function ju(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r = [], i = !0, a = !1, o, s;
		try {
			for (n = n.call(e); !(i = (o = n.next()).done) && (r.push(o.value), !(t && r.length === t)); i = !0);
		} catch (e) {
			a = !0, s = e;
		} finally {
			try {
				!i && n.return != null && n.return();
			} finally {
				if (a) throw s;
			}
		}
		return r;
	}
}
function Mu(e) {
	if (Array.isArray(e)) return e;
}
var Nu = typeof yu.default == "function" ? yu.default : yu.default.default, Pu = "file-invalid-type", Fu = "file-too-large", Iu = "file-too-small", Lu = "too-many-files", Ru = {
	FileInvalidType: Pu,
	FileTooLarge: Fu,
	FileTooSmall: Iu,
	TooManyFiles: Lu
}, zu = function() {
	var e = (arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "").split(",");
	return {
		code: Pu,
		message: `File type must be ${e.length > 1 ? `one of ${e.join(", ")}` : e[0]}`
	};
}, Bu = function(e) {
	return {
		code: Fu,
		message: `File is larger than ${e} ${e === 1 ? "byte" : "bytes"}`
	};
}, Vu = function(e) {
	return {
		code: Iu,
		message: `File is smaller than ${e} ${e === 1 ? "byte" : "bytes"}`
	};
}, Hu = {
	code: Lu,
	message: "Too many files"
};
function Uu(e) {
	return e.type === "" && typeof e.getAsFile == "function";
}
function Wu(e, t) {
	var n = e.type === "application/x-moz-file" || Nu(e, t) || Uu(e);
	return [n, n ? null : zu(t)];
}
function Gu(e, t, n) {
	if (Ku(e.size)) {
		if (Ku(t) && Ku(n)) {
			if (e.size > n) return [!1, Bu(n)];
			if (e.size < t) return [!1, Vu(t)];
		} else if (Ku(t) && e.size < t) return [!1, Vu(t)];
		else if (Ku(n) && e.size > n) return [!1, Bu(n)];
	}
	return [!0, null];
}
function Ku(e) {
	return e != null;
}
function qu(e) {
	var t = e.files, n = e.accept, r = e.minSize, i = e.maxSize, a = e.multiple, o = e.maxFiles, s = e.validator;
	return !a && t.length > 1 || a && o >= 1 && t.length > o ? !1 : t.every(function(e) {
		var t = Du(Wu(e, n), 1)[0], a = Du(Gu(e, r, i), 1)[0], o = s ? s(e) : null;
		return t && a && !o;
	});
}
function Ju(e) {
	return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : e.cancelBubble !== void 0 && e.cancelBubble;
}
function Yu(e) {
	return e.dataTransfer ? Array.prototype.some.call(e.dataTransfer.types, function(e) {
		return e === "Files" || e === "application/x-moz-file";
	}) : !!e.target && !!e.target.files;
}
function Xu(e) {
	e.preventDefault();
}
function Zu(e) {
	return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function Qu(e) {
	return e.indexOf("Edge/") !== -1;
}
function $u() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : window.navigator.userAgent;
	return Zu(e) || Qu(e);
}
function ed() {
	var e = [...arguments];
	return function(t) {
		var n = [...arguments].slice(1);
		return e.some(function(e) {
			return !Ju(t) && e && e.apply(void 0, [t].concat(n)), Ju(t);
		});
	};
}
function td() {
	return "showOpenFilePicker" in window;
}
function nd(e) {
	return Ku(e) ? [{
		description: "Files",
		accept: Object.entries(e).filter(function(e) {
			var t = Du(e, 2), n = t[0], r = t[1], i = !0;
			return od(n) || (console.warn(`Skipped "${n}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), i = !1), Array.isArray(r) && r.every(sd) || (console.warn(`Skipped "${n}" because an invalid file extension was provided.`), i = !1), i;
		}).reduce(function(e, t) {
			var n = Du(t, 2), r = n[0], i = n[1];
			return Tu(Tu({}, e), {}, Eu({}, r, i));
		}, {})
	}] : e;
}
function rd(e) {
	if (Ku(e)) return Object.entries(e).reduce(function(e, t) {
		var n = Du(t, 2), r = n[0], i = n[1];
		return [].concat(bu(e), [r], bu(i));
	}, []).filter(function(e) {
		return od(e) || sd(e);
	}).join(",");
}
function id(e) {
	return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function ad(e) {
	return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function od(e) {
	return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function sd(e) {
	return /^.*\.[\w]+$/.test(e);
}
// node_modules/.pnpm/react-dropzone@14.4.1_react@18.3.1/node_modules/react-dropzone/dist/es/index.js
var cd = ["children"], ld = ["open"], ud = [
	"refKey",
	"role",
	"onKeyDown",
	"onFocus",
	"onBlur",
	"onClick",
	"onDragEnter",
	"onDragOver",
	"onDragLeave",
	"onDrop"
], dd = [
	"refKey",
	"onChange",
	"onClick"
];
function fd(e) {
	return hd(e) || md(e) || vd(e) || pd();
}
function pd() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function md(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function hd(e) {
	if (Array.isArray(e)) return yd(e);
}
function gd(e, t) {
	return xd(e) || bd(e, t) || vd(e, t) || _d();
}
function _d() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function vd(e, t) {
	if (e) {
		if (typeof e == "string") return yd(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return yd(e, t);
	}
}
function yd(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function bd(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r = [], i = !0, a = !1, o, s;
		try {
			for (n = n.call(e); !(i = (o = n.next()).done) && (r.push(o.value), !(t && r.length === t)); i = !0);
		} catch (e) {
			a = !0, s = e;
		} finally {
			try {
				!i && n.return != null && n.return();
			} finally {
				if (a) throw s;
			}
		}
		return r;
	}
}
function xd(e) {
	if (Array.isArray(e)) return e;
}
function Sd(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function W(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Sd(Object(n), !0).forEach(function(t) {
			Cd(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Sd(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Cd(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function wd(e, t) {
	if (e == null) return {};
	var n = Td(e, t), r, i;
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (i = 0; i < a.length; i++) r = a[i], t.indexOf(r) >= 0 || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
	}
	return n;
}
function Td(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
var Ed = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	var n = e.children, r = kd(wd(e, cd)), i = r.open, a = wd(r, ld);
	return (0, I.useImperativeHandle)(t, function() {
		return { open: i };
	}, [i]), /*#__PURE__*/ I.createElement(I.Fragment, null, n(W(W({}, a), {}, { open: i })));
});
Ed.displayName = "Dropzone";
var Dd = {
	disabled: !1,
	getFilesFromEvent: iu,
	maxSize: Infinity,
	minSize: 0,
	multiple: !0,
	maxFiles: 0,
	preventDropOnDocument: !0,
	noClick: !1,
	noKeyboard: !1,
	noDrag: !1,
	noDragEventsBubbling: !1,
	validator: null,
	useFsAccessApi: !1,
	autoFocus: !1
};
Ed.defaultProps = Dd, Ed.propTypes = {
	children: z.default.func,
	accept: z.default.objectOf(z.default.arrayOf(z.default.string)),
	multiple: z.default.bool,
	preventDropOnDocument: z.default.bool,
	noClick: z.default.bool,
	noKeyboard: z.default.bool,
	noDrag: z.default.bool,
	noDragEventsBubbling: z.default.bool,
	minSize: z.default.number,
	maxSize: z.default.number,
	maxFiles: z.default.number,
	disabled: z.default.bool,
	getFilesFromEvent: z.default.func,
	onFileDialogCancel: z.default.func,
	onFileDialogOpen: z.default.func,
	useFsAccessApi: z.default.bool,
	autoFocus: z.default.bool,
	onDragEnter: z.default.func,
	onDragLeave: z.default.func,
	onDragOver: z.default.func,
	onDrop: z.default.func,
	onDropAccepted: z.default.func,
	onDropRejected: z.default.func,
	onError: z.default.func,
	validator: z.default.func
};
var Od = {
	isFocused: !1,
	isFileDialogActive: !1,
	isDragActive: !1,
	isDragAccept: !1,
	isDragReject: !1,
	isDragGlobal: !1,
	acceptedFiles: [],
	fileRejections: []
};
function kd() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = W(W({}, Dd), e), n = t.accept, r = t.disabled, i = t.getFilesFromEvent, a = t.maxSize, o = t.minSize, s = t.multiple, c = t.maxFiles, l = t.onDragEnter, u = t.onDragLeave, d = t.onDragOver, f = t.onDrop, p = t.onDropAccepted, m = t.onDropRejected, h = t.onFileDialogCancel, g = t.onFileDialogOpen, _ = t.useFsAccessApi, v = t.autoFocus, y = t.preventDropOnDocument, b = t.noClick, x = t.noKeyboard, S = t.noDrag, C = t.noDragEventsBubbling, w = t.onError, T = t.validator, E = (0, I.useMemo)(function() {
		return rd(n);
	}, [n]), D = (0, I.useMemo)(function() {
		return nd(n);
	}, [n]), O = (0, I.useMemo)(function() {
		return typeof g == "function" ? g : jd;
	}, [g]), k = (0, I.useMemo)(function() {
		return typeof h == "function" ? h : jd;
	}, [h]), A = (0, I.useRef)(null), j = (0, I.useRef)(null), ee = gd((0, I.useReducer)(Ad, Od), 2), te = ee[0], M = ee[1], ne = te.isFocused, N = te.isFileDialogActive, P = (0, I.useRef)(typeof window < "u" && window.isSecureContext && _ && td()), re = function() {
		!P.current && N && setTimeout(function() {
			j.current && (j.current.files.length || (M({ type: "closeDialog" }), k()));
		}, 300);
	};
	(0, I.useEffect)(function() {
		return window.addEventListener("focus", re, !1), function() {
			window.removeEventListener("focus", re, !1);
		};
	}, [
		j,
		N,
		k,
		P
	]);
	var ie = (0, I.useRef)([]), ae = (0, I.useRef)([]), oe = function(e) {
		A.current && A.current.contains(e.target) || (e.preventDefault(), ie.current = []);
	};
	(0, I.useEffect)(function() {
		return y && (document.addEventListener("dragover", Xu, !1), document.addEventListener("drop", oe, !1)), function() {
			y && (document.removeEventListener("dragover", Xu), document.removeEventListener("drop", oe));
		};
	}, [A, y]), (0, I.useEffect)(function() {
		var e = function(e) {
			ae.current = [].concat(fd(ae.current), [e.target]), Yu(e) && M({
				isDragGlobal: !0,
				type: "setDragGlobal"
			});
		}, t = function(e) {
			ae.current = ae.current.filter(function(t) {
				return t !== e.target && t !== null;
			}), ae.current.length > 0 || M({
				isDragGlobal: !1,
				type: "setDragGlobal"
			});
		}, n = function() {
			ae.current = [], M({
				isDragGlobal: !1,
				type: "setDragGlobal"
			});
		}, r = function() {
			ae.current = [], M({
				isDragGlobal: !1,
				type: "setDragGlobal"
			});
		};
		return document.addEventListener("dragenter", e, !1), document.addEventListener("dragleave", t, !1), document.addEventListener("dragend", n, !1), document.addEventListener("drop", r, !1), function() {
			document.removeEventListener("dragenter", e), document.removeEventListener("dragleave", t), document.removeEventListener("dragend", n), document.removeEventListener("drop", r);
		};
	}, [A]), (0, I.useEffect)(function() {
		return !r && v && A.current && A.current.focus(), function() {};
	}, [
		A,
		v,
		r
	]);
	var se = (0, I.useCallback)(function(e) {
		w ? w(e) : console.error(e);
	}, [w]), ce = (0, I.useCallback)(function(e) {
		e.preventDefault(), e.persist(), be(e), ie.current = [].concat(fd(ie.current), [e.target]), Yu(e) && Promise.resolve(i(e)).then(function(t) {
			if (!Ju(e) || C) {
				var n = t.length, r = n > 0 && qu({
					files: t,
					accept: E,
					minSize: o,
					maxSize: a,
					multiple: s,
					maxFiles: c,
					validator: T
				});
				M({
					isDragAccept: r,
					isDragReject: n > 0 && !r,
					isDragActive: !0,
					type: "setDraggedFiles"
				}), l && l(e);
			}
		}).catch(function(e) {
			return se(e);
		});
	}, [
		i,
		l,
		se,
		C,
		E,
		o,
		a,
		s,
		c,
		T
	]), le = (0, I.useCallback)(function(e) {
		e.preventDefault(), e.persist(), be(e);
		var t = Yu(e);
		if (t && e.dataTransfer) try {
			e.dataTransfer.dropEffect = "copy";
		} catch {}
		return t && d && d(e), !1;
	}, [d, C]), ue = (0, I.useCallback)(function(e) {
		e.preventDefault(), e.persist(), be(e);
		var t = ie.current.filter(function(e) {
			return A.current && A.current.contains(e);
		}), n = t.indexOf(e.target);
		n !== -1 && t.splice(n, 1), ie.current = t, t.length > 0 || (M({
			type: "setDraggedFiles",
			isDragActive: !1,
			isDragAccept: !1,
			isDragReject: !1
		}), Yu(e) && u && u(e));
	}, [
		A,
		u,
		C
	]), de = (0, I.useCallback)(function(e, t) {
		var n = [], r = [];
		e.forEach(function(e) {
			var t = gd(Wu(e, E), 2), i = t[0], s = t[1], c = gd(Gu(e, o, a), 2), l = c[0], u = c[1], d = T ? T(e) : null;
			if (i && l && !d) n.push(e);
			else {
				var f = [s, u];
				d && (f = f.concat(d)), r.push({
					file: e,
					errors: f.filter(function(e) {
						return e;
					})
				});
			}
		}), (!s && n.length > 1 || s && c >= 1 && n.length > c) && (n.forEach(function(e) {
			r.push({
				file: e,
				errors: [Hu]
			});
		}), n.splice(0)), M({
			acceptedFiles: n,
			fileRejections: r,
			isDragReject: r.length > 0,
			type: "setFiles"
		}), f && f(n, r, t), r.length > 0 && m && m(r, t), n.length > 0 && p && p(n, t);
	}, [
		M,
		s,
		E,
		o,
		a,
		c,
		f,
		p,
		m,
		T
	]), fe = (0, I.useCallback)(function(e) {
		e.preventDefault(), e.persist(), be(e), ie.current = [], Yu(e) && Promise.resolve(i(e)).then(function(t) {
			(!Ju(e) || C) && de(t, e);
		}).catch(function(e) {
			return se(e);
		}), M({ type: "reset" });
	}, [
		i,
		de,
		se,
		C
	]), F = (0, I.useCallback)(function() {
		if (P.current) {
			M({ type: "openDialog" }), O();
			var e = {
				multiple: s,
				types: D
			};
			window.showOpenFilePicker(e).then(function(e) {
				return i(e);
			}).then(function(e) {
				de(e, null), M({ type: "closeDialog" });
			}).catch(function(e) {
				id(e) ? (k(e), M({ type: "closeDialog" })) : ad(e) ? (P.current = !1, j.current ? (j.current.value = null, j.current.click()) : se(/* @__PURE__ */ Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : se(e);
			});
		} else j.current && (M({ type: "openDialog" }), O(), j.current.value = null, j.current.click());
	}, [
		M,
		O,
		k,
		_,
		de,
		se,
		D,
		s
	]), pe = (0, I.useCallback)(function(e) {
		A.current && A.current.isEqualNode(e.target) && (e.key === " " || e.key === "Enter" || e.keyCode === 32 || e.keyCode === 13) && (e.preventDefault(), F());
	}, [A, F]), me = (0, I.useCallback)(function() {
		M({ type: "focus" });
	}, []), he = (0, I.useCallback)(function() {
		M({ type: "blur" });
	}, []), ge = (0, I.useCallback)(function() {
		b || ($u() ? setTimeout(F, 0) : F());
	}, [b, F]), _e = function(e) {
		return r ? null : e;
	}, ve = function(e) {
		return x ? null : _e(e);
	}, ye = function(e) {
		return S ? null : _e(e);
	}, be = function(e) {
		C && e.stopPropagation();
	}, xe = (0, I.useMemo)(function() {
		return function() {
			var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = e.refKey, n = t === void 0 ? "ref" : t, i = e.role, a = e.onKeyDown, o = e.onFocus, s = e.onBlur, c = e.onClick, l = e.onDragEnter, u = e.onDragOver, d = e.onDragLeave, f = e.onDrop, p = wd(e, ud);
			return W(W(Cd({
				onKeyDown: ve(ed(a, pe)),
				onFocus: ve(ed(o, me)),
				onBlur: ve(ed(s, he)),
				onClick: _e(ed(c, ge)),
				onDragEnter: ye(ed(l, ce)),
				onDragOver: ye(ed(u, le)),
				onDragLeave: ye(ed(d, ue)),
				onDrop: ye(ed(f, fe)),
				role: typeof i == "string" && i !== "" ? i : "presentation"
			}, n, A), !r && !x ? { tabIndex: 0 } : {}), p);
		};
	}, [
		A,
		pe,
		me,
		he,
		ge,
		ce,
		le,
		ue,
		fe,
		x,
		S,
		r
	]), Se = (0, I.useCallback)(function(e) {
		e.stopPropagation();
	}, []), Ce = (0, I.useMemo)(function() {
		return function() {
			var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = e.refKey, n = t === void 0 ? "ref" : t, r = e.onChange, i = e.onClick, a = wd(e, dd);
			return W(W({}, Cd({
				accept: E,
				multiple: s,
				type: "file",
				style: {
					border: 0,
					clip: "rect(0, 0, 0, 0)",
					clipPath: "inset(50%)",
					height: "1px",
					margin: "0 -1px -1px 0",
					overflow: "hidden",
					padding: 0,
					position: "absolute",
					width: "1px",
					whiteSpace: "nowrap"
				},
				onChange: _e(ed(r, fe)),
				onClick: _e(ed(i, Se)),
				tabIndex: -1
			}, n, j)), a);
		};
	}, [
		j,
		n,
		s,
		fe,
		r
	]);
	return W(W({}, te), {}, {
		isFocused: ne && !r,
		getRootProps: xe,
		getInputProps: Ce,
		rootRef: A,
		inputRef: j,
		open: _e(F)
	});
}
function Ad(e, t) {
	/* istanbul ignore next */
	switch (t.type) {
		case "focus": return W(W({}, e), {}, { isFocused: !0 });
		case "blur": return W(W({}, e), {}, { isFocused: !1 });
		case "openDialog": return W(W({}, Od), {}, { isFileDialogActive: !0 });
		case "closeDialog": return W(W({}, e), {}, { isFileDialogActive: !1 });
		case "setDraggedFiles": return W(W({}, e), {}, {
			isDragActive: t.isDragActive,
			isDragAccept: t.isDragAccept,
			isDragReject: t.isDragReject
		});
		case "setFiles": return W(W({}, e), {}, {
			acceptedFiles: t.acceptedFiles,
			fileRejections: t.fileRejections,
			isDragReject: t.isDragReject
		});
		case "setDragGlobal": return W(W({}, e), {}, { isDragGlobal: t.isDragGlobal });
		case "reset": return W({}, Od);
		default: return e;
	}
}
function jd() {}
// node_modules/.pnpm/file-selector@0.10.0/node_modules/file-selector/dist/es5/file.js
var Md = /* @__PURE__ */ new Map([
	["1km", "application/vnd.1000minds.decision-model+xml"],
	["3dml", "text/vnd.in3d.3dml"],
	["3ds", "image/x-3ds"],
	["3g2", "video/3gpp2"],
	["3gp", "video/3gp"],
	["3gpp", "video/3gpp"],
	["3mf", "model/3mf"],
	["7z", "application/x-7z-compressed"],
	["7zip", "application/x-7z-compressed"],
	["123", "application/vnd.lotus-1-2-3"],
	["aab", "application/x-authorware-bin"],
	["aac", "audio/x-acc"],
	["aam", "application/x-authorware-map"],
	["aas", "application/x-authorware-seg"],
	["abw", "application/x-abiword"],
	["ac", "application/vnd.nokia.n-gage.ac+xml"],
	["ac3", "audio/ac3"],
	["acc", "application/vnd.americandynamics.acc"],
	["ace", "application/x-ace-compressed"],
	["acu", "application/vnd.acucobol"],
	["acutc", "application/vnd.acucorp"],
	["adp", "audio/adpcm"],
	["aep", "application/vnd.audiograph"],
	["afm", "application/x-font-type1"],
	["afp", "application/vnd.ibm.modcap"],
	["ahead", "application/vnd.ahead.space"],
	["ai", "application/pdf"],
	["aif", "audio/x-aiff"],
	["aifc", "audio/x-aiff"],
	["aiff", "audio/x-aiff"],
	["air", "application/vnd.adobe.air-application-installer-package+zip"],
	["ait", "application/vnd.dvb.ait"],
	["ami", "application/vnd.amiga.ami"],
	["amr", "audio/amr"],
	["apk", "application/vnd.android.package-archive"],
	["apng", "image/apng"],
	["appcache", "text/cache-manifest"],
	["application", "application/x-ms-application"],
	["apr", "application/vnd.lotus-approach"],
	["arc", "application/x-freearc"],
	["arj", "application/x-arj"],
	["asc", "application/pgp-signature"],
	["asf", "video/x-ms-asf"],
	["asm", "text/x-asm"],
	["aso", "application/vnd.accpac.simply.aso"],
	["asx", "video/x-ms-asf"],
	["atc", "application/vnd.acucorp"],
	["atom", "application/atom+xml"],
	["atomcat", "application/atomcat+xml"],
	["atomdeleted", "application/atomdeleted+xml"],
	["atomsvc", "application/atomsvc+xml"],
	["atx", "application/vnd.antix.game-component"],
	["au", "audio/x-au"],
	["avi", "video/x-msvideo"],
	["avif", "image/avif"],
	["aw", "application/applixware"],
	["azf", "application/vnd.airzip.filesecure.azf"],
	["azs", "application/vnd.airzip.filesecure.azs"],
	["azv", "image/vnd.airzip.accelerator.azv"],
	["azw", "application/vnd.amazon.ebook"],
	["b16", "image/vnd.pco.b16"],
	["bat", "application/x-msdownload"],
	["bcpio", "application/x-bcpio"],
	["bdf", "application/x-font-bdf"],
	["bdm", "application/vnd.syncml.dm+wbxml"],
	["bdoc", "application/x-bdoc"],
	["bed", "application/vnd.realvnc.bed"],
	["bh2", "application/vnd.fujitsu.oasysprs"],
	["bin", "application/octet-stream"],
	["blb", "application/x-blorb"],
	["blorb", "application/x-blorb"],
	["bmi", "application/vnd.bmi"],
	["bmml", "application/vnd.balsamiq.bmml+xml"],
	["bmp", "image/bmp"],
	["book", "application/vnd.framemaker"],
	["box", "application/vnd.previewsystems.box"],
	["boz", "application/x-bzip2"],
	["bpk", "application/octet-stream"],
	["bpmn", "application/octet-stream"],
	["bsp", "model/vnd.valve.source.compiled-map"],
	["btif", "image/prs.btif"],
	["buffer", "application/octet-stream"],
	["bz", "application/x-bzip"],
	["bz2", "application/x-bzip2"],
	["c", "text/x-c"],
	["c4d", "application/vnd.clonk.c4group"],
	["c4f", "application/vnd.clonk.c4group"],
	["c4g", "application/vnd.clonk.c4group"],
	["c4p", "application/vnd.clonk.c4group"],
	["c4u", "application/vnd.clonk.c4group"],
	["c11amc", "application/vnd.cluetrust.cartomobile-config"],
	["c11amz", "application/vnd.cluetrust.cartomobile-config-pkg"],
	["cab", "application/vnd.ms-cab-compressed"],
	["caf", "audio/x-caf"],
	["cap", "application/vnd.tcpdump.pcap"],
	["car", "application/vnd.curl.car"],
	["cat", "application/vnd.ms-pki.seccat"],
	["cb7", "application/x-cbr"],
	["cba", "application/x-cbr"],
	["cbr", "application/x-cbr"],
	["cbt", "application/x-cbr"],
	["cbz", "application/x-cbr"],
	["cc", "text/x-c"],
	["cco", "application/x-cocoa"],
	["cct", "application/x-director"],
	["ccxml", "application/ccxml+xml"],
	["cdbcmsg", "application/vnd.contact.cmsg"],
	["cda", "application/x-cdf"],
	["cdf", "application/x-netcdf"],
	["cdfx", "application/cdfx+xml"],
	["cdkey", "application/vnd.mediastation.cdkey"],
	["cdmia", "application/cdmi-capability"],
	["cdmic", "application/cdmi-container"],
	["cdmid", "application/cdmi-domain"],
	["cdmio", "application/cdmi-object"],
	["cdmiq", "application/cdmi-queue"],
	["cdr", "application/cdr"],
	["cdx", "chemical/x-cdx"],
	["cdxml", "application/vnd.chemdraw+xml"],
	["cdy", "application/vnd.cinderella"],
	["cer", "application/pkix-cert"],
	["cfs", "application/x-cfs-compressed"],
	["cgm", "image/cgm"],
	["chat", "application/x-chat"],
	["chm", "application/vnd.ms-htmlhelp"],
	["chrt", "application/vnd.kde.kchart"],
	["cif", "chemical/x-cif"],
	["cii", "application/vnd.anser-web-certificate-issue-initiation"],
	["cil", "application/vnd.ms-artgalry"],
	["cjs", "application/node"],
	["cla", "application/vnd.claymore"],
	["class", "application/octet-stream"],
	["clkk", "application/vnd.crick.clicker.keyboard"],
	["clkp", "application/vnd.crick.clicker.palette"],
	["clkt", "application/vnd.crick.clicker.template"],
	["clkw", "application/vnd.crick.clicker.wordbank"],
	["clkx", "application/vnd.crick.clicker"],
	["clp", "application/x-msclip"],
	["cmc", "application/vnd.cosmocaller"],
	["cmdf", "chemical/x-cmdf"],
	["cml", "chemical/x-cml"],
	["cmp", "application/vnd.yellowriver-custom-menu"],
	["cmx", "image/x-cmx"],
	["cod", "application/vnd.rim.cod"],
	["coffee", "text/coffeescript"],
	["com", "application/x-msdownload"],
	["conf", "text/plain"],
	["cpio", "application/x-cpio"],
	["cpp", "text/x-c"],
	["cpt", "application/mac-compactpro"],
	["crd", "application/x-mscardfile"],
	["crl", "application/pkix-crl"],
	["crt", "application/x-x509-ca-cert"],
	["crx", "application/x-chrome-extension"],
	["cryptonote", "application/vnd.rig.cryptonote"],
	["csh", "application/x-csh"],
	["csl", "application/vnd.citationstyles.style+xml"],
	["csml", "chemical/x-csml"],
	["csp", "application/vnd.commonspace"],
	["csr", "application/octet-stream"],
	["css", "text/css"],
	["cst", "application/x-director"],
	["csv", "text/csv"],
	["cu", "application/cu-seeme"],
	["curl", "text/vnd.curl"],
	["cww", "application/prs.cww"],
	["cxt", "application/x-director"],
	["cxx", "text/x-c"],
	["dae", "model/vnd.collada+xml"],
	["daf", "application/vnd.mobius.daf"],
	["dart", "application/vnd.dart"],
	["dataless", "application/vnd.fdsn.seed"],
	["davmount", "application/davmount+xml"],
	["dbf", "application/vnd.dbf"],
	["dbk", "application/docbook+xml"],
	["dcr", "application/x-director"],
	["dcurl", "text/vnd.curl.dcurl"],
	["dd2", "application/vnd.oma.dd2+xml"],
	["ddd", "application/vnd.fujixerox.ddd"],
	["ddf", "application/vnd.syncml.dmddf+xml"],
	["dds", "image/vnd.ms-dds"],
	["deb", "application/x-debian-package"],
	["def", "text/plain"],
	["deploy", "application/octet-stream"],
	["der", "application/x-x509-ca-cert"],
	["dfac", "application/vnd.dreamfactory"],
	["dgc", "application/x-dgc-compressed"],
	["dic", "text/x-c"],
	["dir", "application/x-director"],
	["dis", "application/vnd.mobius.dis"],
	["disposition-notification", "message/disposition-notification"],
	["dist", "application/octet-stream"],
	["distz", "application/octet-stream"],
	["djv", "image/vnd.djvu"],
	["djvu", "image/vnd.djvu"],
	["dll", "application/octet-stream"],
	["dmg", "application/x-apple-diskimage"],
	["dmn", "application/octet-stream"],
	["dmp", "application/vnd.tcpdump.pcap"],
	["dms", "application/octet-stream"],
	["dna", "application/vnd.dna"],
	["doc", "application/msword"],
	["docm", "application/vnd.ms-word.template.macroEnabled.12"],
	["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
	["dot", "application/msword"],
	["dotm", "application/vnd.ms-word.template.macroEnabled.12"],
	["dotx", "application/vnd.openxmlformats-officedocument.wordprocessingml.template"],
	["dp", "application/vnd.osgi.dp"],
	["dpg", "application/vnd.dpgraph"],
	["dra", "audio/vnd.dra"],
	["drle", "image/dicom-rle"],
	["dsc", "text/prs.lines.tag"],
	["dssc", "application/dssc+der"],
	["dtb", "application/x-dtbook+xml"],
	["dtd", "application/xml-dtd"],
	["dts", "audio/vnd.dts"],
	["dtshd", "audio/vnd.dts.hd"],
	["dump", "application/octet-stream"],
	["dvb", "video/vnd.dvb.file"],
	["dvi", "application/x-dvi"],
	["dwd", "application/atsc-dwd+xml"],
	["dwf", "model/vnd.dwf"],
	["dwg", "image/vnd.dwg"],
	["dxf", "image/vnd.dxf"],
	["dxp", "application/vnd.spotfire.dxp"],
	["dxr", "application/x-director"],
	["ear", "application/java-archive"],
	["ecelp4800", "audio/vnd.nuera.ecelp4800"],
	["ecelp7470", "audio/vnd.nuera.ecelp7470"],
	["ecelp9600", "audio/vnd.nuera.ecelp9600"],
	["ecma", "application/ecmascript"],
	["edm", "application/vnd.novadigm.edm"],
	["edx", "application/vnd.novadigm.edx"],
	["efif", "application/vnd.picsel"],
	["ei6", "application/vnd.pg.osasli"],
	["elc", "application/octet-stream"],
	["emf", "image/emf"],
	["eml", "message/rfc822"],
	["emma", "application/emma+xml"],
	["emotionml", "application/emotionml+xml"],
	["emz", "application/x-msmetafile"],
	["eol", "audio/vnd.digital-winds"],
	["eot", "application/vnd.ms-fontobject"],
	["eps", "application/postscript"],
	["epub", "application/epub+zip"],
	["es", "application/ecmascript"],
	["es3", "application/vnd.eszigno3+xml"],
	["esa", "application/vnd.osgi.subsystem"],
	["esf", "application/vnd.epson.esf"],
	["et3", "application/vnd.eszigno3+xml"],
	["etx", "text/x-setext"],
	["eva", "application/x-eva"],
	["evy", "application/x-envoy"],
	["exe", "application/octet-stream"],
	["exi", "application/exi"],
	["exp", "application/express"],
	["exr", "image/aces"],
	["ext", "application/vnd.novadigm.ext"],
	["ez", "application/andrew-inset"],
	["ez2", "application/vnd.ezpix-album"],
	["ez3", "application/vnd.ezpix-package"],
	["f", "text/x-fortran"],
	["f4v", "video/mp4"],
	["f77", "text/x-fortran"],
	["f90", "text/x-fortran"],
	["fbs", "image/vnd.fastbidsheet"],
	["fcdt", "application/vnd.adobe.formscentral.fcdt"],
	["fcs", "application/vnd.isac.fcs"],
	["fdf", "application/vnd.fdf"],
	["fdt", "application/fdt+xml"],
	["fe_launch", "application/vnd.denovo.fcselayout-link"],
	["fg5", "application/vnd.fujitsu.oasysgp"],
	["fgd", "application/x-director"],
	["fh", "image/x-freehand"],
	["fh4", "image/x-freehand"],
	["fh5", "image/x-freehand"],
	["fh7", "image/x-freehand"],
	["fhc", "image/x-freehand"],
	["fig", "application/x-xfig"],
	["fits", "image/fits"],
	["flac", "audio/x-flac"],
	["fli", "video/x-fli"],
	["flo", "application/vnd.micrografx.flo"],
	["flv", "video/x-flv"],
	["flw", "application/vnd.kde.kivio"],
	["flx", "text/vnd.fmi.flexstor"],
	["fly", "text/vnd.fly"],
	["fm", "application/vnd.framemaker"],
	["fnc", "application/vnd.frogans.fnc"],
	["fo", "application/vnd.software602.filler.form+xml"],
	["for", "text/x-fortran"],
	["fpx", "image/vnd.fpx"],
	["frame", "application/vnd.framemaker"],
	["fsc", "application/vnd.fsc.weblaunch"],
	["fst", "image/vnd.fst"],
	["ftc", "application/vnd.fluxtime.clip"],
	["fti", "application/vnd.anser-web-funds-transfer-initiation"],
	["fvt", "video/vnd.fvt"],
	["fxp", "application/vnd.adobe.fxp"],
	["fxpl", "application/vnd.adobe.fxp"],
	["fzs", "application/vnd.fuzzysheet"],
	["g2w", "application/vnd.geoplan"],
	["g3", "image/g3fax"],
	["g3w", "application/vnd.geospace"],
	["gac", "application/vnd.groove-account"],
	["gam", "application/x-tads"],
	["gbr", "application/rpki-ghostbusters"],
	["gca", "application/x-gca-compressed"],
	["gdl", "model/vnd.gdl"],
	["gdoc", "application/vnd.google-apps.document"],
	["geo", "application/vnd.dynageo"],
	["geojson", "application/geo+json"],
	["gex", "application/vnd.geometry-explorer"],
	["ggb", "application/vnd.geogebra.file"],
	["ggt", "application/vnd.geogebra.tool"],
	["ghf", "application/vnd.groove-help"],
	["gif", "image/gif"],
	["gim", "application/vnd.groove-identity-message"],
	["glb", "model/gltf-binary"],
	["gltf", "model/gltf+json"],
	["gml", "application/gml+xml"],
	["gmx", "application/vnd.gmx"],
	["gnumeric", "application/x-gnumeric"],
	["gpg", "application/gpg-keys"],
	["gph", "application/vnd.flographit"],
	["gpx", "application/gpx+xml"],
	["gqf", "application/vnd.grafeq"],
	["gqs", "application/vnd.grafeq"],
	["gram", "application/srgs"],
	["gramps", "application/x-gramps-xml"],
	["gre", "application/vnd.geometry-explorer"],
	["grv", "application/vnd.groove-injector"],
	["grxml", "application/srgs+xml"],
	["gsf", "application/x-font-ghostscript"],
	["gsheet", "application/vnd.google-apps.spreadsheet"],
	["gslides", "application/vnd.google-apps.presentation"],
	["gtar", "application/x-gtar"],
	["gtm", "application/vnd.groove-tool-message"],
	["gtw", "model/vnd.gtw"],
	["gv", "text/vnd.graphviz"],
	["gxf", "application/gxf"],
	["gxt", "application/vnd.geonext"],
	["gz", "application/gzip"],
	["gzip", "application/gzip"],
	["h", "text/x-c"],
	["h261", "video/h261"],
	["h263", "video/h263"],
	["h264", "video/h264"],
	["hal", "application/vnd.hal+xml"],
	["hbci", "application/vnd.hbci"],
	["hbs", "text/x-handlebars-template"],
	["hdd", "application/x-virtualbox-hdd"],
	["hdf", "application/x-hdf"],
	["heic", "image/heic"],
	["heics", "image/heic-sequence"],
	["heif", "image/heif"],
	["heifs", "image/heif-sequence"],
	["hej2", "image/hej2k"],
	["held", "application/atsc-held+xml"],
	["hh", "text/x-c"],
	["hjson", "application/hjson"],
	["hlp", "application/winhlp"],
	["hpgl", "application/vnd.hp-hpgl"],
	["hpid", "application/vnd.hp-hpid"],
	["hps", "application/vnd.hp-hps"],
	["hqx", "application/mac-binhex40"],
	["hsj2", "image/hsj2"],
	["htc", "text/x-component"],
	["htke", "application/vnd.kenameaapp"],
	["htm", "text/html"],
	["html", "text/html"],
	["hvd", "application/vnd.yamaha.hv-dic"],
	["hvp", "application/vnd.yamaha.hv-voice"],
	["hvs", "application/vnd.yamaha.hv-script"],
	["i2g", "application/vnd.intergeo"],
	["icc", "application/vnd.iccprofile"],
	["ice", "x-conference/x-cooltalk"],
	["icm", "application/vnd.iccprofile"],
	["ico", "image/x-icon"],
	["ics", "text/calendar"],
	["ief", "image/ief"],
	["ifb", "text/calendar"],
	["ifm", "application/vnd.shana.informed.formdata"],
	["iges", "model/iges"],
	["igl", "application/vnd.igloader"],
	["igm", "application/vnd.insors.igm"],
	["igs", "model/iges"],
	["igx", "application/vnd.micrografx.igx"],
	["iif", "application/vnd.shana.informed.interchange"],
	["img", "application/octet-stream"],
	["imp", "application/vnd.accpac.simply.imp"],
	["ims", "application/vnd.ms-ims"],
	["in", "text/plain"],
	["ini", "text/plain"],
	["ink", "application/inkml+xml"],
	["inkml", "application/inkml+xml"],
	["install", "application/x-install-instructions"],
	["iota", "application/vnd.astraea-software.iota"],
	["ipfix", "application/ipfix"],
	["ipk", "application/vnd.shana.informed.package"],
	["irm", "application/vnd.ibm.rights-management"],
	["irp", "application/vnd.irepository.package+xml"],
	["iso", "application/x-iso9660-image"],
	["itp", "application/vnd.shana.informed.formtemplate"],
	["its", "application/its+xml"],
	["ivp", "application/vnd.immervision-ivp"],
	["ivu", "application/vnd.immervision-ivu"],
	["jad", "text/vnd.sun.j2me.app-descriptor"],
	["jade", "text/jade"],
	["jam", "application/vnd.jam"],
	["jar", "application/java-archive"],
	["jardiff", "application/x-java-archive-diff"],
	["java", "text/x-java-source"],
	["jhc", "image/jphc"],
	["jisp", "application/vnd.jisp"],
	["jls", "image/jls"],
	["jlt", "application/vnd.hp-jlyt"],
	["jng", "image/x-jng"],
	["jnlp", "application/x-java-jnlp-file"],
	["joda", "application/vnd.joost.joda-archive"],
	["jp2", "image/jp2"],
	["jpe", "image/jpeg"],
	["jpeg", "image/jpeg"],
	["jpf", "image/jpx"],
	["jpg", "image/jpeg"],
	["jpg2", "image/jp2"],
	["jpgm", "video/jpm"],
	["jpgv", "video/jpeg"],
	["jph", "image/jph"],
	["jpm", "video/jpm"],
	["jpx", "image/jpx"],
	["js", "application/javascript"],
	["json", "application/json"],
	["json5", "application/json5"],
	["jsonld", "application/ld+json"],
	["jsonml", "application/jsonml+json"],
	["jsx", "text/jsx"],
	["jxr", "image/jxr"],
	["jxra", "image/jxra"],
	["jxrs", "image/jxrs"],
	["jxs", "image/jxs"],
	["jxsc", "image/jxsc"],
	["jxsi", "image/jxsi"],
	["jxss", "image/jxss"],
	["kar", "audio/midi"],
	["karbon", "application/vnd.kde.karbon"],
	["kdb", "application/octet-stream"],
	["kdbx", "application/x-keepass2"],
	["key", "application/x-iwork-keynote-sffkey"],
	["kfo", "application/vnd.kde.kformula"],
	["kia", "application/vnd.kidspiration"],
	["kml", "application/vnd.google-earth.kml+xml"],
	["kmz", "application/vnd.google-earth.kmz"],
	["kne", "application/vnd.kinar"],
	["knp", "application/vnd.kinar"],
	["kon", "application/vnd.kde.kontour"],
	["kpr", "application/vnd.kde.kpresenter"],
	["kpt", "application/vnd.kde.kpresenter"],
	["kpxx", "application/vnd.ds-keypoint"],
	["ksp", "application/vnd.kde.kspread"],
	["ktr", "application/vnd.kahootz"],
	["ktx", "image/ktx"],
	["ktx2", "image/ktx2"],
	["ktz", "application/vnd.kahootz"],
	["kwd", "application/vnd.kde.kword"],
	["kwt", "application/vnd.kde.kword"],
	["lasxml", "application/vnd.las.las+xml"],
	["latex", "application/x-latex"],
	["lbd", "application/vnd.llamagraphics.life-balance.desktop"],
	["lbe", "application/vnd.llamagraphics.life-balance.exchange+xml"],
	["les", "application/vnd.hhe.lesson-player"],
	["less", "text/less"],
	["lgr", "application/lgr+xml"],
	["lha", "application/octet-stream"],
	["link66", "application/vnd.route66.link66+xml"],
	["list", "text/plain"],
	["list3820", "application/vnd.ibm.modcap"],
	["listafp", "application/vnd.ibm.modcap"],
	["litcoffee", "text/coffeescript"],
	["lnk", "application/x-ms-shortcut"],
	["log", "text/plain"],
	["lostxml", "application/lost+xml"],
	["lrf", "application/octet-stream"],
	["lrm", "application/vnd.ms-lrm"],
	["ltf", "application/vnd.frogans.ltf"],
	["lua", "text/x-lua"],
	["luac", "application/x-lua-bytecode"],
	["lvp", "audio/vnd.lucent.voice"],
	["lwp", "application/vnd.lotus-wordpro"],
	["lzh", "application/octet-stream"],
	["m1v", "video/mpeg"],
	["m2a", "audio/mpeg"],
	["m2v", "video/mpeg"],
	["m3a", "audio/mpeg"],
	["m3u", "text/plain"],
	["m3u8", "application/vnd.apple.mpegurl"],
	["m4a", "audio/x-m4a"],
	["m4p", "application/mp4"],
	["m4s", "video/iso.segment"],
	["m4u", "application/vnd.mpegurl"],
	["m4v", "video/x-m4v"],
	["m13", "application/x-msmediaview"],
	["m14", "application/x-msmediaview"],
	["m21", "application/mp21"],
	["ma", "application/mathematica"],
	["mads", "application/mads+xml"],
	["maei", "application/mmt-aei+xml"],
	["mag", "application/vnd.ecowin.chart"],
	["maker", "application/vnd.framemaker"],
	["man", "text/troff"],
	["manifest", "text/cache-manifest"],
	["map", "application/json"],
	["mar", "application/octet-stream"],
	["markdown", "text/markdown"],
	["mathml", "application/mathml+xml"],
	["mb", "application/mathematica"],
	["mbk", "application/vnd.mobius.mbk"],
	["mbox", "application/mbox"],
	["mc1", "application/vnd.medcalcdata"],
	["mcd", "application/vnd.mcd"],
	["mcurl", "text/vnd.curl.mcurl"],
	["md", "text/markdown"],
	["mdb", "application/x-msaccess"],
	["mdi", "image/vnd.ms-modi"],
	["mdx", "text/mdx"],
	["me", "text/troff"],
	["mesh", "model/mesh"],
	["meta4", "application/metalink4+xml"],
	["metalink", "application/metalink+xml"],
	["mets", "application/mets+xml"],
	["mfm", "application/vnd.mfmp"],
	["mft", "application/rpki-manifest"],
	["mgp", "application/vnd.osgeo.mapguide.package"],
	["mgz", "application/vnd.proteus.magazine"],
	["mid", "audio/midi"],
	["midi", "audio/midi"],
	["mie", "application/x-mie"],
	["mif", "application/vnd.mif"],
	["mime", "message/rfc822"],
	["mj2", "video/mj2"],
	["mjp2", "video/mj2"],
	["mjs", "application/javascript"],
	["mk3d", "video/x-matroska"],
	["mka", "audio/x-matroska"],
	["mkd", "text/x-markdown"],
	["mks", "video/x-matroska"],
	["mkv", "video/x-matroska"],
	["mlp", "application/vnd.dolby.mlp"],
	["mmd", "application/vnd.chipnuts.karaoke-mmd"],
	["mmf", "application/vnd.smaf"],
	["mml", "text/mathml"],
	["mmr", "image/vnd.fujixerox.edmics-mmr"],
	["mng", "video/x-mng"],
	["mny", "application/x-msmoney"],
	["mobi", "application/x-mobipocket-ebook"],
	["mods", "application/mods+xml"],
	["mov", "video/quicktime"],
	["movie", "video/x-sgi-movie"],
	["mp2", "audio/mpeg"],
	["mp2a", "audio/mpeg"],
	["mp3", "audio/mpeg"],
	["mp4", "video/mp4"],
	["mp4a", "audio/mp4"],
	["mp4s", "application/mp4"],
	["mp4v", "video/mp4"],
	["mp21", "application/mp21"],
	["mpc", "application/vnd.mophun.certificate"],
	["mpd", "application/dash+xml"],
	["mpe", "video/mpeg"],
	["mpeg", "video/mpeg"],
	["mpg", "video/mpeg"],
	["mpg4", "video/mp4"],
	["mpga", "audio/mpeg"],
	["mpkg", "application/vnd.apple.installer+xml"],
	["mpm", "application/vnd.blueice.multipass"],
	["mpn", "application/vnd.mophun.application"],
	["mpp", "application/vnd.ms-project"],
	["mpt", "application/vnd.ms-project"],
	["mpy", "application/vnd.ibm.minipay"],
	["mqy", "application/vnd.mobius.mqy"],
	["mrc", "application/marc"],
	["mrcx", "application/marcxml+xml"],
	["ms", "text/troff"],
	["mscml", "application/mediaservercontrol+xml"],
	["mseed", "application/vnd.fdsn.mseed"],
	["mseq", "application/vnd.mseq"],
	["msf", "application/vnd.epson.msf"],
	["msg", "application/vnd.ms-outlook"],
	["msh", "model/mesh"],
	["msi", "application/x-msdownload"],
	["msl", "application/vnd.mobius.msl"],
	["msm", "application/octet-stream"],
	["msp", "application/octet-stream"],
	["msty", "application/vnd.muvee.style"],
	["mtl", "model/mtl"],
	["mts", "model/vnd.mts"],
	["mus", "application/vnd.musician"],
	["musd", "application/mmt-usd+xml"],
	["musicxml", "application/vnd.recordare.musicxml+xml"],
	["mvb", "application/x-msmediaview"],
	["mvt", "application/vnd.mapbox-vector-tile"],
	["mwf", "application/vnd.mfer"],
	["mxf", "application/mxf"],
	["mxl", "application/vnd.recordare.musicxml"],
	["mxmf", "audio/mobile-xmf"],
	["mxml", "application/xv+xml"],
	["mxs", "application/vnd.triscape.mxs"],
	["mxu", "video/vnd.mpegurl"],
	["n-gage", "application/vnd.nokia.n-gage.symbian.install"],
	["n3", "text/n3"],
	["nb", "application/mathematica"],
	["nbp", "application/vnd.wolfram.player"],
	["nc", "application/x-netcdf"],
	["ncx", "application/x-dtbncx+xml"],
	["nfo", "text/x-nfo"],
	["ngdat", "application/vnd.nokia.n-gage.data"],
	["nitf", "application/vnd.nitf"],
	["nlu", "application/vnd.neurolanguage.nlu"],
	["nml", "application/vnd.enliven"],
	["nnd", "application/vnd.noblenet-directory"],
	["nns", "application/vnd.noblenet-sealer"],
	["nnw", "application/vnd.noblenet-web"],
	["npx", "image/vnd.net-fpx"],
	["nq", "application/n-quads"],
	["nsc", "application/x-conference"],
	["nsf", "application/vnd.lotus-notes"],
	["nt", "application/n-triples"],
	["ntf", "application/vnd.nitf"],
	["numbers", "application/x-iwork-numbers-sffnumbers"],
	["nzb", "application/x-nzb"],
	["oa2", "application/vnd.fujitsu.oasys2"],
	["oa3", "application/vnd.fujitsu.oasys3"],
	["oas", "application/vnd.fujitsu.oasys"],
	["obd", "application/x-msbinder"],
	["obgx", "application/vnd.openblox.game+xml"],
	["obj", "model/obj"],
	["oda", "application/oda"],
	["odb", "application/vnd.oasis.opendocument.database"],
	["odc", "application/vnd.oasis.opendocument.chart"],
	["odf", "application/vnd.oasis.opendocument.formula"],
	["odft", "application/vnd.oasis.opendocument.formula-template"],
	["odg", "application/vnd.oasis.opendocument.graphics"],
	["odi", "application/vnd.oasis.opendocument.image"],
	["odm", "application/vnd.oasis.opendocument.text-master"],
	["odp", "application/vnd.oasis.opendocument.presentation"],
	["ods", "application/vnd.oasis.opendocument.spreadsheet"],
	["odt", "application/vnd.oasis.opendocument.text"],
	["oga", "audio/ogg"],
	["ogex", "model/vnd.opengex"],
	["ogg", "audio/ogg"],
	["ogv", "video/ogg"],
	["ogx", "application/ogg"],
	["omdoc", "application/omdoc+xml"],
	["onepkg", "application/onenote"],
	["onetmp", "application/onenote"],
	["onetoc", "application/onenote"],
	["onetoc2", "application/onenote"],
	["opf", "application/oebps-package+xml"],
	["opml", "text/x-opml"],
	["oprc", "application/vnd.palm"],
	["opus", "audio/ogg"],
	["org", "text/x-org"],
	["osf", "application/vnd.yamaha.openscoreformat"],
	["osfpvg", "application/vnd.yamaha.openscoreformat.osfpvg+xml"],
	["osm", "application/vnd.openstreetmap.data+xml"],
	["otc", "application/vnd.oasis.opendocument.chart-template"],
	["otf", "font/otf"],
	["otg", "application/vnd.oasis.opendocument.graphics-template"],
	["oth", "application/vnd.oasis.opendocument.text-web"],
	["oti", "application/vnd.oasis.opendocument.image-template"],
	["otp", "application/vnd.oasis.opendocument.presentation-template"],
	["ots", "application/vnd.oasis.opendocument.spreadsheet-template"],
	["ott", "application/vnd.oasis.opendocument.text-template"],
	["ova", "application/x-virtualbox-ova"],
	["ovf", "application/x-virtualbox-ovf"],
	["owl", "application/rdf+xml"],
	["oxps", "application/oxps"],
	["oxt", "application/vnd.openofficeorg.extension"],
	["p", "text/x-pascal"],
	["p7a", "application/x-pkcs7-signature"],
	["p7b", "application/x-pkcs7-certificates"],
	["p7c", "application/pkcs7-mime"],
	["p7m", "application/pkcs7-mime"],
	["p7r", "application/x-pkcs7-certreqresp"],
	["p7s", "application/pkcs7-signature"],
	["p8", "application/pkcs8"],
	["p10", "application/x-pkcs10"],
	["p12", "application/x-pkcs12"],
	["pac", "application/x-ns-proxy-autoconfig"],
	["pages", "application/x-iwork-pages-sffpages"],
	["pas", "text/x-pascal"],
	["paw", "application/vnd.pawaafile"],
	["pbd", "application/vnd.powerbuilder6"],
	["pbm", "image/x-portable-bitmap"],
	["pcap", "application/vnd.tcpdump.pcap"],
	["pcf", "application/x-font-pcf"],
	["pcl", "application/vnd.hp-pcl"],
	["pclxl", "application/vnd.hp-pclxl"],
	["pct", "image/x-pict"],
	["pcurl", "application/vnd.curl.pcurl"],
	["pcx", "image/x-pcx"],
	["pdb", "application/x-pilot"],
	["pde", "text/x-processing"],
	["pdf", "application/pdf"],
	["pem", "application/x-x509-user-cert"],
	["pfa", "application/x-font-type1"],
	["pfb", "application/x-font-type1"],
	["pfm", "application/x-font-type1"],
	["pfr", "application/font-tdpfr"],
	["pfx", "application/x-pkcs12"],
	["pgm", "image/x-portable-graymap"],
	["pgn", "application/x-chess-pgn"],
	["pgp", "application/pgp"],
	["php", "application/x-httpd-php"],
	["php3", "application/x-httpd-php"],
	["php4", "application/x-httpd-php"],
	["phps", "application/x-httpd-php-source"],
	["phtml", "application/x-httpd-php"],
	["pic", "image/x-pict"],
	["pkg", "application/octet-stream"],
	["pki", "application/pkixcmp"],
	["pkipath", "application/pkix-pkipath"],
	["pkpass", "application/vnd.apple.pkpass"],
	["pl", "application/x-perl"],
	["plb", "application/vnd.3gpp.pic-bw-large"],
	["plc", "application/vnd.mobius.plc"],
	["plf", "application/vnd.pocketlearn"],
	["pls", "application/pls+xml"],
	["pm", "application/x-perl"],
	["pml", "application/vnd.ctc-posml"],
	["png", "image/png"],
	["pnm", "image/x-portable-anymap"],
	["portpkg", "application/vnd.macports.portpkg"],
	["pot", "application/vnd.ms-powerpoint"],
	["potm", "application/vnd.ms-powerpoint.presentation.macroEnabled.12"],
	["potx", "application/vnd.openxmlformats-officedocument.presentationml.template"],
	["ppa", "application/vnd.ms-powerpoint"],
	["ppam", "application/vnd.ms-powerpoint.addin.macroEnabled.12"],
	["ppd", "application/vnd.cups-ppd"],
	["ppm", "image/x-portable-pixmap"],
	["pps", "application/vnd.ms-powerpoint"],
	["ppsm", "application/vnd.ms-powerpoint.slideshow.macroEnabled.12"],
	["ppsx", "application/vnd.openxmlformats-officedocument.presentationml.slideshow"],
	["ppt", "application/powerpoint"],
	["pptm", "application/vnd.ms-powerpoint.presentation.macroEnabled.12"],
	["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
	["pqa", "application/vnd.palm"],
	["prc", "application/x-pilot"],
	["pre", "application/vnd.lotus-freelance"],
	["prf", "application/pics-rules"],
	["provx", "application/provenance+xml"],
	["ps", "application/postscript"],
	["psb", "application/vnd.3gpp.pic-bw-small"],
	["psd", "application/x-photoshop"],
	["psf", "application/x-font-linux-psf"],
	["pskcxml", "application/pskc+xml"],
	["pti", "image/prs.pti"],
	["ptid", "application/vnd.pvi.ptid1"],
	["pub", "application/x-mspublisher"],
	["pvb", "application/vnd.3gpp.pic-bw-var"],
	["pwn", "application/vnd.3m.post-it-notes"],
	["pya", "audio/vnd.ms-playready.media.pya"],
	["pyv", "video/vnd.ms-playready.media.pyv"],
	["qam", "application/vnd.epson.quickanime"],
	["qbo", "application/vnd.intu.qbo"],
	["qfx", "application/vnd.intu.qfx"],
	["qps", "application/vnd.publishare-delta-tree"],
	["qt", "video/quicktime"],
	["qwd", "application/vnd.quark.quarkxpress"],
	["qwt", "application/vnd.quark.quarkxpress"],
	["qxb", "application/vnd.quark.quarkxpress"],
	["qxd", "application/vnd.quark.quarkxpress"],
	["qxl", "application/vnd.quark.quarkxpress"],
	["qxt", "application/vnd.quark.quarkxpress"],
	["ra", "audio/x-realaudio"],
	["ram", "audio/x-pn-realaudio"],
	["raml", "application/raml+yaml"],
	["rapd", "application/route-apd+xml"],
	["rar", "application/x-rar"],
	["ras", "image/x-cmu-raster"],
	["rcprofile", "application/vnd.ipunplugged.rcprofile"],
	["rdf", "application/rdf+xml"],
	["rdz", "application/vnd.data-vision.rdz"],
	["relo", "application/p2p-overlay+xml"],
	["rep", "application/vnd.businessobjects"],
	["res", "application/x-dtbresource+xml"],
	["rgb", "image/x-rgb"],
	["rif", "application/reginfo+xml"],
	["rip", "audio/vnd.rip"],
	["ris", "application/x-research-info-systems"],
	["rl", "application/resource-lists+xml"],
	["rlc", "image/vnd.fujixerox.edmics-rlc"],
	["rld", "application/resource-lists-diff+xml"],
	["rm", "audio/x-pn-realaudio"],
	["rmi", "audio/midi"],
	["rmp", "audio/x-pn-realaudio-plugin"],
	["rms", "application/vnd.jcp.javame.midlet-rms"],
	["rmvb", "application/vnd.rn-realmedia-vbr"],
	["rnc", "application/relax-ng-compact-syntax"],
	["rng", "application/xml"],
	["roa", "application/rpki-roa"],
	["roff", "text/troff"],
	["rp9", "application/vnd.cloanto.rp9"],
	["rpm", "audio/x-pn-realaudio-plugin"],
	["rpss", "application/vnd.nokia.radio-presets"],
	["rpst", "application/vnd.nokia.radio-preset"],
	["rq", "application/sparql-query"],
	["rs", "application/rls-services+xml"],
	["rsa", "application/x-pkcs7"],
	["rsat", "application/atsc-rsat+xml"],
	["rsd", "application/rsd+xml"],
	["rsheet", "application/urc-ressheet+xml"],
	["rss", "application/rss+xml"],
	["rtf", "text/rtf"],
	["rtx", "text/richtext"],
	["run", "application/x-makeself"],
	["rusd", "application/route-usd+xml"],
	["rv", "video/vnd.rn-realvideo"],
	["s", "text/x-asm"],
	["s3m", "audio/s3m"],
	["saf", "application/vnd.yamaha.smaf-audio"],
	["sass", "text/x-sass"],
	["sbml", "application/sbml+xml"],
	["sc", "application/vnd.ibm.secure-container"],
	["scd", "application/x-msschedule"],
	["scm", "application/vnd.lotus-screencam"],
	["scq", "application/scvp-cv-request"],
	["scs", "application/scvp-cv-response"],
	["scss", "text/x-scss"],
	["scurl", "text/vnd.curl.scurl"],
	["sda", "application/vnd.stardivision.draw"],
	["sdc", "application/vnd.stardivision.calc"],
	["sdd", "application/vnd.stardivision.impress"],
	["sdkd", "application/vnd.solent.sdkm+xml"],
	["sdkm", "application/vnd.solent.sdkm+xml"],
	["sdp", "application/sdp"],
	["sdw", "application/vnd.stardivision.writer"],
	["sea", "application/octet-stream"],
	["see", "application/vnd.seemail"],
	["seed", "application/vnd.fdsn.seed"],
	["sema", "application/vnd.sema"],
	["semd", "application/vnd.semd"],
	["semf", "application/vnd.semf"],
	["senmlx", "application/senml+xml"],
	["sensmlx", "application/sensml+xml"],
	["ser", "application/java-serialized-object"],
	["setpay", "application/set-payment-initiation"],
	["setreg", "application/set-registration-initiation"],
	["sfd-hdstx", "application/vnd.hydrostatix.sof-data"],
	["sfs", "application/vnd.spotfire.sfs"],
	["sfv", "text/x-sfv"],
	["sgi", "image/sgi"],
	["sgl", "application/vnd.stardivision.writer-global"],
	["sgm", "text/sgml"],
	["sgml", "text/sgml"],
	["sh", "application/x-sh"],
	["shar", "application/x-shar"],
	["shex", "text/shex"],
	["shf", "application/shf+xml"],
	["shtml", "text/html"],
	["sid", "image/x-mrsid-image"],
	["sieve", "application/sieve"],
	["sig", "application/pgp-signature"],
	["sil", "audio/silk"],
	["silo", "model/mesh"],
	["sis", "application/vnd.symbian.install"],
	["sisx", "application/vnd.symbian.install"],
	["sit", "application/x-stuffit"],
	["sitx", "application/x-stuffitx"],
	["siv", "application/sieve"],
	["skd", "application/vnd.koan"],
	["skm", "application/vnd.koan"],
	["skp", "application/vnd.koan"],
	["skt", "application/vnd.koan"],
	["sldm", "application/vnd.ms-powerpoint.slide.macroenabled.12"],
	["sldx", "application/vnd.openxmlformats-officedocument.presentationml.slide"],
	["slim", "text/slim"],
	["slm", "text/slim"],
	["sls", "application/route-s-tsid+xml"],
	["slt", "application/vnd.epson.salt"],
	["sm", "application/vnd.stepmania.stepchart"],
	["smf", "application/vnd.stardivision.math"],
	["smi", "application/smil"],
	["smil", "application/smil"],
	["smv", "video/x-smv"],
	["smzip", "application/vnd.stepmania.package"],
	["snd", "audio/basic"],
	["snf", "application/x-font-snf"],
	["so", "application/octet-stream"],
	["spc", "application/x-pkcs7-certificates"],
	["spdx", "text/spdx"],
	["spf", "application/vnd.yamaha.smaf-phrase"],
	["spl", "application/x-futuresplash"],
	["spot", "text/vnd.in3d.spot"],
	["spp", "application/scvp-vp-response"],
	["spq", "application/scvp-vp-request"],
	["spx", "audio/ogg"],
	["sql", "application/x-sql"],
	["src", "application/x-wais-source"],
	["srt", "application/x-subrip"],
	["sru", "application/sru+xml"],
	["srx", "application/sparql-results+xml"],
	["ssdl", "application/ssdl+xml"],
	["sse", "application/vnd.kodak-descriptor"],
	["ssf", "application/vnd.epson.ssf"],
	["ssml", "application/ssml+xml"],
	["sst", "application/octet-stream"],
	["st", "application/vnd.sailingtracker.track"],
	["stc", "application/vnd.sun.xml.calc.template"],
	["std", "application/vnd.sun.xml.draw.template"],
	["stf", "application/vnd.wt.stf"],
	["sti", "application/vnd.sun.xml.impress.template"],
	["stk", "application/hyperstudio"],
	["stl", "model/stl"],
	["stpx", "model/step+xml"],
	["stpxz", "model/step-xml+zip"],
	["stpz", "model/step+zip"],
	["str", "application/vnd.pg.format"],
	["stw", "application/vnd.sun.xml.writer.template"],
	["styl", "text/stylus"],
	["stylus", "text/stylus"],
	["sub", "text/vnd.dvb.subtitle"],
	["sus", "application/vnd.sus-calendar"],
	["susp", "application/vnd.sus-calendar"],
	["sv4cpio", "application/x-sv4cpio"],
	["sv4crc", "application/x-sv4crc"],
	["svc", "application/vnd.dvb.service"],
	["svd", "application/vnd.svd"],
	["svg", "image/svg+xml"],
	["svgz", "image/svg+xml"],
	["swa", "application/x-director"],
	["swf", "application/x-shockwave-flash"],
	["swi", "application/vnd.aristanetworks.swi"],
	["swidtag", "application/swid+xml"],
	["sxc", "application/vnd.sun.xml.calc"],
	["sxd", "application/vnd.sun.xml.draw"],
	["sxg", "application/vnd.sun.xml.writer.global"],
	["sxi", "application/vnd.sun.xml.impress"],
	["sxm", "application/vnd.sun.xml.math"],
	["sxw", "application/vnd.sun.xml.writer"],
	["t", "text/troff"],
	["t3", "application/x-t3vm-image"],
	["t38", "image/t38"],
	["taglet", "application/vnd.mynfc"],
	["tao", "application/vnd.tao.intent-module-archive"],
	["tap", "image/vnd.tencent.tap"],
	["tar", "application/x-tar"],
	["tcap", "application/vnd.3gpp2.tcap"],
	["tcl", "application/x-tcl"],
	["td", "application/urc-targetdesc+xml"],
	["teacher", "application/vnd.smart.teacher"],
	["tei", "application/tei+xml"],
	["teicorpus", "application/tei+xml"],
	["tex", "application/x-tex"],
	["texi", "application/x-texinfo"],
	["texinfo", "application/x-texinfo"],
	["text", "text/plain"],
	["tfi", "application/thraud+xml"],
	["tfm", "application/x-tex-tfm"],
	["tfx", "image/tiff-fx"],
	["tga", "image/x-tga"],
	["tgz", "application/x-tar"],
	["thmx", "application/vnd.ms-officetheme"],
	["tif", "image/tiff"],
	["tiff", "image/tiff"],
	["tk", "application/x-tcl"],
	["tmo", "application/vnd.tmobile-livetv"],
	["toml", "application/toml"],
	["torrent", "application/x-bittorrent"],
	["tpl", "application/vnd.groove-tool-template"],
	["tpt", "application/vnd.trid.tpt"],
	["tr", "text/troff"],
	["tra", "application/vnd.trueapp"],
	["trig", "application/trig"],
	["trm", "application/x-msterminal"],
	["ts", "video/mp2t"],
	["tsd", "application/timestamped-data"],
	["tsv", "text/tab-separated-values"],
	["ttc", "font/collection"],
	["ttf", "font/ttf"],
	["ttl", "text/turtle"],
	["ttml", "application/ttml+xml"],
	["twd", "application/vnd.simtech-mindmapper"],
	["twds", "application/vnd.simtech-mindmapper"],
	["txd", "application/vnd.genomatix.tuxedo"],
	["txf", "application/vnd.mobius.txf"],
	["txt", "text/plain"],
	["u8dsn", "message/global-delivery-status"],
	["u8hdr", "message/global-headers"],
	["u8mdn", "message/global-disposition-notification"],
	["u8msg", "message/global"],
	["u32", "application/x-authorware-bin"],
	["ubj", "application/ubjson"],
	["udeb", "application/x-debian-package"],
	["ufd", "application/vnd.ufdl"],
	["ufdl", "application/vnd.ufdl"],
	["ulx", "application/x-glulx"],
	["umj", "application/vnd.umajin"],
	["unityweb", "application/vnd.unity"],
	["uoml", "application/vnd.uoml+xml"],
	["uri", "text/uri-list"],
	["uris", "text/uri-list"],
	["urls", "text/uri-list"],
	["usdz", "model/vnd.usdz+zip"],
	["ustar", "application/x-ustar"],
	["utz", "application/vnd.uiq.theme"],
	["uu", "text/x-uuencode"],
	["uva", "audio/vnd.dece.audio"],
	["uvd", "application/vnd.dece.data"],
	["uvf", "application/vnd.dece.data"],
	["uvg", "image/vnd.dece.graphic"],
	["uvh", "video/vnd.dece.hd"],
	["uvi", "image/vnd.dece.graphic"],
	["uvm", "video/vnd.dece.mobile"],
	["uvp", "video/vnd.dece.pd"],
	["uvs", "video/vnd.dece.sd"],
	["uvt", "application/vnd.dece.ttml+xml"],
	["uvu", "video/vnd.uvvu.mp4"],
	["uvv", "video/vnd.dece.video"],
	["uvva", "audio/vnd.dece.audio"],
	["uvvd", "application/vnd.dece.data"],
	["uvvf", "application/vnd.dece.data"],
	["uvvg", "image/vnd.dece.graphic"],
	["uvvh", "video/vnd.dece.hd"],
	["uvvi", "image/vnd.dece.graphic"],
	["uvvm", "video/vnd.dece.mobile"],
	["uvvp", "video/vnd.dece.pd"],
	["uvvs", "video/vnd.dece.sd"],
	["uvvt", "application/vnd.dece.ttml+xml"],
	["uvvu", "video/vnd.uvvu.mp4"],
	["uvvv", "video/vnd.dece.video"],
	["uvvx", "application/vnd.dece.unspecified"],
	["uvvz", "application/vnd.dece.zip"],
	["uvx", "application/vnd.dece.unspecified"],
	["uvz", "application/vnd.dece.zip"],
	["vbox", "application/x-virtualbox-vbox"],
	["vbox-extpack", "application/x-virtualbox-vbox-extpack"],
	["vcard", "text/vcard"],
	["vcd", "application/x-cdlink"],
	["vcf", "text/x-vcard"],
	["vcg", "application/vnd.groove-vcard"],
	["vcs", "text/x-vcalendar"],
	["vcx", "application/vnd.vcx"],
	["vdi", "application/x-virtualbox-vdi"],
	["vds", "model/vnd.sap.vds"],
	["vhd", "application/x-virtualbox-vhd"],
	["vis", "application/vnd.visionary"],
	["viv", "video/vnd.vivo"],
	["vlc", "application/videolan"],
	["vmdk", "application/x-virtualbox-vmdk"],
	["vob", "video/x-ms-vob"],
	["vor", "application/vnd.stardivision.writer"],
	["vox", "application/x-authorware-bin"],
	["vrml", "model/vrml"],
	["vsd", "application/vnd.visio"],
	["vsf", "application/vnd.vsf"],
	["vss", "application/vnd.visio"],
	["vst", "application/vnd.visio"],
	["vsw", "application/vnd.visio"],
	["vtf", "image/vnd.valve.source.texture"],
	["vtt", "text/vtt"],
	["vtu", "model/vnd.vtu"],
	["vxml", "application/voicexml+xml"],
	["w3d", "application/x-director"],
	["wad", "application/x-doom"],
	["wadl", "application/vnd.sun.wadl+xml"],
	["war", "application/java-archive"],
	["wasm", "application/wasm"],
	["wav", "audio/x-wav"],
	["wax", "audio/x-ms-wax"],
	["wbmp", "image/vnd.wap.wbmp"],
	["wbs", "application/vnd.criticaltools.wbs+xml"],
	["wbxml", "application/wbxml"],
	["wcm", "application/vnd.ms-works"],
	["wdb", "application/vnd.ms-works"],
	["wdp", "image/vnd.ms-photo"],
	["weba", "audio/webm"],
	["webapp", "application/x-web-app-manifest+json"],
	["webm", "video/webm"],
	["webmanifest", "application/manifest+json"],
	["webp", "image/webp"],
	["wg", "application/vnd.pmi.widget"],
	["wgt", "application/widget"],
	["wks", "application/vnd.ms-works"],
	["wm", "video/x-ms-wm"],
	["wma", "audio/x-ms-wma"],
	["wmd", "application/x-ms-wmd"],
	["wmf", "image/wmf"],
	["wml", "text/vnd.wap.wml"],
	["wmlc", "application/wmlc"],
	["wmls", "text/vnd.wap.wmlscript"],
	["wmlsc", "application/vnd.wap.wmlscriptc"],
	["wmv", "video/x-ms-wmv"],
	["wmx", "video/x-ms-wmx"],
	["wmz", "application/x-msmetafile"],
	["woff", "font/woff"],
	["woff2", "font/woff2"],
	["word", "application/msword"],
	["wpd", "application/vnd.wordperfect"],
	["wpl", "application/vnd.ms-wpl"],
	["wps", "application/vnd.ms-works"],
	["wqd", "application/vnd.wqd"],
	["wri", "application/x-mswrite"],
	["wrl", "model/vrml"],
	["wsc", "message/vnd.wfa.wsc"],
	["wsdl", "application/wsdl+xml"],
	["wspolicy", "application/wspolicy+xml"],
	["wtb", "application/vnd.webturbo"],
	["wvx", "video/x-ms-wvx"],
	["x3d", "model/x3d+xml"],
	["x3db", "model/x3d+fastinfoset"],
	["x3dbz", "model/x3d+binary"],
	["x3dv", "model/x3d-vrml"],
	["x3dvz", "model/x3d+vrml"],
	["x3dz", "model/x3d+xml"],
	["x32", "application/x-authorware-bin"],
	["x_b", "model/vnd.parasolid.transmit.binary"],
	["x_t", "model/vnd.parasolid.transmit.text"],
	["xaml", "application/xaml+xml"],
	["xap", "application/x-silverlight-app"],
	["xar", "application/vnd.xara"],
	["xav", "application/xcap-att+xml"],
	["xbap", "application/x-ms-xbap"],
	["xbd", "application/vnd.fujixerox.docuworks.binder"],
	["xbm", "image/x-xbitmap"],
	["xca", "application/xcap-caps+xml"],
	["xcs", "application/calendar+xml"],
	["xdf", "application/xcap-diff+xml"],
	["xdm", "application/vnd.syncml.dm+xml"],
	["xdp", "application/vnd.adobe.xdp+xml"],
	["xdssc", "application/dssc+xml"],
	["xdw", "application/vnd.fujixerox.docuworks"],
	["xel", "application/xcap-el+xml"],
	["xenc", "application/xenc+xml"],
	["xer", "application/patch-ops-error+xml"],
	["xfdf", "application/vnd.adobe.xfdf"],
	["xfdl", "application/vnd.xfdl"],
	["xht", "application/xhtml+xml"],
	["xhtml", "application/xhtml+xml"],
	["xhvml", "application/xv+xml"],
	["xif", "image/vnd.xiff"],
	["xl", "application/excel"],
	["xla", "application/vnd.ms-excel"],
	["xlam", "application/vnd.ms-excel.addin.macroEnabled.12"],
	["xlc", "application/vnd.ms-excel"],
	["xlf", "application/xliff+xml"],
	["xlm", "application/vnd.ms-excel"],
	["xls", "application/vnd.ms-excel"],
	["xlsb", "application/vnd.ms-excel.sheet.binary.macroEnabled.12"],
	["xlsm", "application/vnd.ms-excel.sheet.macroEnabled.12"],
	["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
	["xlt", "application/vnd.ms-excel"],
	["xltm", "application/vnd.ms-excel.template.macroEnabled.12"],
	["xltx", "application/vnd.openxmlformats-officedocument.spreadsheetml.template"],
	["xlw", "application/vnd.ms-excel"],
	["xm", "audio/xm"],
	["xml", "application/xml"],
	["xns", "application/xcap-ns+xml"],
	["xo", "application/vnd.olpc-sugar"],
	["xop", "application/xop+xml"],
	["xpi", "application/x-xpinstall"],
	["xpl", "application/xproc+xml"],
	["xpm", "image/x-xpixmap"],
	["xpr", "application/vnd.is-xpr"],
	["xps", "application/vnd.ms-xpsdocument"],
	["xpw", "application/vnd.intercon.formnet"],
	["xpx", "application/vnd.intercon.formnet"],
	["xsd", "application/xml"],
	["xsl", "application/xml"],
	["xslt", "application/xslt+xml"],
	["xsm", "application/vnd.syncml+xml"],
	["xspf", "application/xspf+xml"],
	["xul", "application/vnd.mozilla.xul+xml"],
	["xvm", "application/xv+xml"],
	["xvml", "application/xv+xml"],
	["xwd", "image/x-xwindowdump"],
	["xyz", "chemical/x-xyz"],
	["xz", "application/x-xz"],
	["yaml", "text/yaml"],
	["yang", "application/yang"],
	["yin", "application/yin+xml"],
	["yml", "text/yaml"],
	["ymp", "text/x-suse-ymp"],
	["z", "application/x-compress"],
	["z1", "application/x-zmachine"],
	["z2", "application/x-zmachine"],
	["z3", "application/x-zmachine"],
	["z4", "application/x-zmachine"],
	["z5", "application/x-zmachine"],
	["z6", "application/x-zmachine"],
	["z7", "application/x-zmachine"],
	["z8", "application/x-zmachine"],
	["zaz", "application/vnd.zzazz.deck+xml"],
	["zip", "application/zip"],
	["zir", "application/vnd.zul"],
	["zirz", "application/vnd.zul"],
	["zmm", "application/vnd.handheld-entertainment+xml"],
	["zsh", "text/x-scriptzsh"]
]);
function Nd(e, t) {
	var n = Pd(e);
	if (typeof n.path != "string") {
		var r = e.webkitRelativePath;
		Object.defineProperty(n, "path", {
			value: typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : e.name,
			writable: !1,
			configurable: !1,
			enumerable: !0
		});
	}
	return n;
}
function Pd(e) {
	var t = e.name;
	if (t && t.lastIndexOf(".") !== -1 && !e.type) {
		var n = t.split(".").pop().toLowerCase(), r = Md.get(n);
		r && Object.defineProperty(e, "type", {
			value: r,
			writable: !1,
			configurable: !1,
			enumerable: !0
		});
	}
	return e;
}
// node_modules/.pnpm/file-selector@0.10.0/node_modules/file-selector/dist/es5/file-selector.js
var Fd = [".DS_Store", "Thumbs.db"];
function Id(e) {
	return F(this, void 0, void 0, function() {
		return ve(this, function(t) {
			return zd(e) && Ld(e.dataTransfer) ? [2, Hd(e.dataTransfer, e.type)] : Rd(e) ? [2, Bd(e)] : Array.isArray(e) && e.every(function(e) {
				return "getFile" in e && typeof e.getFile == "function";
			}) ? [2, Vd(e)] : [2, []];
		});
	});
}
function Ld(e) {
	return zd(e);
}
function Rd(e) {
	return zd(e) && zd(e.target);
}
function zd(e) {
	return typeof e == "object" && !!e;
}
function Bd(e) {
	return Wd(e.target.files).map(function(e) {
		return Nd(e);
	});
}
function Vd(e) {
	return F(this, void 0, void 0, function() {
		var t;
		return ve(this, function(n) {
			switch (n.label) {
				case 0: return [4, Promise.all(e.map(function(e) {
					return e.getFile();
				}))];
				case 1: return t = n.sent(), [2, t.map(function(e) {
					return Nd(e);
				})];
			}
		});
	});
}
function Hd(e, t) {
	return F(this, void 0, void 0, function() {
		var n, r;
		return ve(this, function(i) {
			switch (i.label) {
				case 0: return e.items ? (n = Wd(e.items).filter(function(e) {
					return e.kind === "file";
				}), t === "drop" ? [4, Promise.all(n.map(Gd))] : [2, n]) : [3, 2];
				case 1: return r = i.sent(), [2, Ud(Kd(r))];
				case 2: return [2, Ud(Wd(e.files).map(function(e) {
					return Nd(e);
				}))];
			}
		});
	});
}
function Ud(e) {
	return e.filter(function(e) {
		return Fd.indexOf(e.name) === -1;
	});
}
function Wd(e) {
	if (e === null) return [];
	for (var t = [], n = 0; n < e.length; n++) {
		var r = e[n];
		t.push(r);
	}
	return t;
}
function Gd(e) {
	if (typeof e.webkitGetAsEntry != "function") return qd(e);
	var t = e.webkitGetAsEntry();
	return t && t.isDirectory ? Yd(t) : qd(e);
}
function Kd(e) {
	return e.reduce(function(e, t) {
		return me(me([], oe(e), !1), oe(Array.isArray(t) ? Kd(t) : [t]), !1);
	}, []);
}
function qd(e) {
	var t = e.getAsFile();
	if (!t) return Promise.reject(`${e} is not a File`);
	var n = Nd(t);
	return Promise.resolve(n);
}
function Jd(e) {
	return F(this, void 0, void 0, function() {
		return ve(this, function(t) {
			return [2, e.isDirectory ? Yd(e) : Xd(e)];
		});
	});
}
function Yd(e) {
	var t = e.createReader();
	return new Promise(function(e, n) {
		var r = [];
		function i() {
			var a = this;
			t.readEntries(function(t) {
				return F(a, void 0, void 0, function() {
					var a, o, s;
					return ve(this, function(c) {
						switch (c.label) {
							case 0:
								if (t.length) return [3, 5];
								c.label = 1;
							case 1: return c.trys.push([
								1,
								3,
								,
								4
							]), [4, Promise.all(r)];
							case 2: return a = c.sent(), e(a), [3, 4];
							case 3: return o = c.sent(), n(o), [3, 4];
							case 4: return [3, 6];
							case 5: s = Promise.all(t.map(Jd)), r.push(s), i(), c.label = 6;
							case 6: return [2];
						}
					});
				});
			}, function(e) {
				n(e);
			});
		}
		i();
	});
}
function Xd(e) {
	return F(this, void 0, void 0, function() {
		return ve(this, function(t) {
			return [2, new Promise(function(t, n) {
				e.file(function(n) {
					t(Nd(n, e.fullPath));
				}, function(e) {
					n(e);
				});
			})];
		});
	});
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Dropzone/DragError.js
function Zd({ message: e }) {
	return /*#__PURE__*/ I.createElement("div", { className: "pgn__dropzone-error-wrapper" }, e);
}
Zd.propTypes = { message: z.default.oneOfType([z.default.string, z.default.element]).isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Dropzone/GenericError.js
function Qd({ errorMsgs: e, ...t }) {
	return /*#__PURE__*/ I.createElement(sr, {
		variant: "danger",
		icon: yr,
		className: "pgn__dropzone-generic-alert",
		...t
	}, e.map((e) => /*#__PURE__*/ I.createElement("span", { key: e }, e)));
}
Qd.propTypes = { errorMsgs: z.default.arrayOf(z.default.string).isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Dropzone/UploadProgress.js
function $d({ percent: e, variant: t, name: n, onCancel: r }) {
	return t === "spinner" ? /*#__PURE__*/ I.createElement(Xi, {
		animation: "border",
		"aria-live": "polite",
		screenReaderText: `Uploading ${n}, ${e}% done.`,
		"data-testid": "upload-spinner"
	}) : /*#__PURE__*/ I.createElement("div", { className: "w-50" }, /*#__PURE__*/ I.createElement("p", { className: "text-muted" }, /*#__PURE__*/ I.createElement(je, {
		id: "pgn.Dropzone.UploadProgress.uploadLabel",
		defaultMessage: "Uploading {filename}.",
		description: "A text that is shown near a progress bar during file upload in Dropzone component.",
		values: { filename: n }
	})), /*#__PURE__*/ I.createElement("div", { className: "d-flex justify-content-between align-items-center w-100" }, /*#__PURE__*/ I.createElement(Yl, {
		now: e,
		label: `${e}%`,
		variant: "success",
		className: "flex-grow-1",
		"data-testid": "upload-progress-bar"
	}), /*#__PURE__*/ I.createElement(A, {
		variant: "tertiary",
		className: "ml-3",
		onClick: r
	}, /*#__PURE__*/ I.createElement(je, {
		id: "pgn.Dropzone.UploadProgress.cancelLabel",
		defaultMessage: "Cancel",
		description: "Label of a cancel button that is shown during file upload in Dropzone component."
	}))));
}
$d.propTypes = {
	variant: z.default.oneOf(["spinner", "bar"]).isRequired,
	percent: z.default.number.isRequired,
	name: z.default.string.isRequired,
	onCancel: z.default.func.isRequired
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Dropzone/utils.js
var ef = (e) => Object.keys(e).length > 1 || Object.keys(e).length !== 0 && Object.values(e)[0].length > 1, tf = (e) => Object.entries(e).reduce((e, t) => {
	let [n, r] = t, i;
	return i = r.length > 0 ? `${r.join(", ").replaceAll(".", "").toUpperCase()}, ` : n.endsWith("/*") ? `${n.slice(0, -2)}, ` : `${n.split("/").pop().toUpperCase()}, `, e + i;
}, "").slice(0, -2), nf = (e) => {
	if (e === 0) return "0 Bytes";
	let t = 1024, n = [
		"Bytes",
		"KB",
		"MB",
		"GB",
		"TB",
		"PB",
		"EB",
		"ZB",
		"YB"
	], r = Math.floor(Math.log(e) / Math.log(t));
	return `${parseFloat((e / t ** r).toFixed(2))}${n[r]}`;
}, rf = O({
	uploadError: {
		id: "dropzone.Dropzone.uploadError",
		defaultMessage: "A problem occured while uploading your file. Please try again.",
		description: "A message shown in case file upload in Dropzone component results in an error."
	},
	multipleDragged: {
		id: "dropzone.Dropzone.multipleDraggedError",
		defaultMessage: "Only one upload permitted.",
		description: "A message shown when multiple files are dragged over Dropzone."
	},
	invalidSizeLess: {
		id: "dropzone.Dropzone.invalidSizeLessError",
		defaultMessage: "File must be larger than {size}.",
		description: "A message shown when a file with less than minimum allowed size is being uploaded in Dropzone."
	},
	invalidSizeMore: {
		id: "dropzone.Dropzone.invalidSizeMoreError",
		defaultMessage: "File must be less than {size}.",
		description: "A message shown when a file with more than maximum allowed size is being uploaded in Dropzone."
	},
	invalidType: {
		id: "dropzone.Dropzone.invalidType",
		defaultMessage: "The file type must be {count, plural, one {{typeString} file} other {one of {typeString} files}}.",
		description: "A message shown when a file with wrong MIME type is being uploaded."
	},
	unexpectedValidationError: {
		id: "dropzone.Dropzone.unexpectedValidationError",
		defaultMessage: "An unexpected problem occured during file validation. Please try again.",
		description: "A message shown in case file validation in Dropzone component for unknown reason."
	},
	fileSizeBetween: {
		id: "pgn.Dropzone.DefaultContent.fileSizeBetween",
		defaultMessage: "Between {sizeMin} and {sizeMax}",
		description: "A message shown when uploaded file's size must be in given range."
	},
	fileSizeMax: {
		id: "pgn.Dropzone.DefaultContent.fileSizeMax",
		defaultMessage: "Max {sizeMax}",
		description: "A message shown when uploaded file's size must be more than some value."
	},
	fileSizeMin: {
		id: "pgn.Dropzone.DefaultContent.fileSizeMin",
		defaultMessage: "Min {sizeMin}",
		description: "A message shown when uploaded file's size must be more than some value."
	},
	fileTypeRestriction: {
		id: "pgn.Dropzone.DefaultContent.fileTypeRestriction",
		defaultMessage: "Upload {count, plural, one {{firstPart} files} other {{firstPart} or {secondPart} files}}",
		description: "A message shown when uploaded file must be of certain type(s)."
	}
});
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Dropzone/DefaultContent.js
function af({ accept: e, minSize: t, maxSize: n }) {
	let r = y();
	return /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement("div", { className: "pgn__dropzone__upload-icon-wrapper" }, /*#__PURE__*/ I.createElement(ye, {
		src: vr,
		className: "pgn__dropzone__upload-icon"
	})), /*#__PURE__*/ I.createElement("p", null, /*#__PURE__*/ I.createElement(je, {
		id: "pgn.Dropzone.DefaultContent.label",
		description: "A text that appears as a label for input of Dropzone component.",
		defaultMessage: "Drag and drop your file here or click to upload."
	})), [
		e,
		t,
		n
	].some((e) => e) && /*#__PURE__*/ I.createElement("p", { className: "pgn__dropzone__upload-restriction-message" }, (() => {
		let i, a;
		if (e) {
			let t = tf(e), n = t.lastIndexOf(",");
			i = r.formatMessage(rf.fileTypeRestriction, {
				count: n === -1 ? 1 : 2,
				firstPart: n === -1 ? t : t.slice(0, n),
				secondPart: n !== -1 && t.slice(n + 1)
			});
		}
		return t && n && Number.isFinite(n) ? a = r.formatMessage(rf.fileSizeBetween, {
			sizeMin: nf(t),
			sizeMax: nf(n)
		}) : n && Number.isFinite(n) ? a = r.formatMessage(rf.fileSizeMax, { sizeMax: nf(n) }) : t && (a = r.formatMessage(rf.fileSizeMin, { sizeMin: nf(t) })), i && a ? `${i} (${a})` : i || a;
	})()));
}
af.propTypes = {
	accept: z.default.objectOf(z.default.arrayOf(z.default.string)),
	maxSize: z.default.number,
	minSize: z.default.number
}, af.defaultProps = {
	accept: void 0,
	maxSize: void 0,
	minSize: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Dropzone/index.js
function of({ className: e, accept: t, minSize: n, maxSize: r, validator: i, errorMessages: a, progressVariant: o, inputComponent: s, onProcessUpload: c, onUploadProgress: l, onUploadCancel: u, ...d }) {
	let [f, p] = (0, I.useState)(!1), [m, h] = (0, I.useState)([]), [g, _] = (0, I.useState)(0), [v, b] = (0, I.useState)(void 0), [x, S] = (0, I.useState)(void 0), C = y(), { uploadError: w, invalidSizeLess: T, invalidSizeMore: E, invalidType: D, multipleDragged: O } = a, k = async (e) => {
		m && h([]);
		let t = await Id(e);
		t && t.length > 1 && p(!0);
	}, A = () => {
		f && p(!1);
	}, j = (e) => {
		f ? p(!1) : h(e[0].errors.map((e) => {
			switch (e.code) {
				case Ru.FileTooLarge: return E || C.formatMessage(rf.invalidSizeMore, { size: nf(r) });
				case Ru.FileTooSmall: return T || C.formatMessage(rf.invalidSizeLess, { size: nf(n) });
				case Ru.FileInvalidType: return D || C.formatMessage(rf.invalidType, {
					count: ef(t) ? 2 : 1,
					typeString: tf(t)
				});
				default: return C.formatMessage(rf.unexpectedValidationError);
			}
		}));
	}, ee = (e) => {
		let t = Math.round(e.loaded * 100 / e.total);
		_(t), l(t, e);
	}, te = (e) => {
		e.code !== "ERR_CANCELED" && (_(0), h([w || C.formatMessage(rf.uploadError)]));
	}, M = (e) => {
		let t = new AbortController();
		S(t), c({
			fileData: e,
			requestConfig: {
				onUploadProgress: ee,
				signal: t.signal
			},
			handleError: te
		});
	}, ne = async (e) => {
		let t = e[0];
		if (i) {
			let e = await i(t);
			if (e) {
				h([e]);
				return;
			}
		}
		m && h([]);
		let n = new FormData();
		n.append("file", t), b(t.name), M(n);
	}, N = () => {
		x.abort(), _(0), u();
	}, { getRootProps: P, getInputProps: re, isDragActive: ie, isDragReject: ae } = kd({
		multiple: !1,
		maxFiles: 1,
		maxSize: r,
		minSize: n,
		onDragLeave: A,
		onDragEnter: k,
		onDropRejected: j,
		onDropAccepted: ne,
		accept: t,
		disabled: g && g !== 100
	}), oe = () => f ? /*#__PURE__*/ I.createElement(Zd, { message: O || C.formatMessage(rf.multipleDragged) }) : m.length > 0 ? /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement(Qd, { errorMsgs: m }), s || /*#__PURE__*/ I.createElement(af, {
		minSize: n,
		maxSize: r,
		accept: t
	})) : g && g !== 100 ? /*#__PURE__*/ I.createElement($d, {
		variant: o,
		percent: g,
		name: v,
		onCancel: N
	}) : s || /*#__PURE__*/ I.createElement(af, {
		minSize: n,
		maxSize: r,
		accept: t
	});
	return /*#__PURE__*/ I.createElement("div", {
		"data-testid": "dropzone-container",
		...P({ className: (0, R.default)("pgn__dropzone", e, {
			"pgn__dropzone-validation-error": f || m.length > 0 || ae,
			"pgn__dropzone-active": ie && !ae
		}) }),
		...d
	}, /*#__PURE__*/ I.createElement("input", { ...re() }), /*#__PURE__*/ I.createElement("div", { className: "d-flex flex-column justify-content-around align-items-center w-100" }, oe()));
}
of.defaultProps = {
	className: void 0,
	accept: void 0,
	maxSize: Infinity,
	minSize: 0,
	onUploadProgress: () => {},
	onUploadCancel: () => {},
	errorMessages: {
		invalidType: void 0,
		invalidSizeLess: void 0,
		invalidSizeMore: void 0,
		multipleDragged: void 0,
		uploadError: void 0
	},
	progressVariant: "spinner",
	validator: void 0,
	inputComponent: void 0
}, of.propTypes = {
	className: z.default.string,
	accept: z.default.objectOf(z.default.arrayOf(z.default.string)),
	maxSize: z.default.number,
	minSize: z.default.number,
	onUploadProgress: z.default.func,
	onUploadCancel: z.default.func,
	onProcessUpload: z.default.func.isRequired,
	errorMessages: z.default.shape({
		invalidType: z.default.oneOfType([z.default.string, z.default.element]),
		invalidSizeLess: z.default.oneOfType([z.default.string, z.default.element]),
		invalidSizeMore: z.default.oneOfType([z.default.string, z.default.element]),
		multipleDragged: z.default.oneOfType([z.default.string, z.default.element]),
		uploadError: z.default.oneOfType([z.default.string, z.default.element])
	}),
	progressVariant: z.default.oneOf(["spinner", "bar"]),
	validator: z.default.func,
	inputComponent: z.default.oneOfType([z.default.elementType, z.default.node])
};
// node_modules/.pnpm/react-colorful@5.8.1_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-colorful/dist/index.mjs
function sf() {
	return (sf = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(this, arguments);
}
function cf(e, t) {
	if (e == null) return {};
	var n, r, i = {}, a = Object.keys(e);
	for (r = 0; r < a.length; r++) t.indexOf(n = a[r]) >= 0 || (i[n] = e[n]);
	return i;
}
function lf(e) {
	var t = (0, I.useRef)(e), n = (0, I.useRef)(function(e) {
		t.current && t.current(e);
	});
	return t.current = e, n.current;
}
var uf = function(e, t, n) {
	return t === void 0 && (t = 0), n === void 0 && (n = 1), e > n ? n : e < t ? t : e;
}, df = function(e) {
	return "touches" in e;
}, ff = function(e) {
	return e && e.ownerDocument.defaultView || self;
}, pf = function(e, t, n) {
	var r = e.getBoundingClientRect(), i = df(t) ? function(e, t) {
		for (var n = 0; n < e.length; n++) if (e[n].identifier === t) return e[n];
		return e[0];
	}(t.touches, n) : t;
	return {
		left: uf((i.pageX - (r.left + ff(e).pageXOffset)) / r.width),
		top: uf((i.pageY - (r.top + ff(e).pageYOffset)) / r.height)
	};
}, mf = function(e) {
	!df(e) && e.preventDefault();
}, hf = I.memo(function(e) {
	var t = e.onMove, n = e.onKey, r = e.onEnd, i = cf(e, [
		"onMove",
		"onKey",
		"onEnd"
	]), a = (0, I.useRef)(null), o = lf(t), s = lf(n), c = lf(r), l = (0, I.useRef)(null), u = (0, I.useRef)(!1), d = (0, I.useMemo)(function() {
		var e = function(e) {
			mf(e), (df(e) ? e.touches.length > 0 : e.buttons > 0) && a.current ? o(pf(a.current, e, l.current)) : (n(!1), c());
		}, t = function() {
			n(!1), c();
		};
		function n(n) {
			var r = u.current, i = ff(a.current), o = n ? i.addEventListener : i.removeEventListener;
			o(r ? "touchmove" : "mousemove", e), o(r ? "touchend" : "mouseup", t);
		}
		return [
			function(e) {
				var t = e.nativeEvent, r = a.current;
				if (r && (mf(t), !function(e, t) {
					return t && !df(e);
				}(t, u.current) && r)) {
					if (df(t)) {
						u.current = !0;
						var i = t.changedTouches || [];
						i.length && (l.current = i[0].identifier);
					}
					r.focus(), o(pf(r, t, l.current)), n(!0);
				}
			},
			function(e) {
				var t = e.which || e.keyCode;
				t < 37 || t > 40 || (e.preventDefault(), s({
					left: t === 39 ? .05 : t === 37 ? -.05 : 0,
					top: t === 40 ? .05 : t === 38 ? -.05 : 0
				}));
			},
			function(e) {
				var t = e.which || e.keyCode;
				t >= 37 && t <= 40 && c();
			},
			n
		];
	}, [
		s,
		o,
		c
	]), f = d[0], p = d[1], m = d[2], h = d[3];
	return (0, I.useEffect)(function() {
		return h;
	}, [h]), I.createElement("div", sf({}, i, {
		onTouchStart: f,
		onMouseDown: f,
		className: "react-colorful__interactive",
		ref: a,
		onKeyDown: p,
		onKeyUp: m,
		tabIndex: 0,
		role: "slider"
	}));
}), gf = function(e) {
	return e.filter(Boolean).join(" ");
}, _f = function(e) {
	var t = e.color, n = e.left, r = e.top, i = r === void 0 ? .5 : r, a = gf(["react-colorful__pointer", e.className]);
	return I.createElement("div", {
		className: a,
		style: {
			top: 100 * i + "%",
			left: 100 * n + "%"
		}
	}, I.createElement("div", {
		className: "react-colorful__pointer-fill",
		style: { backgroundColor: t }
	}));
}, vf = function(e, t, n) {
	return t === void 0 && (t = 0), n === void 0 && (n = 10 ** t), Math.round(n * e) / n;
}, yf = function(e) {
	return Df(bf(e));
}, bf = function(e) {
	return e[0] === "#" && (e = e.substring(1)), e.length < 6 ? {
		r: parseInt(e[0] + e[0], 16),
		g: parseInt(e[1] + e[1], 16),
		b: parseInt(e[2] + e[2], 16),
		a: e.length === 4 ? vf(parseInt(e[3] + e[3], 16) / 255, 2) : 1
	} : {
		r: parseInt(e.substring(0, 2), 16),
		g: parseInt(e.substring(2, 4), 16),
		b: parseInt(e.substring(4, 6), 16),
		a: e.length === 8 ? vf(parseInt(e.substring(6, 8), 16) / 255, 2) : 1
	};
}, xf = function(e) {
	return Ef(wf(e));
}, Sf = function(e) {
	var t = e.s, n = e.v, r = e.a, i = (200 - t) * n / 100;
	return {
		h: vf(e.h),
		s: vf(i > 0 && i < 200 ? t * n / 100 / (i <= 100 ? i : 200 - i) * 100 : 0),
		l: vf(i / 2),
		a: vf(r, 2)
	};
}, Cf = function(e) {
	var t = Sf(e);
	return "hsl(" + t.h + ", " + t.s + "%, " + t.l + "%)";
}, wf = function(e) {
	var t = e.h, n = e.s, r = e.v, i = e.a;
	t = t / 360 * 6, n /= 100, r /= 100;
	var a = Math.floor(t), o = r * (1 - n), s = r * (1 - (t - a) * n), c = r * (1 - (1 - t + a) * n), l = a % 6;
	return {
		r: vf(255 * [
			r,
			s,
			o,
			o,
			c,
			r
		][l]),
		g: vf(255 * [
			c,
			r,
			r,
			s,
			o,
			o
		][l]),
		b: vf(255 * [
			o,
			o,
			c,
			r,
			r,
			s
		][l]),
		a: vf(i, 2)
	};
}, Tf = function(e) {
	var t = e.toString(16);
	return t.length < 2 ? "0" + t : t;
}, Ef = function(e) {
	var t = e.r, n = e.g, r = e.b, i = e.a, a = i < 1 ? Tf(vf(255 * i)) : "";
	return "#" + Tf(t) + Tf(n) + Tf(r) + a;
}, Df = function(e) {
	var t = e.r, n = e.g, r = e.b, i = e.a, a = Math.max(t, n, r), o = a - Math.min(t, n, r), s = o ? a === t ? (n - r) / o : a === n ? 2 + (r - t) / o : 4 + (t - n) / o : 0;
	return {
		h: 60 * (s < 0 ? s + 6 : s),
		s: a ? o / a * 100 : 0,
		v: a / 255 * 100,
		a: i
	};
}, Of = I.memo(function(e) {
	var t = e.hue, n = e.onChange, r = e.onChangeEnd, i = gf(["react-colorful__hue", e.className]);
	return I.createElement("div", { className: i }, I.createElement(hf, {
		onMove: function(e) {
			n({ h: 360 * e.left });
		},
		onKey: function(e) {
			n({ h: uf(t + 360 * e.left, 0, 360) });
		},
		onEnd: r,
		"aria-label": "Hue",
		"aria-valuenow": vf(t),
		"aria-valuemax": "360",
		"aria-valuemin": "0"
	}, I.createElement(_f, {
		className: "react-colorful__hue-pointer",
		left: t / 360,
		color: Cf({
			h: t,
			s: 100,
			v: 100,
			a: 1
		})
	})));
}), kf = I.memo(function(e) {
	var t = e.hsva, n = e.onChange, r = e.onChangeEnd, i = { backgroundColor: Cf({
		h: t.h,
		s: 100,
		v: 100,
		a: 1
	}) };
	return I.createElement("div", {
		className: "react-colorful__saturation",
		style: i
	}, I.createElement(hf, {
		onMove: function(e) {
			n({
				s: 100 * e.left,
				v: 100 - 100 * e.top
			});
		},
		onKey: function(e) {
			n({
				s: uf(t.s + 100 * e.left, 0, 100),
				v: uf(t.v - 100 * e.top, 0, 100)
			});
		},
		onEnd: r,
		"aria-label": "Color",
		"aria-valuetext": "Saturation " + vf(t.s) + "%, Brightness " + vf(t.v) + "%"
	}, I.createElement(_f, {
		className: "react-colorful__saturation-pointer",
		top: 1 - t.v / 100,
		left: t.s / 100,
		color: Cf(t)
	})));
}), Af = function(e, t) {
	if (e === t) return !0;
	for (var n in e) if (e[n] !== t[n]) return !1;
	return !0;
}, jf = function(e, t) {
	return e.toLowerCase() === t.toLowerCase() || Af(bf(e), bf(t));
};
function Mf(e, t, n, r) {
	var i = lf(n), a = lf(r), o = (0, I.useState)(function() {
		return e.toHsva(t);
	}), s = o[0], c = o[1], l = (0, I.useRef)({
		color: t,
		hsva: s
	}), u = (0, I.useRef)(!1);
	return (0, I.useEffect)(function() {
		if (!e.equal(t, l.current.color)) {
			var n = e.toHsva(t);
			l.current = {
				hsva: n,
				color: t
			}, c(n), u.current = !1;
		}
	}, [t, e]), (0, I.useEffect)(function() {
		var t;
		Af(s, l.current.hsva) || e.equal(t = e.fromHsva(s), l.current.color) || (l.current = {
			hsva: s,
			color: t
		}, i(t), u.current = !0);
	}, [
		s,
		e,
		i
	]), [
		s,
		(0, I.useCallback)(function(e) {
			c(function(t) {
				return Object.assign({}, t, e);
			});
		}, []),
		(0, I.useCallback)(function() {
			u.current && (u.current = !1, a(l.current.color));
		}, [a])
	];
}
var Nf = typeof window < "u" ? I.useLayoutEffect : I.useEffect, Pf = function() {
	return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}, Ff = /* @__PURE__ */ new WeakMap(), If = function(e) {
	Nf(function() {
		var t = e.current;
		if (typeof document < "u" && t) {
			var n = t.getRootNode ? t.getRootNode() : t.ownerDocument, r = n && ("head" in n || "host" in n) ? n : t.ownerDocument;
			if (!Ff.has(r)) {
				var i = "head" in r ? r.head : r, a = (i.ownerDocument || document).createElement("style");
				a.innerHTML = ".react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:\"\";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill-opacity=\".05\"><path d=\"M8 0h8v8H8zM0 8h8v8H0z\"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}";
				var o = Pf();
				o && a.setAttribute("nonce", o), Ff.set(r, a), i.appendChild(a);
			}
		}
	}, []);
}, Lf = function(e) {
	var t = e.className, n = e.colorModel, r = e.color, i = r === void 0 ? n.defaultColor : r, a = e.onChange, o = e.onChangeEnd, s = cf(e, [
		"className",
		"colorModel",
		"color",
		"onChange",
		"onChangeEnd"
	]), c = (0, I.useRef)(null);
	If(c);
	var l = Mf(n, i, a, o), u = l[0], d = l[1], f = l[2], p = gf(["react-colorful", t]);
	return I.createElement("div", sf({}, s, {
		ref: c,
		className: p
	}), I.createElement(kf, {
		hsva: u,
		onChange: d,
		onChangeEnd: f
	}), I.createElement(Of, {
		hue: u.h,
		onChange: d,
		onChangeEnd: f,
		className: "react-colorful__last-control"
	}));
}, Rf = {
	defaultColor: "000",
	toHsva: yf,
	fromHsva: function(e) {
		return xf({
			h: e.h,
			s: e.s,
			v: e.v,
			a: 1
		});
	},
	equal: jf
}, zf = function(e) {
	return I.createElement(Lf, sf({}, e, { colorModel: Rf }));
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/ColorPicker/index.js
function Bf({ color: e, setColor: t, className: n, size: r }) {
	let [i, a, o] = Cl(!1), [s, c] = I.useState(null), l = (e) => /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(e), u = (e) => e.startsWith("#") ? e.slice(0, 7) : `#${e}`.slice(0, 7), [d, f] = I.useState(() => e === "" || l(u(e))), [p, m] = I.useState(() => e === "" ? "" : u(e)), [h, g] = I.useState(() => {
		let t = u(e);
		return l(t) ? t : "#fff";
	}), _ = (e) => {
		if (e === "") {
			f(!0), t(""), m(""), g("#fff");
			return;
		}
		let n = u(e);
		l(n) ? (f(!0), t(n), m(n), g(n)) : (f(!1), m(n), t(n));
	};
	return /*#__PURE__*/ I.createElement(I.Fragment, null, /*#__PURE__*/ I.createElement("span", { className: "d-flex" }, /*#__PURE__*/ I.createElement(ae, {
		placement: "top",
		overlay: /*#__PURE__*/ I.createElement(_e, { id: "color-picker-tooltip" }, "Color picker")
	}, /*#__PURE__*/ I.createElement(A, {
		ref: c,
		className: (0, R.default)(n, "pgn__color-picker", `pgn__color-picker-${r}`),
		style: { ...e && d ? { background: `${e}` } : {} },
		onClick: a
	}))), /*#__PURE__*/ I.createElement(Il, {
		positionRef: s,
		isOpen: i,
		style: { background: "black" },
		onClose: o
	}, /*#__PURE__*/ I.createElement("div", {
		className: "pgn__color-modal rounded shadow",
		style: { textAlign: "start" }
	}, /*#__PURE__*/ I.createElement(zf, {
		color: h,
		onChange: _
	}), /*#__PURE__*/ I.createElement(U.Group, {
		className: "pgn__hex-form",
		size: "sm"
	}, /*#__PURE__*/ I.createElement("div", null, /*#__PURE__*/ I.createElement(U.Label, { className: "pgn__hex-label" }, "Hex"), /*#__PURE__*/ I.createElement(U.Control, {
		className: "pgn__hex-field",
		isInvalid: !d,
		value: p,
		onChange: (e) => _(e.target.value),
		"data-testid": "hex-input",
		spellCheck: "false"
	})), !d && /*#__PURE__*/ I.createElement(U.Control.Feedback, {
		className: "pgn__color-error",
		type: "invalid"
	}, "Colors must be in hexadecimal format.")))));
}
Bf.defaultProps = {
	color: "",
	className: void 0,
	size: "md"
}, Bf.propTypes = {
	color: z.default.string,
	setColor: z.default.func.isRequired,
	className: z.default.string,
	size: z.default.oneOf(["sm", "md"])
};
// src/lib/context.ts
var Vf = (0, I.createContext)(null), Hf = () => (0, I.useContext)(Vf), Uf = function(e) {
	return Wf(e) && !Gf(e);
};
function Wf(e) {
	return !!e && typeof e == "object";
}
function Gf(e) {
	var t = Object.prototype.toString.call(e);
	return t === "[object RegExp]" || t === "[object Date]" || qf(e);
}
var Kf = typeof Symbol == "function" && Symbol.for ? Symbol.for("react.element") : 60103;
function qf(e) {
	return e.$$typeof === Kf;
}
function Jf(e) {
	return Array.isArray(e) ? [] : {};
}
function Yf(e, t) {
	return t.clone !== !1 && t.isMergeableObject(e) ? Qf(Jf(e), e, t) : e;
}
function Xf(e, t, n) {
	return e.concat(t).map(function(e) {
		return Yf(e, n);
	});
}
function Zf(e, t, n) {
	var r = {};
	return n.isMergeableObject(e) && Object.keys(e).forEach(function(t) {
		r[t] = Yf(e[t], n);
	}), Object.keys(t).forEach(function(i) {
		r[i] = !n.isMergeableObject(t[i]) || !e[i] ? Yf(t[i], n) : Qf(e[i], t[i], n);
	}), r;
}
function Qf(e, t, n) {
	n ||= {}, n.arrayMerge = n.arrayMerge || Xf, n.isMergeableObject = n.isMergeableObject || Uf;
	var r = Array.isArray(t);
	return r === Array.isArray(e) ? r ? n.arrayMerge(e, t, n) : Zf(e, t, n) : Yf(t, n);
}
Qf.all = function(e, t) {
	if (!Array.isArray(e)) throw Error("first argument should be an array");
	return e.reduce(function(e, n) {
		return Qf(e, n, t);
	}, {});
};
var $f = Qf, ep = typeof globalThis == "object" && globalThis && globalThis.Object === Object && globalThis, tp = typeof self == "object" && self && self.Object === Object && self, np = ep || tp || Function("return this")(), rp = np.Symbol, ip = Object.prototype, ap = ip.hasOwnProperty, op = ip.toString, sp = rp ? rp.toStringTag : void 0;
function cp(e) {
	var t = ap.call(e, sp), n = e[sp];
	try {
		e[sp] = void 0;
		var r = !0;
	} catch {}
	var i = op.call(e);
	return r && (t ? e[sp] = n : delete e[sp]), i;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
var lp = Object.prototype.toString;
function up(e) {
	return lp.call(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetTag.js
var dp = "[object Null]", fp = "[object Undefined]", pp = rp ? rp.toStringTag : void 0;
function mp(e) {
	return e == null ? e === void 0 ? fp : dp : pp && pp in Object(e) ? cp(e) : up(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overArg.js
function hp(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getPrototype.js
var gp = hp(Object.getPrototypeOf, Object);
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObjectLike.js
function _p(e) {
	return typeof e == "object" && !!e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isPlainObject.js
var vp = "[object Object]", yp = Function.prototype, bp = Object.prototype, xp = yp.toString, Sp = bp.hasOwnProperty, Cp = xp.call(Object);
function wp(e) {
	if (!_p(e) || mp(e) != vp) return !1;
	var t = gp(e);
	if (t === null) return !0;
	var n = Sp.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && xp.call(n) == Cp;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheClear.js
function Tp() {
	this.__data__ = [], this.size = 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/eq.js
function Ep(e, t) {
	return e === t || e !== e && t !== t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assocIndexOf.js
function Dp(e, t) {
	for (var n = e.length; n--;) if (Ep(e[n][0], t)) return n;
	return -1;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheDelete.js
var Op = Array.prototype.splice;
function kp(e) {
	var t = this.__data__, n = Dp(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : Op.call(t, n, 1), --this.size, !0);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheGet.js
function Ap(e) {
	var t = this.__data__, n = Dp(t, e);
	return n < 0 ? void 0 : t[n][1];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheHas.js
function jp(e) {
	return Dp(this.__data__, e) > -1;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheSet.js
function Mp(e, t) {
	var n = this.__data__, r = Dp(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_ListCache.js
function Np(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Np.prototype.clear = Tp, Np.prototype.delete = kp, Np.prototype.get = Ap, Np.prototype.has = jp, Np.prototype.set = Mp;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackClear.js
function Pp() {
	this.__data__ = new Np(), this.size = 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackDelete.js
function Fp(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackGet.js
function Ip(e) {
	return this.__data__.get(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackHas.js
function Lp(e) {
	return this.__data__.has(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
function Rp(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isFunction.js
var zp = "[object AsyncFunction]", Bp = "[object Function]", Vp = "[object GeneratorFunction]", Hp = "[object Proxy]";
function Up(e) {
	if (!Rp(e)) return !1;
	var t = mp(e);
	return t == Bp || t == Vp || t == zp || t == Hp;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_coreJsData.js
var Wp = np["__core-js_shared__"], Gp = function() {
	var e = /[^.]+$/.exec(Wp && Wp.keys && Wp.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function Kp(e) {
	return !!Gp && Gp in e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toSource.js
var qp = Function.prototype.toString;
function Jp(e) {
	if (e != null) {
		try {
			return qp.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNative.js
var Yp = /[\\^$.*+?()[\]{}|]/g, Xp = /^\[object .+?Constructor\]$/, Zp = Function.prototype, Qp = Object.prototype, $p = Zp.toString, em = Qp.hasOwnProperty, tm = RegExp("^" + $p.call(em).replace(Yp, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function nm(e) {
	return !Rp(e) || Kp(e) ? !1 : (Up(e) ? tm : Xp).test(Jp(e));
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getValue.js
function rm(e, t) {
	return e?.[t];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getNative.js
function im(e, t) {
	var n = rm(e, t);
	return nm(n) ? n : void 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Map.js
var am = im(np, "Map"), om = im(Object, "create");
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashClear.js
function sm() {
	this.__data__ = om ? om(null) : {}, this.size = 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashDelete.js
function cm(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashGet.js
var lm = "__lodash_hash_undefined__", um = Object.prototype.hasOwnProperty;
function dm(e) {
	var t = this.__data__;
	if (om) {
		var n = t[e];
		return n === lm ? void 0 : n;
	}
	return um.call(t, e) ? t[e] : void 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashHas.js
var fm = Object.prototype.hasOwnProperty;
function pm(e) {
	var t = this.__data__;
	return om ? t[e] !== void 0 : fm.call(t, e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashSet.js
var mm = "__lodash_hash_undefined__";
function hm(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = om && t === void 0 ? mm : t, this;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Hash.js
function gm(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
gm.prototype.clear = sm, gm.prototype.delete = cm, gm.prototype.get = dm, gm.prototype.has = pm, gm.prototype.set = hm;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheClear.js
function _m() {
	this.size = 0, this.__data__ = {
		hash: new gm(),
		map: new (am || Np)(),
		string: new gm()
	};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKeyable.js
function vm(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMapData.js
function ym(e, t) {
	var n = e.__data__;
	return vm(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheDelete.js
function bm(e) {
	var t = ym(this, e).delete(e);
	return this.size -= +!!t, t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheGet.js
function xm(e) {
	return ym(this, e).get(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheHas.js
function Sm(e) {
	return ym(this, e).has(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheSet.js
function Cm(e, t) {
	var n = ym(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_MapCache.js
function wm(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
wm.prototype.clear = _m, wm.prototype.delete = bm, wm.prototype.get = xm, wm.prototype.has = Sm, wm.prototype.set = Cm;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackSet.js
var Tm = 200;
function Em(e, t) {
	var n = this.__data__;
	if (n instanceof Np) {
		var r = n.__data__;
		if (!am || r.length < Tm - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new wm(r);
	}
	return n.set(e, t), this.size = n.size, this;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Stack.js
function Dm(e) {
	var t = this.__data__ = new Np(e);
	this.size = t.size;
}
Dm.prototype.clear = Pp, Dm.prototype.delete = Fp, Dm.prototype.get = Ip, Dm.prototype.has = Lp, Dm.prototype.set = Em;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayEach.js
function Om(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_defineProperty.js
var km = function() {
	try {
		var e = im(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignValue.js
function Am(e, t, n) {
	t == "__proto__" && km ? km(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignValue.js
var jm = Object.prototype.hasOwnProperty;
function Mm(e, t, n) {
	var r = e[t];
	(!(jm.call(e, t) && Ep(r, n)) || n === void 0 && !(t in e)) && Am(e, t, n);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyObject.js
function Nm(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Am(n, s, c) : Mm(n, s, c);
	}
	return n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTimes.js
function Pm(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsArguments.js
var Fm = "[object Arguments]";
function Im(e) {
	return _p(e) && mp(e) == Fm;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArguments.js
var Lm = Object.prototype, Rm = Lm.hasOwnProperty, zm = Lm.propertyIsEnumerable, Bm = Im(function() {
	return arguments;
}()) ? Im : function(e) {
	return _p(e) && Rm.call(e, "callee") && !zm.call(e, "callee");
}, Vm = Array.isArray;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubFalse.js
function Hm() {
	return !1;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isBuffer.js
var Um = typeof exports == "object" && exports && !exports.nodeType && exports, Wm = Um && typeof module == "object" && module && !module.nodeType && module, Gm = Wm && Wm.exports === Um ? np.Buffer : void 0, Km = (Gm ? Gm.isBuffer : void 0) || Hm, qm = 9007199254740991, Jm = /^(?:0|[1-9]\d*)$/;
function Ym(e, t) {
	var n = typeof e;
	return t ??= qm, !!t && (n == "number" || n != "symbol" && Jm.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isLength.js
var Xm = 9007199254740991;
function Zm(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Xm;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsTypedArray.js
var Qm = "[object Arguments]", $m = "[object Array]", eh = "[object Boolean]", th = "[object Date]", nh = "[object Error]", rh = "[object Function]", ih = "[object Map]", ah = "[object Number]", oh = "[object Object]", sh = "[object RegExp]", ch = "[object Set]", lh = "[object String]", uh = "[object WeakMap]", dh = "[object ArrayBuffer]", fh = "[object DataView]", ph = "[object Float32Array]", mh = "[object Float64Array]", hh = "[object Int8Array]", gh = "[object Int16Array]", _h = "[object Int32Array]", vh = "[object Uint8Array]", yh = "[object Uint8ClampedArray]", bh = "[object Uint16Array]", xh = "[object Uint32Array]", Sh = {};
Sh[ph] = Sh[mh] = Sh[hh] = Sh[gh] = Sh[_h] = Sh[vh] = Sh[yh] = Sh[bh] = Sh[xh] = !0, Sh[Qm] = Sh[$m] = Sh[dh] = Sh[eh] = Sh[fh] = Sh[th] = Sh[nh] = Sh[rh] = Sh[ih] = Sh[ah] = Sh[oh] = Sh[sh] = Sh[ch] = Sh[lh] = Sh[uh] = !1;
function Ch(e) {
	return _p(e) && Zm(e.length) && !!Sh[mp(e)];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnary.js
function wh(e) {
	return function(t) {
		return e(t);
	};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nodeUtil.js
var Th = typeof exports == "object" && exports && !exports.nodeType && exports, Eh = Th && typeof module == "object" && module && !module.nodeType && module, Dh = Eh && Eh.exports === Th && ep.process, Oh = function() {
	try {
		return Eh && Eh.require && Eh.require("util").types || Dh && Dh.binding && Dh.binding("util");
	} catch {}
}(), kh = Oh && Oh.isTypedArray, Ah = kh ? wh(kh) : Ch, jh = Object.prototype.hasOwnProperty;
function Mh(e, t) {
	var n = Vm(e), r = !n && Bm(e), i = !n && !r && Km(e), a = !n && !r && !i && Ah(e), o = n || r || i || a, s = o ? Pm(e.length, String) : [], c = s.length;
	for (var l in e) (t || jh.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Ym(l, c))) && s.push(l);
	return s;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isPrototype.js
var Nh = Object.prototype;
function Ph(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Nh);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeys.js
var Fh = hp(Object.keys, Object), Ih = Object.prototype.hasOwnProperty;
function Lh(e) {
	if (!Ph(e)) return Fh(e);
	var t = [];
	for (var n in Object(e)) Ih.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLike.js
function Rh(e) {
	return e != null && Zm(e.length) && !Up(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keys.js
function zh(e) {
	return Rh(e) ? Mh(e) : Lh(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssign.js
function Bh(e, t) {
	return e && Nm(t, zh(t), e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeysIn.js
function Vh(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeysIn.js
var Hh = Object.prototype.hasOwnProperty;
function Uh(e) {
	if (!Rp(e)) return Vh(e);
	var t = Ph(e), n = [];
	for (var r in e) (r != "constructor" || !t && Hh.call(e, r)) && n.push(r);
	return n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keysIn.js
function Wh(e) {
	return Rh(e) ? Mh(e, !0) : Uh(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignIn.js
function Gh(e, t) {
	return e && Nm(t, Wh(t), e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneBuffer.js
var Kh = typeof exports == "object" && exports && !exports.nodeType && exports, qh = Kh && typeof module == "object" && module && !module.nodeType && module, Jh = qh && qh.exports === Kh ? np.Buffer : void 0, Yh = Jh ? Jh.allocUnsafe : void 0;
function Xh(e, t) {
	if (t) return e.slice();
	var n = e.length, r = Yh ? Yh(n) : new e.constructor(n);
	return e.copy(r), r;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyArray.js
function Zh(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayFilter.js
function Qh(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubArray.js
function $h() {
	return [];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbols.js
var eg = Object.prototype.propertyIsEnumerable, tg = Object.getOwnPropertySymbols, ng = tg ? function(e) {
	return e == null ? [] : (e = Object(e), Qh(tg(e), function(t) {
		return eg.call(e, t);
	}));
} : $h;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbols.js
function rg(e, t) {
	return Nm(e, ng(e), t);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayPush.js
function ig(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbolsIn.js
var ag = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) ig(t, ng(e)), e = gp(e);
	return t;
} : $h;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbolsIn.js
function og(e, t) {
	return Nm(e, ag(e), t);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetAllKeys.js
function sg(e, t, n) {
	var r = t(e);
	return Vm(e) ? r : ig(r, n(e));
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeys.js
function cg(e) {
	return sg(e, zh, ng);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeysIn.js
function lg(e) {
	return sg(e, Wh, ag);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_DataView.js
var ug = im(np, "DataView"), dg = im(np, "Promise"), fg = im(np, "Set"), pg = im(np, "WeakMap"), mg = "[object Map]", hg = "[object Object]", gg = "[object Promise]", _g = "[object Set]", vg = "[object WeakMap]", yg = "[object DataView]", bg = Jp(ug), xg = Jp(am), Sg = Jp(dg), Cg = Jp(fg), wg = Jp(pg), Tg = mp;
(ug && Tg(new ug(/* @__PURE__ */ new ArrayBuffer(1))) != yg || am && Tg(new am()) != mg || dg && Tg(dg.resolve()) != gg || fg && Tg(new fg()) != _g || pg && Tg(new pg()) != vg) && (Tg = function(e) {
	var t = mp(e), n = t == hg ? e.constructor : void 0, r = n ? Jp(n) : "";
	if (r) switch (r) {
		case bg: return yg;
		case xg: return mg;
		case Sg: return gg;
		case Cg: return _g;
		case wg: return vg;
	}
	return t;
});
var Eg = Tg, Dg = Object.prototype.hasOwnProperty;
function Og(e) {
	var t = e.length, n = new e.constructor(t);
	return t && typeof e[0] == "string" && Dg.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Uint8Array.js
var kg = np.Uint8Array;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneArrayBuffer.js
function Ag(e) {
	var t = new e.constructor(e.byteLength);
	return new kg(t).set(new kg(e)), t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneDataView.js
function jg(e, t) {
	var n = t ? Ag(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneRegExp.js
var Mg = /\w*$/;
function Ng(e) {
	var t = new e.constructor(e.source, Mg.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneSymbol.js
var Pg = rp ? rp.prototype : void 0, Fg = Pg ? Pg.valueOf : void 0;
function Ig(e) {
	return Fg ? Object(Fg.call(e)) : {};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneTypedArray.js
function Lg(e, t) {
	var n = t ? Ag(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneByTag.js
var Rg = "[object Boolean]", zg = "[object Date]", Bg = "[object Map]", Vg = "[object Number]", Hg = "[object RegExp]", Ug = "[object Set]", Wg = "[object String]", Gg = "[object Symbol]", Kg = "[object ArrayBuffer]", qg = "[object DataView]", Jg = "[object Float32Array]", Yg = "[object Float64Array]", Xg = "[object Int8Array]", Zg = "[object Int16Array]", Qg = "[object Int32Array]", $g = "[object Uint8Array]", e_ = "[object Uint8ClampedArray]", t_ = "[object Uint16Array]", n_ = "[object Uint32Array]";
function r_(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case Kg: return Ag(e);
		case Rg:
		case zg: return new r(+e);
		case qg: return jg(e, n);
		case Jg:
		case Yg:
		case Xg:
		case Zg:
		case Qg:
		case $g:
		case e_:
		case t_:
		case n_: return Lg(e, n);
		case Bg: return new r();
		case Vg:
		case Wg: return new r(e);
		case Hg: return Ng(e);
		case Ug: return new r();
		case Gg: return Ig(e);
	}
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseCreate.js
var i_ = Object.create, a_ = function() {
	function e() {}
	return function(t) {
		if (!Rp(t)) return {};
		if (i_) return i_(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneObject.js
function o_(e) {
	return typeof e.constructor == "function" && !Ph(e) ? a_(gp(e)) : {};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMap.js
var s_ = "[object Map]";
function c_(e) {
	return _p(e) && Eg(e) == s_;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isMap.js
var l_ = Oh && Oh.isMap, u_ = l_ ? wh(l_) : c_, d_ = "[object Set]";
function f_(e) {
	return _p(e) && Eg(e) == d_;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSet.js
var p_ = Oh && Oh.isSet, m_ = p_ ? wh(p_) : f_, h_ = 1, g_ = 2, __ = 4, v_ = "[object Arguments]", y_ = "[object Array]", b_ = "[object Boolean]", x_ = "[object Date]", S_ = "[object Error]", C_ = "[object Function]", w_ = "[object GeneratorFunction]", T_ = "[object Map]", E_ = "[object Number]", D_ = "[object Object]", O_ = "[object RegExp]", k_ = "[object Set]", A_ = "[object String]", j_ = "[object Symbol]", M_ = "[object WeakMap]", N_ = "[object ArrayBuffer]", P_ = "[object DataView]", F_ = "[object Float32Array]", I_ = "[object Float64Array]", L_ = "[object Int8Array]", R_ = "[object Int16Array]", z_ = "[object Int32Array]", B_ = "[object Uint8Array]", V_ = "[object Uint8ClampedArray]", H_ = "[object Uint16Array]", U_ = "[object Uint32Array]", G = {};
G[v_] = G[y_] = G[N_] = G[P_] = G[b_] = G[x_] = G[F_] = G[I_] = G[L_] = G[R_] = G[z_] = G[T_] = G[E_] = G[D_] = G[O_] = G[k_] = G[A_] = G[j_] = G[B_] = G[V_] = G[H_] = G[U_] = !0, G[S_] = G[C_] = G[M_] = !1;
function W_(e, t, n, r, i, a) {
	var o, s = t & h_, c = t & g_, l = t & __;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!Rp(e)) return e;
	var u = Vm(e);
	if (u) {
		if (o = Og(e), !s) return Zh(e, o);
	} else {
		var d = Eg(e), f = d == C_ || d == w_;
		if (Km(e)) return Xh(e, s);
		if (d == D_ || d == v_ || f && !i) {
			if (o = c || f ? {} : o_(e), !s) return c ? og(e, Gh(o, e)) : rg(e, Bh(o, e));
		} else {
			if (!G[d]) return i ? e : {};
			o = r_(e, d, s);
		}
	}
	a ||= new Dm();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), m_(e) ? e.forEach(function(r) {
		o.add(W_(r, t, n, r, e, a));
	}) : u_(e) && e.forEach(function(r, i) {
		o.set(i, W_(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? lg : cg : c ? Wh : zh)(e);
	return Om(m || e, function(r, i) {
		m && (i = r, r = e[i]), Mm(o, i, W_(r, t, n, i, e, a));
	}), o;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/cloneDeep.js
var G_ = 1, K_ = 4;
function q_(e) {
	return W_(e, G_ | K_);
}
// node_modules/.pnpm/tiny-warning@1.0.3/node_modules/tiny-warning/dist/tiny-warning.esm.js
var J_ = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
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
})))()), Y_ = 4;
function X_(e) {
	return W_(e, Y_);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayMap.js
function Z_(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSymbol.js
var Q_ = "[object Symbol]";
function $_(e) {
	return typeof e == "symbol" || _p(e) && mp(e) == Q_;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/memoize.js
var ev = "Expected a function";
function tv(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(ev);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (tv.Cache || wm)(), n;
}
tv.Cache = wm;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_memoizeCapped.js
var nv = 500;
function rv(e) {
	var t = tv(e, function(e) {
		return n.size === nv && n.clear(), e;
	}), n = t.cache;
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToPath.js
var iv = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, av = /\\(\\)?/g, ov = rv(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(iv, function(e, n, r, i) {
		t.push(r ? i.replace(av, "$1") : n || e);
	}), t;
}), sv = 1 / 0;
function cv(e) {
	if (typeof e == "string" || $_(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -sv ? "-0" : t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseToString.js
var lv = 1 / 0, uv = rp ? rp.prototype : void 0, dv = uv ? uv.toString : void 0;
function fv(e) {
	if (typeof e == "string") return e;
	if (Vm(e)) return Z_(e, fv) + "";
	if ($_(e)) return dv ? dv.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -lv ? "-0" : t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toString.js
function pv(e) {
	return e == null ? "" : fv(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toPath.js
function mv(e) {
	return Vm(e) ? Z_(e, cv) : $_(e) ? [e] : Zh(ov(pv(e)));
}
// node_modules/.pnpm/formik@2.4.9_@types+react@18.3.31_react@18.3.1/node_modules/formik/dist/formik.esm.js
function hv() {
	return hv = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, hv.apply(this, arguments);
}
function gv(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
function _v(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
function vv(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
var yv = /*#__PURE__*/ (0, I.createContext)(void 0);
yv.displayName = "FormikContext";
var bv = yv.Provider, xv = yv.Consumer;
function Sv() {
	return (0, I.useContext)(yv);
}
var Cv = function(e) {
	return Array.isArray(e) && e.length === 0;
}, wv = function(e) {
	return typeof e == "function";
}, Tv = function(e) {
	return typeof e == "object" && !!e;
}, Ev = function(e) {
	return String(Math.floor(Number(e))) === e;
}, Dv = function(e) {
	return Object.prototype.toString.call(e) === "[object String]";
}, Ov = function(e) {
	return I.Children.count(e) === 0;
}, kv = function(e) {
	return Tv(e) && wv(e.then);
};
function Av(e, t, n, r) {
	r === void 0 && (r = 0);
	for (var i = mv(t); e && r < i.length;) e = e[i[r++]];
	return r !== i.length && !e || e === void 0 ? n : e;
}
function jv(e, t, n) {
	for (var r = X_(e), i = r, a = 0, o = mv(t); a < o.length - 1; a++) {
		var s = o[a], c = Av(e, o.slice(0, a + 1));
		if (c && (Tv(c) || Array.isArray(c))) i = i[s] = X_(c);
		else {
			var l = o[a + 1];
			i = i[s] = Ev(l) && Number(l) >= 0 ? [] : {};
		}
	}
	return (a === 0 ? e : i)[o[a]] === n ? e : (n === void 0 ? delete i[o[a]] : i[o[a]] = n, a === 0 && n === void 0 && delete r[o[a]], r);
}
function Mv(e, t, n, r) {
	n === void 0 && (n = /* @__PURE__ */ new WeakMap()), r === void 0 && (r = {});
	for (var i = 0, a = Object.keys(e); i < a.length; i++) {
		var o = a[i], s = e[o];
		Tv(s) ? n.get(s) || (n.set(s, !0), r[o] = Array.isArray(s) ? [] : {}, Mv(s, t, n, r[o])) : r[o] = t;
	}
	return r;
}
function Nv(e, t) {
	switch (t.type) {
		case "SET_VALUES": return hv({}, e, { values: t.payload });
		case "SET_TOUCHED": return hv({}, e, { touched: t.payload });
		case "SET_ERRORS": return (0, J_.default)(e.errors, t.payload) ? e : hv({}, e, { errors: t.payload });
		case "SET_STATUS": return hv({}, e, { status: t.payload });
		case "SET_ISSUBMITTING": return hv({}, e, { isSubmitting: t.payload });
		case "SET_ISVALIDATING": return hv({}, e, { isValidating: t.payload });
		case "SET_FIELD_VALUE": return hv({}, e, { values: jv(e.values, t.payload.field, t.payload.value) });
		case "SET_FIELD_TOUCHED": return hv({}, e, { touched: jv(e.touched, t.payload.field, t.payload.value) });
		case "SET_FIELD_ERROR": return hv({}, e, { errors: jv(e.errors, t.payload.field, t.payload.value) });
		case "RESET_FORM": return hv({}, e, t.payload);
		case "SET_FORMIK_STATE": return t.payload(e);
		case "SUBMIT_ATTEMPT": return hv({}, e, {
			touched: Mv(e.values, !0),
			isSubmitting: !0,
			submitCount: e.submitCount + 1
		});
		case "SUBMIT_FAILURE": return hv({}, e, { isSubmitting: !1 });
		case "SUBMIT_SUCCESS": return hv({}, e, { isSubmitting: !1 });
		default: return e;
	}
}
var Pv = {}, Fv = {};
function Iv(e) {
	var t = e.validateOnChange, n = t === void 0 || t, r = e.validateOnBlur, i = r === void 0 || r, a = e.validateOnMount, o = a !== void 0 && a, s = e.isInitialValid, c = e.enableReinitialize, l = c !== void 0 && c, u = e.onSubmit, d = _v(e, [
		"validateOnChange",
		"validateOnBlur",
		"validateOnMount",
		"isInitialValid",
		"enableReinitialize",
		"onSubmit"
	]), f = hv({
		validateOnChange: n,
		validateOnBlur: i,
		validateOnMount: o,
		onSubmit: u
	}, d), p = (0, I.useRef)(f.initialValues), m = (0, I.useRef)(f.initialErrors || Pv), h = (0, I.useRef)(f.initialTouched || Fv), g = (0, I.useRef)(f.initialStatus), _ = (0, I.useRef)(!1), v = (0, I.useRef)({});
	(0, I.useEffect)(function() {
		return _.current = !0, function() {
			_.current = !1;
		};
	}, []);
	var y = (0, I.useState)(0)[1], b = (0, I.useRef)({
		values: q_(f.initialValues),
		errors: q_(f.initialErrors) || Pv,
		touched: q_(f.initialTouched) || Fv,
		status: q_(f.initialStatus),
		isSubmitting: !1,
		isValidating: !1,
		submitCount: 0
	}), x = b.current, S = (0, I.useCallback)(function(e) {
		var t = b.current;
		b.current = Nv(t, e), t !== b.current && y(function(e) {
			return e + 1;
		});
	}, []), C = (0, I.useCallback)(function(e, t) {
		return new Promise(function(n, r) {
			var i = f.validate(e, t);
			i == null ? n(Pv) : kv(i) ? i.then(function(e) {
				n(e || Pv);
			}, function(e) {
				r(e);
			}) : n(i);
		});
	}, [f.validate]), w = (0, I.useCallback)(function(e, t) {
		var n = f.validationSchema, r = wv(n) ? n(t) : n, i = t && r.validateAt ? r.validateAt(t, e) : zv(e, r);
		return new Promise(function(e, t) {
			i.then(function() {
				e(Pv);
			}, function(n) {
				n.name === "ValidationError" ? e(Rv(n)) : t(n);
			});
		});
	}, [f.validationSchema]), T = (0, I.useCallback)(function(e, t) {
		return new Promise(function(n) {
			return n(v.current[e].validate(t));
		});
	}, []), E = (0, I.useCallback)(function(e) {
		var t = Object.keys(v.current).filter(function(e) {
			return wv(v.current[e].validate);
		}), n = t.length > 0 ? t.map(function(t) {
			return T(t, Av(e, t));
		}) : [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
		return Promise.all(n).then(function(e) {
			return e.reduce(function(e, n, r) {
				return n === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || n && (e = jv(e, t[r], n)), e;
			}, {});
		});
	}, [T]), D = (0, I.useCallback)(function(e) {
		return Promise.all([
			E(e),
			f.validationSchema ? w(e) : {},
			f.validate ? C(e) : {}
		]).then(function(e) {
			var t = e[0], n = e[1], r = e[2];
			return $f.all([
				t,
				n,
				r
			], { arrayMerge: Vv });
		});
	}, [
		f.validate,
		f.validationSchema,
		E,
		C,
		w
	]), O = Gv(function(e) {
		return e === void 0 && (e = x.values), S({
			type: "SET_ISVALIDATING",
			payload: !0
		}), D(e).then(function(e) {
			return _.current && (S({
				type: "SET_ISVALIDATING",
				payload: !1
			}), S({
				type: "SET_ERRORS",
				payload: e
			})), e;
		});
	});
	(0, I.useEffect)(function() {
		o && _.current === !0 && (0, J_.default)(p.current, f.initialValues) && O(p.current);
	}, [o, O]);
	var k = (0, I.useCallback)(function(e) {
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
			var o = f.onReset(x.values, F);
			kv(o) ? o.then(a) : a();
		} else a();
	}, [
		f.initialErrors,
		f.initialStatus,
		f.initialTouched,
		f.onReset
	]);
	(0, I.useEffect)(function() {
		_.current === !0 && !(0, J_.default)(p.current, f.initialValues) && l && (p.current = f.initialValues, k(), o && O(p.current));
	}, [
		l,
		f.initialValues,
		k,
		o,
		O
	]), (0, I.useEffect)(function() {
		l && _.current === !0 && !(0, J_.default)(m.current, f.initialErrors) && (m.current = f.initialErrors || Pv, S({
			type: "SET_ERRORS",
			payload: f.initialErrors || Pv
		}));
	}, [l, f.initialErrors]), (0, I.useEffect)(function() {
		l && _.current === !0 && !(0, J_.default)(h.current, f.initialTouched) && (h.current = f.initialTouched || Fv, S({
			type: "SET_TOUCHED",
			payload: f.initialTouched || Fv
		}));
	}, [l, f.initialTouched]), (0, I.useEffect)(function() {
		l && _.current === !0 && !(0, J_.default)(g.current, f.initialStatus) && (g.current = f.initialStatus, S({
			type: "SET_STATUS",
			payload: f.initialStatus
		}));
	}, [
		l,
		f.initialStatus,
		f.initialTouched
	]);
	var A = Gv(function(e) {
		if (v.current[e] && wv(v.current[e].validate)) {
			var t = Av(x.values, e), n = v.current[e].validate(t);
			return kv(n) ? (S({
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
					value: Av(t, e)
				}
			}), S({
				type: "SET_ISVALIDATING",
				payload: !1
			});
		})) : Promise.resolve();
	}), j = (0, I.useCallback)(function(e, t) {
		var n = t.validate;
		v.current[e] = { validate: n };
	}, []), ee = (0, I.useCallback)(function(e) {
		delete v.current[e];
	}, []), te = Gv(function(e, t) {
		return S({
			type: "SET_TOUCHED",
			payload: e
		}), (t === void 0 ? i : t) ? O(x.values) : Promise.resolve();
	}), M = (0, I.useCallback)(function(e) {
		S({
			type: "SET_ERRORS",
			payload: e
		});
	}, []), ne = Gv(function(e, t) {
		var r = wv(e) ? e(x.values) : e;
		return S({
			type: "SET_VALUES",
			payload: r
		}), (t === void 0 ? n : t) ? O(r) : Promise.resolve();
	}), N = (0, I.useCallback)(function(e, t) {
		S({
			type: "SET_FIELD_ERROR",
			payload: {
				field: e,
				value: t
			}
		});
	}, []), P = Gv(function(e, t, r) {
		var i = wv(t) ? t(Av(x.values, e)) : t;
		return S({
			type: "SET_FIELD_VALUE",
			payload: {
				field: e,
				value: i
			}
		}), (r === void 0 ? n : r) ? O(jv(x.values, e, i)) : Promise.resolve();
	}), re = (0, I.useCallback)(function(e, t) {
		var n = t, r = e, i;
		if (!Dv(e)) {
			e.persist && e.persist();
			var a = e.target ? e.target : e.currentTarget, o = a.type, s = a.name, c = a.id, l = a.value, u = a.checked;
			a.outerHTML;
			var d = a.options, f = a.multiple;
			n = t || s || c, r = /number|range/.test(o) ? (i = parseFloat(l), isNaN(i) ? "" : i) : /checkbox/.test(o) ? Uv(Av(x.values, n), u, l) : d && f ? Hv(d) : l;
		}
		n && P(n, r);
	}, [P, x.values]), ie = Gv(function(e) {
		if (Dv(e)) return function(t) {
			return re(t, e);
		};
		re(e);
	}), ae = Gv(function(e, t, n) {
		return t === void 0 && (t = !0), S({
			type: "SET_FIELD_TOUCHED",
			payload: {
				field: e,
				value: t
			}
		}), (n === void 0 ? i : n) ? O(x.values) : Promise.resolve();
	}), oe = (0, I.useCallback)(function(e, t) {
		e.persist && e.persist();
		var n = e.target, r = n.name, i = n.id;
		n.outerHTML, ae(t || r || i, !0);
	}, [ae]), se = Gv(function(e) {
		if (Dv(e)) return function(t) {
			return oe(t, e);
		};
		oe(e);
	}), ce = (0, I.useCallback)(function(e) {
		wv(e) ? S({
			type: "SET_FORMIK_STATE",
			payload: e
		}) : S({
			type: "SET_FORMIK_STATE",
			payload: function() {
				return e;
			}
		});
	}, []), le = (0, I.useCallback)(function(e) {
		S({
			type: "SET_STATUS",
			payload: e
		});
	}, []), ue = (0, I.useCallback)(function(e) {
		S({
			type: "SET_ISSUBMITTING",
			payload: e
		});
	}, []), de = Gv(function() {
		return S({ type: "SUBMIT_ATTEMPT" }), O().then(function(e) {
			var t = e instanceof Error;
			if (!t && Object.keys(e).length === 0) {
				var n;
				try {
					if (n = pe(), n === void 0) return;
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
	}), fe = Gv(function(e) {
		e && e.preventDefault && wv(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && wv(e.stopPropagation) && e.stopPropagation(), de().catch(function(e) {
			console.warn("Warning: An unhandled error was caught from submitForm()", e);
		});
	}), F = {
		resetForm: k,
		validateForm: O,
		validateField: A,
		setErrors: M,
		setFieldError: N,
		setFieldTouched: ae,
		setFieldValue: P,
		setStatus: le,
		setSubmitting: ue,
		setTouched: te,
		setValues: ne,
		setFormikState: ce,
		submitForm: de
	}, pe = Gv(function() {
		return u(x.values, F);
	}), me = Gv(function(e) {
		e && e.preventDefault && wv(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && wv(e.stopPropagation) && e.stopPropagation(), k();
	}), he = (0, I.useCallback)(function(e) {
		return {
			value: Av(x.values, e),
			error: Av(x.errors, e),
			touched: !!Av(x.touched, e),
			initialValue: Av(p.current, e),
			initialTouched: !!Av(h.current, e),
			initialError: Av(m.current, e)
		};
	}, [
		x.errors,
		x.touched,
		x.values
	]), ge = (0, I.useCallback)(function(e) {
		return {
			setValue: function(t, n) {
				return P(e, t, n);
			},
			setTouched: function(t, n) {
				return ae(e, t, n);
			},
			setError: function(t) {
				return N(e, t);
			}
		};
	}, [
		P,
		ae,
		N
	]), _e = (0, I.useCallback)(function(e) {
		var t = Tv(e), n = t ? e.name : e, r = Av(x.values, n), i = {
			name: n,
			value: r,
			onChange: ie,
			onBlur: se
		};
		if (t) {
			var a = e.type, o = e.value, s = e.as, c = e.multiple;
			a === "checkbox" ? o === void 0 ? i.checked = !!r : (i.checked = !!(Array.isArray(r) && ~r.indexOf(o)), i.value = o) : a === "radio" ? (i.checked = r === o, i.value = o) : s === "select" && c && (i.value = i.value || [], i.multiple = !0);
		}
		return i;
	}, [
		se,
		ie,
		x.values
	]), ve = (0, I.useMemo)(function() {
		return !(0, J_.default)(p.current, x.values);
	}, [p.current, x.values]), ye = (0, I.useMemo)(function() {
		return s === void 0 || ve ? x.errors && Object.keys(x.errors).length === 0 : s !== !1 && wv(s) ? s(f) : s;
	}, [
		s,
		ve,
		x.errors,
		f
	]);
	return hv({}, x, {
		initialValues: p.current,
		initialErrors: m.current,
		initialTouched: h.current,
		initialStatus: g.current,
		handleBlur: se,
		handleChange: ie,
		handleReset: me,
		handleSubmit: fe,
		resetForm: k,
		setErrors: M,
		setFormikState: ce,
		setFieldTouched: ae,
		setFieldValue: P,
		setFieldError: N,
		setStatus: le,
		setSubmitting: ue,
		setTouched: te,
		setValues: ne,
		submitForm: de,
		validateForm: O,
		validateField: A,
		isValid: ye,
		dirty: ve,
		unregisterField: ee,
		registerField: j,
		getFieldProps: _e,
		getFieldMeta: he,
		getFieldHelpers: ge,
		validateOnBlur: i,
		validateOnChange: n,
		validateOnMount: o
	});
}
function Lv(e) {
	var t = Iv(e), n = e.component, r = e.children, i = e.render, a = e.innerRef;
	return (0, I.useImperativeHandle)(a, function() {
		return t;
	}), (0, I.createElement)(bv, { value: t }, n ? (0, I.createElement)(n, t) : i ? i(t) : r ? wv(r) ? r(t) : Ov(r) ? null : I.Children.only(r) : null);
}
function Rv(e) {
	var t = {};
	if (e.inner) {
		if (e.inner.length === 0) return jv(t, e.path, e.message);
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
			Av(t, o.path) || (t = jv(t, o.path, o.message));
		}
	}
	return t;
}
function zv(e, t, n, r) {
	n === void 0 && (n = !1);
	var i = Bv(e);
	return t[n ? "validateSync" : "validate"](i, {
		abortEarly: !1,
		context: r || i
	});
}
function Bv(e) {
	var t = Array.isArray(e) ? [] : {};
	for (var n in e) if (Object.prototype.hasOwnProperty.call(e, n)) {
		var r = String(n);
		t[r] = Array.isArray(e[r]) === !0 ? e[r].map(function(e) {
			return Array.isArray(e) === !0 || wp(e) ? Bv(e) : e === "" ? void 0 : e;
		}) : wp(e[r]) ? Bv(e[r]) : e[r] === "" ? void 0 : e[r];
	}
	return t;
}
function Vv(e, t, n) {
	var r = e.slice();
	return t.forEach(function(t, i) {
		r[i] === void 0 ? r[i] = n.clone !== !1 && n.isMergeableObject(t) ? $f(Array.isArray(t) ? [] : {}, t, n) : t : n.isMergeableObject(t) ? r[i] = $f(e[i], t, n) : e.indexOf(t) === -1 && r.push(t);
	}), r;
}
function Hv(e) {
	return Array.from(e).filter(function(e) {
		return e.selected;
	}).map(function(e) {
		return e.value;
	});
}
function Uv(e, t, n) {
	if (typeof e == "boolean") return !!t;
	var r = [], i = !1, a = -1;
	if (Array.isArray(e)) r = e, a = e.indexOf(n), i = a >= 0;
	else if (!n || n == "true" || n == "false") return !!t;
	return t && n && !i ? r.concat(n) : i ? r.slice(0, a).concat(r.slice(a + 1)) : r;
}
var Wv = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? I.useLayoutEffect : I.useEffect;
function Gv(e) {
	var t = (0, I.useRef)(e);
	return Wv(function() {
		t.current = e;
	}), (0, I.useCallback)(function() {
		var e = [...arguments];
		return t.current.apply(void 0, e);
	}, []);
}
var Kv = /*#__PURE__*/ (0, I.forwardRef)(function(e, t) {
	var n = e.action, r = _v(e, ["action"]), i = n ?? "#", a = Sv(), o = a.handleReset, s = a.handleSubmit;
	return (0, I.createElement)("form", hv({
		onSubmit: s,
		ref: t,
		onReset: o,
		action: i
	}, r));
});
Kv.displayName = "Form";
function qv(e) {
	var t = function(t) {
		return (0, I.createElement)(xv, null, function(n) {
			return (0, I.createElement)(e, hv({}, t, { formik: n }));
		});
	}, n = e.displayName || e.name || e.constructor && e.constructor.name || "Component";
	return t.WrappedComponent = e, t.displayName = "FormikConnect(" + n + ")", (0, Ne.default)(t, e);
}
var Jv = function(e, t, n) {
	var r = Qv(e), i = r[t];
	return r.splice(t, 1), r.splice(n, 0, i), r;
}, Yv = function(e, t, n) {
	var r = Qv(e), i = r[t];
	return r[t] = r[n], r[n] = i, r;
}, Xv = function(e, t, n) {
	var r = Qv(e);
	return r.splice(t, 0, n), r;
}, Zv = function(e, t, n) {
	var r = Qv(e);
	return r[t] = n, r;
}, Qv = function(e) {
	if (!e) return [];
	if (Array.isArray(e)) return [].concat(e);
	var t = Object.keys(e).map(function(e) {
		return parseInt(e);
	}).reduce(function(e, t) {
		return t > e ? t : e;
	}, 0);
	return Array.from(hv({}, e, { length: t + 1 }));
}, $v = function(e, t) {
	var n = typeof e == "function" ? e : t;
	return function(e) {
		return Array.isArray(e) || Tv(e) ? n(Qv(e)) : e;
	};
}, ey = /*#__PURE__*/ function(e) {
	gv(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.updateArrayField = function(e, t, r) {
			var i = n.props, a = i.name, o = i.formik.setFormikState;
			o(function(n) {
				var i = $v(r, e), o = $v(t, e), s = jv(n.values, a, e(Av(n.values, a))), c = r ? i(Av(n.errors, a)) : void 0, l = t ? o(Av(n.touched, a)) : void 0;
				return Cv(c) && (c = void 0), Cv(l) && (l = void 0), hv({}, n, {
					values: s,
					errors: r ? jv(n.errors, a, c) : n.errors,
					touched: t ? jv(n.touched, a, l) : n.touched
				});
			});
		}, n.push = function(e) {
			return n.updateArrayField(function(t) {
				return [].concat(Qv(t), [q_(e)]);
			}, !1, !1);
		}, n.handlePush = function(e) {
			return function() {
				return n.push(e);
			};
		}, n.swap = function(e, t) {
			return n.updateArrayField(function(n) {
				return Yv(n, e, t);
			}, !0, !0);
		}, n.handleSwap = function(e, t) {
			return function() {
				return n.swap(e, t);
			};
		}, n.move = function(e, t) {
			return n.updateArrayField(function(n) {
				return Jv(n, e, t);
			}, !0, !0);
		}, n.handleMove = function(e, t) {
			return function() {
				return n.move(e, t);
			};
		}, n.insert = function(e, t) {
			return n.updateArrayField(function(n) {
				return Xv(n, e, t);
			}, function(t) {
				return Xv(t, e, null);
			}, function(t) {
				return Xv(t, e, null);
			});
		}, n.handleInsert = function(e, t) {
			return function() {
				return n.insert(e, t);
			};
		}, n.replace = function(e, t) {
			return n.updateArrayField(function(n) {
				return Zv(n, e, t);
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
		}, n.remove = n.remove.bind(vv(n)), n.pop = n.pop.bind(vv(n)), n;
	}
	var n = t.prototype;
	return n.componentDidUpdate = function(e) {
		this.props.validateOnChange && this.props.formik.validateOnChange && !(0, J_.default)(Av(e.formik.values, e.name), Av(this.props.formik.values, this.props.name)) && this.props.formik.validateForm(this.props.formik.values);
	}, n.remove = function(e) {
		var t;
		return this.updateArrayField(function(n) {
			var r = n ? Qv(n) : [];
			return t ||= r[e], wv(r.splice) && r.splice(e, 1), wv(r.every) && r.every(function(e) {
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
		}, t = this.props, n = t.component, r = t.render, i = t.children, a = t.name, o = t.formik, s = _v(o, ["validate", "validationSchema"]), c = hv({}, e, {
			form: s,
			name: a
		});
		return n ? (0, I.createElement)(n, c) : r ? r(c) : i ? typeof i == "function" ? i(c) : Ov(i) ? null : I.Children.only(i) : null;
	}, t;
}(I.Component);
ey.defaultProps = { validateOnChange: !0 };
var ty = /*#__PURE__*/ qv(ey);
// src/card/common/utils.ts
function ny(e = [], t) {
	let n = e.length ? Math.max(...e.map((e) => e.id)) + 1 : 1;
	return {
		id: n,
		name: `Card #${n}`,
		title: "",
		subtitle: "",
		secondaryContent: null,
		...t
	};
}
// src/card/card-carousel/studio-ui/SettingsForm.tsx
function ry() {
	let { values: e, setFieldValue: t, handleChange: n } = Sv();
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "card-studio-form",
		children: [
			/* @__PURE__ */ (0, L.jsxs)(U.Group, {
				className: "card-studio-field",
				children: [
					/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Display Name" }),
					/* @__PURE__ */ (0, L.jsx)(U.Text, {
						muted: !0,
						children: "Name of the XBlock component in Studio."
					}),
					/* @__PURE__ */ (0, L.jsx)(U.Control, {
						type: "text",
						name: "displayName",
						value: e.displayName,
						onChange: n
					})
				]
			}),
			/* @__PURE__ */ (0, L.jsxs)(U.Group, {
				className: "card-studio-field",
				controlId: "carousel-image-position",
				children: [
					/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Image position" }),
					/* @__PURE__ */ (0, L.jsxs)(U.Control, {
						as: "select",
						name: "imagePosition",
						value: e.imagePosition ?? "start",
						onChange: n,
						"aria-describedby": "carousel-image-position-help",
						children: [/* @__PURE__ */ (0, L.jsx)("option", {
							value: "start",
							children: "Start"
						}), /* @__PURE__ */ (0, L.jsx)("option", {
							value: "end",
							children: "End"
						})]
					}),
					/* @__PURE__ */ (0, L.jsx)(U.Text, {
						id: "carousel-image-position-help",
						children: "Applies to all cards with regular images. Start places the image above the text in vertical cards and to its left in horizontal cards. End places it below or to the right. When cards stack on small screens, Start is above and End is below. Background images are unchanged."
					})
				]
			}),
			/* @__PURE__ */ (0, L.jsxs)(U.Group, {
				className: "card-studio-field card-studio-field--last",
				children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Background Color" }), /* @__PURE__ */ (0, L.jsx)(Bf, {
					color: e.backgroundColor,
					setColor: (e) => t("backgroundColor", e)
				})]
			})
		]
	});
}
// src/card/common/studio-ui/secondary-content/ListItemContainer.tsx
function iy({ heading: e, index: t, onRemoveItem: n, children: r }) {
	return /* @__PURE__ */ (0, L.jsx)("div", {
		className: "m-2 bg-light-200",
		children: /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "border rounded-sm shadow-sm icon-item-form mb-4",
			children: [/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "d-flex justify-content-between border-bottom align-items-center",
				children: [/* @__PURE__ */ (0, L.jsx)("h5", {
					className: "ml-2 mb-0",
					children: e
				}), /* @__PURE__ */ (0, L.jsxs)(A, {
					variant: "tertiary",
					size: "sm",
					className: "d-flex align-items-center",
					onClick: () => n(t),
					children: [
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "material-icons-outlined text-danger",
							children: "delete_outline"
						}),
						" ",
						"Delete"
					]
				})]
			}), /* @__PURE__ */ (0, L.jsx)("div", {
				className: "p-2",
				children: r
			})]
		})
	});
}
// node_modules/.pnpm/fuse.js@7.5.0/node_modules/fuse.js/dist/fuse.mjs
function ay(e) {
	return Array.isArray ? Array.isArray(e) : hy(e) === "[object Array]";
}
function oy(e) {
	if (typeof e == "string") return e;
	if (typeof e == "bigint") return e.toString();
	let t = e + "";
	return t == "0" && 1 / e == -Infinity ? "-0" : t;
}
function sy(e) {
	return e == null ? "" : oy(e);
}
function cy(e) {
	return typeof e == "string";
}
function ly(e) {
	return typeof e == "number";
}
function uy(e) {
	return e === !0 || e === !1 || fy(e) && hy(e) == "[object Boolean]";
}
function dy(e) {
	return typeof e == "object";
}
function fy(e) {
	return dy(e) && e !== null;
}
function py(e) {
	return e != null;
}
function my(e) {
	return !e.trim().length;
}
function hy(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
var gy = "Incorrect 'index' type", _y = "Invalid doc index: must be a non-negative integer within the bounds of the docs array", vy = (e) => `Invalid value for key ${e}`, yy = (e) => `Pattern length exceeds max of ${e}.`, by = (e) => `Missing ${e} property in key`, xy = (e) => `Property 'weight' in key '${e}' must be a positive integer`, Sy = "Fuse.match does not support useTokenSearch: token search requires corpus-level statistics (df, fieldCount) that a one-off string comparison does not have. Use new Fuse(...).search(...) instead.", Cy = Object.prototype.hasOwnProperty, wy = class {
	constructor(e) {
		this._keys = [], this._keyMap = {};
		let t = 0;
		e.forEach((e) => {
			let n = Ty(e);
			this._keys.push(n), this._keyMap[n.id] = n, t += n.weight;
		}), this._keys.forEach((e) => {
			e.weight /= t;
		});
	}
	get(e) {
		return this._keyMap[e];
	}
	keys() {
		return this._keys;
	}
	toJSON() {
		return JSON.stringify(this._keys);
	}
};
function Ty(e) {
	let t = null, n = null, r = null, i = 1, a = null;
	if (cy(e) || ay(e)) r = e, t = Ey(e), n = Dy(e);
	else {
		if (!Cy.call(e, "name")) throw Error(by("name"));
		let o = e.name;
		if (r = o, Cy.call(e, "weight") && e.weight !== void 0 && (i = e.weight, i <= 0)) throw Error(xy(Dy(o)));
		t = Ey(o), n = Dy(o), a = e.getFn ?? null;
	}
	return {
		path: t,
		id: n,
		weight: i,
		src: r,
		getFn: a
	};
}
function Ey(e) {
	return ay(e) ? e : e.split(".");
}
function Dy(e) {
	return ay(e) ? e.join(".") : e;
}
function Oy(e, t) {
	let n = [], r = !1, i = (e, t, a, o) => {
		if (py(e)) {
			if (!t[a]) n.push(o === void 0 ? e : {
				v: e,
				i: o
			});
			else {
				let s = e[t[a]];
				if (!py(s)) return;
				if (a === t.length - 1 && (cy(s) || ly(s) || uy(s) || typeof s == "bigint")) n.push(o === void 0 ? sy(s) : {
					v: sy(s),
					i: o
				});
				else if (ay(s)) {
					r = !0;
					for (let e = 0, n = s.length; e < n; e += 1) i(s[e], t, a + 1, e);
				} else t.length && i(s, t, a + 1, o);
			}
		}
	};
	return i(e, cy(t) ? t.split(".") : t, 0), r ? n : n[0];
}
var ky = {
	includeMatches: !1,
	findAllMatches: !1,
	minMatchCharLength: 1
}, Ay = {
	isCaseSensitive: !1,
	ignoreDiacritics: !1,
	includeScore: !1,
	keys: [],
	shouldSort: !0,
	sortFn: (e, t) => e.score === t.score ? e.idx < t.idx ? -1 : 1 : e.score < t.score ? -1 : 1
}, jy = {
	location: 0,
	threshold: .6,
	distance: 100
}, My = {
	useExtendedSearch: !1,
	useTokenSearch: !1,
	tokenize: void 0,
	tokenMatch: "any",
	getFn: Oy,
	ignoreLocation: !1,
	ignoreFieldNorm: !1,
	fieldNormWeight: 1
}, K = Object.freeze({
	...Ay,
	...ky,
	...jy,
	...My
});
function Ny(e) {
	return e >= 9 && e <= 13 || e === 32 || e === 160;
}
function Py(e = 1, t = 3) {
	let n = /* @__PURE__ */ new Map(), r = 10 ** t;
	return {
		get(t) {
			let i = 0, a = !1;
			for (let e = 0; e < t.length; e++) Ny(t.charCodeAt(e)) ? a = !1 : a ||= (i++, !0);
			if (i === 0 && (i = 1), n.has(i)) return n.get(i);
			let o = Math.round(r / i ** (.5 * e)) / r;
			return n.set(i, o), o;
		},
		clear() {
			n.clear();
		}
	};
}
var Fy = class {
	constructor({ getFn: e = K.getFn, fieldNormWeight: t = K.fieldNormWeight } = {}) {
		this.norm = Py(t, 3), this.getFn = e, this.isCreated = !1, this.docs = [], this.keys = [], this._keysMap = {}, this.setIndexRecords();
	}
	setSources(e = []) {
		this.docs = e;
	}
	setIndexRecords(e = []) {
		this.records = e;
	}
	setKeys(e = []) {
		this.keys = e, this._keysMap = {}, e.forEach((e, t) => {
			this._keysMap[e.id] = t;
		});
	}
	create() {
		if (this.isCreated || !this.docs.length) return;
		this.isCreated = !0;
		let e = this.docs.length;
		this.records = Array(e);
		let t = 0;
		if (cy(this.docs[0])) for (let n = 0; n < e; n++) {
			let e = this._createStringRecord(this.docs[n], n);
			e && (this.records[t++] = e);
		}
		else for (let n = 0; n < e; n++) this.records[t++] = this._createObjectRecord(this.docs[n], n);
		this.records.length = t, this.norm.clear();
	}
	add(e, t) {
		if (!Number.isInteger(t) || t < 0) throw Error(_y);
		if (cy(e)) {
			let n = this._createStringRecord(e, t);
			return n && this.records.push(n), n;
		}
		let n = this._createObjectRecord(e, t);
		return this.records.push(n), n;
	}
	removeAt(e) {
		if (!Number.isInteger(e) || e < 0) throw Error(_y);
		for (let t = 0, n = this.records.length; t < n; t += 1) if (this.records[t].i === e) {
			this.records.splice(t, 1);
			break;
		}
		for (let t = 0, n = this.records.length; t < n; t += 1) this.records[t].i > e && --this.records[t].i;
	}
	removeAll(e) {
		let t = /* @__PURE__ */ new Set();
		for (let n of e) Number.isInteger(n) && n >= 0 && t.add(n);
		if (t.size === 0) return;
		this.records = this.records.filter((e) => !t.has(e.i));
		let n = Array.from(t).sort((e, t) => e - t);
		for (let e of this.records) {
			let t = 0, r = n.length;
			for (; t < r;) {
				let i = t + r >>> 1;
				n[i] < e.i ? t = i + 1 : r = i;
			}
			e.i -= t;
		}
	}
	getValueForItemAtKeyId(e, t) {
		return e[this._keysMap[t]];
	}
	size() {
		return this.records.length;
	}
	_createStringRecord(e, t) {
		return !py(e) || my(e) ? null : {
			v: e,
			i: t,
			n: this.norm.get(e)
		};
	}
	_createObjectRecord(e, t) {
		let n = {
			i: t,
			$: {}
		};
		for (let t = 0, r = this.keys.length; t < r; t++) {
			let r = this.keys[t], i = r.getFn ? r.getFn(e) : this.getFn(e, r.path);
			if (py(i)) {
				if (ay(i)) {
					let e = [];
					for (let t = 0, n = i.length; t < n; t += 1) {
						let n = i[t];
						if (py(n)) {
							if (cy(n)) {
								if (!my(n)) {
									let r = {
										v: n,
										i: t,
										n: this.norm.get(n)
									};
									e.push(r);
								}
							} else if (py(n.v)) {
								let t = cy(n.v) ? n.v : sy(n.v);
								if (!my(t)) {
									let r = {
										v: t,
										i: n.i,
										n: this.norm.get(t)
									};
									e.push(r);
								}
							}
						}
					}
					n.$[t] = e;
				} else if (cy(i) && !my(i)) {
					let e = {
						v: i,
						n: this.norm.get(i)
					};
					n.$[t] = e;
				}
			}
		}
		return n;
	}
	toJSON() {
		return {
			keys: this.keys.map(({ getFn: e, ...t }) => t),
			records: this.records
		};
	}
};
function Iy(e, t, { getFn: n = K.getFn, fieldNormWeight: r = K.fieldNormWeight } = {}) {
	let i = new Fy({
		getFn: n,
		fieldNormWeight: r
	});
	return i.setKeys(e.map(Ty)), i.setSources(t), i.create(), i;
}
function Ly(e, { getFn: t = K.getFn, fieldNormWeight: n = K.fieldNormWeight } = {}) {
	let { keys: r, records: i } = e, a = new Fy({
		getFn: t,
		fieldNormWeight: n
	});
	return a.setKeys(r), a.setIndexRecords(i), a;
}
function Ry(e = [], t = K.minMatchCharLength) {
	let n = [], r = -1, i = -1, a = 0;
	for (let o = e.length; a < o; a += 1) {
		let o = e[a];
		o && r === -1 ? r = a : !o && r !== -1 && (i = a - 1, i - r + 1 >= t && n.push([r, i]), r = -1);
	}
	return e[a - 1] && a - r >= t && n.push([r, a - 1]), n;
}
function zy(e, t, n, { location: r = K.location, distance: i = K.distance, threshold: a = K.threshold, findAllMatches: o = K.findAllMatches, minMatchCharLength: s = K.minMatchCharLength, includeMatches: c = K.includeMatches, ignoreLocation: l = K.ignoreLocation } = {}) {
	if (t.length > 32) throw Error(yy(32));
	let u = t.length, d = e.length, f = Math.max(0, Math.min(r, d)), p = a, m = f, h = (e, t) => {
		let n = e / u;
		if (l) return n;
		let r = Math.abs(f - t);
		return i ? n + r / i : r ? 1 : n;
	}, g = s > 1 || c, _ = g ? Array(d) : [], v;
	for (; (v = e.indexOf(t, m)) > -1;) {
		let e = h(0, v);
		if (p = Math.min(e, p), m = v + u, g) {
			let e = 0;
			for (; e < u;) _[v + e] = 1, e += 1;
		}
	}
	m = -1;
	let y = [], b = 1, x = 0, S = u + d, C = 1 << u - 1;
	for (let t = 0; t < u; t += 1) {
		let r = 0, i = S;
		for (; r < i;) h(t, f + i) <= p ? r = i : S = i, i = Math.floor((S - r) / 2 + r);
		S = i;
		let a = Math.max(1, f - i + 1), s = o ? d : Math.min(f + i, d) + u, c = Array(s + 2);
		c[s + 1] = (1 << t) - 1;
		for (let r = s; r >= a; --r) {
			let i = r - 1, o = n[e[i]];
			if (c[r] = (c[r + 1] << 1 | 1) & o, t && (c[r] |= (y[r + 1] | y[r]) << 1 | 1 | y[r + 1]), c[r] & C && (b = h(t, i), b <= p)) {
				if (p = b, m = i, x = t, m <= f) break;
				a = Math.max(1, 2 * f - m);
			}
		}
		if (h(t + 1, f) > p) break;
		y = c;
	}
	if (g && m >= 0) {
		let t = Math.min(d - 1, m + u - 1 + x);
		for (let r = m; r <= t; r += 1) n[e[r]] && (_[r] = 1);
	}
	let w = {
		isMatch: m >= 0,
		score: Math.max(.001, b)
	};
	if (g) {
		let e = Ry(_, s);
		e.length ? c && (w.indices = e) : w.isMatch = !1;
	}
	return w;
}
function By(e) {
	let t = {};
	for (let n = 0, r = e.length; n < r; n += 1) {
		let i = e.charAt(n);
		t[i] = (t[i] || 0) | 1 << r - n - 1;
	}
	return t;
}
function Vy(e) {
	if (e.length <= 1) return e;
	e.sort((e, t) => e[0] - t[0] || e[1] - t[1]);
	let t = [e[0]];
	for (let n = 1, r = e.length; n < r; n += 1) {
		let r = t[t.length - 1], i = e[n];
		i[0] <= r[1] + 1 ? r[1] = Math.max(r[1], i[1]) : t.push(i);
	}
	return t;
}
var Hy = {
	ł: "l",
	Ł: "L",
	đ: "d",
	Đ: "D",
	ø: "o",
	Ø: "O",
	ħ: "h",
	Ħ: "H",
	ŧ: "t",
	Ŧ: "T",
	ı: "i",
	ß: "ss"
}, Uy = RegExp("[" + Object.keys(Hy).join("") + "]", "g"), Wy = typeof String.prototype.normalize == "function" ? (e) => e.normalize("NFD").replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g, "").replace(Uy, (e) => Hy[e]) : (e) => e, Gy = class {
	constructor(e, { location: t = K.location, threshold: n = K.threshold, distance: r = K.distance, includeMatches: i = K.includeMatches, findAllMatches: a = K.findAllMatches, minMatchCharLength: o = K.minMatchCharLength, isCaseSensitive: s = K.isCaseSensitive, ignoreDiacritics: c = K.ignoreDiacritics, ignoreLocation: l = K.ignoreLocation } = {}) {
		if (this.options = {
			location: t,
			threshold: n,
			distance: r,
			includeMatches: i,
			findAllMatches: a,
			minMatchCharLength: o,
			isCaseSensitive: s,
			ignoreDiacritics: c,
			ignoreLocation: l
		}, e = s ? e : e.toLowerCase(), e = c ? Wy(e) : e, this.pattern = e, this.chunks = [], !this.pattern.length) return;
		let u = (e, t) => {
			this.chunks.push({
				pattern: e,
				alphabet: By(e),
				startIndex: t
			});
		}, d = this.pattern.length;
		if (d > 32) {
			let e = 0, t = d % 32, n = d - t;
			for (; e < n;) u(this.pattern.substr(e, 32), e), e += 32;
			if (t) {
				let e = d - 32;
				u(this.pattern.substr(e), e);
			}
		} else u(this.pattern, 0);
	}
	searchIn(e) {
		let { isCaseSensitive: t, ignoreDiacritics: n, includeMatches: r } = this.options;
		if (e = t ? e : e.toLowerCase(), e = n ? Wy(e) : e, this.pattern === e) {
			if (e.length < this.options.minMatchCharLength) return {
				isMatch: !1,
				score: 1
			};
			let t = {
				isMatch: !0,
				score: 0
			};
			return r && (t.indices = [[0, e.length - 1]]), t;
		}
		let { location: i, distance: a, threshold: o, findAllMatches: s, minMatchCharLength: c, ignoreLocation: l } = this.options, u = [], d = 0, f = !1;
		this.chunks.forEach(({ pattern: t, alphabet: n, startIndex: p }) => {
			let { isMatch: m, score: h, indices: g } = zy(e, t, n, {
				location: i + p,
				distance: a,
				threshold: o,
				findAllMatches: s,
				minMatchCharLength: c,
				includeMatches: r,
				ignoreLocation: l
			});
			m && (f = !0), d += h, m && g && u.push(...g);
		});
		let p = {
			isMatch: f,
			score: f ? d / this.chunks.length : 1
		};
		return f && r && (p.indices = Vy(u)), p;
	}
}, Ky = /* @__PURE__ */ new Set(["fuzzy", "include"]);
function qy(e) {
	return e.startsWith("inverse");
}
var Jy = [
	{
		type: "exact",
		multiRegex: /^="(.*)"$/,
		singleRegex: /^=(.*)$/,
		create: (e) => ({
			type: "exact",
			search(t) {
				let n = t === e;
				return {
					isMatch: n,
					score: +!n,
					indices: [0, e.length - 1]
				};
			}
		})
	},
	{
		type: "include",
		multiRegex: /^'"(.*)"$/,
		singleRegex: /^'(.*)$/,
		create: (e) => ({
			type: "include",
			search(t) {
				let n = 0, r, i = [], a = e.length;
				for (; (r = t.indexOf(e, n)) > -1;) n = r + a, i.push([r, n - 1]);
				let o = !!i.length;
				return {
					isMatch: o,
					score: +!o,
					indices: i
				};
			}
		})
	},
	{
		type: "prefix-exact",
		multiRegex: /^\^"(.*)"$/,
		singleRegex: /^\^(.*)$/,
		create: (e) => ({
			type: "prefix-exact",
			search(t) {
				let n = t.startsWith(e);
				return {
					isMatch: n,
					score: +!n,
					indices: [0, e.length - 1]
				};
			}
		})
	},
	{
		type: "inverse-prefix-exact",
		multiRegex: /^!\^"(.*)"$/,
		singleRegex: /^!\^(.*)$/,
		create: (e) => ({
			type: "inverse-prefix-exact",
			search(t) {
				let n = !t.startsWith(e);
				return {
					isMatch: n,
					score: +!n,
					indices: [0, t.length - 1]
				};
			}
		})
	},
	{
		type: "inverse-suffix-exact",
		multiRegex: /^!"(.*)"\$$/,
		singleRegex: /^!(.*)\$$/,
		create: (e) => ({
			type: "inverse-suffix-exact",
			search(t) {
				let n = !t.endsWith(e);
				return {
					isMatch: n,
					score: +!n,
					indices: [0, t.length - 1]
				};
			}
		})
	},
	{
		type: "suffix-exact",
		multiRegex: /^"(.*)"\$$/,
		singleRegex: /^(.*)\$$/,
		create: (e) => ({
			type: "suffix-exact",
			search(t) {
				let n = t.endsWith(e);
				return {
					isMatch: n,
					score: +!n,
					indices: [t.length - e.length, t.length - 1]
				};
			}
		})
	},
	{
		type: "inverse-exact",
		multiRegex: /^!"(.*)"$/,
		singleRegex: /^!(.*)$/,
		create: (e) => ({
			type: "inverse-exact",
			search(t) {
				let n = t.indexOf(e) === -1;
				return {
					isMatch: n,
					score: +!n,
					indices: [0, t.length - 1]
				};
			}
		})
	},
	{
		type: "fuzzy",
		multiRegex: /^"(.*)"$/,
		singleRegex: /^(.*)$/,
		create: (e, t = {}) => {
			let n = new Gy(e, {
				location: t.location ?? K.location,
				threshold: t.threshold ?? K.threshold,
				distance: t.distance ?? K.distance,
				includeMatches: t.includeMatches ?? K.includeMatches,
				findAllMatches: t.findAllMatches ?? K.findAllMatches,
				minMatchCharLength: t.minMatchCharLength ?? K.minMatchCharLength,
				isCaseSensitive: t.isCaseSensitive ?? K.isCaseSensitive,
				ignoreDiacritics: t.ignoreDiacritics ?? K.ignoreDiacritics,
				ignoreLocation: t.ignoreLocation ?? K.ignoreLocation
			});
			return {
				type: "fuzzy",
				search(e) {
					return n.searchIn(e);
				}
			};
		}
	}
], Yy = Jy.length, Xy = "\0", Zy = "|";
function Qy(e) {
	let t = [], n = e.length, r = 0;
	for (; r < n;) {
		for (; r < n && e[r] === " ";) r++;
		if (r >= n) break;
		let i = r;
		for (; i < n && e[i] !== " " && e[i] !== "\"";) i++;
		if (i < n && e[i] === "\"") {
			for (i++; i < n;) {
				if (e[i] === "\"") {
					let t = i + 1;
					if (t >= n || e[t] === " ") {
						i++;
						break;
					}
					if (e[t] === "$" && (t + 1 >= n || e[t + 1] === " ")) {
						i += 2;
						break;
					}
				}
				i++;
			}
			t.push(e.substring(r, i)), r = i;
		} else {
			for (; i < n && e[i] !== " ";) i++;
			t.push(e.substring(r, i)), r = i;
		}
	}
	return t;
}
function $y(e, t) {
	let n = e.match(t);
	return n ? n[1] : null;
}
function eb(e, t = {}) {
	return e.replace(/\\\|/g, Xy).split(Zy).map((e) => {
		let n = Qy(e.replace(/\u0000/g, "|").trim()).filter((e) => e && !!e.trim()), r = [];
		for (let e = 0, i = n.length; e < i; e += 1) {
			let i = n[e], a = !1, o = -1;
			for (; !a && ++o < Yy;) {
				let e = Jy[o], n = $y(i, e.multiRegex);
				n && (r.push(e.create(n, t)), a = !0);
			}
			if (!a) for (o = -1; ++o < Yy;) {
				let e = Jy[o], n = $y(i, e.singleRegex);
				if (n) {
					r.push(e.create(n, t));
					break;
				}
			}
		}
		return r;
	});
}
var tb = class {
	constructor(e, { isCaseSensitive: t = K.isCaseSensitive, ignoreDiacritics: n = K.ignoreDiacritics, includeMatches: r = K.includeMatches, minMatchCharLength: i = K.minMatchCharLength, ignoreLocation: a = K.ignoreLocation, findAllMatches: o = K.findAllMatches, location: s = K.location, threshold: c = K.threshold, distance: l = K.distance } = {}) {
		this.query = null, this.options = {
			isCaseSensitive: t,
			ignoreDiacritics: n,
			includeMatches: r,
			minMatchCharLength: i,
			findAllMatches: o,
			ignoreLocation: a,
			location: s,
			threshold: c,
			distance: l
		}, e = t ? e : e.toLowerCase(), e = n ? Wy(e) : e, this.pattern = e, this.query = eb(this.pattern, this.options);
	}
	static condition(e, t) {
		return t.useExtendedSearch;
	}
	searchIn(e) {
		let t = this.query;
		if (!t) return {
			isMatch: !1,
			score: 1
		};
		let { includeMatches: n, isCaseSensitive: r, ignoreDiacritics: i } = this.options;
		e = r ? e : e.toLowerCase(), e = i ? Wy(e) : e;
		let a = 0, o = [], s = 0, c = !1;
		for (let r = 0, i = t.length; r < i; r += 1) {
			let i = t[r];
			o.length = 0, a = 0, c = !1;
			for (let t = 0, r = i.length; t < r; t += 1) {
				let r = i[t], { isMatch: l, indices: u, score: d } = r.search(e);
				if (l) a += 1, s += d, qy(r.type) && (c = !0), n && (Ky.has(r.type) ? o.push(...u) : o.push(u));
				else {
					s = 0, a = 0, o.length = 0, c = !1;
					break;
				}
			}
			if (a) {
				let e = {
					isMatch: !0,
					score: s / a
				};
				return c && (e.hasInverse = !0), n && (e.indices = Vy(o)), e;
			}
		}
		return {
			isMatch: !1,
			score: 1
		};
	}
}, nb = [];
function rb(...e) {
	nb.push(...e);
}
function ib(e, t) {
	for (let n = 0, r = nb.length; n < r; n += 1) {
		let r = nb[n];
		if (r.condition(e, t)) return new r(e, t);
	}
	return new Gy(e, t);
}
var ab = {
	AND: "$and",
	OR: "$or"
}, ob = {
	PATH: "$path",
	PATTERN: "$val"
}, sb = (e) => !!(e[ab.AND] || e[ab.OR]), cb = (e) => !!e[ob.PATH], lb = (e) => !ay(e) && dy(e) && !sb(e), ub = (e) => ({ [ab.AND]: Object.keys(e).map((t) => ({ [t]: e[t] })) });
function db(e, t, { auto: n = !0 } = {}) {
	let r = (e) => {
		if (cy(e)) {
			let r = {
				keyId: null,
				pattern: e
			};
			return n && (r.searcher = ib(e, t)), r;
		}
		let i = Object.keys(e), a = cb(e);
		if (!a && i.length > 1 && !sb(e)) return r(ub(e));
		if (lb(e)) {
			let r = a ? e[ob.PATH] : i[0], o = a ? e[ob.PATTERN] : e[r];
			if (!cy(o)) throw Error(vy(r));
			let s = {
				keyId: Dy(r),
				pattern: o
			};
			return n && (s.searcher = ib(o, t)), s;
		}
		let o = {
			children: [],
			operator: i[0]
		};
		return i.forEach((t) => {
			let n = e[t];
			ay(n) && n.forEach((e) => {
				o.children.push(r(e));
			});
		}), o;
	};
	return sb(e) || (e = ub(e)), r(e);
}
function fb(e, { ignoreFieldNorm: t = K.ignoreFieldNorm }) {
	let n = 1;
	return e.forEach(({ key: e, norm: r, score: i }) => {
		let a = e ? e.weight : null;
		n *= (i === 0 && a ? 2 ** -52 : i) ** +((a || 1) * (t ? 1 : r));
	}), n;
}
function pb(e, { ignoreFieldNorm: t = K.ignoreFieldNorm }) {
	e.forEach((e) => {
		e.score = fb(e.matches, { ignoreFieldNorm: t });
	});
}
var mb = class {
	constructor(e, t) {
		this.limit = e, this.heap = [], this.comparator = t;
	}
	get size() {
		return this.heap.length;
	}
	insert(e) {
		this.size < this.limit ? (this.heap.push(e), this._bubbleUp(this.size - 1)) : this.comparator(e, this.heap[0]) < 0 && (this.heap[0] = e, this._sinkDown(0));
	}
	extractSorted() {
		return this.heap.sort(this.comparator);
	}
	_bubbleUp(e) {
		let t = this.heap;
		for (; e > 0;) {
			let n = e - 1 >> 1;
			if (this.comparator(t[e], t[n]) <= 0) break;
			let r = t[e];
			t[e] = t[n], t[n] = r, e = n;
		}
	}
	_sinkDown(e) {
		let t = this.heap, n = t.length, r = e;
		do {
			e = r;
			let i = 2 * e + 1, a = 2 * e + 2;
			if (i < n && this.comparator(t[i], t[r]) > 0 && (r = i), a < n && this.comparator(t[a], t[r]) > 0 && (r = a), r !== e) {
				let n = t[e];
				t[e] = t[r], t[r] = n;
			}
		} while (r !== e);
	}
};
function hb(e) {
	let t = [];
	return e.matches.forEach((e) => {
		if (!py(e.indices) || !e.indices.length) return;
		let n = {
			indices: e.indices,
			value: e.value
		};
		e.key && (n.key = e.key.id), e.idx > -1 && (n.refIndex = e.idx), t.push(n);
	}), t;
}
function gb(e, t, { includeMatches: n = K.includeMatches, includeScore: r = K.includeScore } = {}) {
	return e.map((e) => {
		let { idx: i } = e, a = {
			item: t[i],
			refIndex: i
		};
		return n && (a.matches = hb(e)), r && (a.score = e.score), a;
	});
}
var _b = /[\p{L}\p{M}\p{N}_]+/gu, vb = /* @__PURE__ */ new WeakSet();
function yb(e) {
	vb.has(e) || (vb.add(e), console.warn(`[Fuse] tokenize regex ${e} lacks the global flag; only the first match per text will be returned. Add the 'g' flag.`));
}
function bb(e) {
	if (typeof e == "function") {
		let t = !1;
		return (n) => {
			let r = e(n);
			if (!t && (t = !0, !Array.isArray(r) || r.some((e) => typeof e != "string"))) throw Error(`[Fuse] tokenize function must return string[]; received ${Array.isArray(r) ? "array containing non-strings" : typeof r}.`);
			return r;
		};
	}
	return e instanceof RegExp ? (e.global || yb(e), (t) => t.match(e) || []) : (e) => e.match(_b) || [];
}
function xb({ isCaseSensitive: e = !1, ignoreDiacritics: t = !1, tokenize: n } = {}) {
	let r = bb(n);
	return { tokenize(n) {
		return e || (n = n.toLowerCase()), t && (n = Wy(n)), r(n);
	} };
}
var Sb = class {
	static condition(e, t) {
		return t.useTokenSearch;
	}
	constructor(e, t) {
		this.options = t, this.analyzer = xb({
			isCaseSensitive: t.isCaseSensitive,
			ignoreDiacritics: t.ignoreDiacritics,
			tokenize: t.tokenize
		});
		let n = this.analyzer.tokenize(e), { df: r, fieldCount: i } = t._invertedIndex;
		this.termSearchers = [], this.idfWeights = [];
		for (let e of n) {
			this.termSearchers.push(new Gy(e, {
				location: t.location,
				threshold: t.threshold,
				distance: t.distance,
				includeMatches: t.includeMatches,
				findAllMatches: t.findAllMatches,
				minMatchCharLength: t.minMatchCharLength,
				isCaseSensitive: t.isCaseSensitive,
				ignoreDiacritics: t.ignoreDiacritics,
				ignoreLocation: !0
			}));
			let n = r.get(e) || 0, a = Math.log(1 + (i - n + .5) / (n + .5));
			this.idfWeights.push(a);
		}
		this.combineAll = t.tokenMatch === "all", this.numTerms = this.termSearchers.length, this.useMask = this.numTerms <= 31;
	}
	searchIn(e) {
		if (!this.termSearchers.length) return {
			isMatch: !1,
			score: 1
		};
		let t = [], n = 0, r = 0, i = 0, a = 0, o = this.combineAll && !this.useMask ? /* @__PURE__ */ new Set() : null;
		for (let s = 0; s < this.termSearchers.length; s++) {
			let c = this.termSearchers[s].searchIn(e), l = this.idfWeights[s];
			r += l, c.isMatch && (i++, n += l * (1 - c.score), c.indices && t.push(...c.indices), this.combineAll && (this.useMask ? a |= 1 << s : o.add(s)));
		}
		if (i === 0) return {
			isMatch: !1,
			score: 1
		};
		let s = r > 0 ? 1 - n / r : 0, c = {
			isMatch: !0,
			score: Math.max(.001, s)
		};
		return this.options.includeMatches && t.length && (c.indices = Vy(t)), this.combineAll && (this.useMask ? c.matchedMask = a : c.matchedTerms = o, c.termCount = this.numTerms), c;
	}
};
function Cb(e, t, n, r) {
	let i = r.tokenize(t);
	if (!i.length) return;
	e.fieldCount++, e.docFieldCount.set(n, (e.docFieldCount.get(n) || 0) + 1);
	let a = new Set(i), o = e.docTermFieldHits.get(n);
	o || (o = /* @__PURE__ */ new Map(), e.docTermFieldHits.set(n, o));
	for (let t of a) o.set(t, (o.get(t) || 0) + 1), e.df.set(t, (e.df.get(t) || 0) + 1);
}
function wb(e, t, n, r) {
	let { i, v: a, $: o } = t;
	if (a !== void 0) Cb(e, a, i, r);
	else if (o) for (let t = 0; t < n; t++) {
		let n = o[t];
		if (n) {
			if (Array.isArray(n)) for (let t of n) Cb(e, t.v, i, r);
			else Cb(e, n.v, i, r);
		}
	}
}
function Tb(e, t, n) {
	let r = {
		fieldCount: 0,
		df: /* @__PURE__ */ new Map(),
		docFieldCount: /* @__PURE__ */ new Map(),
		docTermFieldHits: /* @__PURE__ */ new Map()
	};
	for (let i of e) wb(r, i, t, n);
	return r;
}
function Eb(e, t, n, r) {
	wb(e, t, n, r);
}
function Db(e, t) {
	let n = e.docFieldCount.get(t);
	if (n === void 0) return;
	e.fieldCount -= n, e.docFieldCount.delete(t);
	let r = e.docTermFieldHits.get(t);
	if (r) {
		for (let [t, n] of r) {
			let r = (e.df.get(t) || 0) - n;
			r <= 0 ? e.df.delete(t) : e.df.set(t, r);
		}
		e.docTermFieldHits.delete(t);
	}
}
function Ob(e, t) {
	if (t.length === 0) return;
	let n = Array.from(new Set(t)).sort((e, t) => e - t);
	for (let t of n) Db(e, t);
	let r = (e) => {
		let t = 0, r = n.length;
		for (; t < r;) {
			let i = t + r >>> 1;
			n[i] < e ? t = i + 1 : r = i;
		}
		return e - t;
	}, i = n[0], a = /* @__PURE__ */ new Map();
	for (let [t, n] of e.docFieldCount) a.set(t > i ? r(t) : t, n);
	e.docFieldCount = a;
	let o = /* @__PURE__ */ new Map();
	for (let [t, n] of e.docTermFieldHits) o.set(t > i ? r(t) : t, n);
	e.docTermFieldHits = o;
}
var kb = class {
	constructor(e, t, n) {
		this.options = {
			...K,
			...t
		}, this.options.useExtendedSearch, this.options.useTokenSearch, this._keyStore = new wy(this.options.keys), this._docs = e, this._myIndex = null, this._invertedIndex = null, this.setCollection(e, n), this._lastQuery = null, this._lastSearcher = null;
	}
	_getSearcher(e) {
		if (this._lastQuery === e) return this._lastSearcher;
		let t = ib(e, this._invertedIndex ? {
			...this.options,
			_invertedIndex: this._invertedIndex
		} : this.options);
		return this._lastQuery = e, this._lastSearcher = t, t;
	}
	setCollection(e, t) {
		if (this._docs = e, t && !(t instanceof Fy)) throw Error(gy);
		if (this._myIndex = t || Iy(this.options.keys, this._docs, {
			getFn: this.options.getFn,
			fieldNormWeight: this.options.fieldNormWeight
		}), this.options.useTokenSearch) {
			let e = xb({
				isCaseSensitive: this.options.isCaseSensitive,
				ignoreDiacritics: this.options.ignoreDiacritics,
				tokenize: this.options.tokenize
			});
			this._invertedIndex = Tb(this._myIndex.records, this._myIndex.keys.length, e);
		}
		this._invalidateSearcherCache();
	}
	add(e) {
		if (!py(e)) return;
		this._docs.push(e);
		let t = this._myIndex.add(e, this._docs.length - 1);
		if (this._invertedIndex && t) {
			let e = xb({
				isCaseSensitive: this.options.isCaseSensitive,
				ignoreDiacritics: this.options.ignoreDiacritics,
				tokenize: this.options.tokenize
			});
			Eb(this._invertedIndex, t, this._myIndex.keys.length, e);
		}
		this._invalidateSearcherCache();
	}
	remove(e = () => !1) {
		let t = [], n = [];
		for (let r = 0, i = this._docs.length; r < i; r += 1) e(this._docs[r], r) && (t.push(this._docs[r]), n.push(r));
		if (n.length) {
			this._invertedIndex && Ob(this._invertedIndex, n);
			let e = new Set(n);
			this._docs = this._docs.filter((t, n) => !e.has(n)), this._myIndex.removeAll(n), this._invalidateSearcherCache();
		}
		return t;
	}
	removeAt(e) {
		if (!Number.isInteger(e) || e < 0 || e >= this._docs.length) throw Error(_y);
		this._invertedIndex && Ob(this._invertedIndex, [e]);
		let t = this._docs.splice(e, 1)[0];
		return this._myIndex.removeAt(e), this._invalidateSearcherCache(), t;
	}
	_invalidateSearcherCache() {
		this._lastQuery = null, this._lastSearcher = null;
	}
	getIndex() {
		return this._myIndex;
	}
	_normalizedKeys() {
		return this._myIndex.keys.map((e) => this._keyStore.get(e.id) || e);
	}
	search(e, t) {
		let { limit: n = -1 } = t || {}, { includeMatches: r, includeScore: i, shouldSort: a, sortFn: o, ignoreFieldNorm: s } = this.options;
		if (cy(e) && !e.trim()) {
			let e = this._docs.map((e, t) => ({
				item: e,
				refIndex: t
			}));
			return ly(n) && n > -1 && (e = e.slice(0, n)), e;
		}
		let c = a && ly(n) && n > 0 && cy(e), l = o, u = (e, t) => l(e, t) || e.idx - t.idx, d;
		if (c) {
			let t = new mb(n, u);
			cy(this._docs[0]) ? this._searchStringList(e, {
				heap: t,
				ignoreFieldNorm: s
			}) : this._searchObjectList(e, {
				heap: t,
				ignoreFieldNorm: s
			}), d = t.extractSorted();
		} else d = cy(e) ? cy(this._docs[0]) ? this._searchStringList(e) : this._searchObjectList(e) : this._searchLogical(e), pb(d, { ignoreFieldNorm: s }), a && d.sort(cy(e) ? u : l), ly(n) && n > -1 && (d = d.slice(0, n));
		return gb(d, this._docs, {
			includeMatches: r,
			includeScore: i
		});
	}
	_searchStringList(e, { heap: t, ignoreFieldNorm: n } = {}) {
		let r = this._getSearcher(e), i = this.options.useTokenSearch && this.options.tokenMatch === "all", { records: a } = this._myIndex, o = t ? null : [];
		return a.forEach(({ v: e, i: a, n: s }) => {
			if (!py(e)) return;
			let c = r.searchIn(e);
			if (c.isMatch) {
				let r = {
					score: c.score,
					value: e,
					norm: s,
					indices: c.indices
				};
				i && (r.matchedMask = c.matchedMask, r.matchedTerms = c.matchedTerms, r.termCount = c.termCount);
				let l = [r];
				if (!i || this._coversAllTokens(l)) {
					let r = {
						item: e,
						idx: a,
						matches: l
					};
					t ? (r.score = fb(r.matches, { ignoreFieldNorm: n }), t.insert(r)) : o.push(r);
				}
			}
		}), o;
	}
	_searchLogical(e) {
		let t = db(e, this.options), n = this._normalizedKeys(), r = (e, t, i) => {
			if (!("children" in e)) {
				let { keyId: r, searcher: a } = e, o;
				return r === null ? (o = [], n.forEach((e, n) => {
					o.push(...this._findMatches({
						key: e,
						value: t[n],
						searcher: a
					}));
				})) : o = this._findMatches({
					key: this._keyStore.get(r),
					value: this._myIndex.getValueForItemAtKeyId(t, r),
					searcher: a
				}), o && o.length ? [{
					idx: i,
					item: t,
					matches: o
				}] : [];
			}
			let { children: a, operator: o } = e, s = [];
			for (let e = 0, n = a.length; e < n; e += 1) {
				let n = a[e], c = r(n, t, i);
				if (c.length) s.push(...c);
				else if (o === ab.AND) return [];
			}
			return s;
		}, i = this._myIndex.records, a = /* @__PURE__ */ new Map(), o = [];
		return i.forEach(({ $: e, i: n }) => {
			if (py(e)) {
				let i = r(t, e, n);
				i.length && (a.has(n) || (a.set(n, {
					idx: n,
					item: e,
					matches: []
				}), o.push(a.get(n))), i.forEach(({ matches: e }) => {
					a.get(n).matches.push(...e);
				}));
			}
		}), o;
	}
	_searchObjectList(e, { heap: t, ignoreFieldNorm: n } = {}) {
		let r = this._getSearcher(e), i = this.options.useTokenSearch && this.options.tokenMatch === "all", { records: a } = this._myIndex, o = this._normalizedKeys(), s = t ? null : [];
		return a.forEach(({ $: e, i: a }) => {
			if (!py(e)) return;
			let c = [], l = !1, u = !1;
			if (o.forEach((t, n) => {
				let i = this._findMatches({
					key: t,
					value: e[n],
					searcher: r
				});
				i.length ? (c.push(...i), i[0].hasInverse && (u = !0)) : l = !0;
			}), !(u && l) && c.length && (!i || this._coversAllTokens(c))) {
				let r = {
					idx: a,
					item: e,
					matches: c
				};
				t ? (r.score = fb(r.matches, { ignoreFieldNorm: n }), t.insert(r)) : s.push(r);
			}
		}), s;
	}
	_findMatches({ key: e, value: t, searcher: n }) {
		if (!py(t)) return [];
		let r = [];
		if (ay(t)) t.forEach(({ v: t, i, n: a }) => {
			if (!py(t)) return;
			let o = n.searchIn(t);
			if (o.isMatch) {
				let n = {
					score: o.score,
					key: e,
					value: t,
					idx: i,
					norm: a,
					indices: o.indices,
					hasInverse: o.hasInverse
				};
				o.termCount !== void 0 && (n.matchedMask = o.matchedMask, n.matchedTerms = o.matchedTerms, n.termCount = o.termCount), r.push(n);
			}
		});
		else {
			let { v: i, n: a } = t, o = n.searchIn(i);
			if (o.isMatch) {
				let t = {
					score: o.score,
					key: e,
					value: i,
					norm: a,
					indices: o.indices,
					hasInverse: o.hasInverse
				};
				o.termCount !== void 0 && (t.matchedMask = o.matchedMask, t.matchedTerms = o.matchedTerms, t.termCount = o.termCount), r.push(t);
			}
		}
		return r;
	}
	_coversAllTokens(e) {
		let t = e.length ? e[0].termCount : void 0;
		if (t === void 0) return !0;
		if (t <= 31) {
			let n = 0;
			for (let t = 0; t < e.length; t++) n |= e[t].matchedMask || 0;
			return n === 2 ** t - 1;
		}
		let n = /* @__PURE__ */ new Set();
		for (let t = 0; t < e.length; t++) {
			let r = e[t].matchedTerms;
			if (r) for (let e of r) n.add(e);
		}
		return n.size === t;
	}
};
kb.version = "7.5.0", kb.createIndex = Iy, kb.parseIndex = Ly, kb.config = K, kb.match = function(e, t, n) {
	if (n && n.useTokenSearch) throw Error(Sy);
	return ib(e, {
		...K,
		...n
	}).searchIn(t);
}, kb.parseQuery = db, rb(tb), rb(Sb), kb.use = function(...e) {
	e.forEach((e) => rb(e));
};
// src/shared/components/IconPicker/index.tsx
var Ab = new kb(/* @__PURE__ */ JSON.parse("[\"10k\",\"10mp\",\"11mp\",\"123\",\"12mp\",\"13mp\",\"14mp\",\"15mp\",\"16mp\",\"17mp\",\"18_up_rating\",\"18mp\",\"19mp\",\"1k\",\"1k_plus\",\"1x_mobiledata\",\"20mp\",\"21mp\",\"22mp\",\"23mp\",\"24mp\",\"2k\",\"2k_plus\",\"2mp\",\"30fps\",\"30fps_select\",\"360\",\"3d_rotation\",\"3g_mobiledata\",\"3k\",\"3k_plus\",\"3mp\",\"3p\",\"4g_mobiledata\",\"4g_plus_mobiledata\",\"4k\",\"4k_plus\",\"4mp\",\"5g\",\"5k\",\"5k_plus\",\"5mp\",\"60fps\",\"60fps_select\",\"6_ft_apart\",\"6k\",\"6k_plus\",\"6mp\",\"7k\",\"7k_plus\",\"7mp\",\"8k\",\"8k_plus\",\"8mp\",\"9k\",\"9k_plus\",\"9mp\",\"abc\",\"ac_unit\",\"access_alarm\",\"access_alarms\",\"access_time\",\"access_time_filled\",\"accessibility\",\"accessibility_new\",\"accessible\",\"accessible_forward\",\"account_balance\",\"account_balance_wallet\",\"account_box\",\"account_circle\",\"account_tree\",\"ad_units\",\"adb\",\"add\",\"add_a_photo\",\"add_alarm\",\"add_alert\",\"add_box\",\"add_business\",\"add_card\",\"add_chart\",\"add_circle\",\"add_circle_outline\",\"add_comment\",\"add_home\",\"add_home_work\",\"add_ic_call\",\"add_link\",\"add_location\",\"add_location_alt\",\"add_moderator\",\"add_photo_alternate\",\"add_reaction\",\"add_road\",\"add_shopping_cart\",\"add_task\",\"add_to_drive\",\"add_to_home_screen\",\"add_to_photos\",\"add_to_queue\",\"addchart\",\"adf_scanner\",\"adjust\",\"admin_panel_settings\",\"ads_click\",\"agriculture\",\"air\",\"airline_seat_flat\",\"airline_seat_flat_angled\",\"airline_seat_individual_suite\",\"airline_seat_legroom_extra\",\"airline_seat_legroom_normal\",\"airline_seat_legroom_reduced\",\"airline_seat_recline_extra\",\"airline_seat_recline_normal\",\"airline_stops\",\"airlines\",\"airplane_ticket\",\"airplanemode_active\",\"airplanemode_inactive\",\"airplay\",\"airport_shuttle\",\"alarm\",\"alarm_add\",\"alarm_off\",\"alarm_on\",\"album\",\"align_horizontal_center\",\"align_horizontal_left\",\"align_horizontal_right\",\"align_vertical_bottom\",\"align_vertical_center\",\"align_vertical_top\",\"all_inbox\",\"all_inclusive\",\"all_out\",\"alt_route\",\"alternate_email\",\"analytics\",\"anchor\",\"android\",\"animation\",\"announcement\",\"aod\",\"apartment\",\"api\",\"app_blocking\",\"app_registration\",\"app_settings_alt\",\"app_shortcut\",\"approval\",\"apps\",\"apps_outage\",\"architecture\",\"archive\",\"area_chart\",\"arrow_back\",\"arrow_back_ios\",\"arrow_back_ios_new\",\"arrow_circle_down\",\"arrow_circle_left\",\"arrow_circle_right\",\"arrow_circle_up\",\"arrow_downward\",\"arrow_drop_down\",\"arrow_drop_down_circle\",\"arrow_drop_up\",\"arrow_forward\",\"arrow_forward_ios\",\"arrow_left\",\"arrow_outward\",\"arrow_right\",\"arrow_right_alt\",\"arrow_upward\",\"art_track\",\"article\",\"aspect_ratio\",\"assessment\",\"assignment\",\"assignment_ind\",\"assignment_late\",\"assignment_return\",\"assignment_returned\",\"assignment_turned_in\",\"assist_walker\",\"assistant\",\"assistant_direction\",\"assistant_photo\",\"assured_workload\",\"atm\",\"attach_email\",\"attach_file\",\"attach_money\",\"attachment\",\"attractions\",\"attribution\",\"audio_file\",\"audiotrack\",\"auto_awesome\",\"auto_awesome_mosaic\",\"auto_awesome_motion\",\"auto_delete\",\"auto_fix_high\",\"auto_fix_normal\",\"auto_fix_off\",\"auto_graph\",\"auto_mode\",\"auto_stories\",\"autofps_select\",\"autorenew\",\"av_timer\",\"baby_changing_station\",\"back_hand\",\"backpack\",\"backspace\",\"backup\",\"backup_table\",\"badge\",\"bakery_dining\",\"balance\",\"balcony\",\"ballot\",\"bar_chart\",\"batch_prediction\",\"bathroom\",\"bathtub\",\"battery_0_bar\",\"battery_1_bar\",\"battery_2_bar\",\"battery_3_bar\",\"battery_4_bar\",\"battery_5_bar\",\"battery_6_bar\",\"battery_alert\",\"battery_charging_full\",\"battery_full\",\"battery_saver\",\"battery_std\",\"battery_unknown\",\"beach_access\",\"bed\",\"bedroom_baby\",\"bedroom_child\",\"bedroom_parent\",\"bedtime\",\"bedtime_off\",\"beenhere\",\"bento\",\"bike_scooter\",\"biotech\",\"blender\",\"blind\",\"blinds\",\"blinds_closed\",\"block\",\"bloodtype\",\"bluetooth\",\"bluetooth_audio\",\"bluetooth_connected\",\"bluetooth_disabled\",\"bluetooth_drive\",\"bluetooth_searching\",\"blur_circular\",\"blur_linear\",\"blur_off\",\"blur_on\",\"bolt\",\"book\",\"book_online\",\"bookmark\",\"bookmark_add\",\"bookmark_added\",\"bookmark_border\",\"bookmark_remove\",\"bookmarks\",\"border_all\",\"border_bottom\",\"border_clear\",\"border_color\",\"border_horizontal\",\"border_inner\",\"border_left\",\"border_outer\",\"border_right\",\"border_style\",\"border_top\",\"border_vertical\",\"boy\",\"branding_watermark\",\"breakfast_dining\",\"brightness_1\",\"brightness_2\",\"brightness_3\",\"brightness_4\",\"brightness_5\",\"brightness_6\",\"brightness_7\",\"brightness_auto\",\"brightness_high\",\"brightness_low\",\"brightness_medium\",\"broadcast_on_home\",\"broadcast_on_personal\",\"broken_image\",\"browse_gallery\",\"browser_not_supported\",\"browser_updated\",\"brunch_dining\",\"brush\",\"bubble_chart\",\"bug_report\",\"build\",\"build_circle\",\"bungalow\",\"burst_mode\",\"bus_alert\",\"business\",\"business_center\",\"cabin\",\"cable\",\"cached\",\"cake\",\"calculate\",\"calendar_month\",\"calendar_today\",\"calendar_view_day\",\"calendar_view_month\",\"calendar_view_week\",\"call\",\"call_end\",\"call_made\",\"call_merge\",\"call_missed\",\"call_missed_outgoing\",\"call_received\",\"call_split\",\"call_to_action\",\"camera\",\"camera_alt\",\"camera_enhance\",\"camera_front\",\"camera_indoor\",\"camera_outdoor\",\"camera_rear\",\"camera_roll\",\"cameraswitch\",\"campaign\",\"cancel\",\"cancel_presentation\",\"cancel_schedule_send\",\"candlestick_chart\",\"car_crash\",\"car_rental\",\"car_repair\",\"card_giftcard\",\"card_membership\",\"card_travel\",\"carpenter\",\"cases\",\"casino\",\"cast\",\"cast_connected\",\"cast_for_education\",\"castle\",\"catching_pokemon\",\"category\",\"celebration\",\"cell_tower\",\"cell_wifi\",\"center_focus_strong\",\"center_focus_weak\",\"chair\",\"chair_alt\",\"chalet\",\"change_circle\",\"change_history\",\"charging_station\",\"chat\",\"chat_bubble\",\"chat_bubble_outline\",\"check\",\"check_box\",\"check_box_outline_blank\",\"check_circle\",\"check_circle_outline\",\"checklist\",\"checklist_rtl\",\"checkroom\",\"chevron_left\",\"chevron_right\",\"child_care\",\"child_friendly\",\"chrome_reader_mode\",\"church\",\"circle\",\"circle_notifications\",\"class\",\"clean_hands\",\"cleaning_services\",\"clear\",\"clear_all\",\"close\",\"close_fullscreen\",\"closed_caption\",\"closed_caption_disabled\",\"closed_caption_off\",\"cloud\",\"cloud_circle\",\"cloud_done\",\"cloud_download\",\"cloud_off\",\"cloud_queue\",\"cloud_sync\",\"cloud_upload\",\"co2\",\"co_present\",\"code\",\"code_off\",\"coffee\",\"coffee_maker\",\"collections\",\"collections_bookmark\",\"color_lens\",\"colorize\",\"comment\",\"comment_bank\",\"comments_disabled\",\"commit\",\"commute\",\"compare\",\"compare_arrows\",\"compass_calibration\",\"compost\",\"compress\",\"computer\",\"confirmation_number\",\"connect_without_contact\",\"connected_tv\",\"connecting_airports\",\"construction\",\"contact_emergency\",\"contact_mail\",\"contact_page\",\"contact_phone\",\"contact_support\",\"contactless\",\"contacts\",\"content_copy\",\"content_cut\",\"content_paste\",\"content_paste_go\",\"content_paste_off\",\"content_paste_search\",\"contrast\",\"control_camera\",\"control_point\",\"control_point_duplicate\",\"cookie\",\"copy_all\",\"copyright\",\"coronavirus\",\"corporate_fare\",\"cottage\",\"countertops\",\"create\",\"create_new_folder\",\"credit_card\",\"credit_card_off\",\"credit_score\",\"crib\",\"crisis_alert\",\"crop\",\"crop_16_9\",\"crop_3_2\",\"crop_5_4\",\"crop_7_5\",\"crop_din\",\"crop_free\",\"crop_landscape\",\"crop_original\",\"crop_portrait\",\"crop_rotate\",\"crop_square\",\"cruelty_free\",\"css\",\"currency_bitcoin\",\"currency_exchange\",\"currency_franc\",\"currency_lira\",\"currency_pound\",\"currency_ruble\",\"currency_rupee\",\"currency_yen\",\"currency_yuan\",\"curtains\",\"curtains_closed\",\"cyclone\",\"dangerous\",\"dark_mode\",\"dashboard\",\"dashboard_customize\",\"data_array\",\"data_exploration\",\"data_object\",\"data_saver_off\",\"data_saver_on\",\"data_thresholding\",\"data_usage\",\"dataset\",\"dataset_linked\",\"date_range\",\"deblur\",\"deck\",\"dehaze\",\"delete\",\"delete_forever\",\"delete_outline\",\"delete_sweep\",\"delivery_dining\",\"density_large\",\"density_medium\",\"density_small\",\"departure_board\",\"description\",\"deselect\",\"design_services\",\"desk\",\"desktop_access_disabled\",\"desktop_mac\",\"desktop_windows\",\"details\",\"developer_board\",\"developer_board_off\",\"developer_mode\",\"device_hub\",\"device_thermostat\",\"device_unknown\",\"devices\",\"devices_fold\",\"devices_other\",\"dialer_sip\",\"dialpad\",\"diamond\",\"difference\",\"dining\",\"dinner_dining\",\"directions\",\"directions_bike\",\"directions_boat\",\"directions_boat_filled\",\"directions_bus\",\"directions_bus_filled\",\"directions_car\",\"directions_car_filled\",\"directions_off\",\"directions_railway\",\"directions_railway_filled\",\"directions_run\",\"directions_subway\",\"directions_subway_filled\",\"directions_transit\",\"directions_transit_filled\",\"directions_walk\",\"dirty_lens\",\"disabled_by_default\",\"disabled_visible\",\"disc_full\",\"discount\",\"display_settings\",\"diversity_1\",\"diversity_2\",\"diversity_3\",\"dns\",\"do_disturb\",\"do_disturb_alt\",\"do_disturb_off\",\"do_disturb_on\",\"do_not_disturb\",\"do_not_disturb_alt\",\"do_not_disturb_off\",\"do_not_disturb_on\",\"do_not_disturb_on_total_silence\",\"do_not_step\",\"do_not_touch\",\"dock\",\"document_scanner\",\"domain\",\"domain_add\",\"domain_disabled\",\"domain_verification\",\"done\",\"done_all\",\"done_outline\",\"donut_large\",\"donut_small\",\"door_back\",\"door_front\",\"door_sliding\",\"doorbell\",\"double_arrow\",\"downhill_skiing\",\"download\",\"download_done\",\"download_for_offline\",\"downloading\",\"drafts\",\"drag_handle\",\"drag_indicator\",\"draw\",\"drive_eta\",\"drive_file_move\",\"drive_file_move_rtl\",\"drive_file_rename_outline\",\"drive_folder_upload\",\"dry\",\"dry_cleaning\",\"duo\",\"dvr\",\"dynamic_feed\",\"dynamic_form\",\"e_mobiledata\",\"earbuds\",\"earbuds_battery\",\"east\",\"edgesensor_high\",\"edgesensor_low\",\"edit\",\"edit_attributes\",\"edit_calendar\",\"edit_location\",\"edit_location_alt\",\"edit_note\",\"edit_notifications\",\"edit_off\",\"edit_road\",\"egg\",\"egg_alt\",\"eject\",\"elderly\",\"elderly_woman\",\"electric_bike\",\"electric_bolt\",\"electric_car\",\"electric_meter\",\"electric_moped\",\"electric_rickshaw\",\"electric_scooter\",\"electrical_services\",\"elevator\",\"email\",\"emergency\",\"emergency_recording\",\"emergency_share\",\"emoji_emotions\",\"emoji_events\",\"emoji_food_beverage\",\"emoji_nature\",\"emoji_objects\",\"emoji_people\",\"emoji_symbols\",\"emoji_transportation\",\"energy_savings_leaf\",\"engineering\",\"enhanced_encryption\",\"equalizer\",\"error\",\"error_outline\",\"escalator\",\"escalator_warning\",\"euro\",\"euro_symbol\",\"ev_station\",\"event\",\"event_available\",\"event_busy\",\"event_note\",\"event_repeat\",\"event_seat\",\"exit_to_app\",\"expand\",\"expand_circle_down\",\"expand_less\",\"expand_more\",\"explicit\",\"explore\",\"explore_off\",\"exposure\",\"exposure_neg_1\",\"exposure_neg_2\",\"exposure_plus_1\",\"exposure_plus_2\",\"exposure_zero\",\"extension\",\"extension_off\",\"face\",\"face_2\",\"face_3\",\"face_4\",\"face_5\",\"face_6\",\"face_retouching_natural\",\"face_retouching_off\",\"fact_check\",\"factory\",\"family_restroom\",\"fast_forward\",\"fast_rewind\",\"fastfood\",\"favorite\",\"favorite_border\",\"fax\",\"featured_play_list\",\"featured_video\",\"feed\",\"feedback\",\"female\",\"fence\",\"festival\",\"fiber_dvr\",\"fiber_manual_record\",\"fiber_new\",\"fiber_pin\",\"fiber_smart_record\",\"file_copy\",\"file_download\",\"file_download_done\",\"file_download_off\",\"file_open\",\"file_present\",\"file_upload\",\"filter\",\"filter_1\",\"filter_2\",\"filter_3\",\"filter_4\",\"filter_5\",\"filter_6\",\"filter_7\",\"filter_8\",\"filter_9\",\"filter_9_plus\",\"filter_alt\",\"filter_alt_off\",\"filter_b_and_w\",\"filter_center_focus\",\"filter_drama\",\"filter_frames\",\"filter_hdr\",\"filter_list\",\"filter_list_off\",\"filter_none\",\"filter_tilt_shift\",\"filter_vintage\",\"find_in_page\",\"find_replace\",\"fingerprint\",\"fire_extinguisher\",\"fire_hydrant_alt\",\"fire_truck\",\"fireplace\",\"first_page\",\"fit_screen\",\"fitbit\",\"fitness_center\",\"flag\",\"flag_circle\",\"flaky\",\"flare\",\"flash_auto\",\"flash_off\",\"flash_on\",\"flashlight_off\",\"flashlight_on\",\"flatware\",\"flight\",\"flight_class\",\"flight_land\",\"flight_takeoff\",\"flip\",\"flip_camera_android\",\"flip_camera_ios\",\"flip_to_back\",\"flip_to_front\",\"flood\",\"fluorescent\",\"flutter_dash\",\"fmd_bad\",\"fmd_good\",\"folder\",\"folder_copy\",\"folder_delete\",\"folder_off\",\"folder_open\",\"folder_shared\",\"folder_special\",\"folder_zip\",\"follow_the_signs\",\"font_download\",\"font_download_off\",\"food_bank\",\"forest\",\"fork_left\",\"fork_right\",\"format_align_center\",\"format_align_justify\",\"format_align_left\",\"format_align_right\",\"format_bold\",\"format_clear\",\"format_color_fill\",\"format_color_reset\",\"format_color_text\",\"format_indent_decrease\",\"format_indent_increase\",\"format_italic\",\"format_line_spacing\",\"format_list_bulleted\",\"format_list_numbered\",\"format_list_numbered_rtl\",\"format_overline\",\"format_paint\",\"format_quote\",\"format_shapes\",\"format_size\",\"format_strikethrough\",\"format_textdirection_l_to_r\",\"format_textdirection_r_to_l\",\"format_underlined\",\"fort\",\"forum\",\"forward\",\"forward_10\",\"forward_30\",\"forward_5\",\"forward_to_inbox\",\"foundation\",\"free_breakfast\",\"free_cancellation\",\"front_hand\",\"fullscreen\",\"fullscreen_exit\",\"functions\",\"g_mobiledata\",\"g_translate\",\"gamepad\",\"games\",\"garage\",\"gas_meter\",\"gavel\",\"generating_tokens\",\"gesture\",\"get_app\",\"gif\",\"gif_box\",\"girl\",\"gite\",\"golf_course\",\"gpp_bad\",\"gpp_good\",\"gpp_maybe\",\"gps_fixed\",\"gps_not_fixed\",\"gps_off\",\"grade\",\"gradient\",\"grading\",\"grain\",\"graphic_eq\",\"grass\",\"grid_3x3\",\"grid_4x4\",\"grid_goldenratio\",\"grid_off\",\"grid_on\",\"grid_view\",\"group\",\"group_add\",\"group_off\",\"group_remove\",\"group_work\",\"groups\",\"groups_2\",\"groups_3\",\"h_mobiledata\",\"h_plus_mobiledata\",\"hail\",\"handshake\",\"handyman\",\"hardware\",\"hd\",\"hdr_auto\",\"hdr_auto_select\",\"hdr_enhanced_select\",\"hdr_off\",\"hdr_off_select\",\"hdr_on\",\"hdr_on_select\",\"hdr_plus\",\"hdr_strong\",\"hdr_weak\",\"headphones\",\"headphones_battery\",\"headset\",\"headset_mic\",\"headset_off\",\"healing\",\"health_and_safety\",\"hearing\",\"hearing_disabled\",\"heart_broken\",\"heat_pump\",\"height\",\"help\",\"help_center\",\"help_outline\",\"hevc\",\"hexagon\",\"hide_image\",\"hide_source\",\"high_quality\",\"highlight\",\"highlight_alt\",\"highlight_off\",\"hiking\",\"history\",\"history_edu\",\"history_toggle_off\",\"hive\",\"hls\",\"hls_off\",\"holiday_village\",\"home\",\"home_max\",\"home_mini\",\"home_repair_service\",\"home_work\",\"horizontal_distribute\",\"horizontal_rule\",\"horizontal_split\",\"hot_tub\",\"hotel\",\"hotel_class\",\"hourglass_bottom\",\"hourglass_disabled\",\"hourglass_empty\",\"hourglass_full\",\"hourglass_top\",\"house\",\"house_siding\",\"houseboat\",\"how_to_reg\",\"how_to_vote\",\"html\",\"http\",\"https\",\"hub\",\"hvac\",\"ice_skating\",\"icecream\",\"image\",\"image_aspect_ratio\",\"image_not_supported\",\"image_search\",\"imagesearch_roller\",\"import_contacts\",\"import_export\",\"important_devices\",\"inbox\",\"incomplete_circle\",\"indeterminate_check_box\",\"info\",\"input\",\"insert_chart\",\"insert_chart_outlined\",\"insert_comment\",\"insert_drive_file\",\"insert_emoticon\",\"insert_invitation\",\"insert_link\",\"insert_page_break\",\"insert_photo\",\"insights\",\"install_desktop\",\"install_mobile\",\"integration_instructions\",\"interests\",\"interpreter_mode\",\"inventory\",\"inventory_2\",\"invert_colors\",\"invert_colors_off\",\"ios_share\",\"iron\",\"iso\",\"javascript\",\"join_full\",\"join_inner\",\"join_left\",\"join_right\",\"kayaking\",\"kebab_dining\",\"key\",\"key_off\",\"keyboard\",\"keyboard_alt\",\"keyboard_arrow_down\",\"keyboard_arrow_left\",\"keyboard_arrow_right\",\"keyboard_arrow_up\",\"keyboard_backspace\",\"keyboard_capslock\",\"keyboard_command_key\",\"keyboard_control_key\",\"keyboard_double_arrow_down\",\"keyboard_double_arrow_left\",\"keyboard_double_arrow_right\",\"keyboard_double_arrow_up\",\"keyboard_hide\",\"keyboard_option_key\",\"keyboard_return\",\"keyboard_tab\",\"keyboard_voice\",\"king_bed\",\"kitchen\",\"kitesurfing\",\"label\",\"label_important\",\"label_off\",\"lan\",\"landscape\",\"landslide\",\"language\",\"laptop\",\"laptop_chromebook\",\"laptop_mac\",\"laptop_windows\",\"last_page\",\"launch\",\"layers\",\"layers_clear\",\"leaderboard\",\"leak_add\",\"leak_remove\",\"legend_toggle\",\"lens\",\"lens_blur\",\"library_add\",\"library_add_check\",\"library_books\",\"library_music\",\"light\",\"light_mode\",\"lightbulb\",\"lightbulb_circle\",\"line_axis\",\"line_style\",\"line_weight\",\"linear_scale\",\"link\",\"link_off\",\"linked_camera\",\"liquor\",\"list\",\"list_alt\",\"live_help\",\"live_tv\",\"living\",\"local_activity\",\"local_airport\",\"local_atm\",\"local_bar\",\"local_cafe\",\"local_car_wash\",\"local_convenience_store\",\"local_dining\",\"local_drink\",\"local_fire_department\",\"local_florist\",\"local_gas_station\",\"local_grocery_store\",\"local_hospital\",\"local_hotel\",\"local_laundry_service\",\"local_library\",\"local_mall\",\"local_movies\",\"local_offer\",\"local_parking\",\"local_pharmacy\",\"local_phone\",\"local_pizza\",\"local_play\",\"local_police\",\"local_post_office\",\"local_printshop\",\"local_see\",\"local_shipping\",\"local_taxi\",\"location_city\",\"location_disabled\",\"location_off\",\"location_on\",\"location_searching\",\"lock\",\"lock_clock\",\"lock_open\",\"lock_person\",\"lock_reset\",\"login\",\"logo_dev\",\"logout\",\"looks\",\"looks_3\",\"looks_4\",\"looks_5\",\"looks_6\",\"looks_one\",\"looks_two\",\"loop\",\"loupe\",\"low_priority\",\"loyalty\",\"lte_mobiledata\",\"lte_plus_mobiledata\",\"luggage\",\"lunch_dining\",\"lyrics\",\"macro_off\",\"mail\",\"mail_lock\",\"mail_outline\",\"male\",\"man\",\"man_2\",\"man_3\",\"man_4\",\"manage_accounts\",\"manage_history\",\"manage_search\",\"map\",\"maps_home_work\",\"maps_ugc\",\"margin\",\"mark_as_unread\",\"mark_chat_read\",\"mark_chat_unread\",\"mark_email_read\",\"mark_email_unread\",\"mark_unread_chat_alt\",\"markunread\",\"markunread_mailbox\",\"masks\",\"maximize\",\"media_bluetooth_off\",\"media_bluetooth_on\",\"mediation\",\"medical_information\",\"medical_services\",\"medication\",\"medication_liquid\",\"meeting_room\",\"memory\",\"menu\",\"menu_book\",\"menu_open\",\"merge\",\"merge_type\",\"message\",\"mic\",\"mic_external_off\",\"mic_external_on\",\"mic_none\",\"mic_off\",\"microwave\",\"military_tech\",\"minimize\",\"minor_crash\",\"miscellaneous_services\",\"missed_video_call\",\"mms\",\"mobile_friendly\",\"mobile_off\",\"mobile_screen_share\",\"mobiledata_off\",\"mode\",\"mode_comment\",\"mode_edit\",\"mode_edit_outline\",\"mode_fan_off\",\"mode_night\",\"mode_of_travel\",\"mode_standby\",\"model_training\",\"monetization_on\",\"money\",\"money_off\",\"money_off_csred\",\"monitor\",\"monitor_heart\",\"monitor_weight\",\"monochrome_photos\",\"mood\",\"mood_bad\",\"moped\",\"more\",\"more_horiz\",\"more_time\",\"more_vert\",\"mosque\",\"motion_photos_auto\",\"motion_photos_off\",\"motion_photos_on\",\"motion_photos_pause\",\"motion_photos_paused\",\"mouse\",\"move_down\",\"move_to_inbox\",\"move_up\",\"movie\",\"movie_creation\",\"movie_filter\",\"moving\",\"mp\",\"multiline_chart\",\"multiple_stop\",\"museum\",\"music_note\",\"music_off\",\"music_video\",\"my_location\",\"nat\",\"nature\",\"nature_people\",\"navigate_before\",\"navigate_next\",\"navigation\",\"near_me\",\"near_me_disabled\",\"nearby_error\",\"nearby_off\",\"nest_cam_wired_stand\",\"network_cell\",\"network_check\",\"network_locked\",\"network_ping\",\"network_wifi\",\"network_wifi_1_bar\",\"network_wifi_2_bar\",\"network_wifi_3_bar\",\"new_label\",\"new_releases\",\"newspaper\",\"next_plan\",\"next_week\",\"nfc\",\"night_shelter\",\"nightlife\",\"nightlight\",\"nightlight_round\",\"nights_stay\",\"no_accounts\",\"no_adult_content\",\"no_backpack\",\"no_cell\",\"no_crash\",\"no_drinks\",\"no_encryption\",\"no_encryption_gmailerrorred\",\"no_flash\",\"no_food\",\"no_luggage\",\"no_meals\",\"no_meeting_room\",\"no_photography\",\"no_sim\",\"no_stroller\",\"no_transfer\",\"noise_aware\",\"noise_control_off\",\"nordic_walking\",\"north\",\"north_east\",\"north_west\",\"not_accessible\",\"not_interested\",\"not_listed_location\",\"not_started\",\"note\",\"note_add\",\"note_alt\",\"notes\",\"notification_add\",\"notification_important\",\"notifications\",\"notifications_active\",\"notifications_none\",\"notifications_off\",\"notifications_paused\",\"numbers\",\"offline_bolt\",\"offline_pin\",\"offline_share\",\"oil_barrel\",\"on_device_training\",\"ondemand_video\",\"online_prediction\",\"opacity\",\"open_in_browser\",\"open_in_full\",\"open_in_new\",\"open_in_new_off\",\"open_with\",\"other_houses\",\"outbound\",\"outbox\",\"outdoor_grill\",\"outlet\",\"outlined_flag\",\"output\",\"padding\",\"pages\",\"pageview\",\"paid\",\"palette\",\"pan_tool\",\"pan_tool_alt\",\"panorama\",\"panorama_fish_eye\",\"panorama_horizontal\",\"panorama_horizontal_select\",\"panorama_photosphere\",\"panorama_photosphere_select\",\"panorama_vertical\",\"panorama_vertical_select\",\"panorama_wide_angle\",\"panorama_wide_angle_select\",\"paragliding\",\"park\",\"party_mode\",\"password\",\"pattern\",\"pause\",\"pause_circle\",\"pause_circle_filled\",\"pause_circle_outline\",\"pause_presentation\",\"payment\",\"payments\",\"pedal_bike\",\"pending\",\"pending_actions\",\"pentagon\",\"people\",\"people_alt\",\"people_outline\",\"percent\",\"perm_camera_mic\",\"perm_contact_calendar\",\"perm_data_setting\",\"perm_device_information\",\"perm_identity\",\"perm_media\",\"perm_phone_msg\",\"perm_scan_wifi\",\"person\",\"person_2\",\"person_3\",\"person_4\",\"person_add\",\"person_add_alt\",\"person_add_alt_1\",\"person_add_disabled\",\"person_off\",\"person_outline\",\"person_pin\",\"person_pin_circle\",\"person_remove\",\"person_remove_alt_1\",\"person_search\",\"personal_injury\",\"personal_video\",\"pest_control\",\"pest_control_rodent\",\"pets\",\"phishing\",\"phone\",\"phone_android\",\"phone_bluetooth_speaker\",\"phone_callback\",\"phone_disabled\",\"phone_enabled\",\"phone_forwarded\",\"phone_iphone\",\"phone_locked\",\"phone_missed\",\"phone_paused\",\"phonelink\",\"phonelink_erase\",\"phonelink_lock\",\"phonelink_off\",\"phonelink_ring\",\"phonelink_setup\",\"photo\",\"photo_album\",\"photo_camera\",\"photo_camera_back\",\"photo_camera_front\",\"photo_filter\",\"photo_library\",\"photo_size_select_actual\",\"photo_size_select_large\",\"photo_size_select_small\",\"php\",\"piano\",\"piano_off\",\"picture_as_pdf\",\"picture_in_picture\",\"picture_in_picture_alt\",\"pie_chart\",\"pie_chart_outline\",\"pin\",\"pin_drop\",\"pin_end\",\"pin_invoke\",\"pinch\",\"pivot_table_chart\",\"pix\",\"place\",\"plagiarism\",\"play_arrow\",\"play_circle\",\"play_circle_filled\",\"play_circle_outline\",\"play_disabled\",\"play_for_work\",\"play_lesson\",\"playlist_add\",\"playlist_add_check\",\"playlist_add_check_circle\",\"playlist_add_circle\",\"playlist_play\",\"playlist_remove\",\"plumbing\",\"plus_one\",\"podcasts\",\"point_of_sale\",\"policy\",\"poll\",\"polyline\",\"polymer\",\"pool\",\"portable_wifi_off\",\"portrait\",\"post_add\",\"power\",\"power_input\",\"power_off\",\"power_settings_new\",\"precision_manufacturing\",\"pregnant_woman\",\"present_to_all\",\"preview\",\"price_change\",\"price_check\",\"print\",\"print_disabled\",\"priority_high\",\"privacy_tip\",\"private_connectivity\",\"production_quantity_limits\",\"propane\",\"propane_tank\",\"psychology\",\"psychology_alt\",\"public\",\"public_off\",\"publish\",\"published_with_changes\",\"punch_clock\",\"push_pin\",\"qr_code\",\"qr_code_2\",\"qr_code_scanner\",\"query_builder\",\"query_stats\",\"question_answer\",\"question_mark\",\"queue\",\"queue_music\",\"queue_play_next\",\"quickreply\",\"quiz\",\"r_mobiledata\",\"radar\",\"radio\",\"radio_button_checked\",\"radio_button_unchecked\",\"railway_alert\",\"ramen_dining\",\"ramp_left\",\"ramp_right\",\"rate_review\",\"raw_off\",\"raw_on\",\"read_more\",\"real_estate_agent\",\"receipt\",\"receipt_long\",\"recent_actors\",\"recommend\",\"record_voice_over\",\"rectangle\",\"recycling\",\"redeem\",\"redo\",\"reduce_capacity\",\"refresh\",\"remember_me\",\"remove\",\"remove_circle\",\"remove_circle_outline\",\"remove_done\",\"remove_from_queue\",\"remove_moderator\",\"remove_red_eye\",\"remove_road\",\"remove_shopping_cart\",\"reorder\",\"repartition\",\"repeat\",\"repeat_on\",\"repeat_one\",\"repeat_one_on\",\"replay\",\"replay_10\",\"replay_30\",\"replay_5\",\"replay_circle_filled\",\"reply\",\"reply_all\",\"report\",\"report_gmailerrorred\",\"report_off\",\"report_problem\",\"request_page\",\"request_quote\",\"reset_tv\",\"restart_alt\",\"restaurant\",\"restaurant_menu\",\"restore\",\"restore_from_trash\",\"restore_page\",\"reviews\",\"rice_bowl\",\"ring_volume\",\"rocket\",\"rocket_launch\",\"roller_shades\",\"roller_shades_closed\",\"roller_skating\",\"roofing\",\"room\",\"room_preferences\",\"room_service\",\"rotate_90_degrees_ccw\",\"rotate_90_degrees_cw\",\"rotate_left\",\"rotate_right\",\"roundabout_left\",\"roundabout_right\",\"rounded_corner\",\"route\",\"router\",\"rowing\",\"rss_feed\",\"rsvp\",\"rtt\",\"rule\",\"rule_folder\",\"run_circle\",\"running_with_errors\",\"rv_hookup\",\"safety_check\",\"safety_divider\",\"sailing\",\"sanitizer\",\"satellite\",\"satellite_alt\",\"save\",\"save_alt\",\"save_as\",\"saved_search\",\"savings\",\"scale\",\"scanner\",\"scatter_plot\",\"schedule\",\"schedule_send\",\"schema\",\"school\",\"science\",\"score\",\"scoreboard\",\"screen_lock_landscape\",\"screen_lock_portrait\",\"screen_lock_rotation\",\"screen_rotation\",\"screen_rotation_alt\",\"screen_search_desktop\",\"screen_share\",\"screenshot\",\"screenshot_monitor\",\"scuba_diving\",\"sd\",\"sd_card\",\"sd_card_alert\",\"sd_storage\",\"search\",\"search_off\",\"security\",\"security_update\",\"security_update_good\",\"security_update_warning\",\"segment\",\"select_all\",\"self_improvement\",\"sell\",\"send\",\"send_and_archive\",\"send_time_extension\",\"send_to_mobile\",\"sensor_door\",\"sensor_occupied\",\"sensor_window\",\"sensors\",\"sensors_off\",\"sentiment_dissatisfied\",\"sentiment_neutral\",\"sentiment_satisfied\",\"sentiment_satisfied_alt\",\"sentiment_very_dissatisfied\",\"sentiment_very_satisfied\",\"set_meal\",\"settings\",\"settings_accessibility\",\"settings_applications\",\"settings_backup_restore\",\"settings_bluetooth\",\"settings_brightness\",\"settings_cell\",\"settings_ethernet\",\"settings_input_antenna\",\"settings_input_component\",\"settings_input_composite\",\"settings_input_hdmi\",\"settings_input_svideo\",\"settings_overscan\",\"settings_phone\",\"settings_power\",\"settings_remote\",\"settings_suggest\",\"settings_system_daydream\",\"settings_voice\",\"severe_cold\",\"shape_line\",\"share\",\"share_location\",\"shield\",\"shield_moon\",\"shop\",\"shop_2\",\"shop_two\",\"shopping_bag\",\"shopping_basket\",\"shopping_cart\",\"shopping_cart_checkout\",\"short_text\",\"shortcut\",\"show_chart\",\"shower\",\"shuffle\",\"shuffle_on\",\"shutter_speed\",\"sick\",\"sign_language\",\"signal_cellular_0_bar\",\"signal_cellular_4_bar\",\"signal_cellular_alt\",\"signal_cellular_alt_1_bar\",\"signal_cellular_alt_2_bar\",\"signal_cellular_connected_no_internet_0_bar\",\"signal_cellular_connected_no_internet_4_bar\",\"signal_cellular_no_sim\",\"signal_cellular_nodata\",\"signal_cellular_null\",\"signal_cellular_off\",\"signal_wifi_0_bar\",\"signal_wifi_4_bar\",\"signal_wifi_4_bar_lock\",\"signal_wifi_bad\",\"signal_wifi_connected_no_internet_4\",\"signal_wifi_off\",\"signal_wifi_statusbar_4_bar\",\"signal_wifi_statusbar_connected_no_internet_4\",\"signal_wifi_statusbar_null\",\"signpost\",\"sim_card\",\"sim_card_alert\",\"sim_card_download\",\"single_bed\",\"sip\",\"skateboarding\",\"skip_next\",\"skip_previous\",\"sledding\",\"slideshow\",\"slow_motion_video\",\"smart_button\",\"smart_display\",\"smart_screen\",\"smart_toy\",\"smartphone\",\"smoke_free\",\"smoking_rooms\",\"sms\",\"sms_failed\",\"snippet_folder\",\"snooze\",\"snowboarding\",\"snowmobile\",\"snowshoeing\",\"soap\",\"social_distance\",\"solar_power\",\"sort\",\"sort_by_alpha\",\"sos\",\"soup_kitchen\",\"source\",\"south\",\"south_america\",\"south_east\",\"south_west\",\"spa\",\"space_bar\",\"space_dashboard\",\"spatial_audio\",\"spatial_audio_off\",\"spatial_tracking\",\"speaker\",\"speaker_group\",\"speaker_notes\",\"speaker_notes_off\",\"speaker_phone\",\"speed\",\"spellcheck\",\"splitscreen\",\"spoke\",\"sports\",\"sports_bar\",\"sports_baseball\",\"sports_basketball\",\"sports_cricket\",\"sports_esports\",\"sports_football\",\"sports_golf\",\"sports_gymnastics\",\"sports_handball\",\"sports_hockey\",\"sports_kabaddi\",\"sports_martial_arts\",\"sports_mma\",\"sports_motorsports\",\"sports_rugby\",\"sports_score\",\"sports_soccer\",\"sports_tennis\",\"sports_volleyball\",\"square\",\"square_foot\",\"ssid_chart\",\"stacked_bar_chart\",\"stacked_line_chart\",\"stadium\",\"stairs\",\"star\",\"star_border\",\"star_border_purple500\",\"star_half\",\"star_outline\",\"star_purple500\",\"star_rate\",\"stars\",\"start\",\"stay_current_landscape\",\"stay_current_portrait\",\"stay_primary_landscape\",\"stay_primary_portrait\",\"sticky_note_2\",\"stop\",\"stop_circle\",\"stop_screen_share\",\"storage\",\"store\",\"store_mall_directory\",\"storefront\",\"storm\",\"straight\",\"straighten\",\"stream\",\"streetview\",\"strikethrough_s\",\"stroller\",\"style\",\"subdirectory_arrow_left\",\"subdirectory_arrow_right\",\"subject\",\"subscript\",\"subscriptions\",\"subtitles\",\"subtitles_off\",\"subway\",\"summarize\",\"superscript\",\"supervised_user_circle\",\"supervisor_account\",\"support\",\"support_agent\",\"surfing\",\"surround_sound\",\"swap_calls\",\"swap_horiz\",\"swap_horizontal_circle\",\"swap_vert\",\"swap_vertical_circle\",\"swipe\",\"swipe_down\",\"swipe_down_alt\",\"swipe_left\",\"swipe_left_alt\",\"swipe_right\",\"swipe_right_alt\",\"swipe_up\",\"swipe_up_alt\",\"swipe_vertical\",\"switch_access_shortcut\",\"switch_access_shortcut_add\",\"switch_account\",\"switch_camera\",\"switch_left\",\"switch_right\",\"switch_video\",\"synagogue\",\"sync\",\"sync_alt\",\"sync_disabled\",\"sync_lock\",\"sync_problem\",\"system_security_update\",\"system_security_update_good\",\"system_security_update_warning\",\"system_update\",\"system_update_alt\",\"tab\",\"tab_unselected\",\"table_bar\",\"table_chart\",\"table_restaurant\",\"table_rows\",\"table_view\",\"tablet\",\"tablet_android\",\"tablet_mac\",\"tag\",\"tag_faces\",\"takeout_dining\",\"tap_and_play\",\"tapas\",\"task\",\"task_alt\",\"taxi_alert\",\"temple_buddhist\",\"temple_hindu\",\"terminal\",\"terrain\",\"text_decrease\",\"text_fields\",\"text_format\",\"text_increase\",\"text_rotate_up\",\"text_rotate_vertical\",\"text_rotation_angledown\",\"text_rotation_angleup\",\"text_rotation_down\",\"text_rotation_none\",\"text_snippet\",\"textsms\",\"texture\",\"theater_comedy\",\"theaters\",\"thermostat\",\"thermostat_auto\",\"thumb_down\",\"thumb_down_alt\",\"thumb_down_off_alt\",\"thumb_up\",\"thumb_up_alt\",\"thumb_up_off_alt\",\"thumbs_up_down\",\"thunderstorm\",\"time_to_leave\",\"timelapse\",\"timeline\",\"timer\",\"timer_10\",\"timer_10_select\",\"timer_3\",\"timer_3_select\",\"timer_off\",\"tips_and_updates\",\"tire_repair\",\"title\",\"toc\",\"today\",\"toggle_off\",\"toggle_on\",\"token\",\"toll\",\"tonality\",\"topic\",\"tornado\",\"touch_app\",\"tour\",\"toys\",\"track_changes\",\"traffic\",\"train\",\"tram\",\"transcribe\",\"transfer_within_a_station\",\"transform\",\"transgender\",\"transit_enterexit\",\"translate\",\"travel_explore\",\"trending_down\",\"trending_flat\",\"trending_up\",\"trip_origin\",\"troubleshoot\",\"try\",\"tsunami\",\"tty\",\"tune\",\"tungsten\",\"turn_left\",\"turn_right\",\"turn_sharp_left\",\"turn_sharp_right\",\"turn_slight_left\",\"turn_slight_right\",\"turned_in\",\"turned_in_not\",\"tv\",\"tv_off\",\"two_wheeler\",\"type_specimen\",\"u_turn_left\",\"u_turn_right\",\"umbrella\",\"unarchive\",\"undo\",\"unfold_less\",\"unfold_less_double\",\"unfold_more\",\"unfold_more_double\",\"unpublished\",\"unsubscribe\",\"upcoming\",\"update\",\"update_disabled\",\"upgrade\",\"upload\",\"upload_file\",\"usb\",\"usb_off\",\"vaccines\",\"vape_free\",\"vaping_rooms\",\"verified\",\"verified_user\",\"vertical_align_bottom\",\"vertical_align_center\",\"vertical_align_top\",\"vertical_distribute\",\"vertical_shades\",\"vertical_shades_closed\",\"vertical_split\",\"vibration\",\"video_call\",\"video_camera_back\",\"video_camera_front\",\"video_chat\",\"video_file\",\"video_label\",\"video_library\",\"video_settings\",\"video_stable\",\"videocam\",\"videocam_off\",\"videogame_asset\",\"videogame_asset_off\",\"view_agenda\",\"view_array\",\"view_carousel\",\"view_column\",\"view_comfy\",\"view_comfy_alt\",\"view_compact\",\"view_compact_alt\",\"view_cozy\",\"view_day\",\"view_headline\",\"view_in_ar\",\"view_kanban\",\"view_list\",\"view_module\",\"view_quilt\",\"view_sidebar\",\"view_stream\",\"view_timeline\",\"view_week\",\"vignette\",\"villa\",\"visibility\",\"visibility_off\",\"voice_chat\",\"voice_over_off\",\"voicemail\",\"volcano\",\"volume_down\",\"volume_mute\",\"volume_off\",\"volume_up\",\"volunteer_activism\",\"vpn_key\",\"vpn_key_off\",\"vpn_lock\",\"vrpano\",\"wallet\",\"wallpaper\",\"warehouse\",\"warning\",\"warning_amber\",\"wash\",\"watch\",\"watch_later\",\"watch_off\",\"water\",\"water_damage\",\"water_drop\",\"waterfall_chart\",\"waves\",\"waving_hand\",\"wb_auto\",\"wb_cloudy\",\"wb_incandescent\",\"wb_iridescent\",\"wb_shade\",\"wb_sunny\",\"wb_twilight\",\"wc\",\"web\",\"web_asset\",\"web_asset_off\",\"web_stories\",\"webhook\",\"weekend\",\"west\",\"whatshot\",\"wheelchair_pickup\",\"where_to_vote\",\"widgets\",\"width_full\",\"width_normal\",\"width_wide\",\"wifi\",\"wifi_1_bar\",\"wifi_2_bar\",\"wifi_calling\",\"wifi_calling_3\",\"wifi_channel\",\"wifi_find\",\"wifi_lock\",\"wifi_off\",\"wifi_password\",\"wifi_protected_setup\",\"wifi_tethering\",\"wifi_tethering_error\",\"wifi_tethering_off\",\"wind_power\",\"window\",\"wine_bar\",\"woman\",\"woman_2\",\"work\",\"work_history\",\"work_off\",\"work_outline\",\"workspace_premium\",\"workspaces\",\"wrap_text\",\"wrong_location\",\"wysiwyg\",\"yard\",\"youtube_searched_for\",\"zoom_in\",\"zoom_in_map\",\"zoom_out\",\"zoom_out_map\"]"), {
	threshold: .3,
	minMatchCharLength: 2
});
function jb({ defaultIcons: e, selectedIcon: t, onSelect: n, autoFocus: r = !1, itemAs: i = "button" }) {
	let [a, o] = (0, I.useState)(""), s = (0, I.useMemo)(() => a ? Ab.search(a).map((e) => e.item) : e, [a, e]);
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "icon-picker",
		children: [/* @__PURE__ */ (0, L.jsx)(Ql, { children: /* @__PURE__ */ (0, L.jsx)(U.Group, {
			size: "sm",
			children: /* @__PURE__ */ (0, L.jsx)(U.Control, {
				autoFocus: r,
				type: "text",
				className: "m-0",
				placeholder: "Search icons",
				"aria-label": "Search icons",
				trailingElement: /* @__PURE__ */ (0, L.jsx)("span", {
					className: "material-icons-outlined medium text-gray-500",
					children: "search"
				}),
				value: a,
				onChange: (e) => o(e.currentTarget.value)
			})
		}) }), /* @__PURE__ */ (0, L.jsx)("div", {
			className: "icon-list d-flex flex-wrap justify-items-start",
			children: s.map((e) => /* @__PURE__ */ (0, L.jsx)(i, {
				as: i === "button" ? void 0 : "button",
				eventKey: i === "button" ? void 0 : e,
				type: "button",
				className: `icon-symbol p-2 ${e === t ? "active" : ""}`,
				title: e,
				"aria-label": e,
				"aria-pressed": e === t,
				onClick: () => n(e),
				children: /* @__PURE__ */ (0, L.jsx)("span", {
					className: "material-icons-outlined",
					"aria-hidden": "true",
					children: e
				})
			}, e))
		})]
	});
}
// src/card/common/studio-ui/secondary-content/IconSelector/index.tsx
var Mb = (0, I.forwardRef)(({ variant: e, ...t }, n) => {
	let { onClick: r, ...i } = t, a = (0, I.useRef)(null);
	(0, I.useEffect)(() => {
		let e = a.current;
		if (!e || !r) return;
		let t = r;
		return e.addEventListener("click", t), () => e.removeEventListener("click", t);
	}, [r]);
	let o = (0, I.useCallback)((e) => {
		a.current = e, typeof n == "function" ? n(e) : n && (n.current = e);
	}, [n]);
	return /* @__PURE__ */ (0, L.jsx)("button", {
		ref: o,
		...i,
		className: [i.className, e && `btn btn-${e}`].filter(Boolean).join(" "),
		type: "button"
	});
});
Mb.displayName = "IconSelectorToggle";
var Nb = (0, I.forwardRef)(({ show: e, close: t, alignRight: n, ...r }, i) => /* @__PURE__ */ (0, L.jsx)("div", {
	ref: i,
	...r
}));
Nb.displayName = "IconSelectorMenu";
var Pb = /* @__PURE__ */ "search.home.info.check_circle.delete.visibility.book.favorite.description.lock.schedule.language.help_outline.verified.face.thumb_up.filter_alt.dashboard.event.fingerprint.list.help.paid.assignment.question_answer.article.lightbulb.credit_card.account_balance.trending_up".split(".");
function Fb({ currentIcon: e, onIconSelected: t, ...n }) {
	let [r, i] = (0, I.useState)(0), a = (0, I.useId)();
	return /* @__PURE__ */ (0, L.jsxs)(wl, {
		onToggle: (e) => {
			e && i((e) => e + 1);
		},
		children: [/* @__PURE__ */ (0, L.jsx)(wl.Toggle, {
			as: Mb,
			variant: e ? "outline-dark" : "success",
			className: "d-block icon-selector pb-1",
			id: a,
			...n,
			children: /* @__PURE__ */ (0, L.jsx)("span", {
				className: "material-icons-outlined mb-0",
				"aria-hidden": n["aria-label"] ? !0 : void 0,
				children: e || "add"
			})
		}), /* @__PURE__ */ (0, L.jsx)(wl.Menu, {
			as: Nb,
			className: "p-0 border-0",
			popperConfig: { strategy: "fixed" },
			children: /* @__PURE__ */ (0, L.jsx)("div", {
				className: "icon-list-popup border rounded-sm shadow",
				children: /* @__PURE__ */ (0, L.jsx)(jb, {
					autoFocus: !0,
					defaultIcons: Pb,
					selectedIcon: e,
					onSelect: t,
					itemAs: wl.Item
				}, r)
			})
		})]
	});
}
// src/card/common/studio-ui/secondary-content/HoverListItemForm.tsx
function Ib({ cardIndex: e, itemIndex: t, onRemove: n }) {
	let { values: r, handleChange: i, setFieldValue: a } = Sv(), o = `cards[${e}].secondaryContent.items[${t}]`, s = r.cards[e].secondaryContent.items[t];
	return /* @__PURE__ */ (0, L.jsx)(iy, {
		heading: `List Item ${t + 1}`,
		index: t,
		onRemoveItem: n,
		children: /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "p-2",
			children: [/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, {
				className: "x-small",
				children: "Main Text"
			}), /* @__PURE__ */ (0, L.jsx)(U.Control, {
				as: "textarea",
				autoResize: !0,
				name: `${o}.description`,
				value: s.description,
				onChange: i
			})] }), /* @__PURE__ */ (0, L.jsxs)("div", {
				className: "d-flex",
				children: [/* @__PURE__ */ (0, L.jsxs)(U.Group, {
					className: "flex-grow-0",
					children: [/* @__PURE__ */ (0, L.jsx)(U.Label, {
						className: "x-small",
						children: "Icon"
					}), /* @__PURE__ */ (0, L.jsx)(Fb, {
						currentIcon: s.icon || "",
						onIconSelected: (e) => a(`${o}.icon`, e)
					})]
				}), /* @__PURE__ */ (0, L.jsxs)(U.Group, {
					className: "flex-grow-1 ml-2",
					children: [/* @__PURE__ */ (0, L.jsx)(U.Label, {
						className: "x-small",
						children: "Hover Text"
					}), /* @__PURE__ */ (0, L.jsx)(U.Control, {
						as: "textarea",
						autoResize: !0,
						name: `${o}.hoverContent`,
						value: s.hoverContent,
						onChange: i
					})]
				})]
			})]
		})
	});
}
function Lb({ cardIndex: e }) {
	let t = `cards[${e}].secondaryContent.items`;
	return /* @__PURE__ */ (0, L.jsx)(ty, {
		name: t,
		children: ({ push: t, remove: n, form: r }) => {
			let i = r.values.cards[e].secondaryContent.items;
			return /* @__PURE__ */ (0, L.jsxs)("div", { children: [i.map((t, r) => /* @__PURE__ */ (0, L.jsx)(Ib, {
				cardIndex: e,
				itemIndex: r,
				onRemove: () => n(r)
			}, r)), /* @__PURE__ */ (0, L.jsx)(A, {
				variant: "success",
				onClick: () => t({
					description: "",
					hoverContent: "",
					icon: ""
				}),
				children: "Add List Item"
			})] });
		}
	});
}
// src/shared/components/FilePickerModal.tsx
var Rb = ({ fileTypes: e, onFileSelect: t, onError: n, onClose: r }) => {
	let [i, a] = (0, I.useState)(null), { element: o } = (0, I.useContext)(T), s = Hf(), c = (0, I.useRef)(null), l = o.getAttribute("data-usage-id");
	if ((0, I.useEffect)(() => {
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
	return u.searchParams.set("multiSelect", "false"), u.searchParams.set("embedded", "true"), e && u.searchParams.set("fileTypes", e.join(",")), u.searchParams.set("usageKey", l), /* @__PURE__ */ (0, L.jsx)(Rl, {
		title: "File Picker",
		size: "xl",
		isOpen: !0,
		className: "bg-light-200",
		onClose: r,
		footerNode: /* @__PURE__ */ (0, L.jsxs)(Pe, { children: [
			/* @__PURE__ */ (0, L.jsx)(Pe.Spacer, {}),
			/* @__PURE__ */ (0, L.jsx)(A, {
				variant: "tertiary",
				onClick: r,
				children: "Cancel"
			}),
			/* @__PURE__ */ (0, L.jsx)(A, {
				disabled: !i,
				onClick: async () => {
					await t(i);
				},
				children: "Use Selected File"
			})
		] }),
		isOverflowVisible: !0,
		children: /* @__PURE__ */ (0, L.jsx)("iframe", {
			title: "File Picker",
			ref: c,
			width: "100%",
			height: "800",
			src: u.toString()
		})
	});
}, zb = ({ children: e, setValue: t, fileTypes: n = null }) => {
	let [r, i] = (0, I.useState)(!1), [a, o] = (0, I.useState)(null), s = Hf(), c = (0, I.useCallback)(async (e) => {
		try {
			await t(e), o(null);
		} catch (e) {
			o(e.message);
		}
		i(!1);
	}, [t]);
	return s?.file_picker_url ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
		/* @__PURE__ */ (0, L.jsxs)(En, { children: [e, /* @__PURE__ */ (0, L.jsx)(En.Append, { children: /* @__PURE__ */ (0, L.jsx)(A, {
			variant: "outline-secondary",
			onClick: () => i(!0),
			children: "Select File"
		}) })] }),
		a && /* @__PURE__ */ (0, L.jsx)(U.Control.Feedback, {
			type: "default",
			children: a
		}),
		r && /* @__PURE__ */ (0, L.jsx)(Rb, {
			fileTypes: n,
			onFileSelect: c,
			onError: o,
			onClose: () => i(!1)
		})
	] }) : e;
};
// src/card/common/studio-ui/secondary-content/ImageForm.tsx
function Bb({ cardIndex: e, enableImagePosition: t = !1 }) {
	let { values: n, handleChange: r, setFieldValue: i } = Sv(), [a, o] = (0, I.useState)(!1), s = n.cards[e], c = `cards[${e}].secondaryContent`, l = s.secondaryContent, u = s.orientation, d = null;
	switch (u) {
		case "HORIZONTAL":
			d = "Recommended image size: 700 × 1200 px. Use a portrait image to avoid cropping in the side panel.";
			break;
		case "VERTICAL": d = "Recommended image size: 1200 × 300 px. Use a wide banner image to avoid cropping.";
	}
	function f(e) {
		o(e.currentTarget.checked), e.currentTarget.checked && i(`${c}.altText`, "");
	}
	return /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
		/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [
			/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Image Source URL" }),
			/* @__PURE__ */ (0, L.jsx)(zb, {
				setValue: (e) => i(`${c}.location`, e),
				fileTypes: ["image"],
				children: /* @__PURE__ */ (0, L.jsx)(U.Control, {
					name: `${c}.location`,
					value: l.location,
					onChange: r,
					placeholder: "URL"
				})
			}),
			!l.useAsBackground && d && /* @__PURE__ */ (0, L.jsx)(U.Text, {
				className: "small",
				children: d
			})
		] }),
		/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Checkbox, {
			name: `${c}.useAsBackground`,
			checked: l.useAsBackground ?? !1,
			onChange: (e) => i(`${c}.useAsBackground`, e.currentTarget.checked),
			children: "Use image as card background"
		}), /* @__PURE__ */ (0, L.jsx)(U.Text, {
			className: "small",
			children: "The image will fill the full card background. Text will appear over the image."
		})] }),
		/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [
			/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Alt Text" }),
			/* @__PURE__ */ (0, L.jsx)("div", {
				className: "mb-0",
				children: /* @__PURE__ */ (0, L.jsx)(U.Checkbox, {
					checked: a,
					onChange: f,
					size: "sm",
					children: "Decorative Image"
				})
			}),
			/* @__PURE__ */ (0, L.jsx)(U.Control, {
				name: `${c}.altText`,
				value: l.altText,
				onChange: r,
				placeholder: "Alt Text",
				disabled: a
			})
		] }),
		t && !l.useAsBackground && /* @__PURE__ */ (0, L.jsxs)(U.Group, {
			controlId: `card-${e}-image-position`,
			children: [
				/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Image position" }),
				/* @__PURE__ */ (0, L.jsxs)(U.Control, {
					as: "select",
					name: `${c}.position`,
					value: l.position ?? "start",
					onChange: r,
					children: [/* @__PURE__ */ (0, L.jsx)("option", {
						value: "start",
						children: "Start"
					}), /* @__PURE__ */ (0, L.jsx)("option", {
						value: "end",
						children: "End"
					})]
				}),
				/* @__PURE__ */ (0, L.jsx)(U.Control.Feedback, {
					type: "default",
					children: "Start places the image above the text in vertical cards and to its left in horizontal cards. End places it below or to the right. When cards stack on small screens, Start is above and End is below."
				})
			]
		})
	] });
}
// src/card/common/studio-ui/secondary-content/IconListItemForm.tsx
function Vb({ cardIndex: e, itemIndex: t, onRemove: n }) {
	let { values: r, handleChange: i, setFieldValue: a } = Sv(), o = `cards[${e}].secondaryContent.items[${t}]`, s = r.cards[e].secondaryContent.items?.[t];
	return /* @__PURE__ */ (0, L.jsx)(iy, {
		heading: `List Item ${t + 1}`,
		index: t,
		onRemoveItem: n,
		children: /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "p-2",
			children: [/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "d-flex",
				children: [/* @__PURE__ */ (0, L.jsxs)(U.Group, {
					className: "flex-grow-0",
					children: [/* @__PURE__ */ (0, L.jsx)(U.Label, {
						className: "x-small",
						children: "Icon"
					}), /* @__PURE__ */ (0, L.jsx)(Fb, {
						currentIcon: s?.icon ?? "",
						onIconSelected: (e) => a(`${o}.icon`, e)
					})]
				}), /* @__PURE__ */ (0, L.jsxs)(U.Group, {
					className: "flex-grow-1 ml-2",
					children: [/* @__PURE__ */ (0, L.jsx)(U.Label, {
						className: "x-small",
						children: "Heading"
					}), /* @__PURE__ */ (0, L.jsx)(U.Control, {
						type: "text",
						name: `${o}.title`,
						value: s?.title ?? "",
						onChange: i
					})]
				})]
			}), /* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, {
				className: "x-small",
				children: "Description"
			}), /* @__PURE__ */ (0, L.jsx)(U.Control, {
				as: "textarea",
				autoResize: !0,
				name: `${o}.description`,
				value: s?.description ?? "",
				onChange: i
			})] })]
		})
	});
}
function Hb({ cardIndex: e }) {
	let t = `cards[${e}].secondaryContent.items`;
	return /* @__PURE__ */ (0, L.jsx)(ty, {
		name: t,
		children: ({ push: t, remove: n, form: r }) => {
			let i = r.values.cards[e].secondaryContent.items;
			return /* @__PURE__ */ (0, L.jsxs)("div", { children: [i.map((t, r) => /* @__PURE__ */ (0, L.jsx)(Vb, {
				cardIndex: e,
				itemIndex: r,
				onRemove: () => n(r)
			}, r)), /* @__PURE__ */ (0, L.jsx)(A, {
				variant: "success",
				onClick: () => t({
					icon: "",
					title: "",
					description: ""
				}),
				children: "Add List Item"
			})] });
		}
	});
}
// src/card/common/studio-ui/secondary-content/ContentHiglightForm.tsx
function Ub({ cardIndex: e }) {
	let { values: t, handleChange: n } = Sv(), r = `cards[${e}].secondaryContent`, i = t.cards[e].secondaryContent;
	return /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
		/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Title" }), /* @__PURE__ */ (0, L.jsx)(U.Control, {
			name: `${r}.title`,
			value: i.title,
			onChange: n
		})] }),
		/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Subtitle" }), /* @__PURE__ */ (0, L.jsx)(U.Control, {
			name: `${r}.subtitle`,
			value: i.subtitle,
			onChange: n
		})] }),
		/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Description" }), /* @__PURE__ */ (0, L.jsx)(U.Control, {
			as: "textarea",
			autoResize: !0,
			name: `${r}.description`,
			value: i.description,
			onChange: n
		})] })
	] });
}
// src/card/common/studio-ui/CardEditor.tsx
function Wb(e) {
	switch (e) {
		case "IMAGE": return {
			kind: e,
			location: "",
			altText: ""
		};
		case "CONTENT_HIGHLIGHT": return {
			kind: e,
			title: "",
			subtitle: "",
			description: ""
		};
		case "RICH_LIST": return {
			kind: e,
			items: [{
				icon: "",
				title: "",
				description: ""
			}]
		};
		case "HOVER_LIST": return {
			kind: e,
			items: [{
				icon: "",
				description: "",
				hoverContent: ""
			}]
		};
		case "TEXT_ONLY": return { kind: e };
		default: return null;
	}
}
var Gb = {
	IMAGE: Bb,
	RICH_LIST: Hb,
	CONTENT_HIGHLIGHT: Ub,
	HOVER_LIST: Lb
};
function Kb({ cardIndex: e, enableImagePosition: t, beforeTitle: n }) {
	let { values: r, handleChange: i, handleBlur: a, setFieldValue: o } = Sv(), s = r.cards[e], c = `cards[${e}]`, l = !!(s?.ctaLink && s?.ctaLabel), [u, d] = (0, I.useState)(l), f = s.secondaryContent?.kind, p = f && f !== "TEXT_ONLY" ? Gb[f] : null;
	return (0, I.useEffect)(() => {
		d(l);
	}, [l]), /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "row mt-5",
		children: [/* @__PURE__ */ (0, L.jsxs)("div", {
			className: p ? "col border-right" : "col",
			children: [
				n,
				/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Title" }), /* @__PURE__ */ (0, L.jsx)(U.Control, {
					name: `${c}.title`,
					value: s.title,
					onChange: i,
					onBlur: a
				})] }),
				/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Subtitle" }), /* @__PURE__ */ (0, L.jsx)(U.Control, {
					name: `${c}.subtitle`,
					value: s.subtitle,
					onChange: i,
					onBlur: a
				})] }),
				s.secondaryContent?.kind !== "HOVER_LIST" && /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
					/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Body Content" }), /* @__PURE__ */ (0, L.jsx)(U.Control, {
						as: "textarea",
						autoResize: !0,
						name: `${c}.description`,
						value: s?.description ?? "",
						onChange: i,
						onBlur: a
					})] }),
					/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Checkbox, {
						checked: u,
						onChange: (e) => {
							d(e.currentTarget.checked), e.currentTarget.checked || (o(`${c}.ctaLabel`, ""), o(`${c}.ctaLink`, ""));
						},
						children: "Add a button"
					}), /* @__PURE__ */ (0, L.jsx)(U.Text, { children: "Link to another page or resource" })] }),
					u && /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Button Label" }), /* @__PURE__ */ (0, L.jsx)(U.Control, {
						name: `${c}.ctaLabel`,
						value: s?.ctaLabel ?? "",
						onChange: i
					})] }), /* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Button Link" }), /* @__PURE__ */ (0, L.jsx)(U.Control, {
						name: `${c}.ctaLink`,
						value: s?.ctaLink ?? "",
						onChange: i
					})] })] })
				] })
			]
		}), p && /* @__PURE__ */ (0, L.jsx)("div", {
			className: "col",
			children: /* @__PURE__ */ (0, L.jsx)(p, {
				cardIndex: e,
				enableImagePosition: t
			})
		})]
	});
}
function qb({ cardIndex: e, enableOrientation: t = !1, enableImagePosition: n = !1, beforeTitle: r }) {
	let { values: i, setFieldValue: a, handleChange: o, handleBlur: s } = Sv(), c = i.cards[e], l = `cards[${e}]`, u = c.orientation;
	return /* @__PURE__ */ (0, L.jsxs)("div", { children: [
		/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [
			/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Card Name" }),
			/* @__PURE__ */ (0, L.jsx)(U.Text, {
				className: "micro",
				children: "Name of the card in Studio"
			}),
			/* @__PURE__ */ (0, L.jsx)(U.Control, {
				name: `${l}.name`,
				value: c.name,
				onChange: o,
				onBlur: s
			})
		] }),
		t && /* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [
			/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Card Layout" }),
			/* @__PURE__ */ (0, L.jsx)(U.Text, { children: "Choose whether this card uses a vertical or horizontal layout." }),
			/* @__PURE__ */ (0, L.jsxs)(xe, {
				direction: "horizontal",
				gap: 4,
				children: [/* @__PURE__ */ (0, L.jsxs)(A, {
					className: "flex flex-column mt-4 p-4",
					variant: u === "VERTICAL" ? "outline-success" : "outline-secondary",
					onClick: () => a(`${l}.orientation`, "VERTICAL"),
					children: [
						/* @__PURE__ */ (0, L.jsx)("p", { children: /* @__PURE__ */ (0, L.jsx)("span", {
							className: "material-icons-outlined",
							children: "splitscreen"
						}) }),
						/* @__PURE__ */ (0, L.jsx)("p", {
							className: "mt-0",
							children: /* @__PURE__ */ (0, L.jsx)("strong", { children: "Vertical Card" })
						}),
						/* @__PURE__ */ (0, L.jsx)("p", {
							className: "small",
							children: "Content sits above and below"
						})
					]
				}), /* @__PURE__ */ (0, L.jsxs)(A, {
					className: "flex flex-column mt-4 p-4",
					variant: u === "HORIZONTAL" ? "outline-success" : "outline-secondary",
					onClick: () => a(`${l}.orientation`, "HORIZONTAL"),
					children: [
						/* @__PURE__ */ (0, L.jsx)("p", { children: /* @__PURE__ */ (0, L.jsx)("span", {
							className: "material-icons-outlined",
							children: "vertical_split"
						}) }),
						/* @__PURE__ */ (0, L.jsx)("p", {
							className: "mt-0",
							children: /* @__PURE__ */ (0, L.jsx)("strong", { children: "Horizontal Card" })
						}),
						/* @__PURE__ */ (0, L.jsx)("p", {
							className: "small",
							children: "Content sits side-by-side"
						})
					]
				})]
			})
		] }),
		/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Supporting Content" }), /* @__PURE__ */ (0, L.jsxs)(U.Control, {
			as: "select",
			name: `${l}.cardType`,
			value: c.secondaryContent?.kind ?? "UNKNOWN",
			onChange: (e) => {
				a(`${l}.cardType`, e.currentTarget.value), a(`${l}.secondaryContent`, Wb(e.currentTarget.value));
			},
			onBlur: s,
			children: [
				/* @__PURE__ */ (0, L.jsx)("option", {
					value: "UNKNOWN",
					children: "Choose Content Type"
				}),
				/* @__PURE__ */ (0, L.jsx)("option", {
					value: "IMAGE",
					children: "Image"
				}),
				/* @__PURE__ */ (0, L.jsx)("option", {
					value: "CONTENT_HIGHLIGHT",
					children: "Highlighted Text"
				}),
				/* @__PURE__ */ (0, L.jsx)("option", {
					value: "RICH_LIST",
					children: "Icon List"
				}),
				/* @__PURE__ */ (0, L.jsx)("option", {
					value: "HOVER_LIST",
					children: "Interactive List"
				}),
				/* @__PURE__ */ (0, L.jsx)("option", {
					value: "TEXT_ONLY",
					children: "Text Only"
				})
			]
		})] }),
		c.secondaryContent?.kind ? /* @__PURE__ */ (0, L.jsx)(Kb, {
			cardIndex: e,
			enableImagePosition: n,
			beforeTitle: r
		}) : r
	] });
}
// node_modules/.pnpm/@preact+signals-core@1.14.5/node_modules/@preact/signals-core/dist/signals-core.module.js
var Jb = Symbol.for("preact-signals");
function Yb() {
	if (ex > 1) ex--;
	else {
		var e, t = !1;
		for ((function() {
			var e = ix;
			for (ix = void 0; e !== void 0;) {
				var t = e.S;
				if (t.v === e.v) for (var n = t.t; n !== void 0; n = n.x) n.i === e.i && (n.i = t.i);
				e = e.o;
			}
		})(); $b !== void 0;) {
			var n = $b;
			for ($b = void 0, tx++; n !== void 0;) {
				var r = n.u;
				if (n.u = void 0, n.f &= -3, !(8 & n.f) && lx(n)) try {
					n.c();
				} catch (n) {
					t ||= (e = n, !0);
				}
				n = r;
			}
		}
		if (tx = 0, ex--, t) throw e;
	}
}
function Xb(e) {
	if (ex > 0) return e();
	rx = ++nx, ex++;
	try {
		return e();
	} finally {
		Yb();
	}
}
var Zb, Qb = void 0;
function q(e) {
	var t = Qb, n = Zb;
	Qb = void 0, Zb = void 0;
	try {
		return e();
	} finally {
		Qb = t, Zb = n;
	}
}
var $b = void 0, ex = 0, tx = 0, nx = 0, rx = 0, ix = void 0, ax = 0;
function ox(e) {
	if (Qb !== void 0) {
		var t = e.n;
		if (t === void 0 || t.t !== Qb) return t = {
			i: 0,
			S: e,
			p: Qb.s,
			n: void 0,
			t: Qb,
			e: void 0,
			x: void 0,
			r: t
		}, Qb.s !== void 0 && (Qb.s.n = t), Qb.s = t, e.n = t, 32 & Qb.f && e.S(t), t;
		if (t.i === -1) return t.i = 0, t.n !== void 0 && (t.n.p = t.p, t.p !== void 0 && (t.p.n = t.n), t.p = Qb.s, t.n = void 0, Qb.s.n = t, Qb.s = t), t;
	}
}
function sx(e, t) {
	this.v = e, this.i = 0, this.n = void 0, this.t = void 0, this.l = 0, this.W = t?.watched, this.Z = t?.unwatched, this.name = t?.name;
}
sx.prototype.brand = Jb, sx.prototype.h = function() {
	return !0;
}, sx.prototype.S = function(e) {
	var t = this, n = this.t;
	n !== e && e.e === void 0 && (e.x = n, this.t = e, n === void 0 ? q(function() {
		var e;
		(e = t.W) == null || e.call(t);
	}) : n.e = e);
}, sx.prototype.U = function(e) {
	var t = this;
	if (this.t !== void 0) {
		var n = e.e, r = e.x;
		n !== void 0 && (n.x = r, e.e = void 0), r !== void 0 && (r.e = n, e.x = void 0), e === this.t && (this.t = r, r === void 0 && q(function() {
			var e;
			(e = t.Z) == null || e.call(t);
		}));
	}
}, sx.prototype.subscribe = function(e) {
	var t = this;
	return vx(function() {
		var n = t.value;
		q(function() {
			return e(n);
		});
	}, { name: "sub" });
}, sx.prototype.valueOf = function() {
	return this.value;
}, sx.prototype.toString = function() {
	return this.value + "";
}, sx.prototype.toJSON = function() {
	return this.value;
}, sx.prototype.peek = function() {
	var e = this;
	return q(function() {
		return e.value;
	});
}, Object.defineProperty(sx.prototype, "value", {
	get: function() {
		var e = ox(this);
		return e !== void 0 && (e.i = this.i), this.v;
	},
	set: function(e) {
		if (e !== this.v) {
			if (tx > 100) throw Error("Cycle detected");
			(function(e) {
				ex !== 0 && tx === 0 && e.l !== rx && (e.l = rx, ix = {
					S: e,
					v: e.v,
					i: e.i,
					o: ix
				});
			})(this), this.v = e, this.i++, ax++, ex++;
			try {
				for (var t = this.t; t !== void 0; t = t.x) t.t.N();
			} finally {
				Yb();
			}
		}
	}
});
function cx(e, t) {
	return new sx(e, t);
}
function lx(e) {
	for (var t = e.s; t !== void 0; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
	return !1;
}
function ux(e) {
	for (var t = e.s; t !== void 0; t = t.n) {
		var n = t.S.n;
		if (n !== void 0 && (t.r = n), t.S.n = t, t.i = -1, t.n === void 0) {
			e.s = t;
			break;
		}
	}
}
function dx(e) {
	for (var t = e.s, n = void 0; t !== void 0;) {
		var r = t.p;
		t.i === -1 ? (t.S.U(t), r !== void 0 && (r.n = t.n), t.n !== void 0 && (t.n.p = r)) : n = t, t.S.n = t.r, t.r !== void 0 && (t.r = void 0), t = r;
	}
	e.s = n;
}
function fx(e, t) {
	sx.call(this, void 0, t), this.x = e, this.s = void 0, this.g = ax - 1, this.f = 4;
}
fx.prototype = new sx(), fx.prototype.h = function() {
	if (this.f &= -3, 1 & this.f) return !1;
	if ((36 & this.f) == 32 || (this.f &= -5, this.g === ax)) return !0;
	if (this.g = ax, this.f |= 1, this.i > 0 && !lx(this)) return this.f &= -2, !0;
	var e = Qb;
	try {
		ux(this), Qb = this;
		var t = this.x();
		(16 & this.f || this.v !== t || this.i === 0) && (this.v = t, this.f &= -17, this.i++);
	} catch (e) {
		this.v = e, this.f |= 16, this.i++;
	}
	return Qb = e, dx(this), this.f &= -2, !0;
}, fx.prototype.S = function(e) {
	if (this.t === void 0) {
		this.f |= 36;
		for (var t = this.s; t !== void 0; t = t.n) t.S.S(t);
	}
	sx.prototype.S.call(this, e);
}, fx.prototype.U = function(e) {
	if (this.t !== void 0 && (sx.prototype.U.call(this, e), this.t === void 0)) {
		this.f &= -33;
		for (var t = this.s; t !== void 0; t = t.n) t.S.U(t);
	}
}, fx.prototype.N = function() {
	if (!(2 & this.f)) {
		this.f |= 6;
		for (var e = this.t; e !== void 0; e = e.x) e.t.N();
	}
}, Object.defineProperty(fx.prototype, "value", { get: function() {
	if (1 & this.f) throw Error("Cycle detected");
	var e = ox(this);
	if (this.h(), e !== void 0 && (e.i = this.i), 16 & this.f) throw this.v;
	return this.v;
} });
function px(e, t) {
	return new fx(e, t);
}
function mx(e) {
	var t = e.j;
	if (e.j = void 0, typeof t == "function") {
		ex++;
		var n = Qb;
		Qb = void 0;
		try {
			t();
		} catch (t) {
			throw e.f &= -2, e.f |= 8, hx(e), t;
		} finally {
			Qb = n, Yb();
		}
	}
}
function hx(e) {
	for (var t = e.s; t !== void 0; t = t.n) t.S.U(t);
	e.x = void 0, e.s = void 0, mx(e);
}
function gx(e) {
	if (Qb !== this) throw Error("Out-of-order effect");
	dx(this), Qb = e, this.f &= -2;
	try {
		8 & this.f && hx(this);
	} finally {
		Yb();
	}
}
function _x(e, t) {
	this.x = e, this.j = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = t?.name, Zb && Zb.push(this);
}
_x.prototype.c = function() {
	var e = this.S();
	try {
		if (8 & this.f || this.x === void 0) return;
		var t = this.x();
		typeof t == "function" && (this.j = t);
	} finally {
		e();
	}
}, _x.prototype.S = function() {
	if (1 & this.f) throw Error("Cycle detected");
	this.f |= 1, this.f &= -9, mx(this), ux(this), ex++;
	var e = Qb;
	return Qb = this, gx.bind(this, e);
}, _x.prototype.N = function() {
	2 & this.f || (this.f |= 2, this.u = $b, $b = this);
}, _x.prototype.d = function() {
	this.f |= 8, 1 & this.f || hx(this);
}, _x.prototype.dispose = function() {
	this.d();
};
function vx(e, t) {
	var n = new _x(e, t);
	try {
		n.c();
	} catch (e) {
		throw n.d(), e;
	}
	var r = n.d.bind(n);
	return r[Symbol.dispose] = r, r;
}
// node_modules/.pnpm/@dnd-kit+state@0.3.2/node_modules/@dnd-kit/state/dist/index.mjs
var yx = Object.create, bx = Object.defineProperty, xx = Object.defineProperties, Sx = Object.getOwnPropertyDescriptor, Cx = Object.getOwnPropertyDescriptors, wx = Object.getOwnPropertySymbols, Tx = Object.prototype.hasOwnProperty, Ex = Object.prototype.propertyIsEnumerable, Dx = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), Ox = (e) => {
	throw TypeError(e);
}, kx = (e, t, n) => t in e ? bx(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ax = (e, t) => {
	for (var n in t ||= {}) Tx.call(t, n) && kx(e, n, t[n]);
	if (wx) for (var n of wx(t)) Ex.call(t, n) && kx(e, n, t[n]);
	return e;
}, jx = (e, t) => xx(e, Cx(t)), Mx = (e, t) => bx(e, "name", {
	value: t,
	configurable: !0
}), Nx = (e) => [
	,
	,
	,
	yx(e?.[Dx("metadata")] ?? null)
], Px = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], Fx = (e) => e !== void 0 && typeof e != "function" ? Ox("Function expected") : e, Ix = (e, t, n, r, i) => ({
	kind: Px[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? Ox("Already initialized") : i.push(Fx(e || null))
}), Lx = (e, t) => kx(t, Dx("metadata"), e[3]), Rx = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, zx = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = Px[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && Sx(d < 4 ? i : {
		get [n]() {
			return Hx(this, a);
		},
		set [n](e) {
			return Wx(this, a, e);
		}
	}, n));
	d ? p && d < 4 && Mx(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : Mx(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = Ix(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => Vx(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? Hx : Gx)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => Wx(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? Fx(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? Ox("Object expected") : (Fx(o = s.get) && (v.get = o), Fx(o = s.set) && (v.set = o), Fx(o = s.init) && g.unshift(o));
	return d || Lx(e, i), v && bx(i, n, v), p ? d ^ 4 ? a : v : i;
}, Bx = (e, t, n) => t.has(e) || Ox("Cannot " + n), Vx = (e, t) => Object(t) === t ? e.has(t) : Ox("Cannot use the \"in\" operator on this value"), Hx = (e, t, n) => (Bx(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ux = (e, t, n) => t.has(e) ? Ox("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Wx = (e, t, n, r) => (Bx(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), Gx = (e, t, n) => (Bx(e, t, "access private method"), n);
function Kx(e, t) {
	if (t) {
		let n;
		return px(() => {
			let r = e();
			return r && n && t(n, r) ? n : (n = r, r);
		});
	}
	return px(e);
}
function qx(e, t) {
	if (Object.is(e, t)) return !0;
	if (e === null || t === null) return !1;
	if (typeof e == "function" && typeof t == "function") return e === t;
	if (e instanceof Set && t instanceof Set) {
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		return !0;
	}
	if (Array.isArray(e)) return !Array.isArray(t) || e.length !== t.length ? !1 : !e.some((e, n) => !qx(e, t[n]));
	if (typeof e == "object" && typeof t == "object") {
		let n = Object.keys(e), r = Object.keys(t);
		return n.length === r.length && !n.some((n) => !qx(e[n], t[n]));
	}
	return !1;
}
function J({ get: e }, t) {
	return {
		init(e) {
			return cx(e);
		},
		get() {
			return e.call(this).value;
		},
		set(t) {
			let n = e.call(this);
			n.peek() !== t && (n.value = t);
		}
	};
}
function Jx(e, t) {
	let n = /* @__PURE__ */ new WeakMap();
	return function() {
		let t = n.get(this);
		return t || (t = Kx(e.bind(this)), n.set(this, t)), t.value;
	};
}
function Yx(e = !0) {
	return function(t, n) {
		n.addInitializer(function() {
			let t = n.kind === "field" || n.static ? this : Object.getPrototypeOf(this), r = Object.getOwnPropertyDescriptor(t, n.name);
			r && Object.defineProperty(t, n.name, jx(Ax({}, r), { enumerable: e }));
		});
	};
}
function Xx(...e) {
	let t = e.map((e) => vx(e));
	return () => t.forEach((e) => e());
}
var Zx, Qx, $x, eS, tS, nS = [J], rS, iS, aS, oS, sS, cS, lS, uS, dS, fS, pS, mS, hS, gS;
tS = [J], eS = [J], $x = [Yx()], Qx = [Yx()], Zx = [Yx()];
var _S = class {
	constructor(e, t = Object.is) {
		this.defaultValue = e, this.equals = t, Rx(rS, 5, this), Ux(this, cS), Ux(this, iS, Rx(rS, 8, this)), Rx(rS, 11, this), Ux(this, lS, Rx(rS, 12, this)), Rx(rS, 15, this), Ux(this, pS, Rx(rS, 16, this)), Rx(rS, 19, this), this.reset = this.reset.bind(this), this.reset();
	}
	get current() {
		return Hx(this, cS, hS);
	}
	get initial() {
		return Hx(this, cS, oS);
	}
	get previous() {
		return Hx(this, cS, dS);
	}
	set current(e) {
		let t = q(() => Hx(this, cS, hS));
		e && t && this.equals(t, e) || Xb(() => {
			Hx(this, cS, oS) || Wx(this, cS, e, sS), Wx(this, cS, t, fS), Wx(this, cS, e, gS);
		});
	}
	reset(e = this.defaultValue) {
		Xb(() => {
			Wx(this, cS, void 0, fS), Wx(this, cS, e, sS), Wx(this, cS, e, gS);
		});
	}
};
rS = Nx(null), iS = /* @__PURE__ */ new WeakMap(), cS = /* @__PURE__ */ new WeakSet(), lS = /* @__PURE__ */ new WeakMap(), pS = /* @__PURE__ */ new WeakMap(), aS = zx(rS, 20, "#initial", nS, cS, iS), oS = aS.get, sS = aS.set, uS = zx(rS, 20, "#previous", tS, cS, lS), dS = uS.get, fS = uS.set, mS = zx(rS, 20, "#current", eS, cS, pS), hS = mS.get, gS = mS.set, zx(rS, 2, "current", $x, _S), zx(rS, 2, "initial", Qx, _S), zx(rS, 2, "previous", Zx, _S), Lx(rS, _S);
function vS(e) {
	return q(() => {
		let t = {};
		for (let n in e) t[n] = e[n];
		return t;
	});
}
var yS, bS = class {
	constructor() {
		Ux(this, yS, /* @__PURE__ */ new WeakMap());
	}
	get(e, t) {
		return e ? Hx(this, yS).get(e)?.get(t) : void 0;
	}
	set(e, t, n) {
		if (e) return Hx(this, yS).has(e) || Hx(this, yS).set(e, /* @__PURE__ */ new Map()), Hx(this, yS).get(e)?.set(t, n);
	}
	clear(e) {
		return e ? Hx(this, yS).get(e)?.clear() : void 0;
	}
};
yS = /* @__PURE__ */ new WeakMap();
// node_modules/.pnpm/@dnd-kit+geometry@0.3.2/node_modules/@dnd-kit/geometry/dist/index.mjs
var xS = Object.create, SS = Object.defineProperty, CS = Object.getOwnPropertyDescriptor, wS = Object.getOwnPropertySymbols, TS = Object.prototype.hasOwnProperty, ES = Object.prototype.propertyIsEnumerable, DS = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), OS = (e) => {
	throw TypeError(e);
}, kS = Math.pow, AS = (e, t, n) => t in e ? SS(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, jS = (e, t) => {
	for (var n in t ||= {}) TS.call(t, n) && AS(e, n, t[n]);
	if (wS) for (var n of wS(t)) ES.call(t, n) && AS(e, n, t[n]);
	return e;
}, MS = (e, t) => SS(e, "name", {
	value: t,
	configurable: !0
}), NS = (e) => [
	,
	,
	,
	xS(e?.[DS("metadata")] ?? null)
], PS = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], FS = (e) => e !== void 0 && typeof e != "function" ? OS("Function expected") : e, IS = (e, t, n, r, i) => ({
	kind: PS[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? OS("Already initialized") : i.push(FS(e || null))
}), LS = (e, t) => AS(t, DS("metadata"), e[3]), RS = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, zS = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = PS[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && CS(d < 4 ? i : {
		get [n]() {
			return HS(this, a);
		},
		set [n](e) {
			return WS(this, a, e);
		}
	}, n));
	d ? p && d < 4 && MS(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : MS(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = IS(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => VS(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? HS : GS)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => WS(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? FS(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? OS("Object expected") : (FS(o = s.get) && (v.get = o), FS(o = s.set) && (v.set = o), FS(o = s.init) && g.unshift(o));
	return d || LS(e, i), v && SS(i, n, v), p ? d ^ 4 ? a : v : i;
}, BS = (e, t, n) => t.has(e) || OS("Cannot " + n), VS = (e, t) => Object(t) === t ? e.has(t) : OS("Cannot use the \"in\" operator on this value"), HS = (e, t, n) => (BS(e, t, "read from private field"), n ? n.call(e) : t.get(e)), US = (e, t, n) => t.has(e) ? OS("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), WS = (e, t, n, r) => (BS(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), GS = (e, t, n) => (BS(e, t, "access private method"), n), KS = class e {
	constructor(e, t) {
		this.x = e, this.y = t;
	}
	static delta(t, n) {
		return new e(t.x - n.x, t.y - n.y);
	}
	static distance(e, t) {
		return Math.hypot(e.x - t.x, e.y - t.y);
	}
	static equals(e, t) {
		return e.x === t.x && e.y === t.y;
	}
	static from({ x: t, y: n }) {
		return new e(t, n);
	}
}, qS = class e {
	constructor(e, t, n, r) {
		this.left = e, this.top = t, this.width = n, this.height = r, this.scale = {
			x: 1,
			y: 1
		};
	}
	get inverseScale() {
		return {
			x: 1 / this.scale.x,
			y: 1 / this.scale.y
		};
	}
	translate(t, n) {
		let { top: r, left: i, width: a, height: o, scale: s } = this, c = new e(i + t, r + n, a, o);
		return c.scale = jS({}, s), c;
	}
	get boundingRectangle() {
		let { width: e, height: t, left: n, top: r, right: i, bottom: a } = this;
		return {
			width: e,
			height: t,
			left: n,
			top: r,
			right: i,
			bottom: a
		};
	}
	get center() {
		let { left: e, top: t, right: n, bottom: r } = this;
		return new KS((e + n) / 2, (t + r) / 2);
	}
	get area() {
		let { width: e, height: t } = this;
		return e * t;
	}
	equals(t) {
		if (!(t instanceof e)) return !1;
		let { left: n, top: r, width: i, height: a } = this;
		return n === t.left && r === t.top && i === t.width && a === t.height;
	}
	containsPoint(e) {
		let { top: t, left: n, bottom: r, right: i } = this;
		return t <= e.y && e.y <= r && n <= e.x && e.x <= i;
	}
	intersectionArea(t) {
		return t instanceof e ? JS(this, t) : 0;
	}
	intersectionRatio(e) {
		let { area: t } = this, n = this.intersectionArea(e);
		return n / (e.area + t - n);
	}
	get bottom() {
		let { top: e, height: t } = this;
		return e + t;
	}
	get right() {
		let { left: e, width: t } = this;
		return e + t;
	}
	get aspectRatio() {
		let { width: e, height: t } = this;
		return e / t;
	}
	get corners() {
		return [
			{
				x: this.left,
				y: this.top
			},
			{
				x: this.right,
				y: this.top
			},
			{
				x: this.left,
				y: this.bottom
			},
			{
				x: this.right,
				y: this.bottom
			}
		];
	}
	static from({ top: t, left: n, width: r, height: i }) {
		return new e(n, t, r, i);
	}
	static delta(e, t, n = {
		x: "center",
		y: "center"
	}) {
		let r = (e, t) => {
			let r = n[t], i = t === "x" ? e.left : e.top, a = t === "x" ? e.width : e.height;
			return r == "start" ? i : r == "end" ? i + a : i + a / 2;
		};
		return KS.delta({
			x: r(e, "x"),
			y: r(e, "y")
		}, {
			x: r(t, "x"),
			y: r(t, "y")
		});
	}
	static intersectionRatio(t, n) {
		return e.from(t).intersectionRatio(e.from(n));
	}
};
function JS(e, t) {
	let n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), i = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), o = i - r, s = a - n;
	return r < i && n < a ? o * s : 0;
}
var YS, XS, ZS, QS, $S, eC = class extends (ZS = _S, XS = [Jx], YS = [Jx], ZS) {
	constructor(e) {
		let t = KS.from(e);
		super(t, (e, t) => KS.equals(e, t)), RS($S, 5, this), US(this, QS, 0), this.velocity = {
			x: 0,
			y: 0
		};
	}
	get delta() {
		return KS.delta(this.current, this.initial);
	}
	get direction() {
		let { current: e, previous: t } = this;
		if (!t) return null;
		let n = {
			x: e.x - t.x,
			y: e.y - t.y
		};
		return !n.x && !n.y ? null : Math.abs(n.x) > Math.abs(n.y) ? n.x > 0 ? "right" : "left" : n.y > 0 ? "down" : "up";
	}
	get current() {
		return super.current;
	}
	set current(e) {
		let { current: t } = this, n = KS.from(e), r = {
			x: n.x - t.x,
			y: n.y - t.y
		}, i = Date.now(), a = i - HS(this, QS), o = (e) => Math.round(e / a * 100);
		Xb(() => {
			WS(this, QS, i), this.velocity = {
				x: o(r.x),
				y: o(r.y)
			}, super.current = n;
		});
	}
	reset(e = this.defaultValue) {
		super.reset(KS.from(e)), this.velocity = {
			x: 0,
			y: 0
		};
	}
};
$S = NS(ZS), QS = /* @__PURE__ */ new WeakMap(), zS($S, 2, "delta", XS, eC), zS($S, 2, "direction", YS, eC), LS($S, eC);
function tC({ x: e, y: t }, n) {
	let r = Math.abs(e), i = Math.abs(t);
	return typeof n == "number" ? Math.sqrt(kS(r, 2) + kS(i, 2)) > n : "x" in n && "y" in n ? r > n.x && i > n.y : "x" in n ? r > n.x : "y" in n && i > n.y;
}
var nC = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(nC || {}), rC = Object.values(nC), iC = Object.create, aC = Object.defineProperty, oC = Object.defineProperties, sC = Object.getOwnPropertyDescriptor, cC = Object.getOwnPropertyDescriptors, lC = Object.getOwnPropertySymbols, uC = Object.prototype.hasOwnProperty, dC = Object.prototype.propertyIsEnumerable, fC = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), pC = (e) => {
	throw TypeError(e);
}, mC = (e, t, n) => t in e ? aC(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, hC = (e, t) => {
	for (var n in t ||= {}) uC.call(t, n) && mC(e, n, t[n]);
	if (lC) for (var n of lC(t)) dC.call(t, n) && mC(e, n, t[n]);
	return e;
}, gC = (e, t) => oC(e, cC(t)), _C = (e, t) => aC(e, "name", {
	value: t,
	configurable: !0
}), vC = (e, t) => {
	var n = {};
	for (var r in e) uC.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && lC) for (var r of lC(e)) t.indexOf(r) < 0 && dC.call(e, r) && (n[r] = e[r]);
	return n;
}, yC = (e) => [
	,
	,
	,
	iC(e?.[fC("metadata")] ?? null)
], bC = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], xC = (e) => e !== void 0 && typeof e != "function" ? pC("Function expected") : e, SC = (e, t, n, r, i) => ({
	kind: bC[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? pC("Already initialized") : i.push(xC(e || null))
}), CC = (e, t) => mC(t, fC("metadata"), e[3]), Y = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, X = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = bC[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && sC(d < 4 ? i : {
		get [n]() {
			return EC(this, a);
		},
		set [n](e) {
			return DC(this, a, e);
		}
	}, n));
	d ? p && d < 4 && _C(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : _C(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = SC(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => TC(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? EC : OC)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => DC(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? xC(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? pC("Object expected") : (xC(o = s.get) && (v.get = o), xC(o = s.set) && (v.set = o), xC(o = s.init) && g.unshift(o));
	return d || CC(e, i), v && aC(i, n, v), p ? d ^ 4 ? a : v : i;
}, wC = (e, t, n) => t.has(e) || pC("Cannot " + n), TC = (e, t) => Object(t) === t ? e.has(t) : pC("Cannot use the \"in\" operator on this value"), EC = (e, t, n) => (wC(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Z = (e, t, n) => t.has(e) ? pC("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), DC = (e, t, n, r) => (wC(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), OC = (e, t, n) => (wC(e, t, "access private method"), n);
function kC(e, t) {
	return {
		plugin: e,
		options: t
	};
}
function AC(e) {
	return (t) => kC(e, t);
}
function jC(e) {
	return typeof e == "function" ? {
		plugin: e,
		options: void 0
	} : e;
}
var MC = [J], NC, PC, FC, IC = class {
	constructor(e, t) {
		this.manager = e, this.options = t, Z(this, PC, Y(NC, 8, this, !1)), Y(NC, 11, this), Z(this, FC, /* @__PURE__ */ new Set());
	}
	enable() {
		this.disabled = !1;
	}
	disable() {
		this.disabled = !0;
	}
	isDisabled() {
		return q(() => this.disabled);
	}
	configure(e) {
		this.options = e;
	}
	registerEffect(e) {
		let t = vx(e.bind(this));
		return EC(this, FC).add(t), t;
	}
	destroy() {
		EC(this, FC).forEach((e) => e());
	}
	static configure(e) {
		return kC(this, e);
	}
};
NC = yC(null), PC = /* @__PURE__ */ new WeakMap(), FC = /* @__PURE__ */ new WeakMap(), X(NC, 4, "disabled", MC, IC, PC), CC(NC, IC);
var LC = class extends IC {}, RC, zC = class {
	constructor(e) {
		this.manager = e, this.instances = /* @__PURE__ */ new Map(), Z(this, RC, []);
	}
	get values() {
		return Array.from(this.instances.values());
	}
	set values(e) {
		let t = e.map(jC).reduceRight((e, t) => e.some(({ plugin: e }) => e === t.plugin) ? e : [t, ...e], []), n = t.map(({ plugin: e }) => e);
		for (let e of EC(this, RC)) if (!n.includes(e)) {
			if (e.prototype instanceof LC) continue;
			this.unregister(e);
		}
		for (let { plugin: e, options: n } of t) this.register(e, n);
		DC(this, RC, n);
	}
	get(e) {
		return this.instances.get(e);
	}
	register(e, t) {
		let n = this.instances.get(e);
		if (n) return n.options !== t && (n.options = t), n;
		let r = new e(this.manager, t);
		return this.instances.set(e, r), r;
	}
	unregister(e) {
		let t = this.instances.get(e);
		t && (t.destroy(), this.instances.delete(e));
	}
	destroy() {
		for (let e of this.instances.values()) e.destroy();
		this.instances.clear();
	}
};
RC = /* @__PURE__ */ new WeakMap();
function BC(e, t) {
	return e.priority === t.priority ? e.type === t.type ? t.value - e.value : t.type - e.type : t.priority - e.priority;
}
var VC = [], HC, UC, WC = class extends IC {
	constructor(e) {
		super(e), Z(this, HC), Z(this, UC), this.computeCollisions = this.computeCollisions.bind(this), DC(this, UC, cx(VC)), this.destroy = Xx(() => {
			let e = this.computeCollisions(), t = q(() => this.manager.dragOperation.position.current);
			if (e !== VC) {
				let e = EC(this, HC);
				if (DC(this, HC, t), e && t.x == e.x && t.y == e.y) return;
			} else DC(this, HC, void 0);
			EC(this, UC).value = e;
		}, () => {
			let { dragOperation: e } = this.manager;
			e.status.initialized && this.forceUpdate();
		});
	}
	forceUpdate(e = !0) {
		q(() => {
			e ? EC(this, UC).value = this.computeCollisions() : DC(this, HC, void 0);
		});
	}
	computeCollisions(e, t) {
		let { registry: n, dragOperation: r } = this.manager, { source: i, shape: a, status: o } = r;
		if (!o.initialized || !a) return VC;
		let s = [], c = [];
		for (let a of e ?? n.droppables) {
			if (a.disabled || i && !a.accepts(i)) continue;
			let e = t ?? a.collisionDetector;
			if (!e) continue;
			c.push(a), a.shape;
			let n = q(() => e({
				droppable: a,
				dragOperation: r
			}));
			n && (a.collisionPriority != null && (n.priority = a.collisionPriority), s.push(n));
		}
		return c.length === 0 ? VC : (s.sort(BC), s);
	}
	get collisions() {
		return EC(this, UC).value;
	}
};
HC = /* @__PURE__ */ new WeakMap(), UC = /* @__PURE__ */ new WeakMap();
var GC = class {
	constructor() {
		this.registry = /* @__PURE__ */ new Map();
	}
	addEventListener(e, t) {
		let { registry: n } = this, r = new Set(n.get(e));
		return r.add(t), n.set(e, r), () => this.removeEventListener(e, t);
	}
	removeEventListener(e, t) {
		let { registry: n } = this, r = new Set(n.get(e));
		r.delete(t), n.set(e, r);
	}
	dispatch(e, ...t) {
		let { registry: n } = this, r = n.get(e);
		if (r) for (let e of r) e(...t);
	}
}, KC = class extends GC {
	constructor(e) {
		super(), this.manager = e;
	}
	dispatch(e, t) {
		let n = [t, this.manager];
		super.dispatch(e, ...n);
	}
};
function qC(e, t = !0) {
	let n = !1;
	return gC(hC({}, e), {
		cancelable: t,
		get defaultPrevented() {
			return n;
		},
		preventDefault() {
			t && (n = !0);
		}
	});
}
var JC = class extends LC {
	constructor(e) {
		super(e);
		let t = (e, t) => e.map(({ id: e }) => e).join("") === t.map(({ id: e }) => e).join(""), n = [];
		this.destroy = Xx(() => {
			let { dragOperation: t, collisionObserver: r } = e;
			t.status.initializing && (n = [], r.enable());
		}, () => {
			let { collisionObserver: r, monitor: i } = e, { collisions: a } = r;
			if (r.isDisabled()) return;
			let o = qC({ collisions: a });
			if (i.dispatch("collision", o), o.defaultPrevented || t(a, n)) return;
			n = a;
			let [s] = a;
			q(() => {
				s?.id !== e.dragOperation.target?.id && (r.disable(), e.actions.setDropTarget(s?.id).then(() => {
					r.enable();
				}));
			});
		});
	}
}, YC = /* @__PURE__ */ ((e) => (e[e.Lowest = 0] = "Lowest", e[e.Low = 1] = "Low", e[e.Normal = 2] = "Normal", e[e.High = 3] = "High", e[e.Highest = 4] = "Highest", e))(YC || {}), XC = /* @__PURE__ */ ((e) => (e[e.Collision = 0] = "Collision", e[e.ShapeIntersection = 1] = "ShapeIntersection", e[e.PointerIntersection = 2] = "PointerIntersection", e))(XC || {}), ZC, QC, $C, ew, tw, nw, rw = [J], iw, aw;
nw = [Jx], tw = [Jx], ew = [Jx], $C = [Jx], QC = [Jx], ZC = [Jx];
var ow = class {
	constructor() {
		Y(iw, 5, this), Z(this, aw, Y(iw, 8, this, "idle")), Y(iw, 11, this);
	}
	get current() {
		return this.value;
	}
	get idle() {
		return this.value === "idle";
	}
	get initializing() {
		return this.value === "initializing";
	}
	get initialized() {
		let { value: e } = this;
		return e !== "idle" && e !== "initialization-pending";
	}
	get dragging() {
		return this.value === "dragging";
	}
	get dropped() {
		return this.value === "dropped";
	}
	set(e) {
		this.value = e;
	}
};
iw = yC(null), aw = /* @__PURE__ */ new WeakMap(), X(iw, 4, "value", rw, ow, aw), X(iw, 2, "current", nw, ow), X(iw, 2, "idle", tw, ow), X(iw, 2, "initializing", ew, ow), X(iw, 2, "initialized", $C, ow), X(iw, 2, "dragging", QC, ow), X(iw, 2, "dropped", ZC, ow), CC(iw, ow);
var sw = class {
	constructor(e) {
		this.manager = e;
	}
	setDragSource(e) {
		let { dragOperation: t } = this.manager;
		t.sourceIdentifier = typeof e == "string" || typeof e == "number" ? e : e.id;
	}
	setDropTarget(e) {
		return q(() => {
			let { dragOperation: t } = this.manager, n = e ?? null;
			if (t.targetIdentifier === n) return Promise.resolve(!1);
			t.targetIdentifier = n;
			let r = qC({ operation: t.snapshot() });
			return t.status.dragging && this.manager.monitor.dispatch("dragover", r), this.manager.renderer.rendering.then(() => r.defaultPrevented);
		});
	}
	start(e) {
		return q(() => {
			let { dragOperation: t } = this.manager;
			if (e.source != null && this.setDragSource(e.source), !t.source) throw Error("Cannot start a drag operation without a drag source");
			if (!t.status.idle) throw Error("Cannot start a drag operation while another is active");
			let n = new AbortController(), { event: r, coordinates: i } = e;
			Xb(() => {
				t.status.set("initialization-pending"), t.shape = null, t.canceled = !1, t.activatorEvent = r ?? null, t.position.reset(i);
			});
			let a = qC({ operation: t.snapshot() });
			return this.manager.monitor.dispatch("beforedragstart", a), a.defaultPrevented ? (t.reset(), n.abort(), n) : (t.status.set("initializing"), t.controller = n, this.manager.renderer.rendering.then(() => {
				if (n.signal.aborted) return;
				let { status: e } = t;
				e.current === "initializing" && (t.status.set("dragging"), this.manager.monitor.dispatch("dragstart", {
					nativeEvent: r,
					operation: t.snapshot(),
					cancelable: !1
				}));
			}), n);
		});
	}
	move(e) {
		return q(() => {
			let { dragOperation: t } = this.manager, { status: n, controller: r } = t;
			if (!n.dragging || !r || r.signal.aborted) return;
			let i = qC({
				nativeEvent: e.event,
				operation: t.snapshot(),
				by: e.by,
				to: e.to
			}, e.cancelable ?? !0);
			(e.propagate ?? !0) && this.manager.monitor.dispatch("dragmove", i), queueMicrotask(() => {
				if (i.defaultPrevented) return;
				let n = e.to ?? {
					x: t.position.current.x + (e.by?.x ?? 0),
					y: t.position.current.y + (e.by?.y ?? 0)
				};
				t.position.current = n;
			});
		});
	}
	stop(e = {}) {
		return q(() => {
			let { dragOperation: t } = this.manager, { controller: n } = t;
			if (!n || n.signal.aborted) return;
			let r, i = () => {
				let e = {
					resume: () => {},
					abort: () => {}
				};
				return r = new Promise((t, n) => {
					e.resume = t, e.abort = n;
				}), e;
			};
			n.abort();
			let a = () => {
				this.manager.renderer.rendering.then(() => {
					t.status.set("dropped");
					let e = q(() => t.source?.status === "dropping"), r = () => {
						t.controller === n && (t.controller = void 0), t.reset();
					};
					if (e) {
						let { source: e } = t, n = vx(() => {
							e?.status === "idle" && (n(), r());
						});
					} else this.manager.renderer.rendering.then(r);
				});
			};
			t.canceled = e.canceled ?? !1, this.manager.monitor.dispatch("dragend", {
				nativeEvent: e.event,
				operation: t.snapshot(),
				canceled: e.canceled ?? !1,
				suspend: i
			}), r ? r.then(a).catch(() => t.reset()) : a();
		});
	}
}, cw, lw, uw, dw = [J], fw, pw, mw, hw, gw;
uw = [J], lw = [J], cw = [J];
var _w = class {
	constructor(e, t) {
		Z(this, pw, Y(fw, 8, this)), Y(fw, 11, this), Z(this, mw, Y(fw, 12, this)), Y(fw, 15, this), Z(this, hw, Y(fw, 16, this)), Y(fw, 19, this), Z(this, gw, Y(fw, 20, this)), Y(fw, 23, this);
		let { effects: n, id: r, data: i = {}, disabled: a = !1, register: o = !0 } = e, s = r;
		this.manager = t, this.id = r, this.data = i, this.disabled = a, this.effects = () => [() => {
			let { id: e, manager: t } = this;
			if (e !== s) return t?.registry.register(this), () => t?.registry.unregister(this);
		}, ...n?.() ?? []], this.register = this.register.bind(this), this.unregister = this.unregister.bind(this), this.destroy = this.destroy.bind(this), t && o && queueMicrotask(this.register);
	}
	register() {
		return this.manager?.registry.register(this);
	}
	unregister() {
		var e;
		(e = this.manager) == null || e.registry.unregister(this);
	}
	destroy() {
		var e;
		(e = this.manager) == null || e.registry.unregister(this);
	}
};
fw = yC(null), pw = /* @__PURE__ */ new WeakMap(), mw = /* @__PURE__ */ new WeakMap(), hw = /* @__PURE__ */ new WeakMap(), gw = /* @__PURE__ */ new WeakMap(), X(fw, 4, "manager", dw, _w, pw), X(fw, 4, "id", uw, _w, mw), X(fw, 4, "data", lw, _w, hw), X(fw, 4, "disabled", cw, _w, gw), CC(fw, _w);
var vw = class {
	constructor() {
		this.map = cx(/* @__PURE__ */ new Map()), this.cleanupFunctions = /* @__PURE__ */ new WeakMap(), this.register = (e, t) => {
			let n = this.map.peek(), r = n.get(e), i = () => this.unregister(e, t);
			if (r === t) return i;
			r && (this.cleanupFunctions.get(r)?.(), this.cleanupFunctions.delete(r));
			let a = new Map(n);
			a.set(e, t), this.map.value = a;
			let o = Xx(...t.effects());
			return this.cleanupFunctions.set(t, o), i;
		}, this.unregister = (e, t) => {
			let n = this.map.peek();
			if (n.get(e) !== t) return;
			this.cleanupFunctions.get(t)?.(), this.cleanupFunctions.delete(t);
			let r = new Map(n);
			r.delete(e), this.map.value = r;
		};
	}
	[Symbol.iterator]() {
		return this.map.peek().values();
	}
	get value() {
		return this.map.value.values();
	}
	has(e) {
		return this.map.value.has(e);
	}
	get(e) {
		return this.map.value.get(e);
	}
	destroy() {
		for (let e of this) this.cleanupFunctions.get(e)?.(), e.destroy();
		this.map.value = /* @__PURE__ */ new Map();
	}
}, yw, bw, xw, Sw, Cw, ww, Tw, Ew, Dw, Ow, kw, Aw = class extends (Tw = _w, ww = [J], Cw = [J], Sw = [J], xw = [Jx], bw = [Jx], yw = [Jx], Tw) {
	constructor(e, t) {
		var n = e, { modifiers: r, type: i, sensors: a } = n, o = vC(n, [
			"modifiers",
			"type",
			"sensors"
		]);
		super(o, t), Y(Ew, 5, this), Z(this, Dw, Y(Ew, 8, this)), Y(Ew, 11, this), Z(this, Ow, Y(Ew, 12, this)), Y(Ew, 15, this), Z(this, kw, Y(Ew, 16, this, this.isDragSource ? "dragging" : "idle")), Y(Ew, 19, this), this.type = i, this.sensors = a, this.modifiers = r, this.alignment = o.alignment;
	}
	get isDropping() {
		return this.status === "dropping" && this.isDragSource;
	}
	get isDragging() {
		return this.status === "dragging" && this.isDragSource;
	}
	get isDragSource() {
		return this.manager?.dragOperation.source?.id === this.id;
	}
};
Ew = yC(Tw), Dw = /* @__PURE__ */ new WeakMap(), Ow = /* @__PURE__ */ new WeakMap(), kw = /* @__PURE__ */ new WeakMap(), X(Ew, 4, "type", ww, Aw, Dw), X(Ew, 4, "modifiers", Cw, Aw, Ow), X(Ew, 4, "status", Sw, Aw, kw), X(Ew, 2, "isDropping", xw, Aw), X(Ew, 2, "isDragging", bw, Aw), X(Ew, 2, "isDragSource", yw, Aw), CC(Ew, Aw);
var jw, Mw, Nw, Pw, Fw, Iw, Lw, Rw, zw, Bw, Vw, Hw, Uw, Ww = class extends (Lw = _w, Iw = [J], Fw = [J], Pw = [J], Nw = [J], Mw = [J], jw = [Jx], Lw) {
	constructor(e, t) {
		var n = e, { accept: r, collisionDetector: i, collisionPriority: a, type: o } = n, s = vC(n, [
			"accept",
			"collisionDetector",
			"collisionPriority",
			"type"
		]);
		super(s, t), Y(Rw, 5, this), Z(this, zw, Y(Rw, 8, this)), Y(Rw, 11, this), Z(this, Bw, Y(Rw, 12, this)), Y(Rw, 15, this), Z(this, Vw, Y(Rw, 16, this)), Y(Rw, 19, this), Z(this, Hw, Y(Rw, 20, this)), Y(Rw, 23, this), Z(this, Uw, Y(Rw, 24, this)), Y(Rw, 27, this), this.accept = r, this.collisionDetector = i, this.collisionPriority = a, this.type = o;
	}
	accepts(e) {
		let { accept: t } = this;
		return t ? typeof t == "function" ? t(e) : e.type ? Array.isArray(t) ? t.includes(e.type) : e.type === t : !1 : !0;
	}
	get isDropTarget() {
		return this.manager?.dragOperation.target?.id === this.id;
	}
};
Rw = yC(Lw), zw = /* @__PURE__ */ new WeakMap(), Bw = /* @__PURE__ */ new WeakMap(), Vw = /* @__PURE__ */ new WeakMap(), Hw = /* @__PURE__ */ new WeakMap(), Uw = /* @__PURE__ */ new WeakMap(), X(Rw, 4, "accept", Iw, Ww, zw), X(Rw, 4, "type", Fw, Ww, Bw), X(Rw, 4, "collisionDetector", Pw, Ww, Vw), X(Rw, 4, "collisionPriority", Nw, Ww, Hw), X(Rw, 4, "shape", Mw, Ww, Uw), X(Rw, 2, "isDropTarget", jw, Ww), CC(Rw, Ww);
var Gw = class extends IC {
	constructor(e, t) {
		super(e, t), this.manager = e, this.options = t;
	}
}, Kw = class extends AbortController {
	constructor(e, t) {
		super(), this.constraints = e, this.onActivate = t, this.activated = !1;
		for (let t of e ?? []) t.controller = this;
	}
	onEvent(e) {
		if (!this.activated) {
			if (this.constraints?.length) for (let t of this.constraints) t.onEvent(e);
			else this.activate(e);
		}
	}
	activate(e) {
		this.activated || (this.activated = !0, this.onActivate(e));
	}
	abort(e) {
		this.activated = !1, super.abort(e);
	}
}, qw, Jw = class {
	constructor(e) {
		this.options = e, Z(this, qw);
	}
	set controller(e) {
		DC(this, qw, e), e.signal.addEventListener("abort", () => this.abort());
	}
	activate(e) {
		var t;
		(t = EC(this, qw)) == null || t.activate(e);
	}
};
qw = /* @__PURE__ */ new WeakMap();
var Yw = class extends IC {
	constructor(e, t) {
		super(e, t), this.manager = e, this.options = t;
	}
	apply(e) {
		return e.transform;
	}
}, Xw = class {
	constructor(e) {
		this.draggables = new vw(), this.droppables = new vw(), this.plugins = new zC(e), this.sensors = new zC(e), this.modifiers = new zC(e);
	}
	register(e, t) {
		if (e instanceof Aw) return this.draggables.register(e.id, e);
		if (e instanceof Ww) return this.droppables.register(e.id, e);
		if (e.prototype instanceof Yw) return this.modifiers.register(e, t);
		if (e.prototype instanceof Gw) return this.sensors.register(e, t);
		if (e.prototype instanceof IC) return this.plugins.register(e, t);
		throw Error("Invalid instance type");
	}
	unregister(e) {
		if (e instanceof _w) return e instanceof Aw ? this.draggables.unregister(e.id, e) : e instanceof Ww ? this.droppables.unregister(e.id, e) : () => {};
		if (e.prototype instanceof Yw) return this.modifiers.unregister(e);
		if (e.prototype instanceof Gw) return this.sensors.unregister(e);
		if (e.prototype instanceof IC) return this.plugins.unregister(e);
		throw Error("Invalid instance type");
	}
	destroy() {
		this.draggables.destroy(), this.droppables.destroy(), this.plugins.destroy(), this.sensors.destroy(), this.modifiers.destroy();
	}
}, Zw, Qw, $w, eT, tT, nT, rT, iT, aT = [Jx], oT, sT, cT, lT, uT, dT, fT, pT, mT, hT;
iT = [J], rT = [J], nT = [J], tT = [J], eT = [J], $w = [Jx], Qw = [Jx], Zw = [Jx];
var gT = class {
	constructor(e) {
		Y(lT, 5, this), Z(this, oT), Z(this, sT), Z(this, cT, new _S(void 0, (e, t) => e && t ? e.equals(t) : e === t)), this.status = new ow(), Z(this, uT, Y(lT, 8, this, !1)), Y(lT, 11, this), Z(this, dT, Y(lT, 12, this, null)), Y(lT, 15, this), Z(this, fT, Y(lT, 16, this, null)), Y(lT, 19, this), Z(this, pT, Y(lT, 20, this, null)), Y(lT, 23, this), Z(this, mT, Y(lT, 24, this, [])), Y(lT, 27, this), this.position = new eC({
			x: 0,
			y: 0
		}), Z(this, hT, {
			x: 0,
			y: 0
		}), DC(this, oT, e);
	}
	get shape() {
		let { current: e, initial: t, previous: n } = EC(this, cT);
		return !e || !t ? null : {
			current: e,
			initial: t,
			previous: n
		};
	}
	set shape(e) {
		e ? EC(this, cT).current = e : EC(this, cT).reset();
	}
	get source() {
		let e = this.sourceIdentifier;
		if (e == null) return null;
		let t = EC(this, oT).registry.draggables.get(e);
		return t && DC(this, sT, t), t ?? EC(this, sT) ?? null;
	}
	get target() {
		let e = this.targetIdentifier;
		return e == null ? null : EC(this, oT).registry.droppables.get(e) ?? null;
	}
	get transform() {
		let { x: e, y: t } = this.position.delta, n = {
			x: e,
			y: t
		};
		for (let e of this.modifiers) n = e.apply(gC(hC({}, this.snapshot()), { transform: n }));
		return DC(this, hT, n), n;
	}
	snapshot() {
		return q(() => ({
			source: this.source,
			target: this.target,
			activatorEvent: this.activatorEvent,
			transform: EC(this, hT),
			shape: this.shape ? vS(this.shape) : null,
			position: vS(this.position),
			status: vS(this.status),
			canceled: this.canceled
		}));
	}
	reset() {
		Xb(() => {
			this.status.set("idle"), this.sourceIdentifier = null, this.targetIdentifier = null, EC(this, cT).reset(), this.position.reset({
				x: 0,
				y: 0
			}), DC(this, hT, {
				x: 0,
				y: 0
			}), this.modifiers = [];
		});
	}
};
lT = yC(null), oT = /* @__PURE__ */ new WeakMap(), sT = /* @__PURE__ */ new WeakMap(), cT = /* @__PURE__ */ new WeakMap(), uT = /* @__PURE__ */ new WeakMap(), dT = /* @__PURE__ */ new WeakMap(), fT = /* @__PURE__ */ new WeakMap(), pT = /* @__PURE__ */ new WeakMap(), mT = /* @__PURE__ */ new WeakMap(), hT = /* @__PURE__ */ new WeakMap(), X(lT, 2, "shape", aT, gT), X(lT, 4, "canceled", iT, gT, uT), X(lT, 4, "activatorEvent", rT, gT, dT), X(lT, 4, "sourceIdentifier", nT, gT, fT), X(lT, 4, "targetIdentifier", tT, gT, pT), X(lT, 4, "modifiers", eT, gT, mT), X(lT, 2, "source", $w, gT), X(lT, 2, "target", Qw, gT), X(lT, 2, "transform", Zw, gT), CC(lT, gT);
var _T = { get rendering() {
	return Promise.resolve();
} };
function vT(e, t) {
	return typeof e == "function" ? e(t) : e ?? t;
}
var yT = class {
	constructor(e) {
		this.destroy = () => {
			this.dragOperation.status.idle || this.actions.stop({ canceled: !0 }), this.dragOperation.modifiers.forEach((e) => e.destroy()), this.registry.destroy(), this.collisionObserver.destroy();
		};
		let t = e ?? {}, n = vT(t.plugins, []), r = vT(t.sensors, []), i = vT(t.modifiers, []), a = t.renderer ?? _T, o = new KC(this), s = new Xw(this);
		this.registry = s, this.monitor = o, this.renderer = a, this.actions = new sw(this), this.dragOperation = new gT(this), this.collisionObserver = new WC(this), this.plugins = [JC, ...n], this.modifiers = i, this.sensors = r;
		let { destroy: c } = this, l = Xx(() => {
			let e = q(() => this.dragOperation.modifiers), t = this.modifiers;
			for (let n of e) t.includes(n) || n.destroy();
			this.dragOperation.modifiers = (this.dragOperation.source?.modifiers)?.map((e) => {
				let { plugin: t, options: n } = jC(e);
				return new t(this, n);
			}) ?? t;
		});
		this.destroy = () => {
			l(), c();
		};
	}
	get plugins() {
		return this.registry.plugins.values;
	}
	set plugins(e) {
		this.registry.plugins.values = e;
	}
	get modifiers() {
		return this.registry.modifiers.values;
	}
	set modifiers(e) {
		this.registry.modifiers.values = e;
	}
	get sensors() {
		return this.registry.sensors.values;
	}
	set sensors(e) {
		this.registry.sensors.values = e;
	}
}, bT = ({ dragOperation: e, droppable: t }) => {
	let n = e.position.current;
	if (!n) return null;
	let { id: r } = t;
	return t.shape && t.shape.containsPoint(n) ? {
		id: r,
		value: 1 / KS.distance(t.shape.center, n),
		type: XC.PointerIntersection,
		priority: YC.High
	} : null;
}, xT = ({ dragOperation: e, droppable: t }) => {
	let { shape: n } = e;
	if (!t.shape || !n?.current) return null;
	let r = n.current.intersectionArea(t.shape);
	if (r) {
		let { position: i } = e, a = KS.distance(t.shape.center, i.current), o = r / (n.current.area + t.shape.area - r) / a;
		return {
			id: t.id,
			value: o,
			type: XC.ShapeIntersection,
			priority: YC.Normal
		};
	}
	return null;
}, ST = (e) => bT(e) ?? xT(e), CT = (e) => {
	let { dragOperation: t, droppable: n } = e, { shape: r, position: i } = t;
	if (!n.shape) return null;
	let a = r ? qS.from(r.current.boundingRectangle).corners : void 0, o = qS.from(n.shape.boundingRectangle).corners.reduce((e, t, n) => e + KS.distance(KS.from(t), a?.[n] ?? i.current), 0) / 4;
	return {
		id: n.id,
		value: 1 / o,
		type: XC.Collision,
		priority: YC.Normal
	};
}, wT = (e) => {
	throw TypeError(e);
}, TT = (e, t, n) => t.has(e) || wT("Cannot " + n), Q = (e, t, n) => (TT(e, t, "read from private field"), t.get(e)), ET = (e, t, n) => t.has(e) ? wT("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), DT = (e, t, n, r) => (TT(e, t, "write to private field"), t.set(e, n), n), OT = (e, t, n) => (TT(e, t, "access private method"), n);
function kT(e) {
	return e ? e instanceof KeyframeEffect || "getKeyframes" in e && typeof e.getKeyframes == "function" : !1;
}
function AT(e, t) {
	let n = e.getAnimations();
	if (n.length > 0) for (let e of n) {
		if (e.playState !== "running") continue;
		let { effect: n } = e, r = (kT(n) ? n.getKeyframes() : []).filter(t);
		if (r.length > 0) return [r[r.length - 1], e];
	}
	return null;
}
function jT(e) {
	let { width: t, height: n, top: r, left: i, bottom: a, right: o } = e.getBoundingClientRect();
	return {
		width: t,
		height: n,
		top: r,
		left: i,
		bottom: a,
		right: o
	};
}
function MT(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object Window]" || t === "[object global]";
}
function NT(e) {
	return "nodeType" in e;
}
function PT(e) {
	return e ? MT(e) ? e : NT(e) ? "defaultView" in e ? e.defaultView ?? window : e.ownerDocument?.defaultView ?? window : window : window;
}
function FT(e) {
	let { Document: t } = PT(e);
	return e instanceof t || "nodeType" in e && e.nodeType === Node.DOCUMENT_NODE;
}
function IT(e) {
	return !e || MT(e) ? !1 : e instanceof PT(e).HTMLElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("html");
}
function LT(e) {
	return e instanceof PT(e).SVGElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("svg");
}
function RT(e) {
	return e ? MT(e) ? e.document : NT(e) ? FT(e) ? e : IT(e) || LT(e) ? e.ownerDocument : document : document : document;
}
function zT(e) {
	let { documentElement: t } = RT(e), n = PT(e).visualViewport, r = n?.width ?? t.clientWidth, i = n?.height ?? t.clientHeight, a = n?.offsetTop ?? 0, o = n?.offsetLeft ?? 0;
	return {
		top: a,
		left: o,
		right: o + r,
		bottom: a + i,
		width: r,
		height: i
	};
}
function BT(e, t) {
	if (VT(e) && e.open === !1) return !1;
	let { overflow: n, overflowX: r, overflowY: i } = getComputedStyle(e);
	return n === "visible" && r === "visible" && i === "visible";
}
function VT(e) {
	return e.tagName === "DETAILS";
}
function HT(e, t = e.getBoundingClientRect(), n = 0) {
	let r = t, { ownerDocument: i } = e, a = i.defaultView ?? window, o = e.parentElement;
	for (; o && o !== i.documentElement;) {
		if (!BT(o)) {
			let e = o.getBoundingClientRect(), t = n * (e.bottom - e.top), i = n * (e.right - e.left), a = n * (e.bottom - e.top), s = n * (e.right - e.left);
			r = {
				top: Math.max(r.top, e.top - t),
				right: Math.min(r.right, e.right + i),
				bottom: Math.min(r.bottom, e.bottom + a),
				left: Math.max(r.left, e.left - s),
				width: 0,
				height: 0
			}, r.width = r.right - r.left, r.height = r.bottom - r.top;
		}
		o = o.parentElement;
	}
	let s = a.visualViewport, c = s?.offsetTop ?? 0, l = s?.offsetLeft ?? 0, u = s?.width ?? a.innerWidth, d = s?.height ?? a.innerHeight, f = n * d, p = n * u;
	return r = {
		top: Math.max(r.top, c - f),
		right: Math.min(r.right, l + u + p),
		bottom: Math.min(r.bottom, c + d + f),
		left: Math.max(r.left, l - p),
		width: 0,
		height: 0
	}, r.width = r.right - r.left, r.height = r.bottom - r.top, r.width < 0 && (r.width = 0), r.height < 0 && (r.height = 0), r;
}
function UT(e) {
	return {
		x: e.clientX,
		y: e.clientY
	};
}
var WT = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function GT(e = document, t = /* @__PURE__ */ new Set()) {
	if (t.has(e)) return [];
	t.add(e);
	let n = [e];
	for (let r of Array.from(e.querySelectorAll("iframe, frame"))) try {
		let e = r.contentDocument;
		e && !t.has(e) && n.push(...GT(e, t));
	} catch {}
	try {
		let r = e.defaultView;
		if (r && r !== window.top) {
			let i = r.parent;
			i && i.document && i.document !== e && n.push(...GT(i.document, t));
		}
	} catch {}
	return n;
}
function KT() {
	return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function qT() {
	let e = KT() ? window.visualViewport : null;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0
	};
}
function JT(e) {
	return !e || !NT(e) ? !1 : e instanceof PT(e).ShadowRoot;
}
function YT(e) {
	if (e && NT(e)) {
		let t = e.getRootNode();
		if (JT(t) || t instanceof Document) return t;
	}
	return RT(e);
}
function XT(e) {
	return e.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ZT(e) {
	let t = "input, textarea, select, canvas, [contenteditable]", n = e.cloneNode(!0), r = Array.from(e.querySelectorAll(t));
	return Array.from(n.querySelectorAll(t)).forEach((e, t) => {
		let n = r[t];
		QT(e) && QT(n) && (e.type !== "file" && (e.value = n.value), e.type === "radio" && e.name && (e.name = `Cloned__${e.name}`)), $T(e) && $T(n) && n.width > 0 && n.height > 0 && e.getContext("2d")?.drawImage(n, 0, 0);
	}), n;
}
function QT(e) {
	return "value" in e;
}
function $T(e) {
	return e.tagName === "CANVAS";
}
function eE(e, { x: t, y: n }) {
	let r = e.elementFromPoint(t, n);
	if (tE(r)) {
		let { contentDocument: e } = r;
		if (e) {
			let { left: i, top: a } = r.getBoundingClientRect();
			return eE(e, {
				x: t - i,
				y: n - a
			});
		}
	}
	return r;
}
function tE(e) {
	return e?.tagName === "IFRAME";
}
var nE = /* @__PURE__ */ new WeakMap();
function rE(e) {
	return !!e.closest("\n      input:not([disabled]),\n      select:not([disabled]),\n      textarea:not([disabled]),\n      button:not([disabled]),\n      a[href],\n      [contenteditable]:not([contenteditable=\"false\"])\n    ");
}
var iE = class {
	constructor() {
		this.entries = /* @__PURE__ */ new Set(), this.clear = () => {
			for (let e of this.entries) {
				let [t, { type: n, listener: r, options: i }] = e;
				t.removeEventListener(n, r, i);
			}
			this.entries.clear();
		};
	}
	bind(e, t) {
		let n = Array.isArray(e) ? e : [e], r = Array.isArray(t) ? t : [t], i = [];
		for (let e of n) for (let t of r) {
			let { type: n, listener: r, options: a } = t, o = [e, t];
			e.addEventListener(n, r, a), this.entries.add(o), i.push(o);
		}
		return function() {
			for (let [e, { type: t, listener: n, options: r }] of i) e.removeEventListener(t, n, r);
		};
	}
};
function aE(e) {
	let t = e?.ownerDocument.defaultView;
	if (t && t.self !== t.parent) return t.frameElement;
}
function oE(e) {
	let t = /* @__PURE__ */ new Set(), n = aE(e);
	for (; n;) t.add(n), n = aE(n);
	return t;
}
function sE(e, t) {
	let n = setTimeout(e, t);
	return () => clearTimeout(n);
}
function cE(e, t) {
	let n = () => performance.now(), r, i;
	return function(...a) {
		let o = this;
		i ? (r?.(), r = sE(() => {
			e.apply(o, a), i = n();
		}, t - (n() - i))) : (e.apply(o, a), i = n());
	};
}
function lE(e, t) {
	return e === t ? !0 : !e || !t ? !1 : e.top == t.top && e.left == t.left && e.right == t.right && e.bottom == t.bottom;
}
function uE(e, t = e.getBoundingClientRect()) {
	let { width: n, height: r } = HT(e, t);
	return n > 0 && r > 0;
}
var dE = WT ? ResizeObserver : class {
	observe() {}
	unobserve() {}
	disconnect() {}
}, fE, pE = class extends dE {
	constructor(e) {
		super((t) => {
			Q(this, fE) ? e(t, this) : DT(this, fE, !0);
		}), ET(this, fE, !1);
	}
};
fE = /* @__PURE__ */ new WeakMap();
var mE = Array.from({ length: 100 }, (e, t) => t / 100), hE = 75, gE, _E, vE, yE, bE, xE, SE, CE, wE, TE, EE, DE = class {
	constructor(e, t, n = {
		debug: !1,
		skipInitial: !1
	}) {
		this.element = e, this.callback = t, ET(this, wE), this.disconnect = () => {
			var e, t, n;
			DT(this, SE, !0), (e = Q(this, vE)) == null || e.disconnect(), (t = Q(this, yE)) == null || t.disconnect(), Q(this, bE).disconnect(), (n = Q(this, xE)) == null || n.remove();
		}, ET(this, gE, !0), ET(this, _E), ET(this, vE), ET(this, yE), ET(this, bE), ET(this, xE), ET(this, SE, !1), ET(this, CE, cE(() => {
			var e;
			let { element: t } = this;
			if ((e = Q(this, yE)) == null || e.disconnect(), Q(this, SE) || !Q(this, gE) || !t.isConnected) return;
			let n = t.ownerDocument ?? document, { innerHeight: r, innerWidth: i } = n.defaultView ?? window, a = t.getBoundingClientRect(), { top: o, left: s, bottom: c, right: l } = HT(t, a), u = -Math.floor(o), d = -Math.floor(s), f = `${u}px ${-Math.floor(i - l)}px ${-Math.floor(r - c)}px ${d}px`;
			this.boundingClientRect = a, DT(this, yE, new IntersectionObserver((e) => {
				let [n] = e, { intersectionRect: r } = n;
				(n.intersectionRatio === 1 ? qS.intersectionRatio(r, HT(t)) : n.intersectionRatio) !== 1 && Q(this, CE).call(this);
			}, {
				threshold: mE,
				rootMargin: f,
				root: n
			})), Q(this, yE).observe(t), OT(this, wE, TE).call(this);
		}, hE)), this.boundingClientRect = e.getBoundingClientRect(), DT(this, gE, uE(e, this.boundingClientRect));
		let r = !0;
		this.callback = (e) => {
			r && (r = !1, n.skipInitial) || t(e);
		};
		let i = e.ownerDocument;
		n?.debug && (DT(this, xE, document.createElement("div")), Q(this, xE).style.background = "rgba(0,0,0,0.15)", Q(this, xE).style.position = "fixed", Q(this, xE).style.pointerEvents = "none", i.body.appendChild(Q(this, xE))), DT(this, bE, new IntersectionObserver((t) => {
			var n, r;
			let { boundingClientRect: i, isIntersecting: a } = t[t.length - 1], { width: o, height: s } = i, c = Q(this, gE);
			DT(this, gE, a), (o || s) && (c && !a ? ((n = Q(this, yE)) == null || n.disconnect(), this.callback(null), (r = Q(this, vE)) == null || r.disconnect(), DT(this, vE, void 0), Q(this, xE) && (Q(this, xE).style.visibility = "hidden")) : Q(this, CE).call(this), a && !Q(this, vE) && (DT(this, vE, new pE(Q(this, CE))), Q(this, vE).observe(e)));
		}, {
			threshold: mE,
			root: i
		})), Q(this, gE) && !n.skipInitial && this.callback(this.boundingClientRect), Q(this, bE).observe(e);
	}
};
gE = /* @__PURE__ */ new WeakMap(), _E = /* @__PURE__ */ new WeakMap(), vE = /* @__PURE__ */ new WeakMap(), yE = /* @__PURE__ */ new WeakMap(), bE = /* @__PURE__ */ new WeakMap(), xE = /* @__PURE__ */ new WeakMap(), SE = /* @__PURE__ */ new WeakMap(), CE = /* @__PURE__ */ new WeakMap(), wE = /* @__PURE__ */ new WeakSet(), TE = function() {
	Q(this, SE) || (OT(this, wE, EE).call(this), lE(this.boundingClientRect, Q(this, _E)) || (this.callback(this.boundingClientRect), DT(this, _E, this.boundingClientRect)));
}, EE = function() {
	if (Q(this, xE)) {
		let { top: e, left: t, width: n, height: r } = HT(this.element);
		Q(this, xE).style.overflow = "hidden", Q(this, xE).style.visibility = "visible", Q(this, xE).style.top = `${Math.floor(e)}px`, Q(this, xE).style.left = `${Math.floor(t)}px`, Q(this, xE).style.width = `${Math.floor(n)}px`, Q(this, xE).style.height = `${Math.floor(r)}px`;
	}
};
var OE = /* @__PURE__ */ new WeakMap(), kE = /* @__PURE__ */ new WeakMap();
function AE(e, t) {
	let n = OE.get(e);
	return n ||= {
		disconnect: new DE(e, (t) => {
			let n = OE.get(e);
			n && n.callbacks.forEach((e) => e(t));
		}, { skipInitial: !0 }).disconnect,
		callbacks: /* @__PURE__ */ new Set()
	}, n.callbacks.add(t), OE.set(e, n), () => {
		n.callbacks.delete(t), n.callbacks.size === 0 && (OE.delete(e), n.disconnect());
	};
}
function jE(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		let e = AE(r, t);
		n.add(e);
	}
	return () => n.forEach((e) => e());
}
function ME(e, t) {
	let n = e.ownerDocument;
	if (!kE.has(n)) {
		let e = new AbortController(), t = /* @__PURE__ */ new Set();
		document.addEventListener("scroll", (e) => t.forEach((t) => t(e)), {
			capture: !0,
			passive: !0,
			signal: e.signal
		}), kE.set(n, {
			disconnect: () => e.abort(),
			listeners: t
		});
	}
	let { listeners: r, disconnect: i } = kE.get(n) ?? {};
	return !r || !i ? () => {} : (r.add(t), () => {
		r.delete(t), r.size === 0 && (i(), kE.delete(n));
	});
}
var NE, PE, FE, IE, LE = class {
	constructor(e, t, n) {
		this.callback = t, ET(this, NE), ET(this, PE, !1), ET(this, FE), ET(this, IE, cE((e) => {
			if (!Q(this, PE) && e.target && "contains" in e.target && typeof e.target.contains == "function") {
				for (let t of Q(this, FE)) if (e.target.contains(t)) {
					this.callback(Q(this, NE).boundingClientRect);
					break;
				}
			}
		}, hE));
		let r = oE(e), i = jE(r, t), a = ME(e, Q(this, IE));
		DT(this, FE, r), DT(this, NE, new DE(e, t, n)), this.disconnect = () => {
			Q(this, PE) || (DT(this, PE, !0), i(), a(), Q(this, NE).disconnect());
		};
	}
};
NE = /* @__PURE__ */ new WeakMap(), PE = /* @__PURE__ */ new WeakMap(), FE = /* @__PURE__ */ new WeakMap(), IE = /* @__PURE__ */ new WeakMap();
function RE(e) {
	return "showPopover" in e && "hidePopover" in e && typeof e.showPopover == "function" && typeof e.hidePopover == "function";
}
function zE(e) {
	try {
		RE(e) && e.isConnected && e.hasAttribute("popover") && !e.matches(":popover-open") && e.showPopover();
	} catch {}
}
function BE(e) {
	return !WT || !e ? !1 : e === RT(e).scrollingElement;
}
function VE(e) {
	let t = PT(e), n = BE(e) ? zT(e) : jT(e), r = t.visualViewport, i = BE(e) ? {
		height: r?.height ?? t.innerHeight,
		width: r?.width ?? t.innerWidth
	} : {
		height: e.clientHeight,
		width: e.clientWidth
	}, a = {
		current: {
			x: e.scrollLeft,
			y: e.scrollTop
		},
		max: {
			x: e.scrollWidth - i.width,
			y: e.scrollHeight - i.height
		}
	};
	return {
		rect: n,
		position: a,
		isTop: a.current.y <= 0,
		isLeft: a.current.x <= 0,
		isBottom: a.current.y >= a.max.y,
		isRight: a.current.x >= a.max.x
	};
}
function HE(e, t) {
	let { isTop: n, isBottom: r, isLeft: i, isRight: a, position: o } = VE(e), { x: s, y: c } = t ?? {
		x: 0,
		y: 0
	}, l = !n && o.current.y + c > 0, u = !r && o.current.y + c < o.max.y, d = !i && o.current.x + s > 0, f = !a && o.current.x + s < o.max.x;
	return {
		top: l,
		bottom: u,
		left: d,
		right: f,
		x: d || f,
		y: l || u
	};
}
var UE = class {
	constructor(e) {
		this.scheduler = e, this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set(), this.flush = () => {
			let { tasks: e, resolvers: t } = this;
			this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set();
			for (let t of e) t();
			for (let e of t) e();
		};
	}
	schedule(e) {
		return this.tasks.add(e), this.pending || (this.pending = !0, this.scheduler(this.flush)), new Promise((e) => this.resolvers.add(e));
	}
}, WE = new UE((e) => {
	typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), GE = new UE((e) => setTimeout(e, 50)), KE = /* @__PURE__ */ new Map(), qE = KE.clear.bind(KE);
function JE(e, t = !1) {
	if (!t) return YE(e);
	let n = KE.get(e);
	return n || (n = YE(e), KE.set(e, n), GE.schedule(qE), n);
}
function YE(e) {
	return PT(e).getComputedStyle(e);
}
function XE(e, t = JE(e, !0)) {
	return t.position === "fixed" || t.position === "sticky";
}
function ZE(e, t = JE(e, !0)) {
	let n = /(auto|scroll|overlay)/;
	return [
		"overflow",
		"overflowX",
		"overflowY"
	].some((e) => {
		let r = t[e];
		return typeof r == "string" && n.test(r);
	});
}
var QE = {
	excludeElement: !0,
	escapeShadowDOM: !0
};
function $E(e, t = QE) {
	let { limit: n, excludeElement: r, escapeShadowDOM: i } = t, a = /* @__PURE__ */ new Set();
	function o(t) {
		if (n != null && a.size >= n || !t) return a;
		if (FT(t) && t.scrollingElement != null && !a.has(t.scrollingElement)) return a.add(t.scrollingElement), a;
		if (i && JT(t)) return o(t.host);
		if (!IT(t)) return LT(t) ? o(t.parentElement) : a;
		if (a.has(t)) return a;
		let s = JE(t, !0);
		if (r && t === e || ZE(t, s) && a.add(t), XE(t, s)) {
			let { scrollingElement: e } = t.ownerDocument;
			return e && a.add(e), a;
		}
		return o(t.parentNode);
	}
	return e ? o(e) : a;
}
function eD(e) {
	let [t] = $E(e, { limit: 1 });
	return t ?? null;
}
function tD(e, t = window.frameElement) {
	let n = {
		x: 0,
		y: 0,
		scaleX: 1,
		scaleY: 1
	};
	if (!e) return n;
	let r = aE(e);
	for (; r;) {
		if (r === t) return n;
		let e = jT(r), { x: i, y: a } = nD(r, e);
		n.x += e.left, n.y += e.top, n.scaleX *= i, n.scaleY *= a, r = aE(r);
	}
	return n;
}
function nD(e, t = jT(e)) {
	let n = Math.round(t.width), r = Math.round(t.height);
	if (IT(e)) return {
		x: n / e.offsetWidth,
		y: r / e.offsetHeight
	};
	let i = JE(e, !0);
	return {
		x: (parseFloat(i.width) || n) / n,
		y: (parseFloat(i.height) || r) / r
	};
}
function rD(e) {
	if (e === "none") return null;
	let t = e.split(" "), n = parseFloat(t[0]), r = parseFloat(t[1]);
	return isNaN(n) && isNaN(r) ? null : {
		x: isNaN(n) ? r : n,
		y: isNaN(r) ? n : r
	};
}
function iD(e) {
	if (e === "none") return null;
	let [t, n, r = "0"] = e.split(" "), i = {
		x: parseFloat(t),
		y: parseFloat(n),
		z: parseInt(r, 10)
	};
	return isNaN(i.x) && isNaN(i.y) ? null : {
		x: isNaN(i.x) ? 0 : i.x,
		y: isNaN(i.y) ? 0 : i.y,
		z: isNaN(i.z) ? 0 : i.z
	};
}
function aD(e) {
	let { scale: t, transform: n, translate: r } = e, i = rD(t), a = iD(r), o = oD(n);
	if (!o && !i && !a) return null;
	let s = {
		x: i?.x ?? 1,
		y: i?.y ?? 1
	}, c = {
		x: a?.x ?? 0,
		y: a?.y ?? 0
	}, l = {
		x: o?.x ?? 0,
		y: o?.y ?? 0,
		scaleX: o?.scaleX ?? 1,
		scaleY: o?.scaleY ?? 1
	};
	return {
		x: c.x + l.x,
		y: c.y + l.y,
		z: a?.z ?? 0,
		scaleX: s.x * l.scaleX,
		scaleY: s.y * l.scaleY
	};
}
function oD(e) {
	if (e.startsWith("matrix3d(")) {
		let t = e.slice(9, -1).split(/, /);
		return {
			x: +t[12],
			y: +t[13],
			scaleX: +t[0],
			scaleY: +t[5]
		};
	}
	if (e.startsWith("matrix(")) {
		let t = e.slice(7, -1).split(/, /);
		return {
			x: +t[4],
			y: +t[5],
			scaleX: +t[0],
			scaleY: +t[3]
		};
	}
	return null;
}
var sD = /* @__PURE__ */ ((e) => (e[e.Idle = 0] = "Idle", e[e.Forward = 1] = "Forward", e[e.Reverse = -1] = "Reverse", e))(sD || {}), cD = {
	x: .2,
	y: .2
}, lD = {
	x: 10,
	y: 10
};
function uD(e, t, n, r = 25, i = cD, a = lD) {
	let { x: o, y: s } = t, { rect: c, isTop: l, isBottom: u, isLeft: d, isRight: f } = VE(e), p = tD(e), m = aD(JE(e, !0)), h = m !== null && m?.scaleX < 0, g = m !== null && m?.scaleY < 0, _ = new qS(c.left * p.scaleX + p.x, c.top * p.scaleY + p.y, c.width * p.scaleX, c.height * p.scaleY), v = {
		x: 0,
		y: 0
	}, y = {
		x: 0,
		y: 0
	}, b = {
		height: _.height * i.y,
		width: _.width * i.x
	};
	return (!l || g && !u) && s <= _.top + b.height && n?.y !== 1 && o >= _.left - a.x && o <= _.right + a.x ? (v.y = g ? 1 : -1, y.y = r * Math.abs((_.top + b.height - s) / b.height)) : (!u || g && !l) && s >= _.bottom - b.height && n?.y !== -1 && o >= _.left - a.x && o <= _.right + a.x && (v.y = g ? -1 : 1, y.y = r * Math.abs((_.bottom - b.height - s) / b.height)), (!f || h && !d) && o >= _.right - b.width && n?.x !== -1 && s >= _.top - a.y && s <= _.bottom + a.y ? (v.x = h ? -1 : 1, y.x = r * Math.abs((_.right - b.width - o) / b.width)) : (!d || h && !f) && o <= _.left + b.width && n?.x !== 1 && s >= _.top - a.y && s <= _.bottom + a.y && (v.x = h ? 1 : -1, y.x = r * Math.abs((_.left + b.width - o) / b.width)), {
		direction: v,
		speed: y
	};
}
function dD(e) {
	return "scrollIntoViewIfNeeded" in e && typeof e.scrollIntoViewIfNeeded == "function";
}
function fD(e, t = !1) {
	if (dD(e)) {
		e.scrollIntoViewIfNeeded(t);
		return;
	}
	if (!IT(e)) return e.scrollIntoView();
	var n = eD(e);
	if (!IT(n)) return;
	let r = JE(n, !0), i = parseInt(r.getPropertyValue("border-top-width")), a = parseInt(r.getPropertyValue("border-left-width")), o = e.offsetTop - n.offsetTop < n.scrollTop, s = e.offsetTop - n.offsetTop + e.clientHeight - i > n.scrollTop + n.clientHeight, c = e.offsetLeft - n.offsetLeft < n.scrollLeft, l = e.offsetLeft - n.offsetLeft + e.clientWidth - a > n.scrollLeft + n.clientWidth, u = o && !s;
	(o || s) && t && (n.scrollTop = e.offsetTop - n.offsetTop - n.clientHeight / 2 - i + e.clientHeight / 2), (c || l) && t && (n.scrollLeft = e.offsetLeft - n.offsetLeft - n.clientWidth / 2 - a + e.clientWidth / 2), (o || s || c || l) && !t && e.scrollIntoView(u);
}
function pD(e, t, n) {
	let { scaleX: r, scaleY: i, x: a, y: o } = t, s = e.left + a + (1 - r) * parseFloat(n), c = e.top + o + (1 - i) * parseFloat(n.slice(n.indexOf(" ") + 1)), l = r ? e.width * r : e.width, u = i ? e.height * i : e.height;
	return {
		width: l,
		height: u,
		top: c,
		right: s + l,
		bottom: c + u,
		left: s
	};
}
function mD(e, t, n) {
	let { scaleX: r, scaleY: i, x: a, y: o } = t, s = e.left - a - (1 - r) * parseFloat(n), c = e.top - o - (1 - i) * parseFloat(n.slice(n.indexOf(" ") + 1)), l = r ? e.width / r : e.width, u = i ? e.height / i : e.height;
	return {
		width: l,
		height: u,
		top: c,
		right: s + l,
		bottom: c + u,
		left: s
	};
}
function hD({ element: e, keyframes: t, options: n }) {
	return e.animate(t, n).finished;
}
function gD(e, t = JE(e).translate, n = !0) {
	if (n) {
		let t = AT(e, (e) => "translate" in e);
		if (t) {
			let { translate: e = "" } = t[0];
			if (typeof e == "string") {
				let t = iD(e);
				if (t) return t;
			}
		}
	}
	if (t) {
		let e = iD(t);
		if (e) return e;
	}
	return {
		x: 0,
		y: 0,
		z: 0
	};
}
var _D = new UE((e) => setTimeout(e, 0)), vD = /* @__PURE__ */ new Map(), yD = vD.clear.bind(vD);
function bD(e) {
	let t = e.ownerDocument, n = vD.get(t);
	if (n) return n;
	n = t.getAnimations(), vD.set(t, n), _D.schedule(yD);
	let r = n.filter((t) => kT(t.effect) && t.effect.target === e);
	return vD.set(e, r), n;
}
function xD(e, t) {
	let n = bD(e).filter((e) => {
		if (kT(e.effect)) {
			let { target: n } = e.effect;
			if ((n && t.isValidTarget?.call(t, n)) ?? !0) return e.effect.getKeyframes().some((e) => {
				for (let n of t.properties) if (e[n]) return !0;
			});
		}
	}).map((e) => {
		let { effect: t, currentTime: n } = e, r = t?.getComputedTiming().duration;
		if (!(e.pending || e.playState === "finished") && typeof r == "number" && typeof n == "number" && n < r) return e.currentTime = r, () => {
			e.currentTime = n;
		};
	});
	if (n.length > 0) return () => n.forEach((e) => e?.());
}
var SD = class extends qS {
	constructor(e, t = {}) {
		let { frameTransform: n = tD(e), ignoreTransforms: r, getBoundingClientRect: i = jT } = t, a = xD(e, {
			properties: [
				"transform",
				"translate",
				"scale",
				"width",
				"height"
			],
			isValidTarget: (t) => (t !== e || KT()) && t.contains(e)
		}), o = i(e), { top: s, left: c, width: l, height: u } = o, d, f = JE(e), p = aD(f), m = {
			x: p?.scaleX ?? 1,
			y: p?.scaleY ?? 1
		}, h = CD(e, f);
		a?.(), p && (d = mD(o, p, f.transformOrigin), (r || h) && (s = d.top, c = d.left, l = d.width, u = d.height));
		let g = {
			width: d?.width ?? l,
			height: d?.height ?? u
		};
		if (h && !r && d) {
			let e = pD(d, h, f.transformOrigin);
			s = e.top, c = e.left, l = e.width, u = e.height, m.x = h.scaleX, m.y = h.scaleY;
		}
		n && (r || (c *= n.scaleX, l *= n.scaleX, s *= n.scaleY, u *= n.scaleY), c += n.x, s += n.y), super(c, s, l, u), this.scale = m, this.intrinsicWidth = g.width, this.intrinsicHeight = g.height;
	}
};
function CD(e, t) {
	let n = e.getAnimations(), r = null;
	if (!n.length) return null;
	for (let e of n) {
		if (e.playState !== "running") continue;
		let n = kT(e.effect) ? e.effect.getKeyframes() : [], i = n[n.length - 1];
		if (!i) continue;
		let { transform: a, translate: o, scale: s } = i;
		if (a || o || s) {
			let e = aD({
				transform: typeof a == "string" && a ? a : t.transform,
				translate: typeof o == "string" && o ? o : t.translate,
				scale: typeof s == "string" && s ? s : t.scale
			});
			e && (r = r ? {
				x: r.x + e.x,
				y: r.y + e.y,
				z: r.z ?? e.z,
				scaleX: r.scaleX * e.scaleX,
				scaleY: r.scaleY * e.scaleY
			} : e);
		}
	}
	return r;
}
function wD(e) {
	return "style" in e && typeof e.style == "object" && e.style !== null && "setProperty" in e.style && "removeProperty" in e.style && typeof e.style.setProperty == "function" && typeof e.style.removeProperty == "function";
}
var TD = class {
	constructor(e) {
		this.element = e, this.initial = /* @__PURE__ */ new Map();
	}
	set(e, t = "") {
		let { element: n } = this;
		if (wD(n)) for (let [r, i] of Object.entries(e)) {
			let e = `${t}${r}`;
			this.initial.has(e) || this.initial.set(e, n.style.getPropertyValue(e)), n.style.setProperty(e, typeof i == "string" ? i : `${i}px`);
		}
	}
	remove(e, t = "") {
		let { element: n } = this;
		if (wD(n)) for (let r of e) {
			let e = `${t}${r}`;
			n.style.removeProperty(e);
		}
	}
	reset() {
		let { element: e } = this;
		if (wD(e)) {
			for (let [t, n] of this.initial) e.style.setProperty(t, n);
			e.getAttribute("style") === "" && e.removeAttribute("style");
		}
	}
};
function ED(e) {
	return e ? e instanceof PT(e).Element || NT(e) && e.nodeType === Node.ELEMENT_NODE : !1;
}
function DD(e) {
	if (!e) return !1;
	let { KeyboardEvent: t } = PT(e.target);
	return e instanceof t;
}
function OD(e) {
	if (!e) return !1;
	let { PointerEvent: t } = PT(e.target);
	return e instanceof t;
}
function kD(e) {
	if (!ED(e)) return !1;
	let { tagName: t } = e;
	return t === "INPUT" || t === "TEXTAREA" || AD(e);
}
function AD(e) {
	return e.hasAttribute("contenteditable") && e.getAttribute("contenteditable") !== "false";
}
var jD = {};
function MD(e) {
	let t = jD[e] == null ? 0 : jD[e] + 1;
	return jD[e] = t, `${e}-${t}`;
}
// node_modules/.pnpm/@dnd-kit+dom@0.3.2/node_modules/@dnd-kit/dom/index.js
var ND = Object.create, PD = Object.defineProperty, FD = Object.defineProperties, ID = Object.getOwnPropertyDescriptor, LD = Object.getOwnPropertyDescriptors, RD = Object.getOwnPropertySymbols, zD = Object.prototype.hasOwnProperty, BD = Object.prototype.propertyIsEnumerable, VD = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), HD = (e) => {
	throw TypeError(e);
}, UD = (e, t, n) => t in e ? PD(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, WD = (e, t) => {
	for (var n in t ||= {}) zD.call(t, n) && UD(e, n, t[n]);
	if (RD) for (var n of RD(t)) BD.call(t, n) && UD(e, n, t[n]);
	return e;
}, GD = (e, t) => FD(e, LD(t)), KD = (e, t) => PD(e, "name", {
	value: t,
	configurable: !0
}), qD = (e, t) => {
	var n = {};
	for (var r in e) zD.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && RD) for (var r of RD(e)) t.indexOf(r) < 0 && BD.call(e, r) && (n[r] = e[r]);
	return n;
}, JD = (e) => [
	,
	,
	,
	ND(e?.[VD("metadata")] ?? null)
], YD = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], XD = (e) => e !== void 0 && typeof e != "function" ? HD("Function expected") : e, ZD = (e, t, n, r, i) => ({
	kind: YD[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? HD("Already initialized") : i.push(XD(e || null))
}), QD = (e, t) => UD(t, VD("metadata"), e[3]), $D = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, eO = (e, t, n, r, i, a) => {
	var o, s, c, l, u, d = t & 7, f = !!(t & 8), p = !!(t & 16), m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0, h = YD[d + 5], g = d > 3 && (e[m - 1] = []), _ = e[m] || (e[m] = []), v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && ID(d < 4 ? i : {
		get [n]() {
			return $(this, a);
		},
		set [n](e) {
			return iO(this, a, e);
		}
	}, n));
	d ? p && d < 4 && KD(a, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : KD(i, n);
	for (var y = r.length - 1; y >= 0; y--) l = ZD(d, n, c = {}, e[3], _), d && (l.static = f, l.private = p, u = l.access = { has: p ? (e) => nO(i, e) : (e) => n in e }, d ^ 3 && (u.get = p ? (e) => (d ^ 1 ? $ : aO)(e, i, d ^ 4 ? a : v.get) : (e) => e[n]), d > 2 && (u.set = p ? (e, t) => iO(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t)), s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? void 0 : {
		get: v.get,
		set: v.set
	} : i, l), c._ = 1, d ^ 4 || s === void 0 ? XD(s) && (d > 4 ? g.unshift(s) : d ? p ? a = s : v[h] = s : i = s) : typeof s != "object" || !s ? HD("Object expected") : (XD(o = s.get) && (v.get = o), XD(o = s.set) && (v.set = o), XD(o = s.init) && g.unshift(o));
	return d || QD(e, i), v && PD(i, n, v), p ? d ^ 4 ? a : v : i;
}, tO = (e, t, n) => t.has(e) || HD("Cannot " + n), nO = (e, t) => Object(t) === t ? e.has(t) : HD("Cannot use the \"in\" operator on this value"), $ = (e, t, n) => (tO(e, t, "read from private field"), n ? n.call(e) : t.get(e)), rO = (e, t, n) => t.has(e) ? HD("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), iO = (e, t, n, r) => (tO(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), aO = (e, t, n) => (tO(e, t, "access private method"), n), oO = {
	role: "button",
	roleDescription: "draggable"
}, sO = "dnd-kit-description", cO = "dnd-kit-announcement", lO = { draggable: "To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel." }, uO = {
	dragstart({ operation: { source: e } }) {
		if (e) return `Picked up draggable item ${e.id}.`;
	},
	dragover({ operation: { source: e, target: t } }) {
		if (e && e.id !== t?.id) return t ? `Draggable item ${e.id} was moved over droppable target ${t.id}.` : `Draggable item ${e.id} is no longer over a droppable target.`;
	},
	dragend({ operation: { source: e, target: t }, canceled: n }) {
		if (e) return n ? `Dragging was cancelled. Draggable item ${e.id} was dropped.` : t ? `Draggable item ${e.id} was dropped over droppable target ${t.id}` : `Draggable item ${e.id} was dropped.`;
	}
};
function dO(e) {
	let t = e.tagName.toLowerCase();
	return [
		"input",
		"select",
		"textarea",
		"a",
		"button"
	].includes(t);
}
function fO(e, t) {
	let n = document.createElement("div");
	return n.id = e, n.style.setProperty("display", "none"), n.textContent = t, n;
}
function pO(e) {
	let t = document.createElement("div");
	return t.id = e, t.setAttribute("role", "status"), t.setAttribute("aria-live", "polite"), t.setAttribute("aria-atomic", "true"), t.style.setProperty("position", "fixed"), t.style.setProperty("width", "1px"), t.style.setProperty("height", "1px"), t.style.setProperty("margin", "-1px"), t.style.setProperty("border", "0"), t.style.setProperty("padding", "0"), t.style.setProperty("overflow", "hidden"), t.style.setProperty("clip", "rect(0 0 0 0)"), t.style.setProperty("clip-path", "inset(100%)"), t.style.setProperty("white-space", "nowrap"), t;
}
var mO = ["dragover", "dragmove"], hO = class extends IC {
	constructor(e, t) {
		super(e);
		let { id: n, idPrefix: { description: r = sO, announcement: i = cO } = {}, announcements: a = uO, screenReaderInstructions: o = lO, debounce: s = 500 } = t ?? {}, c = n ? `${r}-${n}` : MD(r), l = n ? `${i}-${n}` : MD(i), u, d, f, p, m = (e = p) => {
			f && e && f?.nodeValue !== e && (f.nodeValue = e);
		}, h = () => WE.schedule(m), g = gO(h, s), _ = Object.entries(a).map(([e, t]) => this.manager.monitor.addEventListener(e, (n, r) => {
			let i = f;
			if (!i) return;
			let a = t?.(n, r);
			a && i.nodeValue !== a && (p = a, mO.includes(e) ? g() : (h(), g.cancel()));
		})), v = () => {
			let e = [];
			u?.isConnected || (u = fO(c, o.draggable), e.push(u)), d?.isConnected || (d = pO(l), f = document.createTextNode(""), d.appendChild(f), e.push(d)), e.length > 0 && document.body.append(...e);
		}, y = /* @__PURE__ */ new Set();
		function b() {
			for (let e of y) e();
		}
		this.registerEffect(() => {
			y.clear();
			for (let e of this.manager.registry.draggables.value) {
				let t = e.handle ?? e.element;
				if (t) {
					u && d || y.add(v), dO(t) && !KT() || t.hasAttribute("tabindex") || y.add(() => t.setAttribute("tabindex", "0")), !t.hasAttribute("role") && t.tagName.toLowerCase() !== "button" && y.add(() => t.setAttribute("role", oO.role)), t.hasAttribute("aria-roledescription") || y.add(() => t.setAttribute("aria-roledescription", oO.roleDescription)), t.hasAttribute("aria-describedby") || y.add(() => t.setAttribute("aria-describedby", c));
					for (let n of ["aria-pressed", "aria-grabbed"]) {
						let r = String(e.isDragging);
						t.getAttribute(n) !== r && y.add(() => t.setAttribute(n, r));
					}
					let n = String(e.disabled);
					t.getAttribute("aria-disabled") !== n && y.add(() => t.setAttribute("aria-disabled", n));
				}
			}
			y.size > 0 && WE.schedule(b);
		}), this.destroy = () => {
			super.destroy(), u?.remove(), d?.remove(), _.forEach((e) => e());
		};
	}
};
function gO(e, t) {
	let n, r = () => {
		clearTimeout(n), n = setTimeout(e, t);
	};
	return r.cancel = () => clearTimeout(n), r;
}
var _O = class extends IC {
	constructor(e, t) {
		super(e, t), this.manager = e;
		let n = Kx(() => RT(this.manager.dragOperation.source?.element));
		this.destroy = vx(() => {
			let { dragOperation: e } = this.manager, { cursor: t = "grabbing", nonce: r } = this.options ?? {};
			if (e.status.initialized) {
				let e = n.value, i = e.createElement("style");
				return r && i.setAttribute("nonce", r), i.textContent = `* { cursor: ${t} !important; }`, e.head.appendChild(i), () => i.remove();
			}
		});
	}
}, vO = /* @__PURE__ */ new Map(), yO, bO, xO, SO, CO, wO, TO, EO, DO, OO, kO, AO, jO, MO = class extends (CO = LC, SO = [J], xO = [Jx], bO = [Jx], yO = [Jx], CO) {
	constructor(e) {
		super(e), $D(TO, 5, this), rO(this, DO), rO(this, wO, /* @__PURE__ */ new Set()), rO(this, EO, $D(TO, 8, this, /* @__PURE__ */ new Set())), $D(TO, 11, this), this.registerEffect(aO(this, DO, OO));
	}
	register(e) {
		return $(this, wO).add(e), () => {
			$(this, wO).delete(e);
		};
	}
	addRoot(e) {
		return q(() => {
			let t = new Set(this.additionalRoots);
			t.add(e), this.additionalRoots = t;
		}), () => {
			q(() => {
				let t = new Set(this.additionalRoots);
				t.delete(e), this.additionalRoots = t;
			});
		};
	}
	get sourceRoot() {
		let { source: e } = this.manager.dragOperation;
		return YT(e?.element ?? null);
	}
	get targetRoot() {
		let { target: e } = this.manager.dragOperation;
		return YT(e?.element ?? null);
	}
	get roots() {
		let { status: e } = this.manager.dragOperation;
		if (e.initializing || e.initialized) {
			let e = [this.sourceRoot, this.targetRoot].filter((e) => e != null);
			return /* @__PURE__ */ new Set([...e, ...this.additionalRoots]);
		}
		return /* @__PURE__ */ new Set();
	}
};
TO = JD(CO), wO = /* @__PURE__ */ new WeakMap(), EO = /* @__PURE__ */ new WeakMap(), DO = /* @__PURE__ */ new WeakSet(), OO = function() {
	let { roots: e } = this, t = [];
	for (let n of e) for (let e of $(this, wO)) t.push(aO(this, DO, kO).call(this, n, e));
	return () => {
		for (let e of t) e();
	};
}, kO = function(e, t) {
	let n = vO.get(e);
	n || (n = /* @__PURE__ */ new Map(), vO.set(e, n));
	let r = n.get(t);
	if (!r) {
		let i = FT(e) ? aO(this, DO, AO).call(this, e, n, t) : aO(this, DO, jO).call(this, e, n, t);
		if (!i) return () => {};
		r = i, n.set(t, r);
	}
	r.refCount++;
	let i = !1;
	return () => {
		i || (i = !0, r.refCount--, r.refCount === 0 && r.cleanup());
	};
}, AO = function(e, t, n) {
	let r = e.createElement("style");
	r.textContent = n, e.head.prepend(r);
	let i = new MutationObserver((t) => {
		for (let n of t) for (let t of Array.from(n.removedNodes)) if (t === r) {
			e.head.prepend(r);
			return;
		}
	});
	return i.observe(e.head, { childList: !0 }), {
		refCount: 0,
		cleanup: () => {
			i.disconnect(), r.remove(), t.delete(n), t.size === 0 && vO.delete(e);
		}
	};
}, jO = function(e, t, n) {
	"adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets);
	let { CSSStyleSheet: r } = e.ownerDocument.defaultView ?? {};
	if (!r) return null;
	let i = new r();
	return i.replaceSync(n), e.adoptedStyleSheets.push(i), {
		refCount: 0,
		cleanup: () => {
			if (JT(e) && e.host?.isConnected) {
				let t = e.adoptedStyleSheets.indexOf(i);
				t !== -1 && e.adoptedStyleSheets.splice(t, 1);
			}
			t.delete(n), t.size === 0 && vO.delete(e);
		}
	};
}, eO(TO, 4, "additionalRoots", SO, MO, EO), eO(TO, 2, "sourceRoot", xO, MO), eO(TO, 2, "targetRoot", bO, MO), eO(TO, 2, "roots", yO, MO), QD(TO, MO);
var NO = "data-dnd-", PO = `${NO}dropping`, FO = "--dnd-", IO = `${NO}dragging`, LO = `${NO}placeholder`, RO = [
	IO,
	LO,
	"popover",
	"aria-pressed",
	"aria-grabbing"
], zO = ["view-transition-name"], BO = `
  :is(:root,:host) [${IO}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${FO}top, 0px) !important;
    left: var(${FO}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${FO}width, auto);
    max-width: var(${FO}width, auto);
    height: var(${FO}height, auto);
    max-height: var(${FO}height, auto);
    transition: var(${FO}transition) !important;
  }

  :is(:root,:host) [${LO}] {
    transition: none;
  }

  :is(:root,:host) [${LO}='hidden'] {
    visibility: hidden;
  }

  [${IO}] * {
    pointer-events: none !important;
  }

  [${IO}]:not([${PO}]) {
    translate: var(${FO}translate) !important;
  }

  [${IO}][style*='${FO}scale'] {
    scale: var(${FO}scale) !important;
    transform-origin: var(${FO}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${IO}][popover]) {
      overflow: visible;
      background: unset;
      border: unset;
      margin: unset;
      padding: unset;
      color: inherit;

      &:is(input, button) {
        border: revert;
        background: revert;
      }
    }
  }
  [${IO}]::backdrop, [${NO}overlay]:not([${IO}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
function VO(e, t = "hidden") {
	return q(() => {
		let { element: n, manager: r } = e;
		if (!n || !r) return;
		let i = HO(n, r.registry.droppables), a = [], o = ZT(n), { remove: s } = o;
		return UO(i, o, a), WO(o, t), o.remove = () => {
			a.forEach((e) => e()), s.call(o);
		}, o;
	});
}
function HO(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) if (r.element && (e === r.element || e.contains(r.element))) {
		let e = `${NO}${MD("dom-id")}`;
		r.element.setAttribute(e, ""), n.set(r, e);
	}
	return n;
}
function UO(e, t, n) {
	for (let [r, i] of e) {
		if (!r.element) continue;
		let e = `[${i}]`, a = t.matches(e) ? t : t.querySelector(e);
		if (r.element.removeAttribute(i), !a) continue;
		let o = r.element;
		r.proxy = a, a.removeAttribute(i), nE.set(o, a), n.push(() => {
			nE.delete(o), r.proxy = void 0;
		});
	}
}
function WO(e, t = "hidden") {
	e.setAttribute("inert", "true"), e.setAttribute("tab-index", "-1"), e.setAttribute("aria-hidden", "true"), e.setAttribute(LO, t);
}
function GO(e, t) {
	return e === t || aE(e) === aE(t);
}
function KO(e) {
	let { target: t } = e;
	"newState" in e && e.newState === "closed" && ED(t) && t.hasAttribute("popover") && requestAnimationFrame(() => zE(t));
}
function qO(e) {
	return e.tagName === "TR";
}
function JO(e, t, n) {
	let r = new MutationObserver((r) => {
		let i = !1;
		for (let n of r) {
			if (n.target !== e) {
				i = !0;
				continue;
			}
			if (n.type !== "attributes") continue;
			let r = n.attributeName;
			if (r.startsWith("aria-") || RO.includes(r)) continue;
			let a = e.getAttribute(r);
			if (r === "style") {
				if (wD(e) && wD(t)) {
					let n = e.style;
					for (let e of Array.from(t.style)) n.getPropertyValue(e) === "" && t.style.removeProperty(e);
					for (let e of Array.from(n)) {
						if (zO.includes(e) || e.startsWith(FO)) continue;
						let r = n.getPropertyValue(e);
						t.style.setProperty(e, r);
					}
				}
			} else a === null ? t.removeAttribute(r) : t.setAttribute(r, a);
		}
		i && n && (t.innerHTML = e.innerHTML);
	});
	return r.observe(e, {
		attributes: !0,
		subtree: !0,
		childList: !0
	}), r;
}
function YO(e, t, n) {
	let r = new MutationObserver((r) => {
		for (let i of r) if (i.addedNodes.length !== 0) for (let r of Array.from(i.addedNodes)) {
			if (r.contains(e) && e.nextElementSibling !== t) {
				e.insertAdjacentElement("afterend", t), zE(n);
				return;
			}
			if (r.contains(t) && t.previousElementSibling !== e) {
				t.insertAdjacentElement("beforebegin", e), zE(n);
				return;
			}
		}
	});
	return r.observe(e.ownerDocument.body, {
		childList: !0,
		subtree: !0
	}), r;
}
function XO(e) {
	return new ResizeObserver(() => {
		var t;
		let n = new SD(e.placeholder, {
			frameTransform: e.frameTransform,
			ignoreTransforms: !0
		}), r = e.transformOrigin ?? {
			x: 1,
			y: 1
		}, i = (e.width - n.width) * r.x + e.delta.x, a = (e.height - n.height) * r.y + e.delta.y, o = qT();
		if (e.styles.set({
			width: n.width - e.widthOffset,
			height: n.height - e.heightOffset,
			top: e.top + a + o.y,
			left: e.left + i + o.x
		}, FO), (t = e.getElementMutationObserver()) == null || t.takeRecords(), qO(e.element) && qO(e.placeholder)) {
			let t = Array.from(e.element.cells), n = Array.from(e.placeholder.cells);
			e.getSavedCellWidths() || e.setSavedCellWidths(t.map((e) => e.style.width));
			for (let [e, r] of t.entries()) {
				let t = n[e];
				r.style.width = `${t.getBoundingClientRect().width}px`;
			}
		}
		e.dragOperation.shape = new SD(e.feedbackElement);
	});
}
var ZO = 250, QO = "ease";
function $O(e) {
	var t;
	let { animation: n } = e;
	if (typeof n == "function") {
		let t = n({
			element: e.element,
			feedbackElement: e.feedbackElement,
			placeholder: e.placeholder,
			translate: e.translate,
			moved: e.moved
		});
		Promise.resolve(t).then(() => {
			e.cleanup(), requestAnimationFrame(e.restoreFocus);
		});
		return;
	}
	let { duration: r = ZO, easing: i = QO } = n ?? {};
	zE(e.feedbackElement);
	let [, a] = AT(e.feedbackElement, (e) => "translate" in e) ?? [];
	a?.pause();
	let o = e.placeholder ?? e.element, s = { frameTransform: GO(e.feedbackElement, o) ? null : void 0 }, c = new SD(e.feedbackElement, s), l = iD(JE(e.feedbackElement).translate) ?? e.translate, u = new SD(o, s), d = qS.delta(c, u, e.alignment), f = {
		x: l.x - d.x,
		y: l.y - d.y
	}, p = Math.round(c.intrinsicHeight) === Math.round(u.intrinsicHeight) ? {} : {
		minHeight: [`${c.intrinsicHeight}px`, `${u.intrinsicHeight}px`],
		maxHeight: [`${c.intrinsicHeight}px`, `${u.intrinsicHeight}px`]
	}, m = Math.round(c.intrinsicWidth) === Math.round(u.intrinsicWidth) ? {} : {
		minWidth: [`${c.intrinsicWidth}px`, `${u.intrinsicWidth}px`],
		maxWidth: [`${c.intrinsicWidth}px`, `${u.intrinsicWidth}px`]
	};
	e.styles.set({ transition: e.transition }, FO), e.feedbackElement.setAttribute(PO, ""), (t = e.getElementMutationObserver()) == null || t.takeRecords(), hD({
		element: e.feedbackElement,
		keyframes: GD(WD(WD({}, p), m), { translate: [`${l.x}px ${l.y}px 0`, `${f.x}px ${f.y}px 0`] }),
		options: {
			duration: XT(PT(e.feedbackElement)) ? 0 : e.moved || e.feedbackElement !== e.element ? r : 0,
			easing: i
		}
	}).then(() => {
		e.feedbackElement.removeAttribute(PO), a?.finish(), e.cleanup(), requestAnimationFrame(e.restoreFocus);
	});
}
var ek, tk, nk, rk, ik, ak, ok, sk = class extends (tk = IC, ek = [J], tk) {
	constructor(e, t) {
		super(e, t), rO(this, ik), rO(this, rk, $D(nk, 8, this)), $D(nk, 11, this), this.state = {
			initial: {},
			current: {}
		};
		let n = e.registry.plugins.get(MO), r = n?.register(BO);
		if (r) {
			let e = this.destroy.bind(this);
			this.destroy = () => {
				r(), e();
			};
		}
		this.registerEffect(aO(this, ik, ak).bind(this, n)), this.registerEffect(aO(this, ik, ok));
	}
};
nk = JD(tk), rk = /* @__PURE__ */ new WeakMap(), ik = /* @__PURE__ */ new WeakSet(), ak = function(e) {
	let { overlay: t } = this;
	if (!t || !e) return;
	let n = YT(t);
	if (n) return e.addRoot(n);
}, ok = function() {
	let { state: e, manager: t, options: n } = this, { dragOperation: r } = t, { position: i, source: a, status: o } = r;
	if (o.idle) {
		e.current = {}, e.initial = {};
		return;
	}
	if (!a) return;
	let { element: s, feedback: c } = a;
	if (!s || c === "none" || !o.initialized || o.initializing) return;
	let { initial: l } = e, u = this.overlay ?? s, d = tD(u), f = tD(s), p = !GO(s, u), m = new SD(s, {
		frameTransform: p ? f : null,
		ignoreTransforms: !p
	}), h = {
		x: f.scaleX / d.scaleX,
		y: f.scaleY / d.scaleY
	}, { width: g, height: _, top: v, left: y } = m;
	p && (g /= h.x, _ /= h.y);
	let b = new TD(u), { transition: x, translate: S, boxSizing: C, paddingBlockStart: w, paddingBlockEnd: T, paddingInlineStart: E, paddingInlineEnd: D, borderInlineStartWidth: O, borderInlineEndWidth: k, borderBlockStartWidth: A, borderBlockEndWidth: j } = JE(s), ee = c === "clone", te = C === "content-box", M = te ? parseInt(E) + parseInt(D) + parseInt(O) + parseInt(k) : 0, ne = te ? parseInt(w) + parseInt(T) + parseInt(A) + parseInt(j) : 0, N = c !== "move" && !this.overlay ? VO(a, ee ? "clone" : "hidden") : null, P = q(() => DD(t.dragOperation.activatorEvent));
	if (S !== "none") {
		let e = iD(S);
		e && !l.translate && (l.translate = e);
	}
	if (!l.transformOrigin) {
		let e = q(() => i.current);
		l.transformOrigin = {
			x: (e.x - y * d.scaleX - d.x) / (g * d.scaleX),
			y: (e.y - v * d.scaleY - d.y) / (_ * d.scaleY)
		};
	}
	let { transformOrigin: re } = l, ie = v * d.scaleY + d.y, ae = y * d.scaleX + d.x;
	if (!l.coordinates && (l.coordinates = {
		x: ae,
		y: ie
	}, h.x !== 1 || h.y !== 1)) {
		let { scaleX: e, scaleY: t } = f, { x: n, y: r } = re;
		l.coordinates.x += (g * e - g) * n, l.coordinates.y += (_ * t - _) * r;
	}
	l.dimensions ||= {
		width: g,
		height: _
	}, l.frameTransform ||= d;
	let oe = {
		x: l.coordinates.x - ae,
		y: l.coordinates.y - ie
	}, se = {
		width: (l.dimensions.width * l.frameTransform.scaleX - g * d.scaleX) * re.x,
		height: (l.dimensions.height * l.frameTransform.scaleY - _ * d.scaleY) * re.y
	}, ce = {
		x: oe.x / d.scaleX + se.width,
		y: oe.y / d.scaleY + se.height
	}, le = {
		left: y + ce.x,
		top: v + ce.y
	};
	u.setAttribute(IO, "true");
	let ue = q(() => r.transform), de = l.translate ?? {
		x: 0,
		y: 0
	}, fe = ue.x * d.scaleX + de.x, F = ue.y * d.scaleY + de.y, pe = qT();
	b.set({
		width: g - M,
		height: _ - ne,
		top: le.top + pe.y,
		left: le.left + pe.x,
		translate: `${fe}px ${F}px 0`,
		transition: x ? `${x}, translate 0ms linear` : "",
		scale: p ? `${h.x} ${h.y}` : "",
		"transform-origin": `${re.x * 100}% ${re.y * 100}%`
	}, FO), N && (s.insertAdjacentElement("afterend", N), n?.rootElement && (typeof n.rootElement == "function" ? n.rootElement(a) : n.rootElement).appendChild(s)), RE(u) && (u.hasAttribute("popover") || u.setAttribute("popover", "manual"), zE(u), u.addEventListener("beforetoggle", KO));
	let me, he, ge, _e = XO({
		placeholder: N,
		element: s,
		feedbackElement: u,
		frameTransform: d,
		transformOrigin: re,
		width: g,
		height: _,
		top: v,
		left: y,
		widthOffset: M,
		heightOffset: ne,
		delta: ce,
		styles: b,
		dragOperation: r,
		getElementMutationObserver: () => me,
		getSavedCellWidths: () => ge,
		setSavedCellWidths: (e) => {
			ge = e;
		}
	}), ve = new SD(u);
	q(() => r.shape = ve);
	let ye = PT(u), be = (e) => {
		this.manager.actions.stop({ event: e });
	}, xe = XT(ye);
	P && ye.addEventListener("resize", be), q(() => a.status) === "idle" && requestAnimationFrame(() => a.status = "dragging"), N && (_e.observe(N), me = JO(s, N, ee), he = YO(s, N, u));
	let Se = t.dragOperation.source?.id, Ce = () => {
		if (!P || Se == null) return;
		let e = t.registry.draggables.get(Se), n = e?.handle ?? e?.element;
		IT(n) && n.focus();
	}, we = () => {
		if (me?.disconnect(), he?.disconnect(), _e.disconnect(), ye.removeEventListener("resize", be), RE(u) && (u.removeEventListener("beforetoggle", KO), u.removeAttribute("popover")), u.removeAttribute(IO), b.reset(), ge && qO(s)) {
			let e = Array.from(s.cells);
			for (let [t, n] of e.entries()) n.style.width = ge[t] ?? "";
		}
		a.status = "idle";
		let t = e.current.translate != null;
		N && (t || N.parentElement !== u.parentElement) && u.isConnected && N.replaceWith(u), N?.remove();
	}, Te = n?.dropAnimation, Ee = this, De = Xx(() => {
		let { transform: t, status: n } = r;
		if ((t.x || t.y || e.current.translate) && n.dragging) {
			let n = l.translate ?? {
				x: 0,
				y: 0
			}, i = {
				x: t.x / d.scaleX + n.x,
				y: t.y / d.scaleY + n.y
			}, a = e.current.translate, o = q(() => r.modifiers), s = q(() => r.shape?.current), c = P && !xe ? "250ms cubic-bezier(0.25, 1, 0.5, 1)" : "0ms linear";
			if (b.set({
				transition: `${x}, translate ${c}`,
				translate: `${i.x}px ${i.y}px 0`
			}, FO), me?.takeRecords(), s && s !== ve && a && !o.length) {
				let e = KS.delta(i, a);
				r.shape = qS.from(s.boundingRectangle).translate(e.x * d.scaleX, e.y * d.scaleY);
			} else r.shape = new SD(u);
			e.current.translate = i;
		}
	}, function() {
		if (r.status.dropped) {
			this.dispose(), a.status = "dropping";
			let n = Ee.dropAnimation === void 0 ? Te : Ee.dropAnimation, r = e.current.translate, i = r != null;
			if (!r && s !== u && (r = {
				x: 0,
				y: 0
			}), !r || n === null) {
				we();
				return;
			}
			t.renderer.rendering.then(() => {
				$O({
					element: s,
					feedbackElement: u,
					placeholder: N,
					translate: r,
					moved: i,
					transition: x,
					alignment: a.alignment,
					styles: b,
					animation: n ?? void 0,
					getElementMutationObserver: () => me,
					cleanup: we,
					restoreFocus: Ce
				});
			});
		}
	});
	return () => {
		we(), De();
	};
}, eO(nk, 4, "overlay", ek, sk, rk), QD(nk, sk), sk.configure = AC(sk);
var ck = sk, lk = !0, uk = !1, dk, fk, pk = [J], mk = sD.Forward, hk, gk, _k;
fk = (dk = [J], sD.Reverse);
var vk = class {
	constructor() {
		rO(this, gk, $D(hk, 8, this, lk)), $D(hk, 11, this), rO(this, _k, $D(hk, 12, this, lk)), $D(hk, 15, this);
	}
	isLocked(e) {
		return e === sD.Idle ? !1 : e == null ? this[sD.Forward] === lk && this[sD.Reverse] === lk : this[e] === lk;
	}
	unlock(e) {
		e !== sD.Idle && (this[e] = uk);
	}
};
hk = JD(null), gk = /* @__PURE__ */ new WeakMap(), _k = /* @__PURE__ */ new WeakMap(), eO(hk, 4, mk, pk, vk, gk), eO(hk, 4, fk, dk, vk, _k), QD(hk, vk);
var yk = [sD.Forward, sD.Reverse], bk = class {
	constructor() {
		this.x = new vk(), this.y = new vk();
	}
	isLocked() {
		return this.x.isLocked() && this.y.isLocked();
	}
}, xk = class extends IC {
	constructor(e) {
		super(e);
		let t = cx(new bk()), n = null;
		this.signal = t, vx(() => {
			let { status: r } = e.dragOperation;
			if (!r.initialized) {
				n = null, t.value = new bk();
				return;
			}
			let { delta: i } = e.dragOperation.position;
			if (n) {
				let e = {
					x: Sk(i.x, n.x),
					y: Sk(i.y, n.y)
				}, r = t.peek();
				Xb(() => {
					for (let t of rC) for (let n of yk) e[t] === n && r[t].unlock(n);
					t.value = r;
				});
			}
			n = i;
		});
	}
	get current() {
		return this.signal.peek();
	}
};
function Sk(e, t) {
	return Math.sign(e - t);
}
var Ck, wk, Tk, Ek, Dk, Ok, kk = class extends (wk = LC, Ck = [J], wk) {
	constructor(e) {
		super(e), rO(this, Ek, $D(Tk, 8, this, !1)), $D(Tk, 11, this), rO(this, Dk), rO(this, Ok, () => {
			if (!$(this, Dk)) return;
			let { element: e, by: t } = $(this, Dk);
			t.y && (e.scrollTop += t.y), t.x && (e.scrollLeft += t.x);
		}), this.scroll = (e) => {
			if (this.disabled) return !1;
			let t = this.getScrollableElements();
			if (!t) return iO(this, Dk, void 0), !1;
			let { position: n } = this.manager.dragOperation, r = n?.current;
			if (r) {
				let { by: n } = e ?? {}, i = n ? {
					x: Ak(n.x),
					y: Ak(n.y)
				} : void 0, a = i ? void 0 : this.scrollIntentTracker.current;
				if (a?.isLocked()) return !1;
				for (let e of t) {
					let t = HE(e, n);
					if (t.x || t.y) {
						let { speed: t, direction: o } = uD(e, r, i);
						if (a) for (let e of rC) a[e].isLocked(o[e]) && (t[e] = 0, o[e] = 0);
						if (o.x || o.y) {
							let { x: r, y: i } = n ?? o, a = r * t.x, s = i * t.y;
							if (a || s) {
								let t = $(this, Dk)?.by;
								if (this.autoScrolling && t && (t.x && !a || t.y && !s)) continue;
								return iO(this, Dk, {
									element: e,
									by: {
										x: a,
										y: s
									}
								}), WE.schedule($(this, Ok)), !0;
							}
						}
					}
				}
			}
			return iO(this, Dk, void 0), !1;
		};
		let t = null, n = null, r = Kx(() => {
			let { position: n, source: r } = e.dragOperation;
			if (!n) return null;
			let i = eE(YT(r?.element), n.current);
			return i && (t = i), i ?? t;
		}), i = Kx(() => {
			let t = r.value, { documentElement: i } = RT(t);
			if (!t || t === i) {
				let { target: t } = e.dragOperation, r = t?.element;
				if (r) {
					let e = $E(r, { excludeElement: !1 });
					return n = e, e;
				}
			}
			if (t) {
				let e = $E(t, { excludeElement: !1 });
				return this.autoScrolling && n && e.size < n?.size ? n : (n = e, e);
			}
			return n = null, null;
		}, qx);
		this.getScrollableElements = () => i.value, this.scrollIntentTracker = new xk(e), this.destroy = e.monitor.addEventListener("dragmove", (t) => {
			!this.disabled && !t.defaultPrevented && DD(e.dragOperation.activatorEvent) && t.by && this.scroll({ by: t.by }) && t.preventDefault();
		});
	}
};
Tk = JD(wk), Ek = /* @__PURE__ */ new WeakMap(), Dk = /* @__PURE__ */ new WeakMap(), Ok = /* @__PURE__ */ new WeakMap(), eO(Tk, 4, "autoScrolling", Ck, kk, Ek), QD(Tk, kk);
function Ak(e) {
	return e > 0 ? sD.Forward : e < 0 ? sD.Reverse : sD.Idle;
}
var jk = new class {
	constructor(e) {
		this.scheduler = e, this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set(), this.flush = () => {
			let { tasks: e, resolvers: t } = this;
			this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set();
			for (let t of e) t();
			for (let e of t) e();
		};
	}
	schedule(e) {
		return this.tasks.add(e), this.pending || (this.pending = !0, this.scheduler(this.flush)), new Promise((e) => this.resolvers.add(e));
	}
}((e) => {
	typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), Mk = 10, Nk = class extends IC {
	constructor(e, t) {
		super(e);
		let n = e.registry.plugins.get(kk);
		if (!n) throw Error("AutoScroller plugin depends on Scroller plugin");
		this.destroy = vx(() => {
			if (this.disabled) return;
			let { position: t, status: r } = e.dragOperation;
			if (r.dragging) {
				if (n.scroll()) {
					n.autoScrolling = !0;
					let e = setInterval(() => jk.schedule(n.scroll), Mk);
					return () => {
						clearInterval(e);
					};
				}
				n.autoScrolling = !1;
			}
		});
	}
}, Pk = {
	capture: !0,
	passive: !0
}, Fk, Ik = class extends LC {
	constructor(e) {
		super(e), rO(this, Fk), this.handleScroll = () => {
			$(this, Fk) ?? iO(this, Fk, setTimeout(() => {
				this.manager.collisionObserver.forceUpdate(!1), iO(this, Fk, void 0);
			}, 50));
		};
		let { dragOperation: t } = this.manager;
		this.destroy = vx(() => {
			if (t.status.dragging) {
				let e = t.source?.element?.ownerDocument ?? document;
				return e.addEventListener("scroll", this.handleScroll, Pk), () => {
					e.removeEventListener("scroll", this.handleScroll, Pk);
				};
			}
		});
	}
};
Fk = /* @__PURE__ */ new WeakMap();
var Lk = class extends IC {
	constructor(e, t) {
		super(e, t), this.manager = e, this.destroy = vx(() => {
			let { dragOperation: e } = this.manager, { nonce: t } = this.options ?? {};
			if (e.status.initialized) {
				let e = document.createElement("style");
				return t && e.setAttribute("nonce", t), e.textContent = "* { user-select: none !important; -webkit-user-select: none !important; }", document.head.appendChild(e), Rk(), document.addEventListener("selectionchange", Rk, { capture: !0 }), () => {
					document.removeEventListener("selectionchange", Rk, { capture: !0 }), e.remove();
				};
			}
		});
	}
};
function Rk() {
	var e;
	(e = document.getSelection()) == null || e.removeAllRanges();
}
var zk = Object.freeze({
	offset: 10,
	keyboardCodes: {
		start: ["Space", "Enter"],
		cancel: ["Escape"],
		end: [
			"Space",
			"Enter",
			"Tab"
		],
		up: ["ArrowUp"],
		down: ["ArrowDown"],
		left: ["ArrowLeft"],
		right: ["ArrowRight"]
	},
	preventActivation(e, t) {
		let n = t.handle ?? t.element;
		return e.target !== n;
	}
}), Bk, Vk = class extends Gw {
	constructor(e, t) {
		super(e), this.manager = e, this.options = t, rO(this, Bk, []), this.listeners = new iE(), this.handleSourceKeyDown = (e, t, n) => {
			if (this.disabled || e.defaultPrevented || !ED(e.target) || t.disabled) return;
			let { keyboardCodes: r = zk.keyboardCodes, preventActivation: i = zk.preventActivation } = n ?? {};
			r.start.includes(e.code) && this.manager.dragOperation.status.idle && (i?.(e, t) || this.handleStart(e, t, n));
		};
	}
	bind(e, t = this.options) {
		return vx(() => {
			let n = e.handle ?? e.element, r = (n) => {
				DD(n) && this.handleSourceKeyDown(n, e, t);
			};
			if (n) return n.addEventListener("keydown", r), () => {
				n.removeEventListener("keydown", r);
			};
		});
	}
	handleStart(e, t, n) {
		let { element: r } = t;
		if (!r) throw Error("Source draggable does not have an associated element");
		e.preventDefault(), e.stopImmediatePropagation(), fD(r);
		let { center: i } = new SD(r);
		if (this.manager.actions.start({
			event: e,
			coordinates: {
				x: i.x,
				y: i.y
			},
			source: t
		}).signal.aborted) return this.cleanup();
		this.sideEffects();
		let a = RT(r), o = [this.listeners.bind(a, [{
			type: "keydown",
			listener: (e) => this.handleKeyDown(e, t, n),
			options: { capture: !0 }
		}])];
		$(this, Bk).push(...o);
	}
	handleKeyDown(e, t, n) {
		let { keyboardCodes: r = zk.keyboardCodes } = n ?? {};
		if (Uk(e, [...r.end, ...r.cancel])) {
			e.preventDefault();
			let t = Uk(e, r.cancel);
			this.handleEnd(e, t);
		} else Uk(e, r.up) ? this.handleMove("up", e) : Uk(e, r.down) && this.handleMove("down", e), Uk(e, r.left) ? this.handleMove("left", e) : Uk(e, r.right) && this.handleMove("right", e);
	}
	handleEnd(e, t) {
		this.manager.actions.stop({
			event: e,
			canceled: t
		}), this.cleanup();
	}
	handleMove(e, t) {
		let { shape: n } = this.manager.dragOperation, r = t.shiftKey ? 5 : 1, i = {
			x: 0,
			y: 0
		}, a = this.options?.offset ?? zk.offset;
		if (typeof a == "number" && (a = {
			x: a,
			y: a
		}), n) {
			switch (e) {
				case "up":
					i = {
						x: 0,
						y: -a.y * r
					};
					break;
				case "down":
					i = {
						x: 0,
						y: a.y * r
					};
					break;
				case "left":
					i = {
						x: -a.x * r,
						y: 0
					};
					break;
				case "right": i = {
					x: a.x * r,
					y: 0
				};
			}
			(i.x || i.y) && (t.preventDefault(), this.manager.actions.move({
				event: t,
				by: i
			}));
		}
	}
	sideEffects() {
		let e = this.manager.registry.plugins.get(Nk);
		e?.disabled === !1 && (e.disable(), $(this, Bk).push(() => {
			e.enable();
		}));
	}
	cleanup() {
		$(this, Bk).forEach((e) => e()), iO(this, Bk, []);
	}
	destroy() {
		this.cleanup(), this.listeners.clear();
	}
};
Bk = /* @__PURE__ */ new WeakMap(), Vk.configure = AC(Vk), Vk.defaults = zk;
var Hk = Vk;
function Uk(e, t) {
	return t.includes(e.code);
}
var Wk, Gk = class extends Jw {
	constructor() {
		super(...arguments), rO(this, Wk);
	}
	onEvent(e) {
		switch (e.type) {
			case "pointerdown":
				iO(this, Wk, UT(e));
				break;
			case "pointermove":
				if (!$(this, Wk)) return;
				let { x: t, y: n } = UT(e), r = {
					x: t - $(this, Wk).x,
					y: n - $(this, Wk).y
				}, { tolerance: i } = this.options;
				if (i && tC(r, i)) {
					this.abort();
					return;
				}
				tC(r, this.options.value) && this.activate(e);
				break;
			case "pointerup": this.abort();
		}
	}
	abort() {
		iO(this, Wk, void 0);
	}
};
Wk = /* @__PURE__ */ new WeakMap();
var Kk, qk, Jk = class extends Jw {
	constructor() {
		super(...arguments), rO(this, Kk), rO(this, qk);
	}
	onEvent(e) {
		switch (e.type) {
			case "pointerdown":
				iO(this, qk, UT(e)), iO(this, Kk, setTimeout(() => this.activate(e), this.options.value));
				break;
			case "pointermove":
				if (!$(this, qk)) return;
				let { x: t, y: n } = UT(e);
				tC({
					x: t - $(this, qk).x,
					y: n - $(this, qk).y
				}, this.options.tolerance) && this.abort();
				break;
			case "pointerup": this.abort();
		}
	}
	abort() {
		$(this, Kk) && (clearTimeout($(this, Kk)), iO(this, qk, void 0), iO(this, Kk, void 0));
	}
};
Kk = /* @__PURE__ */ new WeakMap(), qk = /* @__PURE__ */ new WeakMap();
var Yk = class {};
Yk.Delay = Jk, Yk.Distance = Gk;
var Xk = Object.freeze({
	activationConstraints(e, t) {
		let { pointerType: n, target: r } = e;
		if (n !== "mouse" || !ED(r) || t.handle !== r && !t.handle?.contains(r)) return n === "touch" ? [new Yk.Delay({
			value: 250,
			tolerance: 5
		})] : kD(r) && !e.defaultPrevented ? [new Yk.Delay({
			value: 200,
			tolerance: 0
		})] : [new Yk.Delay({
			value: 200,
			tolerance: 10
		}), new Yk.Distance({ value: 5 })];
	},
	preventActivation(e, t) {
		let { target: n } = e;
		return n === t.element || n === t.handle || !ED(n) || t.handle?.contains(n) ? !1 : rE(n);
	}
}), Zk, Qk = class extends Gw {
	constructor(e, t) {
		super(e), this.manager = e, this.options = t, rO(this, Zk, /* @__PURE__ */ new Set()), this.listeners = new iE(), this.latest = {
			event: void 0,
			coordinates: void 0
		}, this.handleMove = () => {
			let { event: e, coordinates: t } = this.latest;
			e && t && this.manager.actions.move({
				event: e,
				to: t
			});
		}, this.handleCancel = this.handleCancel.bind(this), this.handlePointerUp = this.handlePointerUp.bind(this), this.handleKeyDown = this.handleKeyDown.bind(this);
	}
	activationConstraints(e, t, n = this.options) {
		let { activationConstraints: r = Xk.activationConstraints } = n ?? {};
		return typeof r == "function" ? r(e, t) : r;
	}
	bind(e, t = this.options) {
		return vx(() => {
			let n = new AbortController(), { signal: r } = n, i = (n) => {
				OD(n) && this.handlePointerDown(n, e, t);
			}, a = [e.handle ?? e.element];
			t?.activatorElements && (a = Array.isArray(t.activatorElements) ? t.activatorElements : t.activatorElements(e));
			for (let e of a) e && (iA(e.ownerDocument.defaultView), e.addEventListener("pointerdown", i, { signal: r }));
			return () => n.abort();
		});
	}
	handlePointerDown(e, t, n) {
		if (this.disabled || !e.isPrimary || e.button !== 0 || !ED(e.target) || t.disabled || eA(e) || !this.manager.dragOperation.status.idle) return;
		let { preventActivation: r = Xk.preventActivation } = n ?? {};
		if (r?.(e, t)) return;
		let { target: i } = e, a = IT(i) && i.draggable && i.getAttribute("draggable") === "true", o = tD(t.element), { x: s, y: c } = UT(e);
		this.initialCoordinates = {
			x: s * o.scaleX + o.x,
			y: c * o.scaleY + o.y
		};
		let l = this.activationConstraints(e, t, n);
		e.sensor = this;
		let u = new Kw(l, (e) => this.handleStart(t, e));
		u.signal.onabort = () => this.handleCancel(e), u.onEvent(e), this.controller = u;
		let d = GT(), f = this.listeners.bind(d, [
			{
				type: "pointermove",
				listener: (e) => this.handlePointerMove(e, t)
			},
			{
				type: "pointerup",
				listener: this.handlePointerUp,
				options: { capture: !0 }
			},
			{
				type: "pointercancel",
				listener: this.handleCancel
			},
			{
				type: "dragstart",
				listener: a ? this.handleCancel : tA,
				options: { capture: !0 }
			}
		]);
		$(this, Zk).add(() => {
			f(), this.initialCoordinates = void 0;
		});
	}
	handlePointerMove(e, t) {
		var n;
		if (this.controller?.activated === !1) (n = this.controller) == null || n.onEvent(e);
		else if (this.manager.dragOperation.status.dragging) {
			let n = UT(e), r = tD(t.element);
			n.x = n.x * r.scaleX + r.x, n.y = n.y * r.scaleY + r.y, e.preventDefault(), e.stopPropagation(), this.latest.event = e, this.latest.coordinates = n, WE.schedule(this.handleMove);
		}
	}
	handlePointerUp(e) {
		let { status: t } = this.manager.dragOperation;
		if (!t.idle) {
			e.preventDefault(), e.stopPropagation();
			let n = !t.initialized;
			this.manager.actions.stop({
				event: e,
				canceled: n
			});
		}
		this.cleanup();
	}
	handleKeyDown(e) {
		e.key === "Escape" && (e.preventDefault(), this.handleCancel(e));
	}
	handleStart(e, t) {
		let { manager: n, initialCoordinates: r } = this;
		if (!r || !n.dragOperation.status.idle || t.defaultPrevented) return;
		if (n.actions.start({
			coordinates: r,
			event: t,
			source: e
		}).signal.aborted) return this.cleanup();
		t.preventDefault();
		let i = RT(t.target).body;
		i.setPointerCapture(t.pointerId);
		let a = ED(t.target) ? [t.target, i] : i, o = this.listeners.bind(a, [
			{
				type: "touchmove",
				listener: tA,
				options: { passive: !1 }
			},
			{
				type: "click",
				listener: tA
			},
			{
				type: "contextmenu",
				listener: tA
			},
			{
				type: "keydown",
				listener: this.handleKeyDown
			}
		]);
		$(this, Zk).add(o);
	}
	handleCancel(e) {
		let { dragOperation: t } = this.manager;
		t.status.initialized && this.manager.actions.stop({
			event: e,
			canceled: !0
		}), this.cleanup();
	}
	cleanup() {
		this.latest = {
			event: void 0,
			coordinates: void 0
		}, $(this, Zk).forEach((e) => e()), $(this, Zk).clear();
	}
	destroy() {
		this.cleanup(), this.listeners.clear();
	}
};
Zk = /* @__PURE__ */ new WeakMap(), Qk.configure = AC(Qk), Qk.defaults = Xk;
var $k = Qk;
function eA(e) {
	return "sensor" in e;
}
function tA(e) {
	e.preventDefault();
}
function nA() {}
var rA = /* @__PURE__ */ new WeakSet();
function iA(e) {
	e && !rA.has(e) && (e.addEventListener("touchmove", nA, {
		capture: !1,
		passive: !1
	}), rA.add(e));
}
var aA = {
	modifiers: [],
	plugins: [
		hO,
		Nk,
		_O,
		ck,
		Lk
	],
	sensors: [$k, Hk]
}, oA = class extends yT {
	constructor(e = {}) {
		let t = vT(e.plugins, aA.plugins), n = vT(e.sensors, aA.sensors), r = vT(e.modifiers, aA.modifiers);
		super(GD(WD({}, e), {
			plugins: [
				Ik,
				kk,
				MO,
				...t
			],
			sensors: n,
			modifiers: r
		}));
	}
}, sA, cA, lA, uA, dA, fA, pA, mA, hA = class extends (uA = Aw, lA = [J], cA = [J], sA = [J], uA) {
	constructor(e, t) {
		var n = e, { element: r, effects: i = () => [], handle: a, feedback: o = "default" } = n, s = qD(n, [
			"element",
			"effects",
			"handle",
			"feedback"
		]);
		super(WD({ effects: () => [...i(), () => {
			let { manager: e } = this;
			if (!e) return;
			let t = (this.sensors?.map(jC) ?? [...e.sensors]).map((t) => {
				let n = t instanceof Gw ? t : e.registry.register(t.plugin), r = t instanceof Gw ? void 0 : t.options;
				return n.bind(this, r);
			});
			return function() {
				t.forEach((e) => e());
			};
		}] }, s), t), rO(this, fA, $D(dA, 8, this)), $D(dA, 11, this), rO(this, pA, $D(dA, 12, this)), $D(dA, 15, this), rO(this, mA, $D(dA, 16, this)), $D(dA, 19, this), this.element = r, this.handle = a, this.feedback = o;
	}
};
dA = JD(uA), fA = /* @__PURE__ */ new WeakMap(), pA = /* @__PURE__ */ new WeakMap(), mA = /* @__PURE__ */ new WeakMap(), eO(dA, 4, "handle", lA, hA, fA), eO(dA, 4, "element", cA, hA, pA), eO(dA, 4, "feedback", sA, hA, mA), QD(dA, hA);
var gA, _A, vA, yA, bA, xA, SA, CA, wA, TA, EA = class extends (vA = Ww, _A = [J], gA = [J], vA) {
	constructor(e, t) {
		var n = e, { element: r, effects: i = () => [] } = n, a = qD(n, ["element", "effects"]);
		let { collisionDetector: o = ST } = a, s = (e) => {
			let { manager: t, element: n } = this;
			if (!n || e === null) {
				this.shape = void 0;
				return;
			}
			if (!t) return;
			let r = new SD(n), i = q(() => this.shape);
			return r && i?.equals(r) ? i : (this.shape = r, r);
		}, c = cx(!1);
		super(GD(WD({}, a), {
			collisionDetector: o,
			effects: () => [
				...i(),
				() => {
					let { element: e, manager: t } = this;
					if (!t) return;
					let { dragOperation: n } = t, { source: r } = n;
					c.value = !!(r && n.status.initialized && e && !this.disabled && this.accepts(r));
				},
				() => {
					let { element: e } = this;
					if (c.value && e) {
						let t = new LE(e, s);
						return () => {
							t.disconnect(), this.shape = void 0;
						};
					}
				},
				() => {
					if (this.manager?.dragOperation.status.initialized) return () => {
						this.shape = void 0;
					};
				}
			]
		}), t), rO(this, wA), rO(this, bA, $D(yA, 8, this)), $D(yA, 11, this), rO(this, TA, $D(yA, 12, this)), $D(yA, 15, this), this.element = r, this.refreshShape = () => s();
	}
	set element(e) {
		iO(this, wA, e, CA);
	}
	get element() {
		return this.proxy ?? $(this, wA, SA);
	}
};
yA = JD(vA), bA = /* @__PURE__ */ new WeakMap(), wA = /* @__PURE__ */ new WeakSet(), TA = /* @__PURE__ */ new WeakMap(), xA = eO(yA, 20, "#element", _A, wA, bA), SA = xA.get, CA = xA.set, eO(yA, 4, "proxy", gA, EA, TA), QD(yA, EA);
// node_modules/.pnpm/@dnd-kit+dom@0.3.2/node_modules/@dnd-kit/dom/sortable.js
var DA = Object.create, OA = Object.defineProperty, kA = Object.defineProperties, AA = Object.getOwnPropertyDescriptor, jA = Object.getOwnPropertyDescriptors, MA = Object.getOwnPropertySymbols, NA = Object.prototype.hasOwnProperty, PA = Object.prototype.propertyIsEnumerable, FA = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), IA = (e) => {
	throw TypeError(e);
}, LA = (e, t, n) => t in e ? OA(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, RA = (e, t) => {
	for (var n in t ||= {}) NA.call(t, n) && LA(e, n, t[n]);
	if (MA) for (var n of MA(t)) PA.call(t, n) && LA(e, n, t[n]);
	return e;
}, zA = (e, t) => kA(e, jA(t)), BA = (e, t) => {
	var n = {};
	for (var r in e) NA.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && MA) for (var r of MA(e)) t.indexOf(r) < 0 && PA.call(e, r) && (n[r] = e[r]);
	return n;
}, VA = (e) => [
	,
	,
	,
	DA(null)
], HA = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], UA = (e) => e !== void 0 && typeof e != "function" ? IA("Function expected") : e, WA = (e, t, n, r, i) => ({
	kind: HA[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? IA("Already initialized") : i.push(UA(e || null))
}), GA = (e, t) => LA(t, FA("metadata"), e[3]), KA = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) t & 1 ? a[i].call(n) : r = a[i].call(n, r);
	return r;
}, qA = (e, t, n, r, i, a) => {
	for (var o, s, c, l, u, d = t & 7, f = !1, p = !1, m = e.length + 1, h = HA[d + 5], g = e[m - 1] = [], _ = e[m] || (e[m] = []), v = (i = i.prototype, AA({
		get [n]() {
			return YA(this, a);
		},
		set [n](e) {
			return ZA(this, a, e);
		}
	}, n)), y = r.length - 1; y >= 0; y--) l = WA(d, n, c = {}, e[3], _), l.static = f, l.private = p, u = l.access = { has: (e) => n in e }, u.get = (e) => e[n], u.set = (e, t) => e[n] = t, s = (0, r[y])({
		get: v.get,
		set: v.set
	}, l), c._ = 1, s === void 0 ? UA(s) && (v[h] = s) : typeof s != "object" || !s ? IA("Object expected") : (UA(o = s.get) && (v.get = o), UA(o = s.set) && (v.set = o), UA(o = s.init) && g.unshift(o));
	return v && OA(i, n, v), i;
}, JA = (e, t, n) => t.has(e) || IA("Cannot " + n), YA = (e, t, n) => (JA(e, t, "read from private field"), t.get(e)), XA = (e, t, n) => t.has(e) ? IA("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), ZA = (e, t, n, r) => (JA(e, t, "write to private field"), t.set(e, n), n);
function QA(e) {
	return e instanceof Nj || e instanceof Mj;
}
var $A = 10, ej = class extends IC {
	constructor(e) {
		super(e);
		let t = vx(() => {
			let { dragOperation: t } = e;
			if (DD(t.activatorEvent) && QA(t.source) && t.status.initialized) {
				let t = e.registry.plugins.get(kk);
				if (t) return t.disable(), () => t.enable();
			}
		}), n = e.monitor.addEventListener("dragmove", (e, t) => {
			queueMicrotask(() => {
				if (this.disabled || e.defaultPrevented || !e.nativeEvent) return;
				let { dragOperation: n } = t;
				if (!DD(e.nativeEvent) || !QA(n.source) || !n.shape) return;
				let { actions: r, collisionObserver: i, registry: a } = t, { by: o } = e;
				if (!o) return;
				let s = tj(o), { source: c, target: l } = n, { center: u } = n.shape.current, d = [], f = [];
				Xb(() => {
					for (let e of a.droppables) {
						let { id: t } = e;
						if (!e.accepts(c) || t === l?.id && QA(e) || !e.element) continue;
						let n = e.shape, r = new SD(e.element, { getBoundingClientRect: (e) => HT(e, void 0, .2) });
						r.height && r.width && (s == "down" && u.y + $A < r.center.y || s == "up" && u.y - $A > r.center.y || s == "left" && u.x - $A > r.center.x || s == "right" && u.x + $A < r.center.x) && (d.push(e), e.shape = r, f.push(() => e.shape = n));
					}
				}), e.preventDefault(), i.disable();
				let p = i.computeCollisions(d, CT);
				Xb(() => f.forEach((e) => e()));
				let [m] = p;
				if (!m) return;
				let { id: h } = m, { index: g, group: _ } = c.sortable;
				r.setDropTarget(h).then(() => {
					let { source: e, target: t, shape: a } = n;
					if (!e || !QA(e) || !a) return;
					let { index: o, group: s, target: c } = e.sortable, l = g !== o || _ !== s, u = l ? c : t?.element;
					if (!u) return;
					fD(u);
					let d = new SD(u);
					if (!d) return;
					let f = qS.delta(d, qS.from(a.current.boundingRectangle), e.alignment);
					r.move({ by: f }), l ? r.setDropTarget(e.id).then(() => i.enable()) : i.enable();
				});
			});
		});
		this.destroy = () => {
			n(), t();
		};
	}
};
function tj(e) {
	let { x: t, y: n } = e;
	if (t > 0) return "right";
	if (t < 0) return "left";
	if (n > 0) return "down";
	if (n < 0) return "up";
}
var nj = Object.defineProperty, rj = Object.defineProperties, ij = Object.getOwnPropertyDescriptors, aj = Object.getOwnPropertySymbols, oj = Object.prototype.hasOwnProperty, sj = Object.prototype.propertyIsEnumerable, cj = (e, t, n) => t in e ? nj(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, lj = (e, t) => {
	for (var n in t ||= {}) oj.call(t, n) && cj(e, n, t[n]);
	if (aj) for (var n of aj(t)) sj.call(t, n) && cj(e, n, t[n]);
	return e;
}, uj = (e, t) => rj(e, ij(t));
function dj(e, t, n) {
	if (t === n) return e;
	let r = e.slice();
	return r.splice(n, 0, r.splice(t, 1)[0]), r;
}
function fj(e) {
	return "initialIndex" in e && typeof e.initialIndex == "number" && "index" in e && typeof e.index == "number";
}
function pj(e, t, n) {
	let { source: r, target: i, canceled: a } = t.operation;
	if (!r || !i || a) return "preventDefault" in t && t.preventDefault(), e;
	let o = (e, t) => e === t || typeof e == "object" && "id" in e && e.id === t;
	if (Array.isArray(e)) {
		let s = e.findIndex((e) => o(e, r.id)), c = e.findIndex((e) => o(e, i.id));
		if (s === -1 || c === -1) {
			if (fj(r)) {
				let i = r.initialIndex, a = r.index;
				return i === a || i < 0 || i >= e.length ? ("preventDefault" in t && t.preventDefault(), e) : n(e, i, a);
			}
			return e;
		}
		if (!a && "index" in r && typeof r.index == "number") {
			let t = r.index;
			if (t !== s) return n(e, s, t);
		}
		return n(e, s, c);
	}
	let s = Object.entries(e), c = -1, l, u = -1, d;
	for (let [e, t] of s) if (c === -1 && (c = t.findIndex((e) => o(e, r.id)), c !== -1 && (l = e)), u === -1 && (u = t.findIndex((e) => o(e, i.id)), u !== -1 && (d = e)), c !== -1 && u !== -1) break;
	if (c === -1 && fj(r)) {
		let i = r.initialGroup, a = r.initialIndex, o = r.group, s = r.index;
		if (i == null || o == null || !(i in e) || !(o in e) || i === o && a === s) return "preventDefault" in t && t.preventDefault(), e;
		if (i === o) return uj(lj({}, e), { [i]: n(e[i], a, s) });
		let c = e[i][a];
		return uj(lj({}, e), {
			[i]: [...e[i].slice(0, a), ...e[i].slice(a + 1)],
			[o]: [
				...e[o].slice(0, s),
				c,
				...e[o].slice(s)
			]
		});
	}
	if (!r.manager) return e;
	let { dragOperation: f } = r.manager, p = f.shape?.current.center ?? f.position.current;
	if (d == null && i.id in e) {
		let t = i.shape && p.y > i.shape.center.y ? e[i.id].length : 0;
		d = i.id, u = t;
	}
	if (l == null || d == null || l === d && c === u) {
		if (l != null && l === d && c === u && fj(r)) {
			let t = r.group != null && r.group !== l, i = r.index !== c;
			if (t || i) {
				let t = r.group ?? l;
				if (t in e) {
					if (l === t) return uj(lj({}, e), { [l]: n(e[l], c, r.index) });
					let i = e[l][c];
					return uj(lj({}, e), {
						[l]: [...e[l].slice(0, c), ...e[l].slice(c + 1)],
						[t]: [
							...e[t].slice(0, r.index),
							i,
							...e[t].slice(r.index)
						]
					});
				}
			}
		}
		return "preventDefault" in t && t.preventDefault(), e;
	}
	if (l === d) return uj(lj({}, e), { [l]: n(e[l], c, u) });
	let m = i.shape && Math.round(p.y) > Math.round(i.shape.center.y) ? 1 : 0, h = e[l][c];
	return uj(lj({}, e), {
		[l]: [...e[l].slice(0, c), ...e[l].slice(c + 1)],
		[d]: [
			...e[d].slice(0, u + m),
			h,
			...e[d].slice(u + m)
		]
	});
}
function mj(e, t) {
	return pj(e, t, dj);
}
var hj = "__default__", gj = class extends IC {
	constructor(e) {
		super(e);
		let t = () => {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.registry.droppables) if (n instanceof Nj) {
				let { sortable: e } = n, { group: r } = e, i = t.get(r);
				i || (i = /* @__PURE__ */ new Set(), t.set(r, i)), i.add(e);
			}
			for (let [e, n] of t) t.set(e, new Set(yj(n)));
			return t;
		}, n = [e.monitor.addEventListener("dragover", (e, n) => {
			if (this.disabled) return;
			let { dragOperation: r } = n, { source: i, target: a } = r;
			if (!QA(i) || !QA(a) || i.sortable === a.sortable) return;
			let o = t(), s = i.sortable.group === a.sortable.group, c = o.get(i.sortable.group), l = s ? c : o.get(a.sortable.group);
			c && l && queueMicrotask(() => {
				e.defaultPrevented || n.renderer.rendering.then(() => {
					let r = t();
					for (let [e, t] of o.entries()) {
						let n = Array.from(t).entries();
						for (let [t, i] of n) if (i.index !== t || i.group !== e || !r.get(e)?.has(i)) return;
					}
					let u = i.sortable.element, d = a.sortable.element;
					if (!d || !u || !s && a.id === i.sortable.group) return;
					let f = yj(c), p = s ? f : yj(l), m = i.sortable.group ?? hj, h = a.sortable.group ?? hj, g = {
						[m]: f,
						[h]: p
					}, _ = mj(g, e);
					if (g === _) return;
					let v = _[h].indexOf(i.sortable), y = _[h].indexOf(a.sortable);
					n.collisionObserver.disable(), _j(u, v, d, y), Xb(() => {
						for (let [e, t] of _[m].entries()) t.index = e;
						if (!s) for (let [e, t] of _[h].entries()) t.group = a.sortable.group, t.index = e;
					}), n.actions.setDropTarget(i.id).then(() => n.collisionObserver.enable());
				});
			});
		}), e.monitor.addEventListener("dragend", (e, n) => {
			if (!e.canceled) return;
			let { dragOperation: r } = n, { source: i } = r;
			QA(i) && (i.sortable.initialIndex !== i.sortable.index || i.sortable.initialGroup !== i.sortable.group) && queueMicrotask(() => {
				let e = t(), r = e.get(i.sortable.initialGroup);
				r && n.renderer.rendering.then(() => {
					for (let [t, n] of e.entries()) {
						let e = Array.from(n).entries();
						for (let [n, r] of e) if (r.index !== n || r.group !== t) return;
					}
					let t = yj(r), n = i.sortable.element, a = t[i.sortable.initialIndex], o = a?.element;
					a && o && n && (_j(n, a.index, o, i.index), Xb(() => {
						for (let [t, n] of e.entries()) {
							let e = Array.from(n).values();
							for (let t of e) t.index = t.initialIndex, t.group = t.initialGroup;
						}
					}));
				});
			});
		})];
		this.destroy = () => {
			for (let e of n) e();
		};
	}
};
function _j(e, t, n, r) {
	let i = r < t ? "afterend" : "beforebegin";
	n.insertAdjacentElement(i, e);
}
function vj(e, t) {
	return e.index - t.index;
}
function yj(e) {
	return Array.from(e).sort(vj);
}
var bj = [ej, gj], xj = {
	duration: 250,
	easing: "cubic-bezier(0.25, 1, 0.5, 1)",
	idle: !1
}, Sj = new bS(), Cj, wj = [J], Tj, Ej, Dj, Oj, kj, Aj;
Cj = [J];
var jj = class {
	constructor(e, t) {
		XA(this, Ej, KA(Tj, 8, this)), KA(Tj, 11, this), XA(this, Dj), XA(this, Oj), XA(this, kj, KA(Tj, 12, this)), KA(Tj, 15, this), XA(this, Aj), this.register = () => (Xb(() => {
			var e, t;
			(e = this.manager) == null || e.registry.register(this.droppable), (t = this.manager) == null || t.registry.register(this.draggable);
		}), () => this.unregister()), this.unregister = () => {
			Xb(() => {
				var e, t;
				(e = this.manager) == null || e.registry.unregister(this.droppable), (t = this.manager) == null || t.registry.unregister(this.draggable);
			});
		}, this.destroy = () => {
			Xb(() => {
				this.droppable.destroy(), this.draggable.destroy();
			});
		};
		var n = e, { effects: r = () => [], group: i, index: a, sensors: o, type: s, transition: c = xj, plugins: l = bj } = n, u = BA(n, [
			"effects",
			"group",
			"index",
			"sensors",
			"type",
			"transition",
			"plugins"
		]);
		this.droppable = new Nj(u, t, this), this.draggable = new Mj(zA(RA({}, u), {
			effects: () => [
				() => {
					let e = this.manager?.dragOperation.status;
					e?.initializing && this.id === this.manager?.dragOperation.source?.id && Sj.clear(this.manager), e?.dragging && Sj.set(this.manager, this.id, q(() => ({
						initialIndex: this.index,
						initialGroup: this.group
					})));
				},
				() => {
					let { index: e, group: t, manager: n } = this, r = YA(this, Oj), i = YA(this, Dj);
					(e !== r || t !== i) && (ZA(this, Oj, e), ZA(this, Dj, t), this.animate());
				},
				() => {
					let { target: e } = this, { feedback: t, isDragSource: n } = this.draggable;
					t == "move" && n && (this.droppable.disabled = !e);
				},
				() => {
					let { manager: e } = this;
					for (let t of l) e?.registry.register(t);
				},
				...r()
			],
			type: s,
			sensors: o
		}), t, this), ZA(this, Aj, u.element), this.manager = t, this.index = a, ZA(this, Oj, a), this.group = i, ZA(this, Dj, i), this.type = s, this.transition = c;
	}
	get initialIndex() {
		return Sj.get(this.manager, this.id)?.initialIndex ?? this.index;
	}
	get initialGroup() {
		return Sj.get(this.manager, this.id)?.initialGroup ?? this.group;
	}
	animate() {
		q(() => {
			let { manager: e, transition: t } = this, { shape: n } = this.droppable;
			if (!e) return;
			let { idle: r } = e.dragOperation.status;
			n && t && (!r || t.idle) && e.renderer.rendering.then(() => {
				let { element: r } = this;
				if (!r) return;
				let i = this.refreshShape();
				if (!i) return;
				let a = {
					x: n.boundingRectangle.left - i.boundingRectangle.left,
					y: n.boundingRectangle.top - i.boundingRectangle.top
				}, { translate: o } = JE(r), s = gD(r, o, !1), c = gD(r, o);
				if (a.x || a.y) {
					let n = XT(PT(r)) ? zA(RA({}, t), { duration: 0 }) : t;
					hD({
						element: r,
						keyframes: { translate: [`${s.x + a.x}px ${s.y + a.y}px ${s.z}`, `${c.x}px ${c.y}px ${c.z}`] },
						options: n
					}).then(() => {
						e.dragOperation.status.dragging || (this.droppable.shape = void 0);
					});
				}
			});
		});
	}
	get manager() {
		return this.draggable.manager;
	}
	set manager(e) {
		Xb(() => {
			this.draggable.manager = e, this.droppable.manager = e;
		});
	}
	set element(e) {
		Xb(() => {
			let t = YA(this, Aj), n = this.droppable.element, r = this.draggable.element;
			n && n !== t || (this.droppable.element = e), r && r !== t || (this.draggable.element = e), ZA(this, Aj, e);
		});
	}
	get element() {
		let e = YA(this, Aj);
		if (e) return nE.get(e) ?? e ?? this.droppable.element;
	}
	set target(e) {
		this.droppable.element = e;
	}
	get target() {
		return this.droppable.element;
	}
	set source(e) {
		this.draggable.element = e;
	}
	get source() {
		return this.draggable.element;
	}
	get disabled() {
		return this.draggable.disabled && this.droppable.disabled;
	}
	set feedback(e) {
		this.draggable.feedback = e;
	}
	set disabled(e) {
		Xb(() => {
			this.droppable.disabled = e, this.draggable.disabled = e;
		});
	}
	set data(e) {
		Xb(() => {
			this.droppable.data = e, this.draggable.data = e;
		});
	}
	set handle(e) {
		this.draggable.handle = e;
	}
	set id(e) {
		Xb(() => {
			this.droppable.id = e, this.draggable.id = e;
		});
	}
	get id() {
		return this.droppable.id;
	}
	set sensors(e) {
		this.draggable.sensors = e;
	}
	set modifiers(e) {
		this.draggable.modifiers = e;
	}
	set collisionPriority(e) {
		this.droppable.collisionPriority = e;
	}
	set collisionDetector(e) {
		this.droppable.collisionDetector = e ?? ST;
	}
	set alignment(e) {
		this.draggable.alignment = e;
	}
	get alignment() {
		return this.draggable.alignment;
	}
	set type(e) {
		Xb(() => {
			this.droppable.type = e, this.draggable.type = e;
		});
	}
	get type() {
		return this.draggable.type;
	}
	set accept(e) {
		this.droppable.accept = e;
	}
	get accept() {
		return this.droppable.accept;
	}
	get isDropTarget() {
		return this.droppable.isDropTarget;
	}
	get isDragSource() {
		return this.draggable.isDragSource;
	}
	get isDragging() {
		return this.draggable.isDragging;
	}
	get isDropping() {
		return this.draggable.isDropping;
	}
	get status() {
		return this.draggable.status;
	}
	refreshShape() {
		return this.droppable.refreshShape();
	}
	accepts(e) {
		return this.droppable.accepts(e);
	}
};
Tj = VA(), Ej = /* @__PURE__ */ new WeakMap(), Dj = /* @__PURE__ */ new WeakMap(), Oj = /* @__PURE__ */ new WeakMap(), kj = /* @__PURE__ */ new WeakMap(), Aj = /* @__PURE__ */ new WeakMap(), qA(Tj, 4, "index", wj, jj, Ej), qA(Tj, 4, "group", Cj, jj, kj), GA(Tj, jj);
var Mj = class extends hA {
	constructor(e, t, n) {
		super(e, t), this.sortable = n;
	}
	get index() {
		return this.sortable.index;
	}
	get initialIndex() {
		return this.sortable.initialIndex;
	}
	get group() {
		return this.sortable.group;
	}
	get initialGroup() {
		return this.sortable.initialGroup;
	}
}, Nj = class extends EA {
	constructor(e, t, n) {
		super(e, t), this.sortable = n;
	}
	get index() {
		return this.sortable.index;
	}
	get group() {
		return this.sortable.group;
	}
};
// node_modules/.pnpm/@dnd-kit+react@0.3.2_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@dnd-kit/react/utilities.js
function Pj(e) {
	return typeof e == "object" && !!e && "current" in e;
}
function Fj(e) {
	if (e != null) return Pj(e) ? e.current ?? void 0 : e;
}
// node_modules/.pnpm/@dnd-kit+react@0.3.2_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@dnd-kit/react/hooks.js
var Ij = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? I.useLayoutEffect : I.useEffect;
function Lj() {
	let e = (0, I.useState)(0)[1];
	return (0, I.useCallback)(() => {
		e((e) => e + 1);
	}, [e]);
}
function Rj(e, t) {
	let n = (0, I.useRef)(/* @__PURE__ */ new Map()), r = Lj();
	return Ij(() => {
		if (!e) n.current.clear();
		else return vx(() => {
			let i = !1, a = !1;
			for (let r of n.current) {
				let [o] = r, s = q(() => r[1]), c = e[o];
				s !== c && (i = !0, n.current.set(o, c), a = t?.(o, s, c) ?? !1);
			}
			i && (a ? (0, Me.flushSync)(r) : r());
		});
	}, [e]), (0, I.useMemo)(() => e && new Proxy(e, { get(e, t) {
		let r = e[t];
		return n.current.set(t, r), r;
	} }), [e]);
}
function zj(e, t) {
	e();
}
function Bj(e) {
	let t = (0, I.useRef)(e);
	return Ij(() => {
		t.current = e;
	}, [e]), t;
}
function Vj(e, t, n = I.useEffect, r = Object.is) {
	let i = (0, I.useRef)(e);
	n(() => {
		let n = i.current;
		r(e, n) || (i.current = e, t(e, n));
	}, [t, e]);
}
function Hj(e, t) {
	let n = (0, I.useRef)(Fj(e));
	Ij(() => {
		let r = Fj(e);
		r !== n.current && (n.current = r, t(r));
	});
}
// node_modules/.pnpm/@dnd-kit+react@0.3.2_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@dnd-kit/react/index.js
var Uj = Object.getOwnPropertySymbols, Wj = Object.prototype.hasOwnProperty, Gj = Object.prototype.propertyIsEnumerable, Kj = (e, t) => {
	var n = {};
	for (var r in e) Wj.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && Uj) for (var r of Uj(e)) t.indexOf(r) < 0 && Gj.call(e, r) && (n[r] = e[r]);
	return n;
}, qj = new oA(), Jj = (0, I.createContext)(qj), Yj = (0, I.memo)((0, I.forwardRef)(({ children: e }, t) => {
	let [n, r] = (0, I.useState)(0), i = (0, I.useRef)(null), a = (0, I.useRef)(null), o = (0, I.useMemo)(() => ({
		renderer: { get rendering() {
			return i.current ?? Promise.resolve();
		} },
		trackRendering(e) {
			i.current ||= new Promise((e) => {
				a.current = e;
			}), (0, I.startTransition)(() => {
				e(), r((e) => e + 1);
			});
		}
	}), []);
	return Ij(() => {
		var e;
		(e = a.current) == null || e.call(a), i.current = null;
	}, [e, n]), (0, I.useImperativeHandle)(t, () => o), null;
})), Xj = [void 0, qx];
function Zj(e) {
	var t = e, { children: n, onCollision: r, onBeforeDragStart: i, onDragStart: a, onDragMove: o, onDragOver: s, onDragEnd: c } = t, l = Kj(t, [
		"children",
		"onCollision",
		"onBeforeDragStart",
		"onDragStart",
		"onDragMove",
		"onDragOver",
		"onDragEnd"
	]);
	let u = (0, I.useRef)(null), { plugins: d, modifiers: f, sensors: p } = l, m = vT(d, aA.plugins), h = vT(p, aA.sensors), g = vT(f, aA.modifiers), _ = Bj(i), v = Bj(a), y = Bj(s), b = Bj(o), x = Bj(c), S = Bj(r), C = Qj(() => l.manager ?? new oA(l));
	return (0, I.useEffect)(() => {
		if (!u.current) throw Error("Renderer not found");
		let { renderer: e, trackRendering: t } = u.current, { monitor: n } = C;
		C.renderer = e;
		let r = [
			n.addEventListener("beforedragstart", (e) => {
				let n = _.current;
				n && t(() => n(e, C));
			}),
			n.addEventListener("dragstart", (e) => v.current?.call(v, e, C)),
			n.addEventListener("dragover", (e) => {
				let n = y.current;
				n && t(() => n(e, C));
			}),
			n.addEventListener("dragmove", (e) => {
				let n = b.current;
				n && t(() => n(e, C));
			}),
			n.addEventListener("dragend", (e) => {
				let n = x.current;
				n && t(() => n(e, C));
			}),
			n.addEventListener("collision", (e) => S.current?.call(S, e, C))
		];
		return () => r.forEach((e) => e());
	}, [C]), Vj(m, () => C && (C.plugins = m), ...Xj), Vj(h, () => C && (C.sensors = h), ...Xj), Vj(g, () => C && (C.modifiers = g), ...Xj), /* @__PURE__ */ (0, L.jsxs)(Jj.Provider, {
		value: C,
		children: [/* @__PURE__ */ (0, L.jsx)(Yj, {
			ref: u,
			children: n
		}), n]
	});
}
function Qj(e) {
	let t = (0, I.useRef)(null);
	return t.current ||= e(), (0, I.useInsertionEffect)(() => () => t.current?.destroy(), []), t.current;
}
function $j() {
	return (0, I.useContext)(Jj);
}
function eM(e) {
	let t = $j() ?? void 0, [n] = (0, I.useState)(() => e(t));
	return n.manager !== t && (n.manager = t), Ij(n.register, [t, n]), n;
}
var tM = Object.create, nM = Object.defineProperty, rM = Object.getOwnPropertyDescriptor, iM = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), aM = (e) => {
	throw TypeError(e);
}, oM = (e, t, n) => t in e ? nM(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, sM = (e) => [
	,
	,
	,
	tM(e?.[iM("metadata")] ?? null)
], cM = [
	"class",
	"method",
	"getter",
	"setter",
	"accessor",
	"field",
	"value",
	"get",
	"set"
], lM = (e) => e !== void 0 && typeof e != "function" ? aM("Function expected") : e, uM = (e, t, n, r, i) => ({
	kind: cM[e],
	name: t,
	metadata: r,
	addInitializer: (e) => n._ ? aM("Already initialized") : i.push(lM(e || null))
}), dM = (e, t) => oM(t, iM("metadata"), e[3]), fM = (e, t, n, r) => {
	for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) a[i].call(n);
	return r;
}, pM = (e, t, n, r, i, a) => {
	for (var o, s, c, l, u = t & 7, d = !1, f = !1, p = 2, m = cM[u + 5], h = e[p] || (e[p] = []), g = (i = i.prototype, rM(i, n)), _ = r.length - 1; _ >= 0; _--) c = uM(u, n, s = {}, e[3], h), c.static = d, c.private = f, l = c.access = { has: (e) => n in e }, l.get = (e) => e[n], o = (0, r[_])(g[m], c), s._ = 1, lM(o) && (g[m] = o);
	return g && nM(i, n, g), i;
}, mM = (e, t, n) => t.has(e) || aM("Cannot " + n), hM = (e, t, n) => (mM(e, t, "read from private field"), t.get(e)), gM = (e, t, n) => t.has(e) ? aM("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), _M = (e, t, n, r) => (mM(e, t, "write to private field"), t.set(e, n), n), vM = class e {
	constructor(e, t) {
		this.x = e, this.y = t;
	}
	static delta(t, n) {
		return new e(t.x - n.x, t.y - n.y);
	}
	static distance(e, t) {
		return Math.hypot(e.x - t.x, e.y - t.y);
	}
	static equals(e, t) {
		return e.x === t.x && e.y === t.y;
	}
	static from({ x: t, y: n }) {
		return new e(t, n);
	}
}, yM, bM, xM, SM, CM, wM = class extends (xM = _S, bM = [Jx], yM = [Jx], xM) {
	constructor(e) {
		let t = vM.from(e);
		super(t, (e, t) => vM.equals(e, t)), fM(CM, 5, this), gM(this, SM, 0), this.velocity = {
			x: 0,
			y: 0
		};
	}
	get delta() {
		return vM.delta(this.current, this.initial);
	}
	get direction() {
		let { current: e, previous: t } = this;
		if (!t) return null;
		let n = {
			x: e.x - t.x,
			y: e.y - t.y
		};
		return !n.x && !n.y ? null : Math.abs(n.x) > Math.abs(n.y) ? n.x > 0 ? "right" : "left" : n.y > 0 ? "down" : "up";
	}
	get current() {
		return super.current;
	}
	set current(e) {
		let { current: t } = this, n = vM.from(e), r = {
			x: n.x - t.x,
			y: n.y - t.y
		}, i = Date.now(), a = i - hM(this, SM), o = (e) => Math.round(e / a * 100);
		Xb(() => {
			_M(this, SM, i), this.velocity = {
				x: o(r.x),
				y: o(r.y)
			}, super.current = n;
		});
	}
	reset(e = this.defaultValue) {
		super.reset(vM.from(e)), this.velocity = {
			x: 0,
			y: 0
		};
	}
};
CM = sM(xM), SM = /* @__PURE__ */ new WeakMap(), pM(CM, 2, "delta", bM, wM), pM(CM, 2, "direction", yM, wM), dM(CM, wM);
var TM = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(TM || {});
Object.values(TM);
// node_modules/.pnpm/@dnd-kit+react@0.3.2_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/@dnd-kit/react/sortable.js
var EM = Object.defineProperty, DM = Object.defineProperties, OM = Object.getOwnPropertyDescriptors, kM = Object.getOwnPropertySymbols, AM = Object.prototype.hasOwnProperty, jM = Object.prototype.propertyIsEnumerable, MM = (e, t, n) => t in e ? EM(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, NM = (e, t) => {
	for (var n in t ||= {}) AM.call(t, n) && MM(e, n, t[n]);
	if (kM) for (var n of kM(t)) jM.call(t, n) && MM(e, n, t[n]);
	return e;
}, PM = (e, t) => DM(e, OM(t));
function FM(e) {
	let { accept: t, collisionDetector: n, collisionPriority: r, id: i, data: a, element: o, handle: s, index: c, group: l, disabled: u, feedback: d, modifiers: f, sensors: p, target: m, type: h } = e, g = NM(NM({}, xj), e.transition), _ = eM((t) => new jj(PM(NM({}, e), {
		transition: g,
		register: !1,
		handle: Fj(s),
		element: Fj(o),
		target: Fj(m),
		feedback: d
	}), t)), v = Rj(_, IM);
	return Vj(i, () => _.id = i), Ij(() => {
		Xb(() => {
			_.group = l, _.index = c;
		});
	}, [
		_,
		l,
		c
	]), Vj(h, () => _.type = h), Vj(t, () => _.accept = t, void 0, qx), Vj(a, () => a && (_.data = a)), Vj(c, () => {
		_.manager?.dragOperation.status.idle && g?.idle && _.refreshShape();
	}, zj), Hj(s, (e) => _.handle = e), Hj(o, (e) => _.element = e), Hj(m, (e) => _.target = e), Vj(u, () => _.disabled = u === !0), Vj(p, () => _.sensors = p), Vj(n, () => _.collisionDetector = n), Vj(r, () => _.collisionPriority = r), Vj(d, () => _.feedback = d ?? "default"), Vj(g, () => _.transition = g, void 0, qx), Vj(f, () => _.modifiers = f, void 0, qx), Vj(e.alignment, () => _.alignment = e.alignment), {
		sortable: v,
		get isDragging() {
			return v.isDragging;
		},
		get isDropping() {
			return v.isDropping;
		},
		get isDragSource() {
			return v.isDragSource;
		},
		get isDropTarget() {
			return v.isDropTarget;
		},
		handleRef: (0, I.useCallback)((e) => {
			_.handle = e ?? void 0;
		}, [_]),
		ref: (0, I.useCallback)((e) => {
			(e || !_.element?.isConnected || _.manager?.dragOperation.status.idle) && (_.element = e ?? void 0);
		}, [_]),
		sourceRef: (0, I.useCallback)((e) => {
			(e || !_.source?.isConnected || _.manager?.dragOperation.status.idle) && (_.source = e ?? void 0);
		}, [_]),
		targetRef: (0, I.useCallback)((e) => {
			(e || !_.target?.isConnected || _.manager?.dragOperation.status.idle) && (_.target = e ?? void 0);
		}, [_])
	};
}
function IM(e, t, n) {
	return !(e !== "isDragSource" || n || !t);
}
// node_modules/.pnpm/@dnd-kit+helpers@0.3.2/node_modules/@dnd-kit/helpers/dist/index.js
var LM = Object.defineProperty, RM = Object.defineProperties, zM = Object.getOwnPropertyDescriptors, BM = Object.getOwnPropertySymbols, VM = Object.prototype.hasOwnProperty, HM = Object.prototype.propertyIsEnumerable, UM = (e, t, n) => t in e ? LM(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, WM = (e, t) => {
	for (var n in t ||= {}) VM.call(t, n) && UM(e, n, t[n]);
	if (BM) for (var n of BM(t)) HM.call(t, n) && UM(e, n, t[n]);
	return e;
}, GM = (e, t) => RM(e, zM(t));
function KM(e, t, n) {
	if (t === n) return e;
	let r = e.slice();
	return r.splice(n, 0, r.splice(t, 1)[0]), r;
}
function qM(e) {
	return "initialIndex" in e && typeof e.initialIndex == "number" && "index" in e && typeof e.index == "number";
}
function JM(e, t, n) {
	let { source: r, target: i, canceled: a } = t.operation;
	if (!r || !i || a) return "preventDefault" in t && t.preventDefault(), e;
	let o = (e, t) => e === t || typeof e == "object" && "id" in e && e.id === t;
	if (Array.isArray(e)) {
		let s = e.findIndex((e) => o(e, r.id)), c = e.findIndex((e) => o(e, i.id));
		if (s === -1 || c === -1) {
			if (qM(r)) {
				let i = r.initialIndex, a = r.index;
				return i === a || i < 0 || i >= e.length ? ("preventDefault" in t && t.preventDefault(), e) : n(e, i, a);
			}
			return e;
		}
		if (!a && "index" in r && typeof r.index == "number") {
			let t = r.index;
			if (t !== s) return n(e, s, t);
		}
		return n(e, s, c);
	}
	let s = Object.entries(e), c = -1, l, u = -1, d;
	for (let [e, t] of s) if (c === -1 && (c = t.findIndex((e) => o(e, r.id)), c !== -1 && (l = e)), u === -1 && (u = t.findIndex((e) => o(e, i.id)), u !== -1 && (d = e)), c !== -1 && u !== -1) break;
	if (c === -1 && qM(r)) {
		let i = r.initialGroup, a = r.initialIndex, o = r.group, s = r.index;
		if (i == null || o == null || !(i in e) || !(o in e) || i === o && a === s) return "preventDefault" in t && t.preventDefault(), e;
		if (i === o) return GM(WM({}, e), { [i]: n(e[i], a, s) });
		let c = e[i][a];
		return GM(WM({}, e), {
			[i]: [...e[i].slice(0, a), ...e[i].slice(a + 1)],
			[o]: [
				...e[o].slice(0, s),
				c,
				...e[o].slice(s)
			]
		});
	}
	if (!r.manager) return e;
	let { dragOperation: f } = r.manager, p = f.shape?.current.center ?? f.position.current;
	if (d == null && i.id in e) {
		let t = i.shape && p.y > i.shape.center.y ? e[i.id].length : 0;
		d = i.id, u = t;
	}
	if (l == null || d == null || l === d && c === u) {
		if (l != null && l === d && c === u && qM(r)) {
			let t = r.group != null && r.group !== l, i = r.index !== c;
			if (t || i) {
				let t = r.group ?? l;
				if (t in e) {
					if (l === t) return GM(WM({}, e), { [l]: n(e[l], c, r.index) });
					let i = e[l][c];
					return GM(WM({}, e), {
						[l]: [...e[l].slice(0, c), ...e[l].slice(c + 1)],
						[t]: [
							...e[t].slice(0, r.index),
							i,
							...e[t].slice(r.index)
						]
					});
				}
			}
		}
		return "preventDefault" in t && t.preventDefault(), e;
	}
	if (l === d) return GM(WM({}, e), { [l]: n(e[l], c, u) });
	let m = i.shape && Math.round(p.y) > Math.round(i.shape.center.y) ? 1 : 0, h = e[l][c];
	return GM(WM({}, e), {
		[l]: [...e[l].slice(0, c), ...e[l].slice(c + 1)],
		[d]: [
			...e[d].slice(0, u + m),
			h,
			...e[d].slice(u + m)
		]
	});
}
function YM(e, t) {
	return JM(e, t, KM);
}
// src/card/common/studio-ui/CardListEditor.tsx
function XM({ id: e, cardName: t, index: n, active: r, canDelete: i, onSelect: a, onDelete: o }) {
	let { ref: s } = FM({
		id: e,
		index: n
	});
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		ref: s,
		className: "d-flex justify-content-between p-2 border rounded-sm" + (r ? " bg-light-300" : ""),
		onClick: a,
		children: [/* @__PURE__ */ (0, L.jsx)("div", { children: t }), /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "d-flex align-items-center",
			children: [i && /* @__PURE__ */ (0, L.jsx)("button", {
				className: "btn btn-link p-0 text-danger",
				"aria-label": "Delete card",
				onClick: (e) => {
					e.stopPropagation(), o();
				},
				children: /* @__PURE__ */ (0, L.jsx)("span", {
					className: "material-icons-outlined",
					children: "delete_outline"
				})
			}), /* @__PURE__ */ (0, L.jsx)("span", {
				className: "material-icons-outlined text-light-600",
				children: "drag_indicator"
			})]
		})]
	});
}
function ZM({ enableCardOrientation: e = !1, enableImagePosition: t = !1, renderBeforeTitle: n }) {
	let { values: r, setFieldValue: i } = Sv(), [a, o] = (0, I.useState)(0);
	return /* @__PURE__ */ (0, L.jsx)(Zj, {
		onDragOver: (e) => i("cards", YM(r.cards, e)),
		children: /* @__PURE__ */ (0, L.jsx)(ty, {
			name: "cards",
			children: ({ push: i, remove: s }) => /* @__PURE__ */ (0, L.jsxs)("div", {
				className: "row m-0 carousel-editor",
				children: [/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "col-3 p-2 border-right",
					children: [/* @__PURE__ */ (0, L.jsx)(A, {
						variant: "primary",
						iconBefore: fr,
						onClick: () => {
							i(ny(r.cards, e ? { orientation: "HORIZONTAL" } : {})), o(r.cards.length);
						},
						children: "Add Card"
					}), /* @__PURE__ */ (0, L.jsx)("div", {
						className: "mt-4",
						children: r.cards.map((e, t) => /* @__PURE__ */ (0, L.jsx)(XM, {
							id: e.id,
							cardName: e.name || `Card #${e.id}`,
							index: t,
							active: a === t,
							canDelete: r.cards.length > 1,
							onSelect: () => o(t),
							onDelete: () => {
								s(t), o((e) => Math.min(e, r.cards.length - 2));
							}
						}, e.id))
					})]
				}), /* @__PURE__ */ (0, L.jsx)("div", {
					className: "col-9 p-4",
					children: r.cards.length > 0 && /* @__PURE__ */ (0, L.jsx)(qb, {
						cardIndex: a,
						enableOrientation: e,
						enableImagePosition: t,
						beforeTitle: n?.(a)
					})
				})]
			})
		})
	});
}
// src/card/common/studio-ui/ModalFooter.tsx
function QM({ showingEditor: e, onContinue: t }) {
	let { runtime: n } = (0, I.useContext)(T);
	return /* @__PURE__ */ (0, L.jsx)(Sl.Footer, {
		className: "border-top",
		style: { zIndex: "3" },
		children: /* @__PURE__ */ (0, L.jsxs)(xe, {
			direction: "horizontal",
			gap: 4,
			children: [/* @__PURE__ */ (0, L.jsx)(A, {
				variant: "light",
				className: "action-button",
				onClick: () => n.notify("cancel", {}),
				type: "button",
				children: "Cancel"
			}), e ? /* @__PURE__ */ (0, L.jsx)(A, {
				variant: "primary",
				type: "submit",
				className: "save-button",
				children: "Save"
			}) : /* @__PURE__ */ (0, L.jsx)(A, {
				type: "button",
				variant: "primary",
				className: "save-button",
				onClick: t,
				children: "Continue"
			})]
		})
	});
}
// src/shared/components/JsonImporter.tsx
function $M({ error: e }) {
	return /* @__PURE__ */ (0, L.jsx)("ul", {
		className: "mb-0 pl-3",
		children: Object.entries(e).map(([e, t]) => /* @__PURE__ */ (0, L.jsxs)("li", { children: [e, /* @__PURE__ */ (0, L.jsx)("ul", { children: t.map((e) => /* @__PURE__ */ (0, L.jsx)("li", { children: /* @__PURE__ */ (0, L.jsx)("code", { children: e }) }, e)) })] }, e))
	});
}
function eN({ liveData: e }) {
	let [t, n] = (0, I.useState)(null), { runtime: r, element: i } = (0, I.useContext)(T);
	async function a(e) {
		return new Promise((t) => {
			let n = new FileReader();
			n.onload = (e) => {
				try {
					JSON.parse(e.target?.result), t(null);
				} catch {
					t("Invalid JSON.");
				}
			}, n.readAsText(e);
		});
	}
	let o = async ({ fileData: e, handleError: t }) => {
		let a = r.handlerUrl(i, "studio_save");
		r.notify("save", { state: "start" }), n(null);
		let o = await e.get("file").text();
		try {
			await l({
				url: a,
				data: o
			}), r.notify("save", { state: "end" });
		} catch (e) {
			let r = e;
			t(/* @__PURE__ */ Error("Upload rejected.")), n(r.responseJSON?.error ?? r.responseText);
		}
	}, s = (e) => {
		let t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = URL.createObjectURL(t), r = document.createElement("a");
		r.href = n, r.download = "data.json", document.body.appendChild(r), r.click(), document.body.removeChild(r), setTimeout(() => URL.revokeObjectURL(n), 100);
	};
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "p-3",
		children: [
			/* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Update Component using JSON file" }), /* @__PURE__ */ (0, L.jsx)(of, {
				onProcessUpload: o,
				accept: { "application/json": [".json"] },
				validator: a
			})] }),
			t && /* @__PURE__ */ (0, L.jsxs)(sr, {
				variant: "danger",
				className: "mt-3",
				children: [/* @__PURE__ */ (0, L.jsx)(sr.Heading, { children: "JSON validation failed!" }), typeof t == "string" ? /* @__PURE__ */ (0, L.jsx)("p", {
					className: "mb-0",
					children: t
				}) : /* @__PURE__ */ (0, L.jsx)($M, { error: t })]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "mt-3",
				children: [
					/* @__PURE__ */ (0, L.jsx)("h4", { children: "JSON Templates" }),
					/* @__PURE__ */ (0, L.jsxs)("p", { children: [
						/* @__PURE__ */ (0, L.jsx)(A, {
							variant: "secondary",
							className: "m-2",
							onClick: () => s(e),
							children: "Download component data"
						}),
						/* @__PURE__ */ (0, L.jsx)("br", {}),
						/* @__PURE__ */ (0, L.jsx)("small", { children: "The component data files contain the data of the current component without any schema information." })
					] }),
					/* @__PURE__ */ (0, L.jsxs)("p", { children: [
						/* @__PURE__ */ (0, L.jsx)("a", {
							className: "m-2 btn btn-secondary",
							href: r.handlerUrl(i, "json_schema"),
							children: "Download Schema"
						}),
						/* @__PURE__ */ (0, L.jsx)("br", {}),
						/* @__PURE__ */ (0, L.jsx)("small", { children: "Schema files are useful for validating the JSON using external systems." })
					] })
				]
			})
		]
	});
}
// src/shared/components/StudioHeader.tsx
function tN({ title: e, onTitleChange: t, activeTab: n, tabs: r }) {
	let [i, a] = (0, I.useState)(!1);
	return /* @__PURE__ */ (0, L.jsx)(Sl.Header, {
		className: "shadow-sm studio-header",
		children: /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "d-flex flex-row justify-content-between",
			children: [
				/* @__PURE__ */ (0, L.jsx)(Pe, { children: i ? /* @__PURE__ */ (0, L.jsx)(U.Control, {
					type: "text",
					name: "studio-title",
					"aria-label": "Display name",
					value: e,
					onChange: (e) => t(e.target.value),
					onBlur: () => a(!1),
					onKeyDown: (e) => {
						(e.key === "Enter" || e.key === "Escape") && (a(!1), e.preventDefault());
					}
				}) : /* @__PURE__ */ (0, L.jsx)("h3", {
					className: "h3 col pl-0",
					children: /* @__PURE__ */ (0, L.jsxs)("div", {
						className: "d-flex flex-row align-items-center mt-1",
						children: [e, /* @__PURE__ */ (0, L.jsx)(fe, {
							alt: "Edit display name",
							className: "studio-header-title-edit",
							size: "sm",
							src: _r,
							onClick: () => a(!0)
						})]
					})
				}) }),
				/* @__PURE__ */ (0, L.jsx)(Pe.Spacer, {}),
				r && r.length > 0 && n !== void 0 && /* @__PURE__ */ (0, L.jsx)(zl, {
					role: "tablist",
					variant: "button-group",
					activeKey: n,
					className: "studio-header-tabs-nav pgn__tabs",
					"aria-label": "Editor Sections",
					children: r.map(({ key: e, label: t }) => /* @__PURE__ */ (0, L.jsx)(zl.Link, {
						as: "button",
						type: "button",
						eventKey: e,
						tabIndex: n === e ? 0 : -1,
						children: t
					}, e))
				})
			]
		})
	});
}
// src/shared/components/constants.ts
var nN = [
	{
		key: "content",
		label: "Content"
	},
	{
		key: "settings",
		label: "Settings"
	},
	{
		key: "json",
		label: "JSON"
	}
];
// src/card/common/studio-ui/StudioForm.tsx
function rN({ id: e, contentTab: t, settingsTab: n, saveError: r }) {
	let i = nN[0].key, [a, o] = (0, I.useState)(i), { values: s, setFieldValue: c } = Sv(), l = !!Hf()?.enable_json_editing, u = l ? nN : nN.filter((e) => e.key !== "json");
	return /* @__PURE__ */ (0, L.jsx)(Kv, { children: /* @__PURE__ */ (0, L.jsx)(er, {
		id: e,
		activeKey: a,
		onSelect: (e) => o(e || i),
		transition: !1,
		children: /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "studio-ui card-studio",
			children: [
				/* @__PURE__ */ (0, L.jsx)(tN, {
					activeTab: a,
					title: s.displayName,
					onTitleChange: (e) => c("displayName", e),
					tabs: u
				}),
				/* @__PURE__ */ (0, L.jsx)(Sl.Body, { children: /* @__PURE__ */ (0, L.jsxs)(nr, {
					className: "card-studio-tab-content",
					children: [
						/* @__PURE__ */ (0, L.jsx)(or, {
							eventKey: "content",
							children: t
						}),
						/* @__PURE__ */ (0, L.jsx)(or, {
							eventKey: "settings",
							children: n
						}),
						l && /* @__PURE__ */ (0, L.jsx)(or, {
							eventKey: "json",
							children: /* @__PURE__ */ (0, L.jsx)(eN, { liveData: s })
						})
					]
				}) }),
				r && /* @__PURE__ */ (0, L.jsx)("div", {
					className: "px-4 py-2 text-danger",
					role: "alert",
					children: r
				}),
				/* @__PURE__ */ (0, L.jsx)(QM, {
					showingEditor: !0,
					onContinue: () => {}
				})
			]
		})
	}) });
}
// src/card/card-carousel/studio-ui/EyebrowFields.tsx
function iN({ cardIndex: e }) {
	let { values: t, errors: n, submitCount: r, setFieldValue: i } = Sv(), a = `cards[${e}].eyebrow`, o = t.cards[e].eyebrow, s = (0, I.useId)(), c = o?.text ?? "", l = o?.icon ?? "", u = r ? n.cards?.[e] : void 0, d = typeof u == "object" ? u.eyebrow : void 0, f = l ? d : void 0, p = l ? void 0 : d, m = `${s}-icon-description`;
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "mb-3",
		children: [/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "d-flex align-items-start",
			children: [/* @__PURE__ */ (0, L.jsxs)(U.Group, {
				className: "flex-grow-1 mr-2",
				controlId: s,
				children: [
					/* @__PURE__ */ (0, L.jsx)(U.Label, { children: "Eyebrow text" }),
					/* @__PURE__ */ (0, L.jsx)(U.Control, {
						value: c,
						isInvalid: !!f,
						onChange: (e) => i(a, {
							text: e.currentTarget.value,
							icon: l
						})
					}),
					f && /* @__PURE__ */ (0, L.jsx)(U.Control.Feedback, {
						type: "invalid",
						children: f
					})
				]
			}), /* @__PURE__ */ (0, L.jsxs)(U.Group, { children: [
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "pgn__form-label d-block",
					children: "Eyebrow icon"
				}),
				/* @__PURE__ */ (0, L.jsx)(Fb, {
					currentIcon: l,
					onIconSelected: (e) => i(a, {
						text: c,
						icon: e
					}),
					"aria-label": "Eyebrow icon",
					"aria-invalid": p ? !0 : void 0,
					"aria-describedby": p || l ? m : void 0
				}),
				p && /* @__PURE__ */ (0, L.jsx)(U.Text, {
					id: m,
					className: "text-danger",
					children: p
				}),
				l && /* @__PURE__ */ (0, L.jsxs)("span", {
					id: m,
					className: "sr-only",
					children: ["Selected icon: ", l.replaceAll("_", " ")]
				})
			] })]
		}), (c || l) && /* @__PURE__ */ (0, L.jsx)(A, {
			variant: "link",
			size: "sm",
			className: "p-0",
			type: "button",
			onClick: () => i(a, void 0),
			children: "Remove eyebrow"
		})]
	});
}
// src/card/card-carousel/studio-ui/StudioUI.tsx
function aN({ cards: e }) {
	let t = [];
	return e.forEach(({ eyebrow: e }, n) => {
		let r = !!e?.text.trim(), i = !!e?.icon;
		r && !i && (t[n] = { eyebrow: "Choose an eyebrow icon." }), i && !r && (t[n] = { eyebrow: "Enter eyebrow text." });
	}), t.length ? { cards: t } : {};
}
function oN({ initData: e }) {
	let { runtime: t } = (0, I.useContext)(T), n = D("studio_save"), r = (0, I.useMemo)(() => e.cards.length ? e : {
		...e,
		cards: [ny([], { orientation: "HORIZONTAL" })]
	}, [e]);
	return /* @__PURE__ */ (0, L.jsx)(Lv, {
		initialValues: r,
		validate: aN,
		onSubmit: (e) => {
			f({
				saveUrl: n,
				data: e,
				runtime: t,
				errorMessage: "Failed to save the card carousel."
			});
		},
		children: ({ values: e, errors: t, submitCount: n }) => {
			let r = e.cards.flatMap(({ name: e, id: n }, r) => t.cards?.[r] ? [e || `Card #${n}`] : []), i = n > 0 && r.length > 0 ? `Complete the eyebrow text and icon under Content for: ${r.join(", ")}.` : void 0;
			return /* @__PURE__ */ (0, L.jsx)(rN, {
				id: "card-carousel-studio-tabs",
				contentTab: /* @__PURE__ */ (0, L.jsx)(ZM, {
					enableCardOrientation: !0,
					renderBeforeTitle: (e) => /* @__PURE__ */ (0, L.jsx)(iN, { cardIndex: e })
				}),
				settingsTab: /* @__PURE__ */ (0, L.jsx)(ry, {}),
				saveError: i
			});
		}
	});
}
// src/card/card-carousel/studio-ui/StudioUI.css?inline
var sN = ".icon-selector.dropdown-toggle:after{display:none}.icon-list-popup{background-color:var(--card-studio-icon-background,var(--pgn-color-body-bg));width:292px;min-height:242px;max-height:300px;overflow:scroll}button:not(:disabled).icon-symbol{background-color:var(--card-studio-icon-background,var(--pgn-color-body-bg));width:auto;color:var(--card-studio-icon-color,var(--pgn-color-gray-600));border:0}button:not(:disabled).icon-symbol:hover{background-color:var(--card-studio-icon-background-selected,var(--pgn-color-light));color:var(--card-studio-icon-color-selected,var(--pgn-color-primary))}button:not(:disabled).icon-symbol:focus{background-color:var(--card-studio-icon-background-selected,var(--pgn-color-light));color:var(--card-studio-icon-color-selected,var(--pgn-color-primary));border:0}.xblock-root .input-group .pgn__form-control-decorator-group{margin-right:0}.xblock-root .input-group .pgn__form-control-decorator-group .form-control{border-top-right-radius:0;border-bottom-right-radius:0}.pgn__modal-header.studio-header{padding:calc(var(--pgn-spacing-modal-inner-padding-base) / 2) var(--pgn-spacing-modal-header-padding-base-x);z-index:1}.studio-header-title{align-items:center;gap:var(--pgn-spacing-spacer-2,8px);display:flex}.studio-header-tabs-nav{flex-wrap:nowrap;padding-right:64px}.studio-header-tabs-nav .nav-link{appearance:none;font-family:inherit;font-size:inherit;line-height:inherit;cursor:pointer;background-color:#0000}.wrapper.xblock-iframe-content .xblock-v1-studio_view{display:flex}.xblock-root,.xblock-root .react-studio-block,.xblock-root .react-studio-block .container-fluid{height:100%}.react-studio-block{flex-grow:1}.react-studio-block *,.react-studio-block :before,.react-studio-block :after{box-sizing:border-box}.react-studio-block{margin-bottom:0!important}.xblock-actions{border-top:1px solid var(--pgn-color-gray-200);background:var(--pgn-color-white);z-index:1;justify-content:flex-end;gap:.5em;padding:.75em 1em;display:flex;position:sticky;bottom:0;box-shadow:0 -2px 6px #0000000d}.react-colorful{-webkit-user-select:none;user-select:none;cursor:default;flex-direction:column;width:200px;height:200px;display:flex;position:relative}.react-colorful__saturation{background-image:linear-gradient(#0000,#000),linear-gradient(90deg,#fff,#fff0);border-color:#0000 #0000 #000;border-bottom-style:solid;border-bottom-width:12px;border-radius:8px 8px 0 0;flex-grow:1;position:relative}.react-colorful__pointer-fill,.react-colorful__alpha-gradient{content:\"\";pointer-events:none;border-radius:inherit;position:absolute;inset:0}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px #0000000d}.react-colorful__hue,.react-colorful__alpha{height:24px;position:relative}.react-colorful__hue{background:linear-gradient(90deg,red 0%,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red 100%)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{border-radius:inherit;touch-action:none;outline:none;position:absolute;inset:0}.react-colorful__pointer{z-index:1;box-sizing:border-box;background-color:#fff;border:2px solid #fff;border-radius:50%;width:28px;height:28px;position:absolute;transform:translate(-50%,-50%);box-shadow:0 2px 4px #0003}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%)scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url(\"data:image/svg+xml,<svg xmlns=\\\"http://www.w3.org/2000/svg\\\" width=\\\"16\\\" height=\\\"16\\\" fill-opacity=\\\".05\\\"><rect x=\\\"8\\\" width=\\\"8\\\" height=\\\"8\\\"/><rect y=\\\"8\\\" width=\\\"8\\\" height=\\\"8\\\"/></svg>\")}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}.material-icons-outlined{text-transform:none;letter-spacing:normal;word-wrap:normal;white-space:nowrap;-webkit-font-smoothing:antialiased;text-rendering:optimizelegibility;-moz-osx-font-smoothing:grayscale;font-feature-settings:\"liga\";direction:ltr;font-family:Material Icons Outlined;font-size:24px;font-style:normal;font-weight:400;line-height:1;display:inline-block}.card-studio{flex-direction:column;justify-content:space-between;min-height:635px;display:flex}.card-studio-tab-content{flex:auto;min-height:0}.card-studio-form{padding:var(--card-studio-padding,var(--pgn-spacing-spacer-3,16px))}.card-studio-field{margin-bottom:var(--card-studio-section-gap,var(--pgn-spacing-spacer-4,24px))}.card-studio-field--last{margin-bottom:0}", cN = (e, t, n) => {
	let r = ge(e).parentElement?.parentElement;
	r && (r.style.minHeight = "635px", r.style.maxHeight = "calc(100vh - 51px)", r.style.overflowY = "scroll"), p({
		runtime: t,
		element: e,
		config: n.config,
		styles: sN
	})(/* @__PURE__ */ (0, L.jsx)(Vf.Provider, {
		value: n.config,
		children: /* @__PURE__ */ (0, L.jsx)(oN, { initData: n.data })
	}));
};
export { cN as renderBlock };
