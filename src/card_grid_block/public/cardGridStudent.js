import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { P as t, _ as n, d as r, f as i, i as a, m as o, n as s, o as c, p as l, r as u, s as d, t as f, u as p, x as m } from "./Stack-BjVbToGS.js";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Badge.js
var h = /* @__PURE__ */ e(o()), g = /* @__PURE__ */ e(t()), _ = [
	"bsPrefix",
	"variant",
	"pill",
	"className",
	"as"
], v = { pill: !1 }, y = /*#__PURE__*/ g.forwardRef(function(e, t) {
	var n = e.bsPrefix, a = e.variant, o = e.pill, s = e.className, c = e.as, u = c === void 0 ? "span" : c, d = i(e, _), f = r(n, "badge");
	return /*#__PURE__*/ g.createElement(u, l({ ref: t }, d, { className: (0, h.default)(s, f, o && f + "-pill", a && f + "-" + a) }));
});
y.displayName = "Badge", y.defaultProps = v;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Row.js
var b = [
	"bsPrefix",
	"className",
	"noGutters",
	"as"
], x = [
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], S = { noGutters: !1 }, C = /*#__PURE__*/ g.forwardRef(function(e, t) {
	var n = e.bsPrefix, a = e.className, o = e.noGutters, s = e.as, c = s === void 0 ? "div" : s, u = i(e, b), d = r(n, "row"), f = d + "-cols", p = [];
	return x.forEach(function(e) {
		var t = u[e];
		delete u[e];
		var n = typeof t == "object" && t ? t.cols : t, r = e === "xs" ? "" : "-" + e;
		n != null && p.push("" + f + r + "-" + n);
	}), /*#__PURE__*/ g.createElement(c, l({ ref: t }, u, { className: h.default.apply(void 0, [
		a,
		d,
		o && "no-gutters"
	].concat(p)) }));
});
C.displayName = "Row", C.defaultProps = S;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Badge/index.js
var w = /*#__PURE__*/ g.forwardRef(({ as: e = "span", variant: t = "primary", pill: n = !1, bsPrefix: r = "badge", ...i }, a) => /*#__PURE__*/ g.createElement(y, {
	as: e,
	variant: t,
	pill: n,
	bsPrefix: r,
	...i,
	ref: a
})), T = /* @__PURE__ */ e(p()), E = /*#__PURE__*/ function(e) {
	return e.MOVED = "MOVED", e.REMOVED = "REMOVED", e.FORMAT = "FORMAT", e.MOVED_AND_FORMAT = "MOVED_AND_FORMAT", e;
}({});
function D(e, t, n) {
	class r extends g.Component {
		static displayName = `withDeprecatedProps(${t})`;
		constructor(e) {
			super(e), this.transformProps = this.transformProps.bind(this);
		}
		warn(e) {}
		transformProps(e, r) {
			if (n[r] === void 0) return e[r] = this.props[r], e;
			let { deprType: i, newName: a, expect: o, transform: s, message: c } = n[r];
			switch (i) {
				case E.MOVED:
					this.warn(`${t}: The prop '${r}' has been moved to '${a}'.`), e[a] = this.props[r];
					break;
				case E.REMOVED:
					this.warn(`${t}: The prop '${r}' has been removed. '${c}'`);
					break;
				case E.FORMAT:
					o(this.props[r]) ? e[r] = this.props[r] : (this.warn(`${t}: The prop '${r}' expects a new format. ${c}`), e[r] = s(this.props[r], this.props));
					break;
				case E.MOVED_AND_FORMAT: {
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
			return /*#__PURE__*/ g.createElement(e, { ...n }, this.props.children || t);
		}
	}
	return r;
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardBody.js
var O = /*#__PURE__*/ g.forwardRef(({ className: e, children: t, ...n }, r) => /*#__PURE__*/ g.createElement("div", {
	className: (0, h.default)("pgn__card-body", e),
	ref: r,
	...n
}, t)), k = "card", A = /*#__PURE__*/ g.forwardRef(({ prefix: e, className: t, bgColor: n, textColor: r, borderColor: i, hasBody: a = !1, children: o, as: s = "div", ...c }, l) => {
	let u = (0, h.default)(t, e ? `${e}-${k}` : k, n && `bg-${n}`, r && `text-${r}`, i && `border-${i}`);
	return /*#__PURE__*/ g.createElement(s, {
		ref: l,
		...c,
		className: u
	}, a ? /*#__PURE__*/ g.createElement(O, null, o) : o);
}), j = /*#__PURE__*/ (0, g.createContext)({
	orientation: "vertical",
	isLoading: !1,
	variant: "light"
});
function ee({ orientation: e = "vertical", children: t, isLoading: n = !1, variant: r = "light" }) {
	return /*#__PURE__*/ g.createElement(j.Provider, { value: {
		orientation: e,
		isLoading: n,
		variant: r
	} }, t);
}
// node_modules/.pnpm/react-loading-skeleton@3.5.0_react@18.3.1/node_modules/react-loading-skeleton/dist/index.js
var M = g.createContext({}), N = !0;
function te({ baseColor: e, highlightColor: t, width: n, height: r, borderRadius: i, circle: a, direction: o, duration: s, enableAnimation: c = N, customHighlightBackground: l }) {
	let u = {};
	return o === "rtl" && (u["--animation-direction"] = "reverse"), typeof s == "number" && (u["--animation-duration"] = `${s}s`), c || (u["--pseudo-element-display"] = "none"), (typeof n == "string" || typeof n == "number") && (u.width = n), (typeof r == "string" || typeof r == "number") && (u.height = r), (typeof i == "string" || typeof i == "number") && (u.borderRadius = i), a && (u.borderRadius = "50%"), e !== void 0 && (u["--base-color"] = e), t !== void 0 && (u["--highlight-color"] = t), typeof l == "string" && (u["--custom-highlight-background"] = l), u;
}
function P({ count: e = 1, wrapper: t, className: n, containerClassName: r, containerTestId: i, circle: a = !1, style: o, ...s }) {
	let c = g.useContext(M), l = { ...s };
	for (let [e, t] of Object.entries(s)) t === void 0 && delete l[e];
	let u = {
		...c,
		...l,
		circle: a
	}, d = {
		...o,
		...te(u)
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
		let r = g.createElement("span", {
			className: f,
			style: n,
			key: t
		}, "‌");
		p ? m.push(r) : m.push(g.createElement(g.Fragment, { key: t }, r, g.createElement("br", null)));
	}
	return g.createElement("span", {
		className: r,
		"data-testid": i,
		"aria-live": "polite",
		"aria-busy": u.enableAnimation ?? N
	}, t ? m.map((e, n) => g.createElement(t, { key: n }, e)) : m);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardHeader.js
var F = 20, I = /*#__PURE__*/ g.forwardRef(({ actions: e, className: t, size: n, subtitle: r, title: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, g.useContext)(j), l = (0, g.useCallback)((e) => {
		if (/*#__PURE__*/ g.isValidElement(e)) {
			let { children: t } = e.props, r = {
				size: n,
				children: Array.isArray(t) ? t.map(l) : l(t)
			};
			return /*#__PURE__*/ g.cloneElement(e, r);
		}
		return e;
	}, [n]);
	return c ? /*#__PURE__*/ g.createElement("div", { className: (0, h.default)("pgn__card-header", t) }, /*#__PURE__*/ g.createElement(P, {
		containerClassName: "pgn__card-header-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)("pgn__card-header", t),
		ref: s
	}, /*#__PURE__*/ g.createElement("div", { className: "pgn__card-header-content" }, i && /*#__PURE__*/ g.createElement("div", { className: `pgn__card-header-title-${n}` }, i), r && /*#__PURE__*/ g.createElement("div", { className: `pgn__card-header-subtitle-${n}` }, r)), e && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-header-actions" }, n === "md" ? e : l(e)));
});
I.propTypes = {
	actions: T.default.node,
	className: T.default.string,
	title: T.default.node,
	size: T.default.oneOf(["sm", "md"]),
	subtitle: T.default.node,
	skeletonHeight: T.default.number,
	skeletonWidth: T.default.number
}, I.defaultProps = {
	actions: null,
	className: null,
	size: "md",
	title: null,
	subtitle: null,
	skeletonHeight: F,
	skeletonWidth: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardDivider.js
var L = /*#__PURE__*/ (0, g.forwardRef)(({ className: e, ...t }, n) => /*#__PURE__*/ g.createElement("div", {
	className: (0, h.default)("pgn__card-divider", e),
	ref: n,
	...t
})), R = 100, z = /*#__PURE__*/ g.forwardRef(({ className: e, children: t, title: n, actions: r, muted: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, g.useContext)(j);
	return c ? /*#__PURE__*/ g.createElement("div", { className: (0, h.default)("pgn__card-section", e, { "is-muted": i }) }, /*#__PURE__*/ g.createElement(P, {
		containerClassName: "pgn__card-section-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)("pgn__card-section", e, { "is-muted": i }),
		ref: s
	}, n && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-section-title" }, n), t, r && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-section-actions" }, r));
});
z.propTypes = {
	className: T.default.string,
	children: T.default.node,
	title: T.default.node,
	actions: T.default.node,
	muted: T.default.bool,
	skeletonHeight: T.default.number,
	skeletonWidth: T.default.number
}, z.defaultProps = {
	children: null,
	className: void 0,
	title: void 0,
	actions: void 0,
	muted: !1,
	skeletonHeight: R,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFooter.js
var ne = 18, B = /*#__PURE__*/ g.forwardRef(({ children: e, className: t, isStacked: n, textElement: r, skeletonHeight: i, skeletonWidth: a, orientation: o }, s) => {
	let { orientation: c, isLoading: l } = (0, g.useContext)(j), u = o || c, d = `pgn__card-footer ${u}${n ? "-stacked" : ""}`, f = `pgn__card-footer-text ${u}${n ? "-stacked" : ""}`;
	return l ? /*#__PURE__*/ g.createElement("div", { className: (0, h.default)(t, d) }, /*#__PURE__*/ g.createElement(P, {
		containerClassName: "pgn__card-footer-loader",
		height: i,
		width: a
	})) : /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)(t, d),
		ref: s
	}, r && /*#__PURE__*/ g.createElement("div", { className: f }, r), e);
});
B.propTypes = {
	children: T.default.node,
	className: T.default.string,
	textElement: T.default.node,
	isStacked: T.default.bool,
	orientation: T.default.oneOf(["horizontal", "vertical"]),
	skeletonHeight: T.default.number,
	skeletonWidth: T.default.number
}, B.defaultProps = {
	children: null,
	className: void 0,
	textElement: void 0,
	isStacked: !1,
	orientation: void 0,
	skeletonHeight: ne,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFallbackDefaultImage.js
var V = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXwAAACMCAYAAAB/AhJnAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAH6SURBVHgB7dRBEYBADACxwuDf5j0QUXywiYhc7zk7APzd3gNAgvABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIp4BaNpp2Q/3/wfPkGyXOQAAAABJRU5ErkJggg==", H = 140, U = 41, W = /*#__PURE__*/ g.forwardRef(({ src: e, fallbackSrc: t, srcAlt: n, logoSrc: r, fallbackLogoSrc: i, logoAlt: a, skeletonHeight: o, skeletonWidth: s, logoSkeleton: c, logoSkeletonHeight: l, logoSkeletonWidth: u, className: d, imageLoadingType: f, skeletonDuringImageLoad: p }, m) => {
	let { orientation: _, isLoading: v } = (0, g.useContext)(j), [y, b] = (0, g.useState)(!1), [x, S] = (0, g.useState)(!1), C = `pgn__card-wrapper-image-cap ${_}`, w = () => /*#__PURE__*/ g.createElement(P, {
		containerClassName: "pgn__card-image-cap-loader",
		height: _ === "horizontal" ? "100%" : o,
		width: s
	}), T = () => /*#__PURE__*/ g.createElement(P, {
		containerClassName: "pgn__card-logo-cap",
		height: l,
		width: u
	});
	if (v) return /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)(C, d),
		"data-testid": "image-loader-wrapper"
	}, w(), c && T());
	let E = (e, t, n) => {
		let { currentTarget: r } = e;
		!t || r.src.endsWith(t) ? n === "imageCap" ? r.src = V : S(!1) : r.src = t;
	};
	return /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)(d, C),
		ref: m
	}, !!e && /*#__PURE__*/ g.createElement(g.Fragment, null, p && !y && w(), /*#__PURE__*/ g.createElement("img", {
		className: (0, h.default)("pgn__card-image-cap", { show: y }),
		src: e,
		onError: (e) => E(e, t, "imageCap"),
		onLoad: () => b(!0),
		alt: n,
		loading: f
	})), !!r && /*#__PURE__*/ g.createElement(g.Fragment, null, p && !x && T(), /*#__PURE__*/ g.createElement("img", {
		className: (0, h.default)("pgn__card-logo-cap", { show: x }),
		src: r,
		onError: (e) => E(e, i, "logoCap"),
		onLoad: () => S(!0),
		alt: a,
		loading: f
	})));
});
W.propTypes = {
	className: T.default.string,
	src: T.default.string,
	fallbackSrc: T.default.string,
	srcAlt: T.default.string,
	logoSrc: T.default.string,
	fallbackLogoSrc: T.default.string,
	logoAlt: T.default.string,
	skeletonHeight: T.default.number,
	skeletonWidth: T.default.number,
	logoSkeleton: T.default.bool,
	logoSkeletonHeight: T.default.number,
	logoSkeletonWidth: T.default.number,
	imageLoadingType: T.default.oneOf(["eager", "lazy"]),
	skeletonDuringImageLoad: T.default.bool
}, W.defaultProps = {
	src: void 0,
	fallbackSrc: V,
	logoSrc: void 0,
	fallbackLogoSrc: void 0,
	className: void 0,
	srcAlt: void 0,
	logoAlt: void 0,
	skeletonHeight: H,
	logoSkeleton: !1,
	logoSkeletonHeight: U,
	skeletonWidth: void 0,
	logoSkeletonWidth: void 0,
	imageLoadingType: "eager",
	skeletonDuringImageLoad: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardStatus.js
var G = /*#__PURE__*/ g.forwardRef(({ className: e, children: t, variant: n, icon: r, title: i, actions: o, ...s }, c) => {
	let { isLoading: l } = (0, g.useContext)(j);
	return l ? /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)("pgn__card-status", e),
		"data-testid": "card-status-skeleton",
		ref: c
	}, /*#__PURE__*/ g.createElement(P, null)) : /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)("pgn__card-status", `pgn__card-status__${n}`, e),
		ref: c,
		...s
	}, /*#__PURE__*/ g.createElement("div", { className: "pgn__card-status__content" }, r && /*#__PURE__*/ g.createElement(a, {
		className: "pgn__card-status__content-icon",
		src: r
	}), /*#__PURE__*/ g.createElement("div", { className: "pgn__card-status__message-content" }, i && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-status__heading" }, i), t)), !!o && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-status__actions" }, o));
});
G.propTypes = {
	children: T.default.node.isRequired,
	className: T.default.string,
	icon: T.default.func,
	variant: T.default.oneOf([
		"primary",
		"success",
		"danger",
		"warning"
	]),
	title: T.default.oneOfType([T.default.element, T.default.string]),
	actions: T.default.node
}, G.defaultProps = {
	className: void 0,
	icon: void 0,
	variant: "warning",
	title: void 0,
	actions: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/index.js
var K = [
	"light",
	"dark",
	"muted"
], q = /*#__PURE__*/ g.forwardRef(({ orientation: e, isLoading: t, className: n, isClickable: r, muted: i, variant: a, ...o }, s) => {
	let c = i ? "muted" : a;
	return /*#__PURE__*/ g.createElement(ee, {
		orientation: e,
		isLoading: t,
		variant: c
	}, /*#__PURE__*/ g.createElement(A, {
		...o,
		className: (0, h.default)(n, "pgn__card", {
			horizontal: e === "horizontal",
			clickable: r,
			[`pgn__card-${c}`]: c
		}),
		ref: s,
		tabIndex: r ? 0 : -1
	}));
});
q.propTypes = {
	className: T.default.string,
	orientation: T.default.oneOf(["vertical", "horizontal"]),
	isClickable: T.default.bool,
	isLoading: T.default.bool,
	variant: T.default.oneOf(K),
	muted: T.default.bool
}, q.defaultProps = {
	...A.defaultProps,
	className: void 0,
	orientation: "vertical",
	isClickable: !1,
	variant: "light",
	isLoading: !1
};
var J = D(q, "Card", { muted: {
	deprType: E.REMOVED,
	message: "Use \"variant\" prop instead, i.e. variant=\"muted\""
} });
J.Status = G, J.Header = I, J.Divider = L, J.Section = z, J.Footer = B, J.ImageCap = W, J.Context = j, J.Body = O;
// src/card/common/student-ui/ContentHighlight.tsx
var Y = m();
function X({ title: e, subtitle: t, description: n, orientation: r }) {
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: `content-highlight ${r === "HORIZONTAL" ? "content-highlight--horizontal" : "content-highlight--vertical"}`,
		children: [
			/* @__PURE__ */ (0, Y.jsx)("h4", {
				className: "content-highlight-subtitle text-accent",
				children: t
			}),
			/* @__PURE__ */ (0, Y.jsx)("h3", {
				className: "content-highlight-title",
				children: e
			}),
			/* @__PURE__ */ (0, Y.jsx)("p", {
				className: "content-highlight-description",
				children: n
			})
		]
	});
}
// src/card/common/student-ui/MaterialIcon.tsx
function Z({ name: e, bg: t, fg: n, size: r }) {
	let i = `${r === "sm" ? "p-2" : "p-3"} ${t || "bg-secondary-500"} ${n || "text-light-100"} rounded-circle`, a = r === "sm" ? "2.5rem" : "3.5rem";
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		className: i,
		style: {
			width: a,
			height: a
		},
		children: /* @__PURE__ */ (0, Y.jsx)("span", {
			className: "material-icons-outlined",
			children: e
		})
	});
}
// src/card/common/student-ui/RichList.tsx
function re({ items: e }) {
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "rich-list",
		children: e.map((t, n) => /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "rich-list-item",
			children: [/* @__PURE__ */ (0, Y.jsxs)(f, {
				direction: "horizontal",
				className: "rich-list-row",
				children: [/* @__PURE__ */ (0, Y.jsx)(Z, { name: t.icon }), /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: "rich-list-content",
					children: [/* @__PURE__ */ (0, Y.jsx)("h4", {
						className: "rich-list-title",
						children: t.title
					}), /* @__PURE__ */ (0, Y.jsx)("p", {
						className: "rich-list-description",
						children: t.description
					})]
				})]
			}), n < e.length - 1 && /* @__PURE__ */ (0, Y.jsx)("hr", { className: "rich-list-divider" })]
		}, n))
	});
}
// src/card/common/student-ui/HoverList.tsx
function ie({ items: e }) {
	let [t, n] = (0, g.useState)(null);
	return /* @__PURE__ */ (0, Y.jsx)("ol", {
		className: "hover-list",
		children: e.map((e, r) => /* @__PURE__ */ (0, Y.jsx)("li", {
			className: `hover-list-item ${t === r ? "is-active" : ""}`,
			onClick: () => n(t === r ? null : r),
			children: /* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "hover-list-content-wrapper",
				children: [/* @__PURE__ */ (0, Y.jsx)("div", {
					className: "hover-list-description",
					"aria-hidden": t === r,
					style: t === r ? {
						visibility: "hidden",
						opacity: 0
					} : {},
					children: e.description
				}), e.hoverContent && /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: "hover-content",
					"aria-hidden": t !== r,
					style: t === r ? {
						visibility: "visible",
						opacity: 1
					} : {},
					children: [e.icon && /* @__PURE__ */ (0, Y.jsx)(Z, {
						name: e.icon,
						size: "sm",
						fg: "text-primary-500",
						bg: "bg-light-100"
					}), /* @__PURE__ */ (0, Y.jsx)("div", {
						className: "hover-content-text",
						children: e.hoverContent
					})]
				})]
			})
		}, r))
	});
}
// src/card/common/student-ui/ContainedImageCap.tsx
var Q = 1;
function ae({ src: e, srcAlt: t }) {
	let n = (0, g.useRef)(null), [r, i] = (0, g.useState)(null);
	(0, g.useEffect)(() => {
		let e = n.current, t = e?.querySelector("img");
		if (!e || !t) return;
		let r = () => {
			let { width: n, height: r } = e.getBoundingClientRect();
			if (!(t.naturalWidth > 0 && t.naturalHeight > 0) || n <= 0 || r <= 0) {
				i(null);
				return;
			}
			let a = Math.min(n / t.naturalWidth, r / t.naturalHeight), o = r - a * t.naturalHeight, s = n - a * t.naturalWidth;
			i(o > Q ? "vertical-space" : s > Q ? "horizontal-space" : null);
		};
		t.addEventListener("load", r), t.addEventListener("error", r);
		let a = new ResizeObserver(r);
		return a.observe(e), r(), () => {
			a.disconnect(), t.removeEventListener("load", r), t.removeEventListener("error", r);
		};
	}, [e]);
	let a;
	return r === "vertical-space" ? a = "complex-card-image-cap--inset" : r === "horizontal-space" && (a = "complex-card-image-cap--side-space"), /* @__PURE__ */ (0, Y.jsx)(J.ImageCap, {
		ref: n,
		className: a,
		src: e,
		srcAlt: t
	});
}
// src/card/common/student-ui/ComplexCard.tsx
var oe = ({ orientation: e, secondaryContent: t, imageFit: n = "cover", imagePosition: r = "start", children: i }) => {
	let a = null;
	switch (t?.kind) {
		case "IMAGE": {
			let e = t;
			return e.useAsBackground ? i : /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
				r === "end" && i,
				n === "contain" ? /* @__PURE__ */ (0, Y.jsx)(ae, {
					src: e.location,
					srcAlt: e.altText
				}) : /* @__PURE__ */ (0, Y.jsx)(J.ImageCap, {
					src: e.location,
					srcAlt: e.altText
				}),
				r === "start" && i
			] });
		}
		case "CONTENT_HIGHLIGHT":
			a = /* @__PURE__ */ (0, Y.jsx)(X, {
				...t,
				orientation: e
			});
			break;
		case "RICH_LIST":
			a = /* @__PURE__ */ (0, Y.jsx)(re, { ...t });
			break;
		default: return i;
	}
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: e === "HORIZONTAL" ? "complex-card-layout complex-card-layout--horizontal" : "complex-card-layout complex-card-layout--vertical",
		children: [/* @__PURE__ */ (0, Y.jsx)("div", {
			className: "complex-card-layout-panel complex-card-layout-panel--primary",
			children: i
		}), /* @__PURE__ */ (0, Y.jsx)("div", {
			className: "complex-card-layout-panel complex-card-layout-panel--secondary",
			children: a
		})]
	});
};
function $({ orientation: e, data: t, position: n, imageFit: r = "cover", imagePosition: i = "start" }) {
	let a = c({ minWidth: u.medium.minWidth }) ? e : "VERTICAL", o = r === "contain", l = t.secondaryContent?.kind === "IMAGE" ? t.secondaryContent : null, d = l?.useAsBackground ?? !1, f = "complex-card";
	d && (f += " complex-card--image-background"), o && l && !d && (f += " complex-card--contained-image"), l && !d && i === "end" && (f += " complex-card--image-end");
	let p = d ? { "--ccblk-card-background-image": `url("${l?.location}")` } : void 0;
	return /* @__PURE__ */ (0, Y.jsx)(J, {
		orientation: a.toLowerCase(),
		className: f,
		style: p,
		children: /* @__PURE__ */ (0, Y.jsx)(oe, {
			orientation: a,
			secondaryContent: t.secondaryContent,
			imageFit: r,
			imagePosition: i,
			children: /* @__PURE__ */ (0, Y.jsxs)(J.Body, {
				className: t.secondaryContent?.kind === "IMAGE" && a === "HORIZONTAL" && !d ? "complex-card-body complex-card-body--horizontal-image" : "complex-card-body",
				children: [
					n && /* @__PURE__ */ (0, Y.jsx)("div", {
						className: "card-badge",
						children: /* @__PURE__ */ (0, Y.jsx)(w, {
							variant: "primary",
							"aria-label": n,
							className: "rounded-pill",
							children: n
						})
					}),
					/* @__PURE__ */ (0, Y.jsx)(J.Header, {
						title: t.title,
						subtitle: t.subtitle
					}),
					t.description && /* @__PURE__ */ (0, Y.jsx)(J.Section, { children: t.description }),
					t.ctaLabel && t.ctaLink && /* @__PURE__ */ (0, Y.jsx)(J.Section, {
						className: "complex-card-cta-section",
						children: /* @__PURE__ */ (0, Y.jsx)(s, {
							variant: "accent",
							className: "complex-card-cta-button rounded-pill",
							href: t.ctaLink,
							target: "_blank",
							rel: "noopener noreferrer",
							children: /* @__PURE__ */ (0, Y.jsx)("strong", { children: t.ctaLabel })
						})
					}),
					t.secondaryContent?.kind === "HOVER_LIST" && /* @__PURE__ */ (0, Y.jsx)(J.Section, { children: /* @__PURE__ */ (0, Y.jsx)(ie, { ...t.secondaryContent }) })
				]
			})
		})
	});
}
// src/card/card-grid/student-ui/StudentUI.tsx
function se({ initData: { cards: e, description: t, orientation: n, backgroundColor: r, footerDescription: i } }) {
	let a = {
		sm: 12,
		md: 6,
		lg: 4
	};
	n === "HORIZONTAL" && (a.lg = 6);
	let o = {};
	return e.length === 1 ? o = {
		lg: {
			span: a.lg,
			offset: a.lg
		},
		md: {
			span: 6,
			offset: 3
		}
	} : e.length == 2 && n !== "HORIZONTAL" && (o = { lg: {
		span: a.lg,
		offset: a.lg / 2
	} }), /* @__PURE__ */ (0, Y.jsx)("div", {
		className: `card-grid-xblock${n === "VERTICAL" ? " card-grid-xblock--vertical" : ""}`,
		style: { backgroundColor: r },
		children: /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "card-grid-container",
			children: [
				/* @__PURE__ */ (0, Y.jsx)(C, {
					className: "card-grid-description-row",
					children: /* @__PURE__ */ (0, Y.jsx)(d, {
						xs: 12,
						children: /* @__PURE__ */ (0, Y.jsx)("div", {
							className: "card-grid-description",
							dangerouslySetInnerHTML: { __html: t }
						})
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(C, {
					className: "card-grid-cards-row",
					children: e.map((e, t) => /* @__PURE__ */ (0, g.createElement)(d, {
						...a,
						className: `card-grid-card-column${e.secondaryContent?.kind === "CONTENT_HIGHLIGHT" ? " card-grid-card-column--highlight" : ""}`,
						...t === 0 && o,
						key: e.id ?? t
					}, /* @__PURE__ */ (0, Y.jsx)($, {
						imageFit: n === "HORIZONTAL" ? "contain" : "cover",
						imagePosition: e.secondaryContent?.kind === "IMAGE" ? e.secondaryContent.position : void 0,
						orientation: n,
						data: e,
						position: ""
					})))
				}),
				/* @__PURE__ */ (0, Y.jsx)(C, {
					className: "card-grid-footer-row",
					children: /* @__PURE__ */ (0, Y.jsx)(d, {
						xs: 12,
						children: /* @__PURE__ */ (0, Y.jsx)("div", {
							className: "card-grid-footer-description",
							dangerouslySetInnerHTML: { __html: i }
						})
					})
				})
			]
		})
	});
}
// src/card/common/student-ui/main.css?inline
var ce = ".complex-card{--ccblk-spacing-badge-spacer-x:var(--card-badge-spacer-x,var(--pgn-spacing-card-spacer-x));--ccblk-spacing-badge-spacer-y:var(--card-badge-spacer-y,var(--pgn-spacing-card-spacer-y));--ccblk-typography-headings-color:var(--card-heading-color,inherit);--ccblk-card-padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));--ccblk-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px));--ccblk-card-radius-lg:var(--card-radius,var(--pgn-size-border-radius-lg,24px));height:100%}.complex-card .text-accent{color:var(--card-badge-color,var(--pgn-color-accent-a))}.complex-card .btn-accent{background-color:var(--card-badge-background-color,var(--pgn-color-accent-a));color:var(--card-inverse-color,var(--pgn-color-light-100));background-image:unset}.complex-card .card-badge{margin:0 0 var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px))}.complex-card .card-badge .badge{padding:var(--ccblk-spacing-badge-spacer-y) var(--ccblk-spacing-badge-spacer-x);font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family));font-size:var(--card-badge-font-size,var(--pgn-typography-font-size-h5-base));font-weight:var(--card-heading-font-weight,var(--pgn-typography-headings-font-weight))}.complex-card.complex-card--image-background{background-image:var(--ccblk-card-background-image);color:var(--card-inverse-color,var(--pgn-color-light-100));--ccblk-typography-headings-color:var(--card-inverse-color,var(--pgn-color-light-100));background-position:50%;background-repeat:no-repeat;background-size:cover;position:relative;overflow:hidden}.complex-card.complex-card--image-background:before{content:\"\";z-index:0;pointer-events:none;background:#00000073;position:absolute;inset:0}.complex-card.complex-card--image-background>*{z-index:1;position:relative}.complex-card.complex-card--image-background .pgn__card-section,.complex-card.complex-card--image-background .pgn__card-header-subtitle-md{color:var(--card-inverse-color,var(--pgn-color-light-100))}.complex-card .pgn__card{height:100%}.complex-card .pgn__card.horizontal{column-gap:var(--ccblk-grid-gap)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal,.complex-card .pgn__card .complex-card-body--horizontal-image{flex:0 0 calc(50% - var(--ccblk-grid-gap) / 2);max-width:calc(50% - var(--ccblk-grid-gap) / 2)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal .pgn__card-image-cap{object-fit:cover;width:100%;max-width:100%;height:100%}.complex-card .pgn__card .pgn__card-header .pgn__card-header-content{margin-top:var(--card-item-spacing,var(--pgn-spacing-card-spacer-x))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-title-md{font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family));color:var(--ccblk-typography-headings-color);font-size:var(--card-heading-font-size,var(--pgn-typography-font-size-h4-base))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-subtitle-md{color:var(--ccblk-typography-headings-color);font-size:var(--card-body-font-size,var(--pgn-typography-font-size-base));font-weight:700;font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family))}.complex-card .complex-card-body{padding:var(--ccblk-card-padding)}.complex-card .complex-card-layout{width:100%;height:100%}.complex-card .complex-card-layout--horizontal{column-gap:var(--ccblk-grid-gap);grid-template-columns:minmax(0,1fr) minmax(0,1fr);display:grid}.complex-card .complex-card-layout--vertical{flex-direction:column;justify-content:space-between;display:flex}.complex-card .complex-card-layout-panel{min-width:0}.complex-card .complex-card-layout-panel--primary,.complex-card .complex-card-layout-panel--secondary{flex:auto}.complex-card .complex-card-cta-section{justify-content:flex-end;display:flex}.complex-card .complex-card-cta-button{padding-inline:var(--ccblk-card-button-padding-inline,32px)}.content-highlight{height:100%;padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));background-color:var(--card-accent-background-color,var(--pgn-color-primary-500))}.content-highlight--horizontal{border-top-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight--vertical{border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-left-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight-subtitle,.content-highlight-title,.content-highlight-description{margin-top:0}.content-highlight-title{margin-bottom:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px));color:var(--card-inverse-color,var(--pgn-color-light-100))}.content-highlight-description{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-bottom:0}.rich-list{padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px))}.rich-list-content{margin-left:var(--card-section-gap,var(--pgn-spacing-spacer-4,24px))}.rich-list-title{margin-top:0}.rich-list-description{margin-bottom:0}.rich-list-divider{margin-block:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px))}.horizontal .hover-list{column-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.hover-list-description,.hover-content{padding:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)))}.hover-list-content-wrapper{min-height:calc(( var(--card-spacer-base,var(--pgn-spacing-spacer-base)) + var(--card-body-font-size,var(--pgn-typography-font-size-base)) * var(--card-body-line-height,var(--pgn-typography-line-height-base)) ) * 2);position:relative}.hover-list-description{opacity:1;visibility:visible;z-index:0}.hover-content{background-color:var(--card-accent-background-color,var(--pgn-color-primary-500));width:100%;color:var(--card-inverse-color,var(--pgn-color-light-100));border-radius:var(--card-radius-sm,var(--pgn-size-border-radius-base));opacity:0;visibility:hidden;z-index:10;align-items:center;display:flex;position:absolute;top:0;left:0}.hover-list-item:has(.hover-content){cursor:pointer}:is(.hover-list-item:has(.hover-content):hover,.hover-list-item:has(.hover-content).is-active){margin-left:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)) * -2.5);list-style:none}.hover-list-item:has(.hover-content):hover .hover-list-description{opacity:0;visibility:hidden}.hover-list-item:has(.hover-content):hover .hover-content{opacity:1;visibility:visible}.hover-content-icon-wrapper{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-right:var(--card-spacer-base,var(--pgn-spacing-spacer-base))}.hover-content-text{margin-left:var(--card-row-gap,var(--pgn-spacing-spacer-2,8px))}.material-icons-outlined{text-transform:none;letter-spacing:normal;word-wrap:normal;white-space:nowrap;-webkit-font-smoothing:antialiased;text-rendering:optimizelegibility;-moz-osx-font-smoothing:grayscale;font-feature-settings:\"liga\";direction:ltr;font-family:Material Icons Outlined;font-size:24px;font-style:normal;font-weight:400;line-height:1;display:inline-block}.card-carousel-xblock *,.card-carousel-xblock :before,.card-carousel-xblock :after{box-sizing:border-box}.card-carousel-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-carousel-container .pgn__card-carousel-title{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-carousel-container .pgn__overflow-scroll-overflow-container{scrollbar-width:none}.card-grid-xblock{--card-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-xblock *,.card-grid-xblock :before,.card-grid-xblock :after{box-sizing:border-box}.card-grid-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-grid-description-row,.card-grid-footer-row,.card-grid-cards-row{margin-inline:calc(var(--card-grid-gap) / -2)}.card-grid-description-row>[class*=col],.card-grid-footer-row>[class*=col],.card-grid-card-column{padding-inline:calc(var(--card-grid-gap) / 2)}.card-grid-description-row{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-cards-row{row-gap:var(--card-grid-gap)}.card-grid-card-column{display:flex}.card-grid-xblock--vertical .card-grid-cards-row{gap:var(--card-grid-gap);grid-template-columns:minmax(0,1fr);grid-auto-rows:auto fit-content(0);margin-inline:0;display:grid}.card-grid-xblock--vertical .card-grid-card-column{grid-template-rows:subgrid;grid-row:span 2;row-gap:0;min-width:0;max-width:none;margin-left:0;padding-inline:0;display:grid}.card-grid-xblock--vertical .card-grid-card-column>.complex-card{grid-row:1/-1;min-width:0}.card-grid-xblock--vertical .card-grid-card-column--highlight :is(.complex-card,.complex-card-layout--vertical){grid-template-rows:subgrid;grid-row:1/-1;grid-template-columns:minmax(0,1fr);row-gap:0;height:auto;display:grid}.card-grid-xblock--vertical .card-grid-card-column:not(.card-grid-card-column--highlight)>.complex-card{min-height:0}@media (width>=768px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(4,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column{grid-column:span 2}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:2/span 2}}@media (width>=992px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(6,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:3/span 2}.card-grid-xblock--vertical .card-grid-card-column:first-child:nth-last-child(2){grid-column:2/span 2}}.complex-card.pgn__card.complex-card--contained-image .pgn__card-wrapper-image-cap{border-start-start-radius:inherit;border-end-start-radius:inherit;overflow:hidden}.complex-card.pgn__card.complex-card--contained-image .pgn__card-wrapper-image-cap .pgn__card-image-cap{--card-image-inset:0px;inset:var(--card-image-inset);width:calc(100% - 2 * var(--card-image-inset));max-width:100%;height:calc(100% - 2 * var(--card-image-inset));object-fit:contain;object-position:left center;border-radius:0;position:absolute}.complex-card.pgn__card.complex-card--contained-image.horizontal .complex-card-image-cap--inset .pgn__card-image-cap{--card-image-inset:var(--pgn-spacing-spacer-3,16px);object-position:center}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .pgn__card-wrapper-image-cap{flex:0 0 var(--pgn-size-card-image-vertical-max-height,140px);border-start-end-radius:inherit;border-end-start-radius:0}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .pgn__card-image-cap{object-position:center}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .complex-card-image-cap--side-space .pgn__card-image-cap{--card-image-inset:var(--pgn-spacing-spacer-3,16px)}.card-grid-footer-row{margin-top:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end .pgn__card-wrapper-image-cap{border-radius:0;border-end-end-radius:inherit;border-end-start-radius:inherit;overflow:hidden}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end.horizontal .pgn__card-wrapper-image-cap{border-radius:0;border-start-end-radius:inherit;border-end-end-radius:inherit}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end .pgn__card-image-cap{border-radius:0}.card-grid-description,.card-grid-footer-description{line-height:var(--card-body-line-height,var(--pgn-typography-line-height-base,1.5))}.card-grid-description>:last-child,.card-grid-footer-description>:last-child{margin-bottom:0}", le = (e, t, r) => {
	n({
		runtime: t,
		element: e,
		config: r.config,
		styles: ce
	})(/* @__PURE__ */ (0, Y.jsx)(se, {
		runtime: t,
		initData: r.data
	}));
};
export { le as renderBlock };
