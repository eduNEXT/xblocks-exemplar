import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { F as t, H as n, I as r, K as i, Q as a, U as o, V as s, X as c, Z as l, a as u, k as d, l as f, lt as p, n as m, o as h, s as g, t as _ } from "./Stack-CnyBVjdk.js";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Row.js
var v = /* @__PURE__ */ e(t()), y = /* @__PURE__ */ e(o()), b = /* @__PURE__ */ e(p()), x = [
	"bsPrefix",
	"className",
	"noGutters",
	"as"
], S = [
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], C = { noGutters: !1 }, w = /*#__PURE__*/ b.forwardRef(function(e, t) {
	var i = e.bsPrefix, a = e.className, o = e.noGutters, c = e.as, l = c === void 0 ? "div" : c, u = s(e, x), d = r(i, "row"), f = d + "-cols", p = [];
	return S.forEach(function(e) {
		var t = u[e];
		delete u[e];
		var n = typeof t == "object" && t ? t.cols : t, r = e === "xs" ? "" : "-" + e;
		n != null && p.push("" + f + r + "-" + n);
	}), /*#__PURE__*/ b.createElement(l, n({ ref: t }, u, { className: y.default.apply(void 0, [
		a,
		d,
		o && "no-gutters"
	].concat(p)) }));
});
w.displayName = "Row", w.defaultProps = C;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/icons/es5/ArrowBack.js
var T = (e) => /*#__PURE__*/ b.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ b.createElement("path", {
	d: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2Z",
	fill: "currentColor"
})), E = (e) => /*#__PURE__*/ b.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ b.createElement("path", {
	d: "m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8Z",
	fill: "currentColor"
})), ee = "pgn__overflow-scroll-item", D = (e) => e?.offsetLeft || 0, te = ({ overflowRef: e, activeChildElementIndex: t, childrenElements: n, scrollAnimationBehavior: r = "smooth", onScrollPrevious: i, onScrollNext: a, onChangeOffset: o, currentOffset: s, offset: c, offsetType: l = "percentage" }) => {
	let u = (0, b.useCallback)((e, t, n) => {
		let r = parseInt(e, 10);
		return t === "percentage" ? Math.round(r / 100 * n) : r;
	}, []);
	return {
		scrollToPrevious: (0, b.useCallback)(() => {
			if (!e) return;
			let a = (e) => e <= 0 ? n[0] : n[e], d = t - 1, f = D(a(d));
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
		scrollToNext: (0, b.useCallback)(() => {
			if (!e) return;
			let i = n.length - 1, d = t + 1, f = d >= i, p = D(f ? n[i] : n[d]);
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
}, ne = "pgn__overflow-scroll-overflow-container", re = "linear-gradient(to right, var(--pgn-color-overflow-scroll-opacity-mask-transparent) 0%, black 10%", ie = "linear-gradient(to right, black 90%, var(--pgn-color-overflow-scroll-opacity-mask-transparent) 100%", ae = "linear-gradient(to right, var(--pgn-color-overflow-scroll-opacity-mask-transparent) 0%, black 10%, black 90%, var(--pgn-color-overflow-scroll-opacity-mask-transparent) 100%)", oe = ({ overflowRef: e, hasInteractiveChildren: t, disableScroll: n, disableOpacityMasks: r, isScrolledToStart: i, isScrolledToEnd: a }) => {
	(0, b.useEffect)(() => {
		if (!e) return;
		t && e.tabIndex !== "-1" && (e.tabIndex = "-1"), !t && e.tabIndex !== "0" && (e.tabIndex = "0");
		let o = globalThis.getComputedStyle(e), s = o.getPropertyValue("position"), c = o.getPropertyValue("overflow-x");
		if (e.classList.contains("pgn__overflow-scroll-overflow-container") || e.classList.add(ne), s !== "relative" && (e.style.position = "relative"), n && c !== "hidden" && (e.style.overflowX = "hidden"), !n && c !== "scroll" && (e.style.overflowX = "scroll"), r) e.style.removeProperty("mask-image"), e.style.removeProperty("webkit-mask-image");
		else {
			let t = (() => {
				if (i && !a) return ie;
				if (!i && a) return re;
				if (!i && !a) return ae;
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
}, O = (e) => e ? Math.abs(Math.round(e.scrollLeft)) : 0, se = ({ overflowRef: e, childrenElements: t, activeChildElementIndex: n, onActiveChildElementIndexChange: r, disableScroll: i, onOverflowElementScrollLeftChange: a }) => {
	let [o, s] = (0, b.useState)(!1), [c, l] = (0, b.useState)(0), u = (0, b.useCallback)(({ isScrollingLeft: i }) => {
		let a = (e) => i ? e.offsetLeft : e.offsetLeft + e.offsetWidth;
		for (let i = 0; i < t.length; i++) {
			let o = t[i];
			if (a(o) > O(e)) {
				i !== n && r(i);
				break;
			}
		}
	}, [
		n,
		t,
		e,
		r
	]), d = (0, b.useCallback)((t) => {
		if (!e?.current || i) return;
		let n = t.deltaX < 0;
		u({ isScrollingLeft: n });
	}, [
		e,
		i,
		u
	]), f = (0, b.useCallback)(() => {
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
	]), p = (0, b.useCallback)(() => {
		let t = O(e);
		a(t), o && (u({ isScrollingLeft: t < c }), l(t));
	}, [
		o,
		e,
		u,
		c,
		a
	]), m = (0, b.useCallback)(() => {
		let t = O(e);
		l(t), s(!0);
	}, [e]), h = (0, b.useCallback)(() => {
		s(!1);
	}, []), g = (0, b.useCallback)((t) => {
		if (t.key === "ArrowLeft" || t.key === "ArrowRight") {
			let t = O(e);
			l(t);
		}
	}, [e]), _ = (0, b.useCallback)((t) => {
		if (t.key === "ArrowLeft" || t.key === "ArrowRight") {
			let t = e.scrollLeft < c;
			u({ isScrollingLeft: t });
		}
	}, [
		e,
		c,
		u
	]);
	return (0, b.useEffect)(() => {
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
}, ce = ({ element: e, childQuerySelector: t }) => {
	if (!e) return [];
	let n = t || ".pgn__overflow-scroll-item", r = [...e.querySelectorAll(n)];
	return r.length, r;
}, le = ({ overflowRef: e, childQuerySelector: t, onScrollPrevious: n, onScrollNext: r, hasInteractiveChildren: i = !1, disableScroll: a = !1, disableOpacityMasks: o = !1, scrollAnimationBehavior: s = "smooth", offset: c, offsetType: l = "percentage" }) => {
	let [u, d] = (0, b.useState)(0), [f, p] = (0, b.useState)(!0), [m, h] = (0, b.useState)(!0), [g, _] = (0, b.useState)(0), v = ce({
		element: e,
		childQuerySelector: t
	});
	(0, b.useEffect)(() => {
		if (!e) return;
		let n = ce({
			element: e,
			childQuerySelector: t
		}).reduce((e, t) => e + t.offsetWidth, 0), r = Math.max(v[0]?.offsetLeft, 0);
		p(g <= r);
		let i = O(e), a = n > e.getBoundingClientRect().width || !1, o = i >= e.scrollWidth - e.clientWidth;
		h(!(a && !o));
	}, [
		e,
		t,
		f,
		m,
		g,
		v
	]);
	let [y, x] = (0, b.useState)(0);
	se({
		overflowRef: e,
		childrenElements: v,
		activeChildElementIndex: y,
		onActiveChildElementIndexChange: (0, b.useCallback)((e) => {
			x(e);
		}, []),
		disableScroll: a,
		onOverflowElementScrollLeftChange: (0, b.useCallback)((e) => {
			_(e);
		}, [])
	}), oe({
		overflowRef: e,
		hasInteractiveChildren: i,
		disableScroll: a,
		disableOpacityMasks: o,
		isScrolledToStart: f,
		isScrolledToEnd: m
	});
	let { scrollToPrevious: S, scrollToNext: C } = te({
		overflowRef: e,
		activeChildElementIndex: y,
		childrenElements: v,
		scrollAnimationBehavior: s,
		onScrollPrevious: (0, b.useCallback)(() => {
			x((e) => Math.max(e - 1, 0)), n && n();
		}, [n]),
		onScrollNext: (0, b.useCallback)(() => {
			x((e) => Math.min(e + 1, v.length - 1)), r && r();
		}, [v, r]),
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
		activeChildElementIndex: y
	};
}, k = (e) => (0, b.useMemo)(() => b.Children.map(b.Children.toArray(e), (e) => (0, b.cloneElement)(e, { className: (0, y.default)(ee, e.props.className) })), [e]), A = /*#__PURE__*/ (0, b.createContext)();
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/OverflowScroll/OverflowScrollItems.js
function j({ children: e }) {
	return k(e);
}
j.propTypes = { children: v.default.node.isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/OverflowScroll/OverflowScroll.js
function M({ ariaLabel: e, children: t, childQuerySelector: n, hasInteractiveChildren: r, disableScroll: i, disableOpacityMasks: a, onScrollPrevious: o, onScrollNext: s, offset: c, offsetType: l }) {
	let [u, d] = (0, b.useState)(), { isScrolledToStart: f, isScrolledToEnd: p, scrollToPrevious: m, scrollToNext: h } = le({
		childQuerySelector: n,
		hasInteractiveChildren: r,
		disableScroll: i,
		disableOpacityMasks: a,
		onScrollPrevious: o,
		onScrollNext: s,
		overflowRef: u,
		offset: c,
		offsetType: l
	}), g = (0, b.useMemo)(() => ({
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
	return /*#__PURE__*/ b.createElement("div", {
		className: "pgn__overflow-scroll",
		role: "region",
		"aria-label": e
	}, /*#__PURE__*/ b.createElement(A.Provider, { value: g }, t));
}
M.Items = j, M.propTypes = {
	ariaLabel: v.default.string.isRequired,
	children: v.default.node.isRequired,
	childQuerySelector: v.default.string,
	hasInteractiveChildren: v.default.bool,
	disableScroll: v.default.bool,
	disableOpacityMasks: v.default.bool,
	onScrollPrevious: v.default.func,
	onScrollNext: v.default.func,
	offset: v.default.oneOfType([v.default.number, v.default.string]),
	offsetType: v.default.oneOf(["percentage", "fixed"])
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
function ue(e, t, n) {
	class r extends b.Component {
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
			return /*#__PURE__*/ b.createElement(e, { ...n }, this.props.children || t);
		}
	}
	return r;
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardBody.js
var P = /*#__PURE__*/ b.forwardRef(({ className: e, children: t, ...n }, r) => /*#__PURE__*/ b.createElement("div", {
	className: (0, y.default)("pgn__card-body", e),
	ref: r,
	...n
}, t)), F = "card", I = /*#__PURE__*/ b.forwardRef(({ prefix: e, className: t, bgColor: n, textColor: r, borderColor: i, hasBody: a = !1, children: o, as: s = "div", ...c }, l) => {
	let u = (0, y.default)(t, e ? `${e}-${F}` : F, n && `bg-${n}`, r && `text-${r}`, i && `border-${i}`);
	return /*#__PURE__*/ b.createElement(s, {
		ref: l,
		...c,
		className: u
	}, a ? /*#__PURE__*/ b.createElement(P, null, o) : o);
}), L = /*#__PURE__*/ (0, b.createContext)({
	orientation: "vertical",
	isLoading: !1,
	variant: "light"
});
function de({ orientation: e = "vertical", children: t, isLoading: n = !1, variant: r = "light" }) {
	return /*#__PURE__*/ b.createElement(L.Provider, { value: {
		orientation: e,
		isLoading: n,
		variant: r
	} }, t);
}
// node_modules/.pnpm/react-loading-skeleton@3.5.0_react@18.3.1/node_modules/react-loading-skeleton/dist/index.js
var fe = b.createContext({}), pe = !0;
function me({ baseColor: e, highlightColor: t, width: n, height: r, borderRadius: i, circle: a, direction: o, duration: s, enableAnimation: c = pe, customHighlightBackground: l }) {
	let u = {};
	return o === "rtl" && (u["--animation-direction"] = "reverse"), typeof s == "number" && (u["--animation-duration"] = `${s}s`), c || (u["--pseudo-element-display"] = "none"), (typeof n == "string" || typeof n == "number") && (u.width = n), (typeof r == "string" || typeof r == "number") && (u.height = r), (typeof i == "string" || typeof i == "number") && (u.borderRadius = i), a && (u.borderRadius = "50%"), e !== void 0 && (u["--base-color"] = e), t !== void 0 && (u["--highlight-color"] = t), typeof l == "string" && (u["--custom-highlight-background"] = l), u;
}
function R({ count: e = 1, wrapper: t, className: n, containerClassName: r, containerTestId: i, circle: a = !1, style: o, ...s }) {
	let c = b.useContext(fe), l = { ...s };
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
		let r = b.createElement("span", {
			className: f,
			style: n,
			key: t
		}, "‌");
		p ? m.push(r) : m.push(b.createElement(b.Fragment, { key: t }, r, b.createElement("br", null)));
	}
	return b.createElement("span", {
		className: r,
		"data-testid": i,
		"aria-live": "polite",
		"aria-busy": u.enableAnimation ?? pe
	}, t ? m.map((e, n) => b.createElement(t, { key: n }, e)) : m);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardHeader.js
var he = 20, z = /*#__PURE__*/ b.forwardRef(({ actions: e, className: t, size: n, subtitle: r, title: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, b.useContext)(L), l = (0, b.useCallback)((e) => {
		if (/*#__PURE__*/ b.isValidElement(e)) {
			let { children: t } = e.props, r = {
				size: n,
				children: Array.isArray(t) ? t.map(l) : l(t)
			};
			return /*#__PURE__*/ b.cloneElement(e, r);
		}
		return e;
	}, [n]);
	return c ? /*#__PURE__*/ b.createElement("div", { className: (0, y.default)("pgn__card-header", t) }, /*#__PURE__*/ b.createElement(R, {
		containerClassName: "pgn__card-header-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ b.createElement("div", {
		className: (0, y.default)("pgn__card-header", t),
		ref: s
	}, /*#__PURE__*/ b.createElement("div", { className: "pgn__card-header-content" }, i && /*#__PURE__*/ b.createElement("div", { className: `pgn__card-header-title-${n}` }, i), r && /*#__PURE__*/ b.createElement("div", { className: `pgn__card-header-subtitle-${n}` }, r)), e && /*#__PURE__*/ b.createElement("div", { className: "pgn__card-header-actions" }, n === "md" ? e : l(e)));
});
z.propTypes = {
	actions: v.default.node,
	className: v.default.string,
	title: v.default.node,
	size: v.default.oneOf(["sm", "md"]),
	subtitle: v.default.node,
	skeletonHeight: v.default.number,
	skeletonWidth: v.default.number
}, z.defaultProps = {
	actions: null,
	className: null,
	size: "md",
	title: null,
	subtitle: null,
	skeletonHeight: he,
	skeletonWidth: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardDivider.js
var ge = /*#__PURE__*/ (0, b.forwardRef)(({ className: e, ...t }, n) => /*#__PURE__*/ b.createElement("div", {
	className: (0, y.default)("pgn__card-divider", e),
	ref: n,
	...t
})), _e = 100, B = /*#__PURE__*/ b.forwardRef(({ className: e, children: t, title: n, actions: r, muted: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, b.useContext)(L);
	return c ? /*#__PURE__*/ b.createElement("div", { className: (0, y.default)("pgn__card-section", e, { "is-muted": i }) }, /*#__PURE__*/ b.createElement(R, {
		containerClassName: "pgn__card-section-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ b.createElement("div", {
		className: (0, y.default)("pgn__card-section", e, { "is-muted": i }),
		ref: s
	}, n && /*#__PURE__*/ b.createElement("div", { className: "pgn__card-section-title" }, n), t, r && /*#__PURE__*/ b.createElement("div", { className: "pgn__card-section-actions" }, r));
});
B.propTypes = {
	className: v.default.string,
	children: v.default.node,
	title: v.default.node,
	actions: v.default.node,
	muted: v.default.bool,
	skeletonHeight: v.default.number,
	skeletonWidth: v.default.number
}, B.defaultProps = {
	children: null,
	className: void 0,
	title: void 0,
	actions: void 0,
	muted: !1,
	skeletonHeight: _e,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFooter.js
var ve = 18, V = /*#__PURE__*/ b.forwardRef(({ children: e, className: t, isStacked: n, textElement: r, skeletonHeight: i, skeletonWidth: a, orientation: o }, s) => {
	let { orientation: c, isLoading: l } = (0, b.useContext)(L), u = o || c, d = `pgn__card-footer ${u}${n ? "-stacked" : ""}`, f = `pgn__card-footer-text ${u}${n ? "-stacked" : ""}`;
	return l ? /*#__PURE__*/ b.createElement("div", { className: (0, y.default)(t, d) }, /*#__PURE__*/ b.createElement(R, {
		containerClassName: "pgn__card-footer-loader",
		height: i,
		width: a
	})) : /*#__PURE__*/ b.createElement("div", {
		className: (0, y.default)(t, d),
		ref: s
	}, r && /*#__PURE__*/ b.createElement("div", { className: f }, r), e);
});
V.propTypes = {
	children: v.default.node,
	className: v.default.string,
	textElement: v.default.node,
	isStacked: v.default.bool,
	orientation: v.default.oneOf(["horizontal", "vertical"]),
	skeletonHeight: v.default.number,
	skeletonWidth: v.default.number
}, V.defaultProps = {
	children: null,
	className: void 0,
	textElement: void 0,
	isStacked: !1,
	orientation: void 0,
	skeletonHeight: ve,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFallbackDefaultImage.js
var ye = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXwAAACMCAYAAAB/AhJnAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAH6SURBVHgB7dRBEYBADACxwuDf5j0QUXywiYhc7zk7APzd3gNAgvABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIp4BaNpp2Q/3/wfPkGyXOQAAAABJRU5ErkJggg==", be = 140, xe = 41, H = /*#__PURE__*/ b.forwardRef(({ src: e, fallbackSrc: t, srcAlt: n, logoSrc: r, fallbackLogoSrc: i, logoAlt: a, skeletonHeight: o, skeletonWidth: s, logoSkeleton: c, logoSkeletonHeight: l, logoSkeletonWidth: u, className: d, imageLoadingType: f, skeletonDuringImageLoad: p }, m) => {
	let { orientation: h, isLoading: g } = (0, b.useContext)(L), [_, v] = (0, b.useState)(!1), [x, S] = (0, b.useState)(!1), C = `pgn__card-wrapper-image-cap ${h}`, w = () => /*#__PURE__*/ b.createElement(R, {
		containerClassName: "pgn__card-image-cap-loader",
		height: h === "horizontal" ? "100%" : o,
		width: s
	}), T = () => /*#__PURE__*/ b.createElement(R, {
		containerClassName: "pgn__card-logo-cap",
		height: l,
		width: u
	});
	if (g) return /*#__PURE__*/ b.createElement("div", {
		className: (0, y.default)(C, d),
		"data-testid": "image-loader-wrapper"
	}, w(), c && T());
	let E = (e, t, n) => {
		let { currentTarget: r } = e;
		!t || r.src.endsWith(t) ? n === "imageCap" ? r.src = ye : S(!1) : r.src = t;
	};
	return /*#__PURE__*/ b.createElement("div", {
		className: (0, y.default)(d, C),
		ref: m
	}, !!e && /*#__PURE__*/ b.createElement(b.Fragment, null, p && !_ && w(), /*#__PURE__*/ b.createElement("img", {
		className: (0, y.default)("pgn__card-image-cap", { show: _ }),
		src: e,
		onError: (e) => E(e, t, "imageCap"),
		onLoad: () => v(!0),
		alt: n,
		loading: f
	})), !!r && /*#__PURE__*/ b.createElement(b.Fragment, null, p && !x && T(), /*#__PURE__*/ b.createElement("img", {
		className: (0, y.default)("pgn__card-logo-cap", { show: x }),
		src: r,
		onError: (e) => E(e, i, "logoCap"),
		onLoad: () => S(!0),
		alt: a,
		loading: f
	})));
});
H.propTypes = {
	className: v.default.string,
	src: v.default.string,
	fallbackSrc: v.default.string,
	srcAlt: v.default.string,
	logoSrc: v.default.string,
	fallbackLogoSrc: v.default.string,
	logoAlt: v.default.string,
	skeletonHeight: v.default.number,
	skeletonWidth: v.default.number,
	logoSkeleton: v.default.bool,
	logoSkeletonHeight: v.default.number,
	logoSkeletonWidth: v.default.number,
	imageLoadingType: v.default.oneOf(["eager", "lazy"]),
	skeletonDuringImageLoad: v.default.bool
}, H.defaultProps = {
	src: void 0,
	fallbackSrc: ye,
	logoSrc: void 0,
	fallbackLogoSrc: void 0,
	className: void 0,
	srcAlt: void 0,
	logoAlt: void 0,
	skeletonHeight: be,
	logoSkeleton: !1,
	logoSkeletonHeight: xe,
	skeletonWidth: void 0,
	logoSkeletonWidth: void 0,
	imageLoadingType: "eager",
	skeletonDuringImageLoad: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardStatus.js
var U = /*#__PURE__*/ b.forwardRef(({ className: e, children: t, variant: n, icon: r, title: i, actions: a, ...o }, s) => {
	let { isLoading: c } = (0, b.useContext)(L);
	return c ? /*#__PURE__*/ b.createElement("div", {
		className: (0, y.default)("pgn__card-status", e),
		"data-testid": "card-status-skeleton",
		ref: s
	}, /*#__PURE__*/ b.createElement(R, null)) : /*#__PURE__*/ b.createElement("div", {
		className: (0, y.default)("pgn__card-status", `pgn__card-status__${n}`, e),
		ref: s,
		...o
	}, /*#__PURE__*/ b.createElement("div", { className: "pgn__card-status__content" }, r && /*#__PURE__*/ b.createElement(g, {
		className: "pgn__card-status__content-icon",
		src: r
	}), /*#__PURE__*/ b.createElement("div", { className: "pgn__card-status__message-content" }, i && /*#__PURE__*/ b.createElement("div", { className: "pgn__card-status__heading" }, i), t)), !!a && /*#__PURE__*/ b.createElement("div", { className: "pgn__card-status__actions" }, a));
});
U.propTypes = {
	children: v.default.node.isRequired,
	className: v.default.string,
	icon: v.default.func,
	variant: v.default.oneOf([
		"primary",
		"success",
		"danger",
		"warning"
	]),
	title: v.default.oneOfType([v.default.element, v.default.string]),
	actions: v.default.node
}, U.defaultProps = {
	className: void 0,
	icon: void 0,
	variant: "warning",
	title: void 0,
	actions: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardDeck.js
var W = /*#__PURE__*/ b.forwardRef(({ className: e, children: t, columnSizes: n, hasInteractiveChildren: r, canScrollHorizontal: i, hasOverflowScrollItems: a, hasEqualColumnHeights: o }, s) => {
	let c = (0, b.useMemo)(() => b.Children.map(t, (e) => /*#__PURE__*/ b.createElement(d, {
		...n,
		className: (0, y.default)("pgn__card-deck__card-item", { "pgn__card__disable-equal-column-heights": !o })
	}, e)), [
		t,
		n,
		o
	]), l = k(c), u = (0, b.useMemo)(() => a ? l : c, [
		a,
		l,
		c
	]);
	return /*#__PURE__*/ b.createElement("div", { className: (0, y.default)("pgn__card-deck", { "pgn__card-deck-has-horizontal-scroll": i }, e) }, /*#__PURE__*/ b.createElement(w, {
		className: "pgn__card-deck-row",
		tabIndex: r ? -1 : 0,
		ref: s
	}, u));
});
W.propTypes = {
	className: v.default.string,
	children: v.default.node.isRequired,
	columnSizes: v.default.shape({
		xs: v.default.number,
		sm: v.default.number,
		md: v.default.number,
		lg: v.default.number,
		xl: v.default.number
	}),
	hasInteractiveChildren: v.default.bool,
	canScrollHorizontal: v.default.bool,
	hasOverflowScrollItems: v.default.bool,
	hasEqualColumnHeights: v.default.bool
}, W.defaultProps = {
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
var G = /*#__PURE__*/ (0, b.createContext)();
function K({ columnSizes: e, hasInteractiveChildren: t, canScrollHorizontal: n, children: r, CardCarouselControls: i }) {
	let { overflowRef: a, setOverflowRef: o, isScrolledToStart: s, isScrolledToEnd: c, scrollToPrevious: l, scrollToNext: u } = (0, b.useContext)(A), d = (0, b.useMemo)(() => ({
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
	return /*#__PURE__*/ b.createElement(G.Provider, { value: d }, r);
}
K.propTypes = {
	children: v.default.node.isRequired,
	columnSizes: v.default.shape({
		xs: v.default.number,
		sm: v.default.number,
		md: v.default.number,
		lg: v.default.number,
		xl: v.default.number
	}),
	hasInteractiveChildren: v.default.bool,
	canScrollHorizontal: v.default.bool,
	CardCarouselControls: v.default.elementType
}, K.defaultProps = {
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
function Se({ children: e, as: t, className: n }) {
	let r = t || "h2";
	return /*#__PURE__*/ b.createElement(r, { className: (0, y.default)("pgn__card-carousel-title", n) }, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselSubtitle.js
function Ce({ children: e, as: t, className: n }) {
	let r = t || "p";
	return /*#__PURE__*/ b.createElement(r, { className: (0, y.default)("pgn__card-carousel-subtitle", n) }, e);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/messages.js
var we = l({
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
function Te() {
	let { isScrolledToStart: e, isScrolledToEnd: t, scrollToPrevious: n, scrollToNext: r } = (0, b.useContext)(G), i = a();
	return e && t ? null : /*#__PURE__*/ b.createElement("div", { className: "pgn__card-carousel-controls" }, /*#__PURE__*/ b.createElement(_, {
		direction: "horizontal",
		gap: 1
	}, /*#__PURE__*/ b.createElement(m, {
		disabled: e,
		src: T,
		iconAs: g,
		alt: i.formatMessage(we.scrollToPrevious),
		onClick: n
	}), /*#__PURE__*/ b.createElement(m, {
		disabled: t,
		src: E,
		iconAs: g,
		alt: i.formatMessage(we.scrollToNext),
		onClick: r
	})));
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselHeader.js
var Ee = (e) => e ? /*#__PURE__*/ (0, b.isValidElement)(e) ? e : /*#__PURE__*/ b.createElement(Se, null, e) : null, De = (e) => e ? /*#__PURE__*/ (0, b.isValidElement)(e) ? e : /*#__PURE__*/ b.createElement(Ce, null, e) : null;
function q({ title: e, subtitle: t }) {
	let { CardCarouselControls: n } = (0, b.useContext)(G), r = n || Te, i = Ee(e), a = De(t);
	return /*#__PURE__*/ b.createElement("div", { className: "pgn__card-carousel-header" }, /*#__PURE__*/ b.createElement("div", null, i, a), /*#__PURE__*/ b.createElement(r, null));
}
q.propTypes = {
	title: v.default.node,
	subtitle: v.default.node
}, q.defaultProps = {
	title: void 0,
	subtitle: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarouselItems.js
function Oe({ children: e }) {
	let { columnSizes: t, hasInteractiveChildren: n, canScrollHorizontal: r, setOverflowRef: i } = (0, b.useContext)(G);
	return /*#__PURE__*/ b.createElement(W, {
		ref: i,
		columnSizes: t,
		hasInteractiveChildren: n,
		canScrollHorizontal: r,
		hasOverflowScrollItems: !0
	}, e);
}
Oe.propTypes = { children: v.default.node.isRequired };
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardCarousel/CardCarousel.js
function J({ ariaLabel: e, children: t, title: n, subtitle: r, columnSizes: i, hasInteractiveChildren: a, canScrollHorizontal: o, disableOpacityMasks: s, onScrollPrevious: c, onScrollNext: l, CardCarouselControls: u }) {
	return /*#__PURE__*/ b.createElement(M, {
		disableScroll: !o,
		hasInteractiveChildren: a,
		disableOpacityMasks: s,
		onScrollPrevious: c,
		onScrollNext: l,
		ariaLabel: e
	}, /*#__PURE__*/ b.createElement(K, {
		columnSizes: i,
		hasInteractiveChildren: a,
		canScrollHorizontal: o,
		CardCarouselControls: u
	}, /*#__PURE__*/ b.createElement("div", { className: "pgn__card-carousel" }, /*#__PURE__*/ b.createElement(q, {
		title: n,
		subtitle: r
	}), /*#__PURE__*/ b.createElement(Oe, null, t))));
}
J.propTypes = {
	children: v.default.node.isRequired,
	ariaLabel: v.default.string.isRequired,
	title: v.default.node,
	subtitle: v.default.node,
	columnSizes: v.default.shape({
		xs: v.default.number,
		sm: v.default.number,
		md: v.default.number,
		lg: v.default.number,
		xl: v.default.number
	}),
	hasInteractiveChildren: v.default.bool,
	canScrollHorizontal: v.default.bool,
	disableOpacityMasks: v.default.bool,
	onScrollPrevious: v.default.func,
	onScrollNext: v.default.func,
	CardCarouselControls: v.default.elementType
}, J.defaultProps = {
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
var ke = [
	"light",
	"dark",
	"muted"
], Y = /*#__PURE__*/ b.forwardRef(({ orientation: e, isLoading: t, className: n, isClickable: r, muted: i, variant: a, ...o }, s) => {
	let c = i ? "muted" : a;
	return /*#__PURE__*/ b.createElement(de, {
		orientation: e,
		isLoading: t,
		variant: c
	}, /*#__PURE__*/ b.createElement(I, {
		...o,
		className: (0, y.default)(n, "pgn__card", {
			horizontal: e === "horizontal",
			clickable: r,
			[`pgn__card-${c}`]: c
		}),
		ref: s,
		tabIndex: r ? 0 : -1
	}));
});
Y.propTypes = {
	className: v.default.string,
	orientation: v.default.oneOf(["vertical", "horizontal"]),
	isClickable: v.default.bool,
	isLoading: v.default.bool,
	variant: v.default.oneOf(ke),
	muted: v.default.bool
}, Y.defaultProps = {
	...I.defaultProps,
	className: void 0,
	orientation: "vertical",
	isClickable: !1,
	variant: "light",
	isLoading: !1
};
var X = ue(Y, "Card", { muted: {
	deprType: N.REMOVED,
	message: "Use \"variant\" prop instead, i.e. variant=\"muted\""
} });
X.Status = U, X.Header = z, X.Divider = ge, X.Section = B, X.Footer = V, X.ImageCap = H, X.Context = L, X.Body = P;
// src/card/common/student-ui/ContentHighlight.tsx
var Z = c();
function Ae({ title: e, subtitle: t, description: n, orientation: r }) {
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		className: `content-highlight card-measure ${r === "HORIZONTAL" ? "content-highlight--horizontal" : "content-highlight--vertical"}`,
		children: [
			/* @__PURE__ */ (0, Z.jsx)("h4", {
				className: "content-highlight-subtitle text-accent",
				children: t
			}),
			/* @__PURE__ */ (0, Z.jsx)("h3", {
				className: "content-highlight-title",
				children: e
			}),
			/* @__PURE__ */ (0, Z.jsx)("p", {
				className: "content-highlight-description",
				children: n
			})
		]
	});
}
// src/card/common/student-ui/MaterialIcon.tsx
function je({ name: e, bg: t, fg: n, size: r }) {
	let i = `${r === "sm" ? "p-2" : "p-3"} ${t || "bg-secondary-500"} ${n || "text-light-100"} rounded-circle`, a = r === "sm" ? "2.5rem" : "3.5rem";
	return /* @__PURE__ */ (0, Z.jsx)("div", {
		className: i,
		style: {
			width: a,
			height: a
		},
		children: /* @__PURE__ */ (0, Z.jsx)("span", {
			className: "material-icons-outlined",
			children: e
		})
	});
}
// src/card/common/student-ui/RichList.tsx
function Me({ items: e }) {
	return /* @__PURE__ */ (0, Z.jsx)("div", {
		className: "rich-list card-measure",
		children: e.map((t, n) => /* @__PURE__ */ (0, Z.jsxs)("div", {
			className: "rich-list-item",
			children: [/* @__PURE__ */ (0, Z.jsxs)(_, {
				direction: "horizontal",
				className: "rich-list-row",
				children: [/* @__PURE__ */ (0, Z.jsx)(je, { name: t.icon }), /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "rich-list-content",
					children: [/* @__PURE__ */ (0, Z.jsx)("h4", {
						className: "rich-list-title",
						children: t.title
					}), /* @__PURE__ */ (0, Z.jsx)("p", {
						className: "rich-list-description",
						children: t.description
					})]
				})]
			}), n < e.length - 1 && /* @__PURE__ */ (0, Z.jsx)("hr", { className: "rich-list-divider" })]
		}, n))
	});
}
// src/card/common/student-ui/HoverList.tsx
function Ne({ items: e }) {
	let [t, n] = (0, b.useState)(null);
	return /* @__PURE__ */ (0, Z.jsx)("ol", {
		className: "hover-list",
		children: e.map((e, r) => /* @__PURE__ */ (0, Z.jsx)("li", {
			className: `hover-list-item ${t === r ? "is-active" : ""}`,
			onClick: () => n(t === r ? null : r),
			children: /* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "hover-list-content-wrapper",
				children: [/* @__PURE__ */ (0, Z.jsx)("div", {
					className: "hover-list-description",
					"aria-hidden": t === r,
					style: t === r ? {
						visibility: "hidden",
						opacity: 0
					} : {},
					children: e.description
				}), e.hoverContent && /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "hover-content",
					"aria-hidden": t !== r,
					style: t === r ? {
						visibility: "visible",
						opacity: 1
					} : {},
					children: [e.icon && /* @__PURE__ */ (0, Z.jsx)(je, {
						name: e.icon,
						size: "sm",
						fg: "text-primary-500",
						bg: "bg-light-100"
					}), /* @__PURE__ */ (0, Z.jsx)("div", {
						className: "hover-content-text",
						children: e.hoverContent
					})]
				})]
			})
		}, r))
	});
}
// src/card/common/student-ui/ContainedImageCap.tsx
var Pe = 1;
function Fe({ src: e, srcAlt: t }) {
	let n = (0, b.useRef)(null), [r, i] = (0, b.useState)(null);
	(0, b.useEffect)(() => {
		let e = n.current, t = e?.querySelector("img");
		if (!e || !t) return;
		let r = () => {
			let { width: n, height: r } = e.getBoundingClientRect();
			if (!(t.naturalWidth > 0 && t.naturalHeight > 0) || n <= 0 || r <= 0) {
				i(null);
				return;
			}
			let a = Math.min(n / t.naturalWidth, r / t.naturalHeight), o = r - a * t.naturalHeight, s = n - a * t.naturalWidth;
			i(o > Pe ? "vertical-space" : s > Pe ? "horizontal-space" : null);
		};
		t.addEventListener("load", r), t.addEventListener("error", r);
		let a = new ResizeObserver(r);
		return a.observe(e), r(), () => {
			a.disconnect(), t.removeEventListener("load", r), t.removeEventListener("error", r);
		};
	}, [e]);
	let a;
	return r === "vertical-space" ? a = "complex-card-image-cap--inset" : r === "horizontal-space" && (a = "complex-card-image-cap--side-space"), /* @__PURE__ */ (0, Z.jsx)(X.ImageCap, {
		ref: n,
		className: a,
		src: e,
		srcAlt: t
	});
}
// src/card/common/student-ui/ComplexCard.tsx
var Ie = ({ orientation: e, secondaryContent: t, imageFit: n = "cover", imagePosition: r = "start", highlightFirst: i = !1, children: a }) => {
	let o = null;
	switch (t?.kind) {
		case "IMAGE": {
			let e = t;
			return e.useAsBackground ? a : /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
				r === "end" && a,
				n === "contain" ? /* @__PURE__ */ (0, Z.jsx)(Fe, {
					src: e.location,
					srcAlt: e.altText
				}) : /* @__PURE__ */ (0, Z.jsx)(X.ImageCap, {
					src: e.location,
					srcAlt: e.altText
				}),
				r === "start" && a
			] });
		}
		case "CONTENT_HIGHLIGHT":
			o = /* @__PURE__ */ (0, Z.jsx)(Ae, {
				...t,
				orientation: e
			});
			break;
		case "RICH_LIST":
			o = /* @__PURE__ */ (0, Z.jsx)(Me, { ...t });
			break;
		default: return a;
	}
	let s = e === "HORIZONTAL" ? "complex-card-layout complex-card-layout--horizontal" : "complex-card-layout complex-card-layout--vertical", c = i && t?.kind === "CONTENT_HIGHLIGHT", l = /* @__PURE__ */ (0, Z.jsx)("div", {
		className: "complex-card-layout-panel complex-card-layout-panel--secondary",
		children: o
	});
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		className: s,
		children: [
			c && l,
			/* @__PURE__ */ (0, Z.jsx)("div", {
				className: "complex-card-layout-panel complex-card-layout-panel--primary",
				children: a
			}),
			!c && l
		]
	});
};
function Le({ orientation: e, data: t, beforeTitle: n, imageFit: r = "cover", imagePosition: i = "start", imageSize: a, highlightFirst: o = !1 }) {
	let s = f({ minWidth: h.medium.minWidth }) ? e : "VERTICAL", c = r === "contain", l = t.secondaryContent?.kind === "IMAGE" ? t.secondaryContent : null, d = l?.useAsBackground ?? !1, p = !!(a && l && !d), m = t.secondaryContent?.kind === "TEXT_ONLY", g = "complex-card";
	d && (g += " complex-card--image-background"), c && l && !d && (g += " complex-card--contained-image"), l && !d && i === "end" && (g += " complex-card--image-end"), p && (g += " complex-card--sized-image", a === "2/3" && (g += " complex-card--image-two-thirds")), m && (g += " complex-card--text-only");
	let _ = d ? { "--ccblk-card-background-image": `url("${l?.location}")` } : void 0, v = t.title;
	n && (v = /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [n, t.title && /* @__PURE__ */ (0, Z.jsx)("span", { children: t.title })] }));
	let y = /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
		/* @__PURE__ */ (0, Z.jsx)(X.Header, {
			title: v,
			subtitle: t.subtitle
		}),
		t.description && /* @__PURE__ */ (0, Z.jsx)(X.Section, { children: t.description }),
		t.ctaLabel && t.ctaLink && /* @__PURE__ */ (0, Z.jsx)(X.Section, {
			className: "complex-card-cta-section",
			children: /* @__PURE__ */ (0, Z.jsx)(u, {
				variant: "accent",
				className: "complex-card-cta-button rounded-pill",
				href: t.ctaLink,
				target: "_blank",
				rel: "noopener noreferrer",
				children: /* @__PURE__ */ (0, Z.jsx)("strong", { children: t.ctaLabel })
			})
		}),
		t.secondaryContent?.kind === "HOVER_LIST" && /* @__PURE__ */ (0, Z.jsx)(X.Section, { children: /* @__PURE__ */ (0, Z.jsx)(Ne, { ...t.secondaryContent }) })
	] });
	return /* @__PURE__ */ (0, Z.jsx)(X, {
		orientation: s.toLowerCase(),
		className: g,
		style: _,
		children: /* @__PURE__ */ (0, Z.jsx)(Ie, {
			orientation: s,
			secondaryContent: t.secondaryContent,
			imageFit: r,
			imagePosition: i,
			highlightFirst: o,
			children: /* @__PURE__ */ (0, Z.jsx)(X.Body, {
				className: t.secondaryContent?.kind === "IMAGE" && s === "HORIZONTAL" && !d ? "complex-card-body card-measure complex-card-body--horizontal-image" : "complex-card-body card-measure",
				children: p ? /* @__PURE__ */ (0, Z.jsx)("div", {
					className: "complex-card-body-content",
					children: y
				}) : y
			})
		})
	});
}
// src/card/card-carousel/student-ui/CardEyebrow.tsx
function Re({ eyebrow: e }) {
	let { text: t, icon: n } = e, r = {};
	return t ? r["aria-hidden"] = !0 : (r.role = "img", r["aria-label"] = n.replaceAll("_", " ")), /* @__PURE__ */ (0, Z.jsxs)("span", {
		className: "card-carousel-eyebrow",
		children: [n && /* @__PURE__ */ (0, Z.jsx)("span", {
			className: "material-icons-outlined",
			...r,
			children: n
		}), t && /* @__PURE__ */ (0, Z.jsx)("span", { children: t })]
	});
}
// src/card/card-carousel/student-ui/CarouselCardCountContext.ts
var ze = (0, b.createContext)(0), Q = l({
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
}), Be = ".pgn__overflow-scroll-item", Ve = 120, He = "onscrollend" in globalThis, Ue = (e) => Array.from(e.querySelectorAll(Be)), We = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", $ = (e) => {
	let t = Ue(e), n = 0, r = Infinity;
	return t.forEach((t, i) => {
		let a = Math.abs(t.offsetLeft - e.scrollLeft);
		a < r && (r = a, n = i);
	}), n;
};
function Ge() {
	let { overflowRef: e, isScrolledToStart: t, isScrolledToEnd: n } = (0, b.useContext)(A), r = (0, b.useContext)(ze), [i, o] = (0, b.useState)(0), s = a(), [c, l] = (0, b.useState)(null), u = (0, b.useRef)(null), d = (0, b.useRef)(0), f = (0, b.useRef)(null), p = (0, b.useRef)(null);
	(0, b.useEffect)(() => {
		if (!e) return;
		let t = 0, n, r = () => {
			let t = u.current ?? $(e);
			u.current = null, o(t), t !== d.current && (d.current = t, l(t));
		}, i = () => {
			u.current === null && !t && (t = requestAnimationFrame(() => {
				t = 0, o($(e));
			})), He || (clearTimeout(n), n = setTimeout(r, Ve));
		};
		return e.addEventListener("scroll", i, { passive: !0 }), e.addEventListener("scrollend", r), () => {
			cancelAnimationFrame(t), clearTimeout(n), e.removeEventListener("scroll", i), e.removeEventListener("scrollend", r);
		};
	}, [e]), (0, b.useEffect)(() => {
		let e = f.current?.getRootNode()?.activeElement;
		t && e === f.current ? p.current?.focus() : n && e === p.current && f.current?.focus();
	}, [t, n]);
	let h = (0, b.useCallback)((t) => {
		if (!e) return;
		let n = Ue(e)[t];
		if (!n) return;
		o(t);
		let r = e.scrollWidth - e.clientWidth, i = Math.min(n.offsetLeft, Math.max(r, 0));
		Math.abs(i - e.scrollLeft) < 1 ? u.current = null : (u.current = t, e.scrollTo({
			left: i,
			behavior: We()
		}));
	}, [e]), _ = Math.min(i, r - 1), v = (e) => {
		let t = u.current ?? _;
		h(Math.min(Math.max(t + e, 0), r - 1));
	};
	return r < 2 || t && n ? null : /* @__PURE__ */ (0, Z.jsxs)("div", {
		className: "card-carousel-navigation",
		children: [
			/* @__PURE__ */ (0, Z.jsx)(m, {
				ref: f,
				className: "card-carousel-navigation__arrow",
				size: "sm",
				src: T,
				iconAs: g,
				alt: s.formatMessage(Q.previousCard),
				disabled: t,
				onClick: () => v(-1)
			}),
			/* @__PURE__ */ (0, Z.jsx)("nav", {
				className: "card-carousel-navigation__dots",
				"aria-label": s.formatMessage(Q.chooseCard),
				children: Array.from({ length: r }, (e, t) => /* @__PURE__ */ (0, Z.jsx)("button", {
					type: "button",
					className: "card-carousel-navigation__dot",
					"aria-label": s.formatMessage(Q.goToCard, {
						position: t + 1,
						total: r
					}),
					"aria-current": t === _ ? "true" : void 0,
					onClick: () => h(t)
				}, t))
			}),
			/* @__PURE__ */ (0, Z.jsx)(m, {
				ref: p,
				className: "card-carousel-navigation__arrow",
				size: "sm",
				src: E,
				iconAs: g,
				alt: s.formatMessage(Q.nextCard),
				disabled: n,
				onClick: () => v(1)
			}),
			/* @__PURE__ */ (0, Z.jsx)("p", {
				className: "sr-only",
				role: "status",
				"aria-live": "polite",
				children: c !== null && s.formatMessage(Q.currentCard, {
					position: c + 1,
					total: r
				})
			})
		]
	});
}
// src/card/card-carousel/student-ui/StudentUI.tsx
function Ke({ initData: { cards: e, displayName: t, backgroundColor: n, imagePosition: r = "start" } }) {
	let i = {
		sm: 12,
		md: 8,
		lg: 6,
		xl: 6
	}, a = {
		sm: 12,
		md: 10,
		lg: 10,
		xl: 11
	}, o = { sm: 12 };
	return e.length > 1 && (o = e.some((e) => e.orientation === "HORIZONTAL") ? a : i), /* @__PURE__ */ (0, Z.jsx)("div", {
		className: "card-carousel-xblock",
		style: { backgroundColor: n },
		children: /* @__PURE__ */ (0, Z.jsx)("div", {
			className: "card-carousel-container",
			children: /* @__PURE__ */ (0, Z.jsx)(ze.Provider, {
				value: e.length,
				children: /* @__PURE__ */ (0, Z.jsx)(J, {
					ariaLabel: t,
					title: t ? /* @__PURE__ */ (0, Z.jsx)("h3", { children: t }) : "",
					canScrollHorizontal: !0,
					disableOpacityMasks: !0,
					columnSizes: o,
					CardCarouselControls: Ge,
					children: e.map((e, t) => {
						let { eyebrow: n } = e, i;
						return n && (n.text || n.icon) && (i = /* @__PURE__ */ (0, Z.jsx)(Re, { eyebrow: n })), /* @__PURE__ */ (0, Z.jsx)(Le, {
							orientation: e.orientation,
							data: e,
							imagePosition: r,
							beforeTitle: i
						}, t);
					})
				})
			})
		})
	});
}
// src/card/card-carousel/student-ui/main.css?inline
var qe = ".complex-card{--ccblk-typography-headings-color:var(--card-heading-color,inherit);--ccblk-card-padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));--ccblk-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px));--ccblk-card-radius-lg:var(--card-radius,var(--pgn-size-border-radius-lg,24px));height:100%}.complex-card .text-accent{color:var(--card-badge-color,var(--pgn-color-accent-a))}.complex-card .btn-accent{background-color:var(--card-badge-background-color,var(--pgn-color-accent-a));color:var(--card-inverse-color,var(--pgn-color-light-100));background-image:unset}.complex-card.complex-card--image-background{background-image:var(--ccblk-card-background-image);color:var(--card-inverse-color,var(--pgn-color-light-100));--ccblk-typography-headings-color:var(--card-inverse-color,var(--pgn-color-light-100));background-position:50%;background-repeat:no-repeat;background-size:cover;position:relative;overflow:hidden}.card-grid-xblock .complex-card.complex-card--image-background:before{content:\"\";z-index:0;pointer-events:none;background:#00000073;position:absolute;inset:0}.card-grid-xblock .complex-card.complex-card--image-background>*{z-index:1;position:relative}.complex-card.complex-card--image-background .pgn__card-section,.complex-card.complex-card--image-background .pgn__card-header-subtitle-md{color:var(--card-inverse-color,var(--pgn-color-light-100))}.complex-card .pgn__card{height:100%}.complex-card .pgn__card.horizontal{column-gap:var(--ccblk-grid-gap)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal,.complex-card .pgn__card .complex-card-body--horizontal-image{flex:0 0 calc(50% - var(--ccblk-grid-gap) / 2);max-width:calc(50% - var(--ccblk-grid-gap) / 2)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal .pgn__card-image-cap{object-fit:cover;width:100%;max-width:100%;height:100%}.complex-card .pgn__card .pgn__card-header .pgn__card-header-content{margin-top:var(--card-item-spacing,var(--pgn-spacing-card-spacer-x))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-title-md{font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family));color:var(--ccblk-typography-headings-color);font-size:var(--card-heading-font-size,var(--pgn-typography-font-size-h4-base))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-subtitle-md{color:var(--ccblk-typography-headings-color);font-size:var(--card-body-font-size,var(--pgn-typography-font-size-base));font-weight:700;font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family))}.complex-card .complex-card-body{padding:var(--ccblk-card-padding)}.complex-card .complex-card-layout{width:100%;height:100%}.complex-card .complex-card-layout--horizontal{column-gap:var(--ccblk-grid-gap);grid-template-columns:minmax(0,1fr) minmax(0,1fr);display:grid}.complex-card .complex-card-layout--vertical{flex-direction:column;justify-content:space-between;display:flex}.complex-card .complex-card-layout-panel{min-width:0}.complex-card .complex-card-layout-panel--primary,.complex-card .complex-card-layout-panel--secondary{flex:auto}.complex-card .complex-card-cta-section{justify-content:flex-end;display:flex}.complex-card .complex-card-cta-button{padding-inline:var(--ccblk-card-button-padding-inline,32px)}.complex-card.complex-card--text-only .complex-card-body{text-align:center;flex-direction:column;flex:auto;justify-content:center;display:flex}.complex-card.complex-card--text-only .pgn__card-header{justify-content:center}.complex-card.complex-card--text-only .pgn__card-header .pgn__card-header-content,.complex-card.complex-card--text-only .pgn__card-header .pgn__card-header-title-md,.complex-card.complex-card--text-only .pgn__card-header .pgn__card-header-subtitle-md{text-align:center}.complex-card.complex-card--text-only .complex-card-body .pgn__card-section{text-align:center;flex-grow:0}.complex-card.complex-card--text-only .complex-card-cta-section{justify-content:center}.content-highlight{height:100%;padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));background-color:var(--card-accent-background-color,var(--pgn-color-primary-500))}.content-highlight--horizontal{border-top-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight--vertical{border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-left-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight-subtitle,.content-highlight-title,.content-highlight-description{margin-top:0}.content-highlight-title{margin-bottom:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px));color:var(--card-inverse-color,var(--pgn-color-light-100))}.content-highlight-description{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-bottom:0}.rich-list{padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px))}.rich-list-content{margin-left:var(--card-section-gap,var(--pgn-spacing-spacer-4,24px))}.rich-list-title{margin-top:0}.rich-list-description{margin-bottom:0}.rich-list-divider{margin-block:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px))}.horizontal .hover-list{column-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.hover-list-description,.hover-content{padding:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)))}.hover-list-content-wrapper{min-height:calc(( var(--card-spacer-base,var(--pgn-spacing-spacer-base)) + var(--card-body-font-size,var(--pgn-typography-font-size-base)) * var(--card-body-line-height,var(--pgn-typography-line-height-base)) ) * 2);position:relative}.hover-list-description{opacity:1;visibility:visible;z-index:0}.hover-content{background-color:var(--card-accent-background-color,var(--pgn-color-primary-500));width:100%;color:var(--card-inverse-color,var(--pgn-color-light-100));border-radius:var(--card-radius-sm,var(--pgn-size-border-radius-base));opacity:0;visibility:hidden;z-index:10;align-items:center;display:flex;position:absolute;top:0;left:0}.hover-list-item:has(.hover-content){cursor:pointer}:is(.hover-list-item:has(.hover-content):hover,.hover-list-item:has(.hover-content).is-active){margin-left:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)) * -2.5);list-style:none}.hover-list-item:has(.hover-content):hover .hover-list-description{opacity:0;visibility:hidden}.hover-list-item:has(.hover-content):hover .hover-content{opacity:1;visibility:visible}.hover-content-icon-wrapper{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-right:var(--card-spacer-base,var(--pgn-spacing-spacer-base))}.hover-content-text{margin-left:var(--card-row-gap,var(--pgn-spacing-spacer-2,8px))}.material-icons-outlined{text-transform:none;letter-spacing:normal;word-wrap:normal;white-space:nowrap;-webkit-font-smoothing:antialiased;text-rendering:optimizelegibility;-moz-osx-font-smoothing:grayscale;font-feature-settings:\"liga\";direction:ltr;font-family:Material Icons Outlined;font-size:24px;font-style:normal;font-weight:400;line-height:1;display:inline-block}@media (width>=768px){.card-grid-xblock--horizontal .content-highlight{text-align:center;grid-template-columns:minmax(0,1fr);align-content:center;display:grid}.card-grid-xblock--horizontal .content-highlight>:empty{display:none}.card-grid-xblock--horizontal .content-highlight>:not(:has(~:not(:empty))){margin-bottom:0}}.card-carousel-xblock *,.card-carousel-xblock :before,.card-carousel-xblock :after{box-sizing:border-box}.card-carousel-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-carousel-container .pgn__card-carousel-title{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-carousel-container .pgn__overflow-scroll-overflow-container{scrollbar-width:none}.card-grid-xblock{--card-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-xblock *,.card-grid-xblock :before,.card-grid-xblock :after{box-sizing:border-box}.card-grid-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-grid-description-row,.card-grid-footer-row,.card-grid-cards-row{margin-inline:calc(var(--card-grid-gap) / -2)}.card-grid-description-row>[class*=col],.card-grid-footer-row>[class*=col],.card-grid-card-column{padding-inline:calc(var(--card-grid-gap) / 2)}.card-grid-description-row{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-cards-row{row-gap:var(--card-grid-gap)}.card-grid-card-column{display:flex}.card-grid-xblock--vertical .card-grid-cards-row{gap:var(--card-grid-gap);grid-template-columns:minmax(0,1fr);grid-auto-rows:auto fit-content(0);margin-inline:0;display:grid}.card-grid-xblock--vertical.card-grid-xblock--highlight-start .card-grid-cards-row{grid-auto-rows:fit-content(0) auto}.card-grid-xblock--highlight-start .content-highlight--horizontal{border-radius:var(--ccblk-card-radius-lg) 0 0 var(--ccblk-card-radius-lg)}.card-grid-xblock--highlight-start .content-highlight--vertical{border-radius:var(--ccblk-card-radius-lg) var(--ccblk-card-radius-lg) 0 0}.card-grid-xblock--vertical .card-grid-card-column{grid-template-rows:subgrid;grid-row:span 2;row-gap:0;min-width:0;max-width:none;margin-left:0;padding-inline:0;display:grid}.card-grid-xblock--vertical .card-grid-card-column>.complex-card{grid-row:1/-1;min-width:0}.card-grid-xblock--vertical .card-grid-card-column--highlight :is(.complex-card,.complex-card-layout--vertical){grid-template-rows:subgrid;grid-row:1/-1;grid-template-columns:minmax(0,1fr);row-gap:0;height:auto;display:grid}.card-grid-xblock--vertical .card-grid-card-column:not(.card-grid-card-column--highlight)>.complex-card{min-height:0}@media (width>=768px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(4,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column{grid-column:span 2}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:2/span 2}}@media (width>=992px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(6,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:3/span 2}.card-grid-xblock--vertical .card-grid-card-column:first-child:nth-last-child(2){grid-column:2/span 2}}.complex-card.pgn__card.complex-card--contained-image .pgn__card-wrapper-image-cap{border-start-start-radius:inherit;border-end-start-radius:inherit;overflow:hidden}.complex-card.pgn__card.complex-card--contained-image .pgn__card-wrapper-image-cap .pgn__card-image-cap{--card-image-inset:0px;inset:var(--card-image-inset);width:calc(100% - 2 * var(--card-image-inset));max-width:100%;height:calc(100% - 2 * var(--card-image-inset));object-fit:contain;object-position:left center;border-radius:0;position:absolute}.complex-card.pgn__card.complex-card--contained-image.horizontal .complex-card-image-cap--inset .pgn__card-image-cap{--card-image-inset:var(--pgn-spacing-spacer-3,16px);object-position:center}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .pgn__card-wrapper-image-cap{flex:0 0 var(--pgn-size-card-image-vertical-max-height,140px);border-start-end-radius:inherit;border-end-start-radius:0}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .pgn__card-image-cap{object-position:center}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .complex-card-image-cap--side-space .pgn__card-image-cap{--card-image-inset:var(--pgn-spacing-spacer-3,16px)}.card-grid-footer-row{margin-top:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-xblock--vertical .card-grid-card-column:has(>.complex-card--sized-image){display:flex}.card-grid-xblock--vertical .complex-card.pgn__card.complex-card--sized-image{--card-image-height:0px;grid-template-columns:minmax(0,1fr);grid-template-rows:var(--card-image-height) minmax(0, 1fr);width:100%;height:auto;display:grid}.card-grid-xblock--vertical .complex-card.pgn__card.complex-card--sized-image.complex-card--image-end{grid-template-rows:minmax(0, 1fr) var(--card-image-height)}.complex-card.pgn__card.complex-card--sized-image .complex-card-body{overflow-wrap:anywhere;min-width:0}.complex-card.pgn__card.complex-card--sized-image .pgn__card-wrapper-image-cap{border-start-start-radius:inherit;border-start-end-radius:inherit;min-height:0;max-height:none;position:relative;overflow:hidden}.complex-card.pgn__card.complex-card--sized-image .pgn__card-image-cap{object-fit:cover;object-position:center;border-radius:0;width:100%;height:100%;max-height:none;position:absolute;inset:0}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end .pgn__card-wrapper-image-cap{border-radius:0;border-end-end-radius:inherit;border-end-start-radius:inherit;overflow:hidden}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end.horizontal .pgn__card-wrapper-image-cap{border-radius:0;border-start-end-radius:inherit;border-end-end-radius:inherit}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end .pgn__card-image-cap{border-radius:0}.card-grid-description,.card-grid-footer-description{line-height:var(--card-body-line-height,var(--pgn-typography-line-height-base,1.5))}.card-grid-description>:last-child,.card-grid-footer-description>:last-child{margin-bottom:0}.card-carousel-xblock .card-carousel-container .pgn__card-carousel{flex-direction:column;display:flex}.card-carousel-xblock .card-carousel-container .pgn__card-carousel-header{display:contents}.card-carousel-xblock .card-carousel-container .pgn__card-deck{order:1}.card-carousel-xblock .pgn__card-carousel:has(.card-carousel-navigation) .pgn__card-deck{--pgn-spacing-card-margin-deck-bottom:var(--ccblk-spacing-deck-gap,var(--card-section-gap,var(--pgn-spacing-spacer-3,1rem)))}.card-carousel-xblock .card-carousel-navigation{justify-content:center;align-items:center;gap:var(--pgn-spacing-spacer-4-5,2rem);order:2;display:flex}.card-carousel-xblock .card-carousel-navigation__dots{justify-content:center;gap:var(--pgn-spacing-spacer-4,1.5rem);flex-wrap:wrap;display:flex}.card-carousel-xblock .card-carousel-navigation__arrow,.card-carousel-xblock .card-carousel-navigation__dot{touch-action:manipulation;transition:box-shadow .15s ease-out,scale .15s ease-out,background-color .15s ease-out}.card-carousel-xblock .card-carousel-navigation__arrow:focus-visible,.card-carousel-xblock .card-carousel-navigation__dot:focus-visible{outline:2px solid var(--ccblk-color-nav-focus-ring,var(--pgn-color-white));outline-offset:2px;box-shadow:0 0 0 6px var(--ccblk-color-nav-focus-ring-contrast,var(--pgn-color-theme-default-primary))}.card-carousel-xblock .card-carousel-navigation__arrow.btn-icon{background-color:var(--ccblk-color-nav-arrow-bg,var(--pgn-color-white));color:var(--ccblk-color-nav-arrow-icon,var(--pgn-color-theme-default-primary));border-radius:50%}.card-carousel-xblock .card-carousel-navigation__arrow.btn-icon:hover:not(:disabled){background-color:var(--ccblk-color-nav-arrow-bg-hover,var(--pgn-color-theme-bg-primary));color:var(--ccblk-color-nav-arrow-icon-hover,var(--pgn-color-theme-hover-primary))}.card-carousel-xblock .card-carousel-navigation__arrow.btn-icon:active:not(:disabled){scale:.94}.card-carousel-xblock .card-carousel-navigation__arrow.btn-icon:disabled{opacity:.4}.card-carousel-xblock .card-carousel-navigation__dot{box-sizing:content-box;width:.875rem;height:.875rem;box-shadow:inset 0 0 0 2px var(--ccblk-color-nav-dot-border,var(--pgn-color-theme-default-primary));cursor:pointer;background-color:#0000;background-clip:padding-box;border:.375rem solid #0000;border-radius:50%;padding:0}.card-carousel-xblock .card-carousel-navigation__dot:hover:not([aria-current=true]){background-color:var(--ccblk-color-nav-dot-bg-hover,color-mix(in srgb, var(--ccblk-color-nav-dot-active,var(--pgn-color-theme-default-primary)) 50%, transparent));box-shadow:inset 0 0 0 2px var(--ccblk-color-nav-dot-border-hover,var(--ccblk-color-nav-dot-active,var(--pgn-color-theme-default-primary)))}.card-carousel-xblock .card-carousel-navigation__dot[aria-current=true]{background-color:var(--ccblk-color-nav-dot-active,var(--pgn-color-theme-default-primary));box-shadow:none;scale:1.15}.card-carousel-xblock .card-carousel-navigation__dot:focus-visible{box-shadow:inset 0 0 0 2px var(--ccblk-color-nav-dot-border,var(--pgn-color-theme-default-primary)), 0 0 0 6px var(--ccblk-color-nav-focus-ring-contrast,var(--pgn-color-theme-default-primary))}.card-carousel-xblock .card-carousel-navigation__dot:hover:focus-visible:not([aria-current=true]){box-shadow:inset 0 0 0 2px var(--ccblk-color-nav-dot-border-hover,var(--ccblk-color-nav-dot-active,var(--pgn-color-theme-default-primary))), 0 0 0 6px var(--ccblk-color-nav-focus-ring-contrast,var(--pgn-color-theme-default-primary))}.card-carousel-xblock .card-carousel-navigation__dot[aria-current=true]:hover{background-color:var(--ccblk-color-nav-dot-active-hover,var(--pgn-color-theme-hover-primary))}.card-carousel-xblock .card-carousel-navigation__dot[aria-current=true]:focus-visible{box-shadow:0 0 0 6px var(--ccblk-color-nav-focus-ring-contrast,var(--pgn-color-theme-default-primary))}@media (prefers-reduced-motion:reduce){.card-carousel-xblock .card-carousel-navigation__arrow,.card-carousel-xblock .card-carousel-navigation__dot{transition:none}}.card-carousel-xblock .complex-card.pgn__card.complex-card--image-end .pgn__card-wrapper-image-cap{border-radius:0;border-bottom-left-radius:inherit;border-bottom-right-radius:inherit;overflow:hidden}.card-carousel-xblock .complex-card.pgn__card.complex-card--image-end.horizontal .pgn__card-wrapper-image-cap{border-radius:0;border-top-right-radius:inherit;border-bottom-right-radius:inherit}.card-carousel-xblock .complex-card.pgn__card.complex-card--image-end .pgn__card-image-cap{border-radius:0}.card-carousel-container .pgn__card-carousel-header h3{margin-bottom:var(--ccblk-spacing-deck-gap,var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px)))}.card-carousel-xblock{--ccblk-default-card-padding:var(--card-padding);--ccblk-default-container-padding:var(--card-container-padding)}.card-carousel-container{--card-padding:var(--ccblk-spacing-card-padding,var(--ccblk-default-card-padding));--card-container-padding:var(--ccblk-spacing-container-padding,var(--ccblk-default-container-padding))}.card-carousel-xblock .complex-card .complex-card-body--horizontal-image{flex:1 1 0;min-width:0;padding-inline:0}.card-carousel-xblock .complex-card-body--horizontal-image>*{margin:var(--ccblk-card-padding);margin-block:0}.card-carousel-eyebrow{align-items:center;gap:var(--pgn-spacing-spacer-2,8px);width:fit-content;max-width:100%;margin-bottom:var(--pgn-spacing-spacer-3,16px);padding:var(--pgn-spacing-spacer-2,8px) var(--pgn-spacing-spacer-3,16px);border-radius:2rem 2rem 2rem var(--pgn-size-border-radius-sm,4px);background-color:var(--card-eyebrow-background-color,var(--pgn-color-info-300,#d9ebed));color:var(--card-eyebrow-color,var(--pgn-color-primary-700,#203a56));font-size:var(--pgn-typography-font-size-base,1rem);font-weight:var(--pgn-typography-font-weight-bold,700);overflow-wrap:anywhere;line-height:1.25;display:flex}.card-carousel-eyebrow .material-icons-outlined{flex-shrink:0}.complex-card--text-only .card-carousel-eyebrow{margin-inline:auto}", Je = (e, t, n) => {
	i({
		runtime: t,
		element: e,
		config: n.config,
		styles: qe
	})(/* @__PURE__ */ (0, Z.jsx)(Ke, {
		runtime: t,
		initData: n.data
	}));
};
export { Je as renderBlock };
