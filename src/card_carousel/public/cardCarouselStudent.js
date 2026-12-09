import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { B as t, D as n, J as r, N as i, P as a, V as o, W as s, X as c, Y as l, a as u, n as d, o as f, st as p, t as m, z as h } from "./Stack-CqkK04yD.js";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Row.js
var g = /* @__PURE__ */ e(i()), _ = /* @__PURE__ */ e(o()), v = /* @__PURE__ */ e(p()), y = [
	"bsPrefix",
	"className",
	"noGutters",
	"as"
], b = [
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], x = { noGutters: !1 }, S = /*#__PURE__*/ v.forwardRef(function(e, n) {
	var r = e.bsPrefix, i = e.className, o = e.noGutters, s = e.as, c = s === void 0 ? "div" : s, l = h(e, y), u = a(r, "row"), d = u + "-cols", f = [];
	return b.forEach(function(e) {
		var t = l[e];
		delete l[e];
		var n = typeof t == "object" && t ? t.cols : t, r = e === "xs" ? "" : "-" + e;
		n != null && f.push("" + d + r + "-" + n);
	}), /*#__PURE__*/ v.createElement(c, t({ ref: n }, l, { className: _.default.apply(void 0, [
		i,
		u,
		o && "no-gutters"
	].concat(f)) }));
});
S.displayName = "Row", S.defaultProps = x;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/icons/es5/ArrowBack.js
var C = (e) => /*#__PURE__*/ v.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ v.createElement("path", {
	d: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2Z",
	fill: "currentColor"
})), w = (e) => /*#__PURE__*/ v.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ v.createElement("path", {
	d: "m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8Z",
	fill: "currentColor"
})), T = "pgn__overflow-scroll-item", E = (e) => e?.offsetLeft || 0, ee = ({ overflowRef: e, activeChildElementIndex: t, childrenElements: n, scrollAnimationBehavior: r = "smooth", onScrollPrevious: i, onScrollNext: a, onChangeOffset: o, currentOffset: s, offset: c, offsetType: l = "percentage" }) => {
	let u = (0, v.useCallback)((e, t, n) => {
		let r = parseInt(e, 10);
		return t === "percentage" ? Math.round(r / 100 * n) : r;
	}, []);
	return {
		scrollToPrevious: (0, v.useCallback)(() => {
			if (!e) return;
			let a = (e) => e <= 0 ? n[0] : n[e], d = t - 1, f = E(a(d));
			if (c) {
				let t = e.scrollWidth - e.clientWidth;
				f = s - u(c, l, t), o && o(f < 0 ? 0 : f);
			}
			e.scrollTo({
				left: f,
				behavior: r
			}), i && i({ currentActiveChildElementIndex: d <= 0 ? 0 : d });
		}, [
			e,
			t,
			c,
			r,
			i,
			n,
			u,
			l,
			s,
			o
		]),
		scrollToNext: (0, v.useCallback)(() => {
			if (!e) return;
			let i = n.length - 1, d = t + 1, f = d >= i, p = E(f ? n[i] : n[d]);
			if (c) {
				let t = e.scrollWidth - e.clientWidth;
				p = s + u(c, l, t), o && o(p > t ? t : p);
			}
			e.scrollTo({
				left: p,
				behavior: r
			}), a && a({ currentActiveChildElementIndex: f ? i : d });
		}, [
			e,
			n,
			t,
			c,
			r,
			a,
			u,
			l,
			s,
			o
		])
	};
}, te = "pgn__overflow-scroll-overflow-container", ne = "linear-gradient(to right, var(--pgn-color-overflow-scroll-opacity-mask-transparent) 0%, black 10%", re = "linear-gradient(to right, black 90%, var(--pgn-color-overflow-scroll-opacity-mask-transparent) 100%", ie = "linear-gradient(to right, var(--pgn-color-overflow-scroll-opacity-mask-transparent) 0%, black 10%, black 90%, var(--pgn-color-overflow-scroll-opacity-mask-transparent) 100%)", ae = ({ overflowRef: e, hasInteractiveChildren: t, disableScroll: n, disableOpacityMasks: r, isScrolledToStart: i, isScrolledToEnd: a }) => {
	(0, v.useEffect)(() => {
		if (!e) return;
		t && e.tabIndex !== "-1" && (e.tabIndex = "-1"), !t && e.tabIndex !== "0" && (e.tabIndex = "0");
		let o = globalThis.getComputedStyle(e), s = o.getPropertyValue("position"), c = o.getPropertyValue("overflow-x");
		if (e.classList.contains("pgn__overflow-scroll-overflow-container") || e.classList.add(te), s !== "relative" && (e.style.position = "relative"), n && c !== "hidden" && (e.style.overflowX = "hidden"), !n && c !== "scroll" && (e.style.overflowX = "scroll"), r) e.style.removeProperty("mask-image"), e.style.removeProperty("webkit-mask-image");
		else {
			let t = (() => {
				if (i && !a) return re;
				if (!i && a) return ne;
				if (!i && !a) return ie;
			})();
			t ? (e.style.maskImage = t, e.style.webkitMaskImage = t) : (e.style.removeProperty("mask-image"), e.style.removeProperty("webkit-mask-image"));
		}
	}, [
		e,
		t,
		n,
		r,
		i,
		a
	]);
}, D = (e) => e ? Math.abs(Math.round(e.scrollLeft)) : 0, oe = ({ overflowRef: e, childrenElements: t, activeChildElementIndex: n, onActiveChildElementIndexChange: r, disableScroll: i, onOverflowElementScrollLeftChange: a }) => {
	let [o, s] = (0, v.useState)(!1), [c, l] = (0, v.useState)(0), u = (0, v.useCallback)(({ isScrollingLeft: i }) => {
		let a = (e) => i ? e.offsetLeft : e.offsetLeft + e.offsetWidth;
		for (let i = 0; i < t.length; i++) {
			let o = t[i];
			if (a(o) > D(e)) {
				i !== n && r(i);
				break;
			}
		}
	}, [
		n,
		t,
		e,
		r
	]), d = (0, v.useCallback)((t) => {
		if (!e?.current || i) return;
		let n = t.deltaX < 0;
		u({ isScrollingLeft: n });
	}, [
		e,
		i,
		u
	]), f = (0, v.useCallback)(() => {
		if (e && e !== document.activeElement) {
			for (let e = 0; e < t.length; e++) if (t[e].contains(document.activeElement) && e !== n) {
				r(e);
				break;
			}
		}
	}, [
		e,
		n,
		t,
		r
	]), p = (0, v.useCallback)(() => {
		let t = D(e);
		a(t), o && (u({ isScrollingLeft: t < c }), l(t));
	}, [
		o,
		e,
		u,
		c,
		a
	]), m = (0, v.useCallback)(() => {
		let t = D(e);
		l(t), s(!0);
	}, [e]), h = (0, v.useCallback)(() => {
		s(!1);
	}, []), g = (0, v.useCallback)((t) => {
		if (t.key === "ArrowLeft" || t.key === "ArrowRight") {
			let t = D(e);
			l(t);
		}
	}, [e]), _ = (0, v.useCallback)((t) => {
		if (t.key === "ArrowLeft" || t.key === "ArrowRight") {
			let t = e.scrollLeft < c;
			u({ isScrollingLeft: t });
		}
	}, [
		e,
		c,
		u
	]);
	return (0, v.useEffect)(() => {
		if (!e) return;
		let t = e;
		return t.addEventListener("focusin", f), t.addEventListener("keydown", g), t.addEventListener("keyup", _), t.addEventListener("scroll", p), i || (t.addEventListener("wheel", d), t.addEventListener("mousedown", m), t.addEventListener("mouseup", h)), () => {
			e && (t.removeEventListener("focusin", f), t.removeEventListener("keydown", g), t.removeEventListener("keyup", _), t.removeEventListener("scroll", p), i || (t?.removeEventListener("wheel", d), t?.removeEventListener("mousedown", m), t?.removeEventListener("mouseup", h)));
		};
	}, [
		e,
		i,
		d,
		f,
		g,
		_,
		p,
		h,
		m
	]), {
		updateActiveChildElementIndex: u,
		updateActiveChildElementOnWheel: d,
		updateActiveChildElementOnFocusIn: f,
		handleScrollEvent: p,
		handleMouseDownEvent: m,
		handleMouseUpEvent: h,
		updateActiveChildElementOnKeyDown: g,
		updateActiveChildElementOnKeyUp: _,
		isOverflowElementMouseDown: o,
		previousOverflowScrollLeft: c
	};
}, O = ({ element: e, childQuerySelector: t }) => {
	if (!e) return [];
	let n = t || ".pgn__overflow-scroll-item", r = [...e.querySelectorAll(n)];
	return r.length, r;
}, se = ({ overflowRef: e, childQuerySelector: t, onScrollPrevious: n, onScrollNext: r, hasInteractiveChildren: i = !1, disableScroll: a = !1, disableOpacityMasks: o = !1, scrollAnimationBehavior: s = "smooth", offset: c, offsetType: l = "percentage" }) => {
	let [u, d] = (0, v.useState)(0), [f, p] = (0, v.useState)(!0), [m, h] = (0, v.useState)(!0), [g, _] = (0, v.useState)(0), y = O({
		element: e,
		childQuerySelector: t
	});
	(0, v.useEffect)(() => {
		if (!e) return;
		let n = O({
			element: e,
			childQuerySelector: t
		}).reduce((e, t) => e + t.offsetWidth, 0), r = Math.max(y[0]?.offsetLeft, 0);
		p(g <= r);
		let i = D(e), a = n > e.getBoundingClientRect().width || !1, o = i >= e.scrollWidth - e.clientWidth;
		h(!(a && !o));
	}, [
		e,
		t,
		f,
		m,
		g,
		y
	]);
	let [b, x] = (0, v.useState)(0);
	oe({
		overflowRef: e,
		childrenElements: y,
		activeChildElementIndex: b,
		onActiveChildElementIndexChange: (0, v.useCallback)((e) => {
			x(e);
		}, []),
		disableScroll: a,
		onOverflowElementScrollLeftChange: (0, v.useCallback)((e) => {
			_(e);
		}, [])
	}), ae({
		overflowRef: e,
		hasInteractiveChildren: i,
		disableScroll: a,
		disableOpacityMasks: o,
		isScrolledToStart: f,
		isScrolledToEnd: m
	});
	let { scrollToPrevious: S, scrollToNext: C } = ee({
		overflowRef: e,
		activeChildElementIndex: b,
		childrenElements: y,
		scrollAnimationBehavior: s,
		onScrollPrevious: (0, v.useCallback)(() => {
			x((e) => Math.max(e - 1, 0)), n && n();
		}, [n]),
		onScrollNext: (0, v.useCallback)(() => {
			x((e) => Math.min(e + 1, y.length - 1)), r && r();
		}, [y, r]),
		onChangeOffset: d,
		currentOffset: u,
		offset: c,
		offsetType: l
	});
	return {
		scrollToPrevious: S,
		scrollToNext: C,
		isScrolledToStart: f,
		isScrolledToEnd: m,
		activeChildElementIndex: b
	};
}, k = (e) => (0, v.useMemo)(() => v.Children.map(v.Children.toArray(e), (e) => (0, v.cloneElement)(e, { className: (0, _.default)(T, e.props.className) })), [e]), A = /*#__PURE__*/ (0, v.createContext)();
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/OverflowScroll/OverflowScrollItems.js
function j({ children: e }) {
	return k(e);
}
j.propTypes = { children: g.default.node.isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/OverflowScroll/OverflowScroll.js
function M({ ariaLabel: e, children: t, childQuerySelector: n, hasInteractiveChildren: r, disableScroll: i, disableOpacityMasks: a, onScrollPrevious: o, onScrollNext: s, offset: c, offsetType: l }) {
	let [u, d] = (0, v.useState)(), { isScrolledToStart: f, isScrolledToEnd: p, scrollToPrevious: m, scrollToNext: h } = se({
		childQuerySelector: n,
		hasInteractiveChildren: r,
		disableScroll: i,
		disableOpacityMasks: a,
		onScrollPrevious: o,
		onScrollNext: s,
		overflowRef: u,
		offset: c,
		offsetType: l
	}), g = (0, v.useMemo)(() => ({
		overflowRef: u,
		setOverflowRef: d,
		isScrolledToStart: f,
		isScrolledToEnd: p,
		scrollToPrevious: m,
		scrollToNext: h
	}), [
		u,
		d,
		f,
		p,
		m,
		h
	]);
	return /*#__PURE__*/ v.createElement("div", {
		className: "pgn__overflow-scroll",
		role: "region",
		"aria-label": e
	}, /*#__PURE__*/ v.createElement(A.Provider, { value: g }, t));
}
M.Items = j, M.propTypes = {
	ariaLabel: g.default.string.isRequired,
	children: g.default.node.isRequired,
	childQuerySelector: g.default.string,
	hasInteractiveChildren: g.default.bool,
	disableScroll: g.default.bool,
	disableOpacityMasks: g.default.bool,
	onScrollPrevious: g.default.func,
	onScrollNext: g.default.func,
	offset: g.default.oneOfType([g.default.number, g.default.string]),
	offsetType: g.default.oneOf(["percentage", "fixed"])
}, M.defaultProps = {
	childQuerySelector: void 0,
	disableScroll: !1,
	hasInteractiveChildren: !1,
	disableOpacityMasks: !1,
	onScrollPrevious: void 0,
	onScrollNext: void 0,
	offset: void 0,
	offsetType: "percentage"
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/withDeprecatedProps.js
var N = /*#__PURE__*/ function(e) {
	return e.MOVED = "MOVED", e.REMOVED = "REMOVED", e.FORMAT = "FORMAT", e.MOVED_AND_FORMAT = "MOVED_AND_FORMAT", e;
}({});
function ce(e, t, n) {
	class r extends v.Component {
		static displayName = `withDeprecatedProps(${t})`;
		constructor(e) {
			super(e), this.transformProps = this.transformProps.bind(this);
		}
		warn(e) {}
		transformProps(e, r) {
			if (n[r] === void 0) return e[r] = this.props[r], e;
			let { deprType: i, newName: a, expect: o, transform: s, message: c } = n[r];
			switch (i) {
				case N.MOVED:
					this.warn(`${t}: The prop '${r}' has been moved to '${a}'.`), e[a] = this.props[r];
					break;
				case N.REMOVED:
					this.warn(`${t}: The prop '${r}' has been removed. '${c}'`);
					break;
				case N.FORMAT:
					o(this.props[r]) ? e[r] = this.props[r] : (this.warn(`${t}: The prop '${r}' expects a new format. ${c}`), e[r] = s(this.props[r], this.props));
					break;
				case N.MOVED_AND_FORMAT: {
					let n = this.props[r], i = `${t}: The prop '${r}' has been moved to '${a}'`;
					o && !o(n) && (i += " and expects a new format"), i += c ? `. ${c}` : "", this.warn(i), e[a] = s ? s(n, this.props) : n;
					break;
				}
				default: e[r] = this.props[r];
			}
			return e;
		}
		render() {
			let { children: t, ...n } = Object.keys(this.props).reduce(this.transformProps, {});
			return /*#__PURE__*/ v.createElement(e, { ...n }, this.props.children || t);
		}
	}
	return r;
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardBody.js
var le = /*#__PURE__*/ v.forwardRef(({ className: e, children: t, ...n }, r) => /*#__PURE__*/ v.createElement("div", {
	className: (0, _.default)("pgn__card-body", e),
	ref: r,
	...n
}, t)), ue = "card", de = /*#__PURE__*/ v.forwardRef(({ prefix: e, className: t, bgColor: n, textColor: r, borderColor: i, hasBody: a = !1, children: o, as: s = "div", ...c }, l) => {
	let u = (0, _.default)(t, e ? `${e}-${ue}` : ue, n && `bg-${n}`, r && `text-${r}`, i && `border-${i}`);
	return /*#__PURE__*/ v.createElement(s, {
		ref: l,
		...c,
		className: u
	}, a ? /*#__PURE__*/ v.createElement(le, null, o) : o);
}), P = /*#__PURE__*/ (0, v.createContext)({
	orientation: "vertical",
	isLoading: !1,
	variant: "light"
});
function fe({ orientation: e = "vertical", children: t, isLoading: n = !1, variant: r = "light" }) {
	return /*#__PURE__*/ v.createElement(P.Provider, { value: {
		orientation: e,
		isLoading: n,
		variant: r
	} }, t);
}
// node_modules/.pnpm/react-loading-skeleton@3.5.0_react@18.3.1/node_modules/react-loading-skeleton/dist/index.js
var pe = v.createContext({}), F = !0;
function me({ baseColor: e, highlightColor: t, width: n, height: r, borderRadius: i, circle: a, direction: o, duration: s, enableAnimation: c = F, customHighlightBackground: l }) {
	let u = {};
	return o === "rtl" && (u["--animation-direction"] = "reverse"), typeof s == "number" && (u["--animation-duration"] = `${s}s`), c || (u["--pseudo-element-display"] = "none"), (typeof n == "string" || typeof n == "number") && (u.width = n), (typeof r == "string" || typeof r == "number") && (u.height = r), (typeof i == "string" || typeof i == "number") && (u.borderRadius = i), a && (u.borderRadius = "50%"), e !== void 0 && (u["--base-color"] = e), t !== void 0 && (u["--highlight-color"] = t), typeof l == "string" && (u["--custom-highlight-background"] = l), u;
}
function I({ count: e = 1, wrapper: t, className: n, containerClassName: r, containerTestId: i, circle: a = !1, style: o, ...s }) {
	let c = v.useContext(pe), l = { ...s };
	for (let [e, t] of Object.entries(s)) t === void 0 && delete l[e];
	let u = {
		...c,
		...l,
		circle: a
	}, d = {
		...o,
		...me(u)
	}, f = "react-loading-skeleton";
	n && (f += ` ${n}`);
	let p = u.inline ?? !1, m = [], h = Math.ceil(e);
	for (let t = 0; t < h; t++) {
		let n = d;
		if (h > e && t === h - 1) {
			let t = n.width ?? "100%", r = e % 1, i = typeof t == "number" ? t * r : `calc(${t} * ${r})`;
			n = {
				...n,
				width: i
			};
		}
		let r = v.createElement("span", {
			className: f,
			style: n,
			key: t
		}, "‌");
		p ? m.push(r) : m.push(v.createElement(v.Fragment, { key: t }, r, v.createElement("br", null)));
	}
	return v.createElement("span", {
		className: r,
		"data-testid": i,
		"aria-live": "polite",
		"aria-busy": u.enableAnimation ?? F
	}, t ? m.map((e, n) => v.createElement(t, { key: n }, e)) : m);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardHeader.js
var he = 20, L = /*#__PURE__*/ v.forwardRef(({ actions: e, className: t, size: n, subtitle: r, title: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, v.useContext)(P), l = (0, v.useCallback)((e) => {
		if (/*#__PURE__*/ v.isValidElement(e)) {
			let { children: t } = e.props, r = {
				size: n,
				children: Array.isArray(t) ? t.map(l) : l(t)
			};
			return /*#__PURE__*/ v.cloneElement(e, r);
		}
		return e;
	}, [n]);
	return c ? /*#__PURE__*/ v.createElement("div", { className: (0, _.default)("pgn__card-header", t) }, /*#__PURE__*/ v.createElement(I, {
		containerClassName: "pgn__card-header-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ v.createElement("div", {
		className: (0, _.default)("pgn__card-header", t),
		ref: s
	}, /*#__PURE__*/ v.createElement("div", { className: "pgn__card-header-content" }, i && /*#__PURE__*/ v.createElement("div", { className: `pgn__card-header-title-${n}` }, i), r && /*#__PURE__*/ v.createElement("div", { className: `pgn__card-header-subtitle-${n}` }, r)), e && /*#__PURE__*/ v.createElement("div", { className: "pgn__card-header-actions" }, n === "md" ? e : l(e)));
});
L.propTypes = {
	actions: g.default.node,
	className: g.default.string,
	title: g.default.node,
	size: g.default.oneOf(["sm", "md"]),
	subtitle: g.default.node,
	skeletonHeight: g.default.number,
	skeletonWidth: g.default.number
}, L.defaultProps = {
	actions: null,
	className: null,
	size: "md",
	title: null,
	subtitle: null,
	skeletonHeight: he,
	skeletonWidth: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardDivider.js
var ge = /*#__PURE__*/ (0, v.forwardRef)(({ className: e, ...t }, n) => /*#__PURE__*/ v.createElement("div", {
	className: (0, _.default)("pgn__card-divider", e),
	ref: n,
	...t
})), _e = 100, R = /*#__PURE__*/ v.forwardRef(({ className: e, children: t, title: n, actions: r, muted: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, v.useContext)(P);
	return c ? /*#__PURE__*/ v.createElement("div", { className: (0, _.default)("pgn__card-section", e, { "is-muted": i }) }, /*#__PURE__*/ v.createElement(I, {
		containerClassName: "pgn__card-section-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ v.createElement("div", {
		className: (0, _.default)("pgn__card-section", e, { "is-muted": i }),
		ref: s
	}, n && /*#__PURE__*/ v.createElement("div", { className: "pgn__card-section-title" }, n), t, r && /*#__PURE__*/ v.createElement("div", { className: "pgn__card-section-actions" }, r));
});
R.propTypes = {
	className: g.default.string,
	children: g.default.node,
	title: g.default.node,
	actions: g.default.node,
	muted: g.default.bool,
	skeletonHeight: g.default.number,
	skeletonWidth: g.default.number
}, R.defaultProps = {
	children: null,
	className: void 0,
	title: void 0,
	actions: void 0,
	muted: !1,
	skeletonHeight: _e,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFooter.js
var ve = 18, z = /*#__PURE__*/ v.forwardRef(({ children: e, className: t, isStacked: n, textElement: r, skeletonHeight: i, skeletonWidth: a, orientation: o }, s) => {
	let { orientation: c, isLoading: l } = (0, v.useContext)(P), u = o || c, d = `pgn__card-footer ${u}${n ? "-stacked" : ""}`, f = `pgn__card-footer-text ${u}${n ? "-stacked" : ""}`;
	return l ? /*#__PURE__*/ v.createElement("div", { className: (0, _.default)(t, d) }, /*#__PURE__*/ v.createElement(I, {
		containerClassName: "pgn__card-footer-loader",
		height: i,
		width: a
	})) : /*#__PURE__*/ v.createElement("div", {
		className: (0, _.default)(t, d),
		ref: s
	}, r && /*#__PURE__*/ v.createElement("div", { className: f }, r), e);
});
z.propTypes = {
	children: g.default.node,
	className: g.default.string,
	textElement: g.default.node,
	isStacked: g.default.bool,
	orientation: g.default.oneOf(["horizontal", "vertical"]),
	skeletonHeight: g.default.number,
	skeletonWidth: g.default.number
}, z.defaultProps = {
	children: null,
	className: void 0,
	textElement: void 0,
	isStacked: !1,
	orientation: void 0,
	skeletonHeight: ve,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFallbackDefaultImage.js
var B = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXwAAACMCAYAAAB/AhJnAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAH6SURBVHgB7dRBEYBADACxwuDf5j0QUXywiYhc7zk7APzd3gNAgvABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIp4BaNpp2Q/3/wfPkGyXOQAAAABJRU5ErkJggg==", ye = 140, be = 41, V = /*#__PURE__*/ v.forwardRef(({ src: e, fallbackSrc: t, srcAlt: n, logoSrc: r, fallbackLogoSrc: i, logoAlt: a, skeletonHeight: o, skeletonWidth: s, logoSkeleton: c, logoSkeletonHeight: l, logoSkeletonWidth: u, className: d, imageLoadingType: f, skeletonDuringImageLoad: p }, m) => {
	let { orientation: h, isLoading: g } = (0, v.useContext)(P), [y, b] = (0, v.useState)(!1), [x, S] = (0, v.useState)(!1), C = `pgn__card-wrapper-image-cap ${h}`, w = () => /*#__PURE__*/ v.createElement(I, {
		containerClassName: "pgn__card-image-cap-loader",
		height: h === "horizontal" ? "100%" : o,
		width: s
	}), T = () => /*#__PURE__*/ v.createElement(I, {
		containerClassName: "pgn__card-logo-cap",
		height: l,
		width: u
	});
	if (g) return /*#__PURE__*/ v.createElement("div", {
		className: (0, _.default)(C, d),
		"data-testid": "image-loader-wrapper"
	}, w(), c && T());
	let E = (e, t, n) => {
		let { currentTarget: r } = e;
		!t || r.src.endsWith(t) ? n === "imageCap" ? r.src = B : S(!1) : r.src = t;
	};
	return /*#__PURE__*/ v.createElement("div", {
		className: (0, _.default)(d, C),
		ref: m
	}, !!e && /*#__PURE__*/ v.createElement(v.Fragment, null, p && !y && w(), /*#__PURE__*/ v.createElement("img", {
		className: (0, _.default)("pgn__card-image-cap", { show: y }),
		src: e,
		onError: (e) => E(e, t, "imageCap"),
		onLoad: () => b(!0),
		alt: n,
		loading: f
	})), !!r && /*#__PURE__*/ v.createElement(v.Fragment, null, p && !x && T(), /*#__PURE__*/ v.createElement("img", {
		className: (0, _.default)("pgn__card-logo-cap", { show: x }),
		src: r,
		onError: (e) => E(e, i, "logoCap"),
		onLoad: () => S(!0),
		alt: a,
		loading: f
	})));
});
V.propTypes = {
	className: g.default.string,
	src: g.default.string,
	fallbackSrc: g.default.string,
	srcAlt: g.default.string,
	logoSrc: g.default.string,
	fallbackLogoSrc: g.default.string,
	logoAlt: g.default.string,
	skeletonHeight: g.default.number,
	skeletonWidth: g.default.number,
	logoSkeleton: g.default.bool,
	logoSkeletonHeight: g.default.number,
	logoSkeletonWidth: g.default.number,
	imageLoadingType: g.default.oneOf(["eager", "lazy"]),
	skeletonDuringImageLoad: g.default.bool
}, V.defaultProps = {
	src: void 0,
	fallbackSrc: B,
	logoSrc: void 0,
	fallbackLogoSrc: void 0,
	className: void 0,
	srcAlt: void 0,
	logoAlt: void 0,
	skeletonHeight: ye,
	logoSkeleton: !1,
	logoSkeletonHeight: be,
	skeletonWidth: void 0,
	logoSkeletonWidth: void 0,
	imageLoadingType: "eager",
	skeletonDuringImageLoad: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardStatus.js
var H = /*#__PURE__*/ v.forwardRef(({ className: e, children: t, variant: n, icon: r, title: i, actions: a, ...o }, s) => {
	let { isLoading: c } = (0, v.useContext)(P);
	return c ? /*#__PURE__*/ v.createElement("div", {
		className: (0, _.default)("pgn__card-status", e),
		"data-testid": "card-status-skeleton",
		ref: s
	}, /*#__PURE__*/ v.createElement(I, null)) : /*#__PURE__*/ v.createElement("div", {
		className: (0, _.default)("pgn__card-status", `pgn__card-status__${n}`, e),
		ref: s,
		...o
	}, /*#__PURE__*/ v.createElement("div", { className: "pgn__card-status__content" }, r && /*#__PURE__*/ v.createElement(f, {
		className: "pgn__card-status__content-icon",
		src: r
	}), /*#__PURE__*/ v.createElement("div", { className: "pgn__card-status__message-content" }, i && /*#__PURE__*/ v.createElement("div", { className: "pgn__card-status__heading" }, i), t)), !!a && /*#__PURE__*/ v.createElement("div", { className: "pgn__card-status__actions" }, a));
});
H.propTypes = {
	children: g.default.node.isRequired,
	className: g.default.string,
	icon: g.default.func,
	variant: g.default.oneOf([
		"primary",
		"success",
		"danger",
		"warning"
	]),
	title: g.default.oneOfType([g.default.element, g.default.string]),
	actions: g.default.node
}, H.defaultProps = {
	className: void 0,
	icon: void 0,
	variant: "warning",
	title: void 0,
	actions: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardDeck.js
var U = /*#__PURE__*/ v.forwardRef(({ className: e, children: t, columnSizes: r, hasInteractiveChildren: i, canScrollHorizontal: a, hasOverflowScrollItems: o, hasEqualColumnHeights: s }, c) => {
	let l = (0, v.useMemo)(() => v.Children.map(t, (e) => /*#__PURE__*/ v.createElement(n, {
		...r,
		className: (0, _.default)("pgn__card-deck__card-item", { "pgn__card__disable-equal-column-heights": !s })
	}, e)), [
		t,
		r,
		s
	]), u = k(l), d = (0, v.useMemo)(() => o ? u : l, [
		o,
		u,
		l
	]);
	return /*#__PURE__*/ v.createElement("div", { className: (0, _.default)("pgn__card-deck", { "pgn__card-deck-has-horizontal-scroll": a }, e) }, /*#__PURE__*/ v.createElement(S, {
		className: "pgn__card-deck-row",
		tabIndex: i ? -1 : 0,
		ref: c
	}, d));
});
U.propTypes = {
	className: g.default.string,
	children: g.default.node.isRequired,
	columnSizes: g.default.shape({
		xs: g.default.number,
		sm: g.default.number,
		md: g.default.number,
		lg: g.default.number,
		xl: g.default.number
	}),
	hasInteractiveChildren: g.default.bool,
	canScrollHorizontal: g.default.bool,
	hasOverflowScrollItems: g.default.bool,
	hasEqualColumnHeights: g.default.bool
}, U.defaultProps = {
	className: void 0,
	columnSizes: {
		sm: 12,
		lg: 6,
		xl: 4
	},
	hasInteractiveChildren: !1,
	canScrollHorizontal: !0,
	hasOverflowScrollItems: !1,
	hasEqualColumnHeights: !0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselProvider.js
var W = /*#__PURE__*/ (0, v.createContext)();
function G({ columnSizes: e, hasInteractiveChildren: t, canScrollHorizontal: n, children: r, CardCarouselControls: i }) {
	let { overflowRef: a, setOverflowRef: o, isScrolledToStart: s, isScrolledToEnd: c, scrollToPrevious: l, scrollToNext: u } = (0, v.useContext)(A), d = (0, v.useMemo)(() => ({
		overflowRef: a,
		setOverflowRef: o,
		columnSizes: e,
		hasInteractiveChildren: t,
		canScrollHorizontal: n,
		isScrolledToStart: s,
		isScrolledToEnd: c,
		scrollToPrevious: l,
		scrollToNext: u,
		CardCarouselControls: i
	}), [
		a,
		o,
		e,
		t,
		n,
		s,
		c,
		l,
		u,
		i
	]);
	return /*#__PURE__*/ v.createElement(W.Provider, { value: d }, r);
}
G.propTypes = {
	children: g.default.node.isRequired,
	columnSizes: g.default.shape({
		xs: g.default.number,
		sm: g.default.number,
		md: g.default.number,
		lg: g.default.number,
		xl: g.default.number
	}),
	hasInteractiveChildren: g.default.bool,
	canScrollHorizontal: g.default.bool,
	CardCarouselControls: g.default.elementType
}, G.defaultProps = {
	columnSizes: {
		sm: 12,
		lg: 6,
		xl: 4
	},
	hasInteractiveChildren: !1,
	canScrollHorizontal: !0,
	CardCarouselControls: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselTitle.js
function xe({ children: e, as: t, className: n }) {
	let r = t || "h2";
	return /*#__PURE__*/ v.createElement(r, { className: (0, _.default)("pgn__card-carousel-title", n) }, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselSubtitle.js
function Se({ children: e, as: t, className: n }) {
	let r = t || "p";
	return /*#__PURE__*/ v.createElement(r, { className: (0, _.default)("pgn__card-carousel-subtitle", n) }, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/messages.js
var K = l({
	scrollToPrevious: {
		id: "pgn.CardCarousel.scrollToPrevious",
		defaultMessage: "Scroll to previous",
		description: "Accessibility text describing the action for navigating a scrollable carousel to the previous element"
	},
	scrollToNext: {
		id: "pgn.CardCarousel.scrollToNext",
		defaultMessage: "Scroll to next",
		description: "Accessibility text describing the action for navigating a scrollable carousel to the next element"
	}
});
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselControls.js
function Ce() {
	let { isScrolledToStart: e, isScrolledToEnd: t, scrollToPrevious: n, scrollToNext: r } = (0, v.useContext)(W), i = c();
	return e && t ? null : /*#__PURE__*/ v.createElement("div", { className: "pgn__card-carousel-controls" }, /*#__PURE__*/ v.createElement(m, {
		direction: "horizontal",
		gap: 1
	}, /*#__PURE__*/ v.createElement(d, {
		disabled: e,
		src: C,
		iconAs: f,
		alt: i.formatMessage(K.scrollToPrevious),
		onClick: n
	}), /*#__PURE__*/ v.createElement(d, {
		disabled: t,
		src: w,
		iconAs: f,
		alt: i.formatMessage(K.scrollToNext),
		onClick: r
	})));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselHeader.js
var we = (e) => e ? /*#__PURE__*/ (0, v.isValidElement)(e) ? e : /*#__PURE__*/ v.createElement(xe, null, e) : null, Te = (e) => e ? /*#__PURE__*/ (0, v.isValidElement)(e) ? e : /*#__PURE__*/ v.createElement(Se, null, e) : null;
function q({ title: e, subtitle: t }) {
	let { CardCarouselControls: n } = (0, v.useContext)(W), r = n || Ce, i = we(e), a = Te(t);
	return /*#__PURE__*/ v.createElement("div", { className: "pgn__card-carousel-header" }, /*#__PURE__*/ v.createElement("div", null, i, a), /*#__PURE__*/ v.createElement(r, null));
}
q.propTypes = {
	title: g.default.node,
	subtitle: g.default.node
}, q.defaultProps = {
	title: void 0,
	subtitle: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselItems.js
function J({ children: e }) {
	let { columnSizes: t, hasInteractiveChildren: n, canScrollHorizontal: r, setOverflowRef: i } = (0, v.useContext)(W);
	return /*#__PURE__*/ v.createElement(U, {
		ref: i,
		columnSizes: t,
		hasInteractiveChildren: n,
		canScrollHorizontal: r,
		hasOverflowScrollItems: !0
	}, e);
}
J.propTypes = { children: g.default.node.isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarousel.js
function Y({ ariaLabel: e, children: t, title: n, subtitle: r, columnSizes: i, hasInteractiveChildren: a, canScrollHorizontal: o, disableOpacityMasks: s, onScrollPrevious: c, onScrollNext: l, CardCarouselControls: u }) {
	return /*#__PURE__*/ v.createElement(M, {
		disableScroll: !o,
		hasInteractiveChildren: a,
		disableOpacityMasks: s,
		onScrollPrevious: c,
		onScrollNext: l,
		ariaLabel: e
	}, /*#__PURE__*/ v.createElement(G, {
		columnSizes: i,
		hasInteractiveChildren: a,
		canScrollHorizontal: o,
		CardCarouselControls: u
	}, /*#__PURE__*/ v.createElement("div", { className: "pgn__card-carousel" }, /*#__PURE__*/ v.createElement(q, {
		title: n,
		subtitle: r
	}), /*#__PURE__*/ v.createElement(J, null, t))));
}
Y.propTypes = {
	children: g.default.node.isRequired,
	ariaLabel: g.default.string.isRequired,
	title: g.default.node,
	subtitle: g.default.node,
	columnSizes: g.default.shape({
		xs: g.default.number,
		sm: g.default.number,
		md: g.default.number,
		lg: g.default.number,
		xl: g.default.number
	}),
	hasInteractiveChildren: g.default.bool,
	canScrollHorizontal: g.default.bool,
	disableOpacityMasks: g.default.bool,
	onScrollPrevious: g.default.func,
	onScrollNext: g.default.func,
	CardCarouselControls: g.default.elementType
}, Y.defaultProps = {
	title: void 0,
	subtitle: void 0,
	columnSizes: {
		sm: 12,
		lg: 6,
		xl: 4
	},
	hasInteractiveChildren: !1,
	canScrollHorizontal: !0,
	disableOpacityMasks: !1,
	onScrollPrevious: void 0,
	onScrollNext: void 0,
	CardCarouselControls: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/index.js
var Ee = [
	"light",
	"dark",
	"muted"
], X = /*#__PURE__*/ v.forwardRef(({ orientation: e, isLoading: t, className: n, isClickable: r, muted: i, variant: a, ...o }, s) => {
	let c = i ? "muted" : a;
	return /*#__PURE__*/ v.createElement(fe, {
		orientation: e,
		isLoading: t,
		variant: c
	}, /*#__PURE__*/ v.createElement(de, {
		...o,
		className: (0, _.default)(n, "pgn__card", {
			horizontal: e === "horizontal",
			clickable: r,
			[`pgn__card-${c}`]: c
		}),
		ref: s,
		tabIndex: r ? 0 : -1
	}));
});
X.propTypes = {
	className: g.default.string,
	orientation: g.default.oneOf(["vertical", "horizontal"]),
	isClickable: g.default.bool,
	isLoading: g.default.bool,
	variant: g.default.oneOf(Ee),
	muted: g.default.bool
}, X.defaultProps = {
	...de.defaultProps,
	className: void 0,
	orientation: "vertical",
	isClickable: !1,
	variant: "light",
	isLoading: !1
};
var Z = ce(X, "Card", { muted: {
	deprType: N.REMOVED,
	message: "Use \"variant\" prop instead, i.e. variant=\"muted\""
} });
Z.Status = H, Z.Header = L, Z.Divider = ge, Z.Section = R, Z.Footer = z, Z.ImageCap = V, Z.Context = P, Z.Body = le;
// src/card/common/student-ui/ContentHighlight.tsx
var Q = r();
function De({ title: e, subtitle: t, description: n, orientation: r }) {
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: `content-highlight ${r === "HORIZONTAL" ? "content-highlight--horizontal" : "content-highlight--vertical"}`,
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h4", {
				className: "content-highlight-subtitle text-accent",
				children: t
			}),
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "content-highlight-title",
				children: e
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "content-highlight-description",
				children: n
			})
		]
	});
}
// src/card/common/student-ui/MaterialIcon.tsx
function Oe({ name: e, bg: t, fg: n, size: r }) {
	let i = `${r === "sm" ? "p-2" : "p-3"} ${t || "bg-secondary-500"} ${n || "text-light-100"} rounded-circle`, a = r === "sm" ? "2.5rem" : "3.5rem";
	return /* @__PURE__ */ (0, Q.jsx)("div", {
		className: i,
		style: {
			width: a,
			height: a
		},
		children: /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "material-icons-outlined",
			children: e
		})
	});
}
// src/card/common/student-ui/RichList.tsx
function ke({ items: e }) {
	return /* @__PURE__ */ (0, Q.jsx)("div", {
		className: "rich-list",
		children: e.map((t, n) => /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "rich-list-item",
			children: [/* @__PURE__ */ (0, Q.jsxs)(m, {
				direction: "horizontal",
				className: "rich-list-row",
				children: [/* @__PURE__ */ (0, Q.jsx)(Oe, { name: t.icon }), /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "rich-list-content",
					children: [/* @__PURE__ */ (0, Q.jsx)("h4", {
						className: "rich-list-title",
						children: t.title
					}), /* @__PURE__ */ (0, Q.jsx)("p", {
						className: "rich-list-description",
						children: t.description
					})]
				})]
			}), n < e.length - 1 && /* @__PURE__ */ (0, Q.jsx)("hr", { className: "rich-list-divider" })]
		}, n))
	});
}
// src/card/common/student-ui/HoverList.tsx
function Ae({ items: e }) {
	let [t, n] = (0, v.useState)(null);
	return /* @__PURE__ */ (0, Q.jsx)("ol", {
		className: "hover-list",
		children: e.map((e, r) => /* @__PURE__ */ (0, Q.jsx)("li", {
			className: `hover-list-item ${t === r ? "is-active" : ""}`,
			onClick: () => n(t === r ? null : r),
			children: /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "hover-list-content-wrapper",
				children: [/* @__PURE__ */ (0, Q.jsx)("div", {
					className: "hover-list-description",
					"aria-hidden": t === r,
					style: t === r ? {
						visibility: "hidden",
						opacity: 0
					} : {},
					children: e.description
				}), e.hoverContent && /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "hover-content",
					"aria-hidden": t !== r,
					style: t === r ? {
						visibility: "visible",
						opacity: 1
					} : {},
					children: [e.icon && /* @__PURE__ */ (0, Q.jsx)(Oe, {
						name: e.icon,
						size: "sm",
						fg: "text-primary-500",
						bg: "bg-light-100"
					}), /* @__PURE__ */ (0, Q.jsx)("div", {
						className: "hover-content-text",
						children: e.hoverContent
					})]
				})]
			})
		}, r))
	});
}
// src/card/common/student-ui/ComplexCard.tsx
var je = ({ orientation: e, secondaryContent: t, children: n }) => {
	let r = null;
	switch (t?.kind) {
		case "IMAGE": {
			let e = t;
			return e.useAsBackground ? n : /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(Z.ImageCap, {
				src: e.location,
				srcAlt: e.altText
			}), n] });
		}
		case "CONTENT_HIGHLIGHT":
			r = /* @__PURE__ */ (0, Q.jsx)(De, {
				...t,
				orientation: e
			});
			break;
		case "RICH_LIST":
			r = /* @__PURE__ */ (0, Q.jsx)(ke, { ...t });
			break;
		default: return n;
	}
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: e === "HORIZONTAL" ? "complex-card-layout complex-card-layout--horizontal" : "complex-card-layout complex-card-layout--vertical",
		children: [/* @__PURE__ */ (0, Q.jsx)("div", {
			className: "complex-card-layout-panel complex-card-layout-panel--primary",
			children: n
		}), /* @__PURE__ */ (0, Q.jsx)("div", {
			className: "complex-card-layout-panel complex-card-layout-panel--secondary",
			children: r
		})]
	});
};
function Me({ orientation: e, data: t }) {
	let n = t.secondaryContent?.kind === "IMAGE" ? t.secondaryContent : null, r = n?.useAsBackground ?? !1, i = r ? { "--ccblk-card-background-image": `url("${n?.location}")` } : void 0;
	return /* @__PURE__ */ (0, Q.jsx)(Z, {
		orientation: e.toLowerCase(),
		className: "complex-card" + (r ? " complex-card--image-background" : ""),
		style: i,
		children: /* @__PURE__ */ (0, Q.jsx)(je, {
			orientation: e,
			secondaryContent: t.secondaryContent,
			children: /* @__PURE__ */ (0, Q.jsxs)(Z.Body, {
				className: t.secondaryContent?.kind === "IMAGE" && e === "HORIZONTAL" && !r ? "complex-card-body complex-card-body--horizontal-image" : "complex-card-body",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(Z.Header, {
						title: t.title,
						subtitle: t.subtitle
					}),
					t.description && /* @__PURE__ */ (0, Q.jsx)(Z.Section, { children: t.description }),
					t.ctaLabel && t.ctaLink && /* @__PURE__ */ (0, Q.jsx)(Z.Section, {
						className: "complex-card-cta-section",
						children: /* @__PURE__ */ (0, Q.jsx)(u, {
							variant: "accent",
							className: "complex-card-cta-button rounded-pill",
							href: t.ctaLink,
							target: "_blank",
							rel: "noopener noreferrer",
							children: /* @__PURE__ */ (0, Q.jsx)("strong", { children: t.ctaLabel })
						})
					}),
					t.secondaryContent?.kind === "HOVER_LIST" && /* @__PURE__ */ (0, Q.jsx)(Z.Section, { children: /* @__PURE__ */ (0, Q.jsx)(Ae, { ...t.secondaryContent }) })
				]
			})
		})
	});
}
// src/card/card-carousel/student-ui/CarouselCardCountContext.ts
var Ne = (0, v.createContext)(0), $ = l({
	previousCard: {
		id: "cardCarousel.navigation.previousCard",
		defaultMessage: "Previous card",
		description: "Accessible label of the arrow button that scrolls the card carousel back by one card."
	},
	nextCard: {
		id: "cardCarousel.navigation.nextCard",
		defaultMessage: "Next card",
		description: "Accessible label of the arrow button that scrolls the card carousel forward by one card."
	},
	chooseCard: {
		id: "cardCarousel.navigation.chooseCard",
		defaultMessage: "Choose a card",
		description: "Accessible label of the group of dot buttons, one per card, below the card carousel."
	},
	goToCard: {
		id: "cardCarousel.navigation.goToCard",
		defaultMessage: "Go to card {position} of {total}",
		description: "Accessible label of a dot button that scrolls the card carousel to one card. {position} is the card number, {total} the number of cards."
	},
	currentCard: {
		id: "cardCarousel.navigation.currentCard",
		defaultMessage: "Card {position} of {total}",
		description: "Screen reader announcement after the card carousel settles on a card. {position} is the card number, {total} the number of cards."
	}
}), Pe = ".pgn__overflow-scroll-item", Fe = 120, Ie = "onscrollend" in globalThis, Le = (e) => Array.from(e.querySelectorAll(Pe)), Re = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", ze = (e) => {
	let t = Le(e), n = 0, r = Infinity;
	return t.forEach((t, i) => {
		let a = Math.abs(t.offsetLeft - e.scrollLeft);
		a < r && (r = a, n = i);
	}), n;
};
function Be() {
	let { overflowRef: e, isScrolledToStart: t, isScrolledToEnd: n } = (0, v.useContext)(A), r = (0, v.useContext)(Ne), [i, a] = (0, v.useState)(0), o = c(), [s, l] = (0, v.useState)(null), u = (0, v.useRef)(null), p = (0, v.useRef)(0), m = (0, v.useRef)(null), h = (0, v.useRef)(null);
	(0, v.useEffect)(() => {
		if (!e) return;
		let t = 0, n, r = () => {
			let t = u.current ?? ze(e);
			u.current = null, a(t), t !== p.current && (p.current = t, l(t));
		}, i = () => {
			u.current === null && !t && (t = requestAnimationFrame(() => {
				t = 0, a(ze(e));
			})), Ie || (clearTimeout(n), n = setTimeout(r, Fe));
		};
		return e.addEventListener("scroll", i, { passive: !0 }), e.addEventListener("scrollend", r), () => {
			cancelAnimationFrame(t), clearTimeout(n), e.removeEventListener("scroll", i), e.removeEventListener("scrollend", r);
		};
	}, [e]), (0, v.useEffect)(() => {
		let e = m.current?.getRootNode()?.activeElement;
		t && e === m.current ? h.current?.focus() : n && e === h.current && m.current?.focus();
	}, [t, n]);
	let g = (0, v.useCallback)((t) => {
		if (!e) return;
		let n = Le(e)[t];
		if (!n) return;
		a(t);
		let r = e.scrollWidth - e.clientWidth, i = Math.min(n.offsetLeft, Math.max(r, 0));
		Math.abs(i - e.scrollLeft) < 1 ? u.current = null : (u.current = t, e.scrollTo({
			left: i,
			behavior: Re()
		}));
	}, [e]), _ = Math.min(i, r - 1), y = (e) => {
		let t = u.current ?? _;
		g(Math.min(Math.max(t + e, 0), r - 1));
	};
	return r < 2 || t && n ? null : /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "card-carousel-navigation",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(d, {
				ref: m,
				className: "card-carousel-navigation__arrow",
				size: "sm",
				src: C,
				iconAs: f,
				alt: o.formatMessage($.previousCard),
				disabled: t,
				onClick: () => y(-1)
			}),
			/* @__PURE__ */ (0, Q.jsx)("nav", {
				className: "card-carousel-navigation__dots",
				"aria-label": o.formatMessage($.chooseCard),
				children: Array.from({ length: r }, (e, t) => /* @__PURE__ */ (0, Q.jsx)("button", {
					type: "button",
					className: "card-carousel-navigation__dot",
					"aria-label": o.formatMessage($.goToCard, {
						position: t + 1,
						total: r
					}),
					"aria-current": t === _ ? "true" : void 0,
					onClick: () => g(t)
				}, t))
			}),
			/* @__PURE__ */ (0, Q.jsx)(d, {
				ref: h,
				className: "card-carousel-navigation__arrow",
				size: "sm",
				src: w,
				iconAs: f,
				alt: o.formatMessage($.nextCard),
				disabled: n,
				onClick: () => y(1)
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "sr-only",
				role: "status",
				"aria-live": "polite",
				children: s !== null && o.formatMessage($.currentCard, {
					position: s + 1,
					total: r
				})
			})
		]
	});
}
// src/card/card-carousel/student-ui/StudentUI.tsx
function Ve({ initData: { cards: e, displayName: t, backgroundColor: n } }) {
	let r = {
		sm: 12,
		md: 8,
		lg: 6,
		xl: 6
	}, i = {
		sm: 12,
		md: 10,
		lg: 10,
		xl: 11
	}, a = { sm: 12 };
	return e.length > 1 && (a = e.some((e) => e.orientation === "HORIZONTAL") ? i : r), /* @__PURE__ */ (0, Q.jsx)("div", {
		className: "card-carousel-xblock",
		style: { backgroundColor: n },
		children: /* @__PURE__ */ (0, Q.jsx)("div", {
			className: "card-carousel-container",
			children: /* @__PURE__ */ (0, Q.jsx)(Ne.Provider, {
				value: e.length,
				children: /* @__PURE__ */ (0, Q.jsx)(Y, {
					ariaLabel: t,
					title: t ? /* @__PURE__ */ (0, Q.jsx)("h3", { children: t }) : "",
					canScrollHorizontal: !0,
					disableOpacityMasks: !0,
					columnSizes: a,
					CardCarouselControls: Be,
					children: e.map((e, t) => /* @__PURE__ */ (0, Q.jsx)(Me, {
						orientation: e.orientation,
						data: e
					}, t))
				})
			})
		})
	});
}
// src/card/card-carousel/student-ui/main.css?inline
var He = ".complex-card{--ccblk-typography-headings-color:var(--card-heading-color,inherit);--ccblk-card-padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));--ccblk-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px));--ccblk-card-radius-lg:var(--card-radius,var(--pgn-size-border-radius-lg,24px));height:100%}.complex-card .text-accent{color:var(--card-badge-color,var(--pgn-color-accent-a))}.complex-card .btn-accent{background-color:var(--card-badge-background-color,var(--pgn-color-accent-a));color:var(--card-inverse-color,var(--pgn-color-light-100));background-image:unset}.complex-card.complex-card--image-background{background-image:var(--ccblk-card-background-image);color:var(--card-inverse-color,var(--pgn-color-light-100));--ccblk-typography-headings-color:var(--card-inverse-color,var(--pgn-color-light-100));background-position:50%;background-repeat:no-repeat;background-size:cover;position:relative;overflow:hidden}.complex-card.complex-card--image-background:before{content:\"\";z-index:0;pointer-events:none;background:#00000073;position:absolute;inset:0}.complex-card.complex-card--image-background>*{z-index:1;position:relative}.complex-card.complex-card--image-background .pgn__card-section,.complex-card.complex-card--image-background .pgn__card-header-subtitle-md{color:var(--card-inverse-color,var(--pgn-color-light-100))}.complex-card .pgn__card{height:100%}.complex-card .pgn__card.horizontal{column-gap:var(--ccblk-grid-gap)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal,.complex-card .pgn__card .complex-card-body--horizontal-image{flex:0 0 calc(50% - var(--ccblk-grid-gap) / 2);max-width:calc(50% - var(--ccblk-grid-gap) / 2)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal .pgn__card-image-cap{object-fit:cover;width:100%;max-width:100%;height:100%}.complex-card .pgn__card .pgn__card-header .pgn__card-header-content{margin-top:var(--card-item-spacing,var(--pgn-spacing-card-spacer-x))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-title-md{font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family));color:var(--ccblk-typography-headings-color);font-size:var(--card-heading-font-size,var(--pgn-typography-font-size-h4-base))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-subtitle-md{color:var(--ccblk-typography-headings-color);font-size:var(--card-body-font-size,var(--pgn-typography-font-size-base));font-weight:700;font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family))}.complex-card .complex-card-body{padding:var(--ccblk-card-padding)}.complex-card .complex-card-layout{width:100%;height:100%}.complex-card .complex-card-layout--horizontal{column-gap:var(--ccblk-grid-gap);grid-template-columns:minmax(0,1fr) minmax(0,1fr);display:grid}.complex-card .complex-card-layout--vertical{flex-direction:column;justify-content:space-between;display:flex}.complex-card .complex-card-layout-panel{min-width:0}.complex-card .complex-card-layout-panel--primary,.complex-card .complex-card-layout-panel--secondary{flex:auto}.complex-card .complex-card-cta-section{justify-content:flex-end;display:flex}.complex-card .complex-card-cta-button{padding-inline:var(--ccblk-card-button-padding-inline,32px)}.content-highlight{height:100%;padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));background-color:var(--card-accent-background-color,var(--pgn-color-primary-500))}.content-highlight--horizontal{border-top-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight--vertical{border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-left-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight-subtitle,.content-highlight-title,.content-highlight-description{margin-top:0}.content-highlight-title{margin-bottom:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px));color:var(--card-inverse-color,var(--pgn-color-light-100))}.content-highlight-description{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-bottom:0}.rich-list{padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px))}.rich-list-content{margin-left:var(--card-section-gap,var(--pgn-spacing-spacer-4,24px))}.rich-list-title{margin-top:0}.rich-list-description{margin-bottom:0}.rich-list-divider{margin-block:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px))}.horizontal .hover-list{column-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.hover-list-description,.hover-content{padding:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)))}.hover-list-content-wrapper{min-height:calc(( var(--card-spacer-base,var(--pgn-spacing-spacer-base)) + var(--card-body-font-size,var(--pgn-typography-font-size-base)) * var(--card-body-line-height,var(--pgn-typography-line-height-base)) ) * 2);position:relative}.hover-list-description{opacity:1;visibility:visible;z-index:0}.hover-content{background-color:var(--card-accent-background-color,var(--pgn-color-primary-500));width:100%;color:var(--card-inverse-color,var(--pgn-color-light-100));border-radius:var(--card-radius-sm,var(--pgn-size-border-radius-base));opacity:0;visibility:hidden;z-index:10;align-items:center;display:flex;position:absolute;top:0;left:0}.hover-list-item:has(.hover-content){cursor:pointer}:is(.hover-list-item:has(.hover-content):hover,.hover-list-item:has(.hover-content).is-active){margin-left:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)) * -2.5);list-style:none}.hover-list-item:has(.hover-content):hover .hover-list-description{opacity:0;visibility:hidden}.hover-list-item:has(.hover-content):hover .hover-content{opacity:1;visibility:visible}.hover-content-icon-wrapper{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-right:var(--card-spacer-base,var(--pgn-spacing-spacer-base))}.hover-content-text{margin-left:var(--card-row-gap,var(--pgn-spacing-spacer-2,8px))}.material-icons-outlined{text-transform:none;letter-spacing:normal;word-wrap:normal;white-space:nowrap;-webkit-font-smoothing:antialiased;text-rendering:optimizelegibility;-moz-osx-font-smoothing:grayscale;font-feature-settings:\"liga\";direction:ltr;font-family:Material Icons Outlined;font-size:24px;font-style:normal;font-weight:400;line-height:1;display:inline-block}.card-carousel-xblock *,.card-carousel-xblock :before,.card-carousel-xblock :after{box-sizing:border-box}.card-carousel-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-carousel-container .pgn__card-carousel-title{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-carousel-container .pgn__overflow-scroll-overflow-container{scrollbar-width:none}.card-grid-xblock{--card-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-xblock *,.card-grid-xblock :before,.card-grid-xblock :after{box-sizing:border-box}.card-grid-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-grid-description-row,.card-grid-footer-row,.card-grid-cards-row{margin-inline:calc(var(--card-grid-gap) / -2)}.card-grid-description-row>[class*=col],.card-grid-footer-row>[class*=col],.card-grid-card-column{padding-inline:calc(var(--card-grid-gap) / 2)}.card-grid-description-row{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-cards-row{row-gap:var(--card-grid-gap)}.card-grid-card-column{display:flex}.card-grid-xblock--vertical .card-grid-cards-row{gap:var(--card-grid-gap);grid-template-columns:minmax(0,1fr);grid-auto-rows:auto fit-content(0);margin-inline:0;display:grid}.card-grid-xblock--vertical .card-grid-card-column{grid-template-rows:subgrid;grid-row:span 2;row-gap:0;min-width:0;max-width:none;margin-left:0;padding-inline:0;display:grid}.card-grid-xblock--vertical .card-grid-card-column>.complex-card{grid-row:1/-1;min-width:0}.card-grid-xblock--vertical .card-grid-card-column--highlight :is(.complex-card,.complex-card-layout--vertical){grid-template-rows:subgrid;grid-row:1/-1;grid-template-columns:minmax(0,1fr);row-gap:0;height:auto;display:grid}.card-grid-xblock--vertical .card-grid-card-column:not(.card-grid-card-column--highlight)>.complex-card{min-height:0}@media (width>=768px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(4,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column{grid-column:span 2}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:2/span 2}}@media (width>=992px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(6,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:3/span 2}.card-grid-xblock--vertical .card-grid-card-column:first-child:nth-last-child(2){grid-column:2/span 2}}.card-grid-footer-row{margin-top:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-description,.card-grid-footer-description{line-height:var(--card-body-line-height,var(--pgn-typography-line-height-base,1.5))}.card-grid-description>:last-child,.card-grid-footer-description>:last-child{margin-bottom:0}.card-carousel-xblock .card-carousel-container .pgn__card-carousel{flex-direction:column;display:flex}.card-carousel-xblock .card-carousel-container .pgn__card-carousel-header{display:contents}.card-carousel-xblock .card-carousel-container .pgn__card-deck{order:1}.card-carousel-xblock .card-carousel-navigation{justify-content:center;align-items:center;gap:var(--pgn-spacing-spacer-4-5,2rem);margin-top:var(--card-section-gap,var(--pgn-spacing-spacer-3,1rem));order:2;display:flex}.card-carousel-xblock .card-carousel-navigation__dots{justify-content:center;gap:var(--pgn-spacing-spacer-4,1.5rem);flex-wrap:wrap;display:flex}.card-carousel-xblock .card-carousel-navigation__arrow,.card-carousel-xblock .card-carousel-navigation__dot{touch-action:manipulation;transition:box-shadow .15s ease-out,scale .15s ease-out,background-color .15s ease-out}.card-carousel-xblock .card-carousel-navigation__arrow:focus-visible,.card-carousel-xblock .card-carousel-navigation__dot:focus-visible{outline:2px solid var(--ccblk-color-nav-focus-ring,var(--pgn-color-white));outline-offset:2px;box-shadow:0 0 0 6px var(--ccblk-color-nav-focus-ring-contrast,var(--pgn-color-theme-default-primary))}.card-carousel-xblock .card-carousel-navigation__arrow.btn-icon{background-color:var(--ccblk-color-nav-arrow-bg,var(--pgn-color-white));color:var(--ccblk-color-nav-arrow-icon,var(--pgn-color-theme-default-primary));border-radius:50%}.card-carousel-xblock .card-carousel-navigation__arrow.btn-icon:hover:not(:disabled){background-color:var(--ccblk-color-nav-arrow-bg-hover,var(--pgn-color-theme-bg-primary));color:var(--ccblk-color-nav-arrow-icon-hover,var(--pgn-color-theme-hover-primary))}.card-carousel-xblock .card-carousel-navigation__arrow.btn-icon:active:not(:disabled){scale:.94}.card-carousel-xblock .card-carousel-navigation__arrow.btn-icon:disabled{opacity:.4}.card-carousel-xblock .card-carousel-navigation__dot{box-sizing:content-box;width:.875rem;height:.875rem;box-shadow:inset 0 0 0 2px var(--ccblk-color-nav-dot-border,var(--pgn-color-theme-default-primary));cursor:pointer;background-color:#0000;background-clip:padding-box;border:.375rem solid #0000;border-radius:50%;padding:0}.card-carousel-xblock .card-carousel-navigation__dot:hover:not([aria-current=true]){background-color:var(--ccblk-color-nav-dot-bg-hover,color-mix(in srgb, var(--ccblk-color-nav-dot-active,var(--pgn-color-theme-default-primary)) 50%, transparent));box-shadow:inset 0 0 0 2px var(--ccblk-color-nav-dot-border-hover,var(--ccblk-color-nav-dot-active,var(--pgn-color-theme-default-primary)))}.card-carousel-xblock .card-carousel-navigation__dot[aria-current=true]{background-color:var(--ccblk-color-nav-dot-active,var(--pgn-color-theme-default-primary));box-shadow:none;scale:1.15}.card-carousel-xblock .card-carousel-navigation__dot:focus-visible{box-shadow:inset 0 0 0 2px var(--ccblk-color-nav-dot-border,var(--pgn-color-theme-default-primary)), 0 0 0 6px var(--ccblk-color-nav-focus-ring-contrast,var(--pgn-color-theme-default-primary))}.card-carousel-xblock .card-carousel-navigation__dot:hover:focus-visible:not([aria-current=true]){box-shadow:inset 0 0 0 2px var(--ccblk-color-nav-dot-border-hover,var(--ccblk-color-nav-dot-active,var(--pgn-color-theme-default-primary))), 0 0 0 6px var(--ccblk-color-nav-focus-ring-contrast,var(--pgn-color-theme-default-primary))}.card-carousel-xblock .card-carousel-navigation__dot[aria-current=true]:hover{background-color:var(--ccblk-color-nav-dot-active-hover,var(--pgn-color-theme-hover-primary))}.card-carousel-xblock .card-carousel-navigation__dot[aria-current=true]:focus-visible{box-shadow:0 0 0 6px var(--ccblk-color-nav-focus-ring-contrast,var(--pgn-color-theme-default-primary))}@media (prefers-reduced-motion:reduce){.card-carousel-xblock .card-carousel-navigation__arrow,.card-carousel-xblock .card-carousel-navigation__dot{transition:none}}", Ue = (e, t, n) => {
	s({
		runtime: t,
		element: e,
		config: n.config,
		styles: He
	})(/* @__PURE__ */ (0, Q.jsx)(Ve, {
		runtime: t,
		initData: n.data
	}));
};
export { Ue as renderBlock };
