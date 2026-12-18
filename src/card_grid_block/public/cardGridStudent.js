import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { P as t, _ as n, d as r, f as i, i as a, m as o, n as s, o as c, p as l, r as u, s as d, t as f, u as p, x as m } from "./Stack-BjVbToGS.js";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Row.js
var h = /* @__PURE__ */ e(o()), g = /* @__PURE__ */ e(t()), _ = [
	"bsPrefix",
	"className",
	"noGutters",
	"as"
], v = [
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], y = { noGutters: !1 }, b = /*#__PURE__*/ g.forwardRef(function(e, t) {
	var n = e.bsPrefix, a = e.className, o = e.noGutters, s = e.as, c = s === void 0 ? "div" : s, u = i(e, _), d = r(n, "row"), f = d + "-cols", p = [];
	return v.forEach(function(e) {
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
b.displayName = "Row", b.defaultProps = y;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/withDeprecatedProps.js
var x = /* @__PURE__ */ e(p()), S = /*#__PURE__*/ function(e) {
	return e.MOVED = "MOVED", e.REMOVED = "REMOVED", e.FORMAT = "FORMAT", e.MOVED_AND_FORMAT = "MOVED_AND_FORMAT", e;
}({});
function C(e, t, n) {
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
				case S.MOVED:
					this.warn(`${t}: The prop '${r}' has been moved to '${a}'.`), e[a] = this.props[r];
					break;
				case S.REMOVED:
					this.warn(`${t}: The prop '${r}' has been removed. '${c}'`);
					break;
				case S.FORMAT:
					o(this.props[r]) ? e[r] = this.props[r] : (this.warn(`${t}: The prop '${r}' expects a new format. ${c}`), e[r] = s(this.props[r], this.props));
					break;
				case S.MOVED_AND_FORMAT: {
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
var w = /*#__PURE__*/ g.forwardRef(({ className: e, children: t, ...n }, r) => /*#__PURE__*/ g.createElement("div", {
	className: (0, h.default)("pgn__card-body", e),
	ref: r,
	...n
}, t)), T = "card", E = /*#__PURE__*/ g.forwardRef(({ prefix: e, className: t, bgColor: n, textColor: r, borderColor: i, hasBody: a = !1, children: o, as: s = "div", ...c }, l) => {
	let u = (0, h.default)(t, e ? `${e}-${T}` : T, n && `bg-${n}`, r && `text-${r}`, i && `border-${i}`);
	return /*#__PURE__*/ g.createElement(s, {
		ref: l,
		...c,
		className: u
	}, a ? /*#__PURE__*/ g.createElement(w, null, o) : o);
}), D = /*#__PURE__*/ (0, g.createContext)({
	orientation: "vertical",
	isLoading: !1,
	variant: "light"
});
function O({ orientation: e = "vertical", children: t, isLoading: n = !1, variant: r = "light" }) {
	return /*#__PURE__*/ g.createElement(D.Provider, { value: {
		orientation: e,
		isLoading: n,
		variant: r
	} }, t);
}
// node_modules/.pnpm/react-loading-skeleton@3.5.0_react@18.3.1/node_modules/react-loading-skeleton/dist/index.js
var k = g.createContext({}), A = !0;
function j({ baseColor: e, highlightColor: t, width: n, height: r, borderRadius: i, circle: a, direction: o, duration: s, enableAnimation: c = A, customHighlightBackground: l }) {
	let u = {};
	return o === "rtl" && (u["--animation-direction"] = "reverse"), typeof s == "number" && (u["--animation-duration"] = `${s}s`), c || (u["--pseudo-element-display"] = "none"), (typeof n == "string" || typeof n == "number") && (u.width = n), (typeof r == "string" || typeof r == "number") && (u.height = r), (typeof i == "string" || typeof i == "number") && (u.borderRadius = i), a && (u.borderRadius = "50%"), e !== void 0 && (u["--base-color"] = e), t !== void 0 && (u["--highlight-color"] = t), typeof l == "string" && (u["--custom-highlight-background"] = l), u;
}
function M({ count: e = 1, wrapper: t, className: n, containerClassName: r, containerTestId: i, circle: a = !1, style: o, ...s }) {
	let c = g.useContext(k), l = { ...s };
	for (let [e, t] of Object.entries(s)) t === void 0 && delete l[e];
	let u = {
		...c,
		...l,
		circle: a
	}, d = {
		...o,
		...j(u)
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
		"aria-busy": u.enableAnimation ?? A
	}, t ? m.map((e, n) => g.createElement(t, { key: n }, e)) : m);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardHeader.js
var ee = 20, N = /*#__PURE__*/ g.forwardRef(({ actions: e, className: t, size: n, subtitle: r, title: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, g.useContext)(D), l = (0, g.useCallback)((e) => {
		if (/*#__PURE__*/ g.isValidElement(e)) {
			let { children: t } = e.props, r = {
				size: n,
				children: Array.isArray(t) ? t.map(l) : l(t)
			};
			return /*#__PURE__*/ g.cloneElement(e, r);
		}
		return e;
	}, [n]);
	return c ? /*#__PURE__*/ g.createElement("div", { className: (0, h.default)("pgn__card-header", t) }, /*#__PURE__*/ g.createElement(M, {
		containerClassName: "pgn__card-header-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)("pgn__card-header", t),
		ref: s
	}, /*#__PURE__*/ g.createElement("div", { className: "pgn__card-header-content" }, i && /*#__PURE__*/ g.createElement("div", { className: `pgn__card-header-title-${n}` }, i), r && /*#__PURE__*/ g.createElement("div", { className: `pgn__card-header-subtitle-${n}` }, r)), e && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-header-actions" }, n === "md" ? e : l(e)));
});
N.propTypes = {
	actions: x.default.node,
	className: x.default.string,
	title: x.default.node,
	size: x.default.oneOf(["sm", "md"]),
	subtitle: x.default.node,
	skeletonHeight: x.default.number,
	skeletonWidth: x.default.number
}, N.defaultProps = {
	actions: null,
	className: null,
	size: "md",
	title: null,
	subtitle: null,
	skeletonHeight: ee,
	skeletonWidth: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardDivider.js
var P = /*#__PURE__*/ (0, g.forwardRef)(({ className: e, ...t }, n) => /*#__PURE__*/ g.createElement("div", {
	className: (0, h.default)("pgn__card-divider", e),
	ref: n,
	...t
})), te = 100, F = /*#__PURE__*/ g.forwardRef(({ className: e, children: t, title: n, actions: r, muted: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, g.useContext)(D);
	return c ? /*#__PURE__*/ g.createElement("div", { className: (0, h.default)("pgn__card-section", e, { "is-muted": i }) }, /*#__PURE__*/ g.createElement(M, {
		containerClassName: "pgn__card-section-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)("pgn__card-section", e, { "is-muted": i }),
		ref: s
	}, n && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-section-title" }, n), t, r && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-section-actions" }, r));
});
F.propTypes = {
	className: x.default.string,
	children: x.default.node,
	title: x.default.node,
	actions: x.default.node,
	muted: x.default.bool,
	skeletonHeight: x.default.number,
	skeletonWidth: x.default.number
}, F.defaultProps = {
	children: null,
	className: void 0,
	title: void 0,
	actions: void 0,
	muted: !1,
	skeletonHeight: te,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFooter.js
var I = 18, L = /*#__PURE__*/ g.forwardRef(({ children: e, className: t, isStacked: n, textElement: r, skeletonHeight: i, skeletonWidth: a, orientation: o }, s) => {
	let { orientation: c, isLoading: l } = (0, g.useContext)(D), u = o || c, d = `pgn__card-footer ${u}${n ? "-stacked" : ""}`, f = `pgn__card-footer-text ${u}${n ? "-stacked" : ""}`;
	return l ? /*#__PURE__*/ g.createElement("div", { className: (0, h.default)(t, d) }, /*#__PURE__*/ g.createElement(M, {
		containerClassName: "pgn__card-footer-loader",
		height: i,
		width: a
	})) : /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)(t, d),
		ref: s
	}, r && /*#__PURE__*/ g.createElement("div", { className: f }, r), e);
});
L.propTypes = {
	children: x.default.node,
	className: x.default.string,
	textElement: x.default.node,
	isStacked: x.default.bool,
	orientation: x.default.oneOf(["horizontal", "vertical"]),
	skeletonHeight: x.default.number,
	skeletonWidth: x.default.number
}, L.defaultProps = {
	children: null,
	className: void 0,
	textElement: void 0,
	isStacked: !1,
	orientation: void 0,
	skeletonHeight: I,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFallbackDefaultImage.js
var R = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXwAAACMCAYAAAB/AhJnAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAH6SURBVHgB7dRBEYBADACxwuDf5j0QUXywiYhc7zk7APzd3gNAgvABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIp4BaNpp2Q/3/wfPkGyXOQAAAABJRU5ErkJggg==", z = 140, ne = 41, B = /*#__PURE__*/ g.forwardRef(({ src: e, fallbackSrc: t, srcAlt: n, logoSrc: r, fallbackLogoSrc: i, logoAlt: a, skeletonHeight: o, skeletonWidth: s, logoSkeleton: c, logoSkeletonHeight: l, logoSkeletonWidth: u, className: d, imageLoadingType: f, skeletonDuringImageLoad: p }, m) => {
	let { orientation: _, isLoading: v } = (0, g.useContext)(D), [y, b] = (0, g.useState)(!1), [x, S] = (0, g.useState)(!1), C = `pgn__card-wrapper-image-cap ${_}`, w = () => /*#__PURE__*/ g.createElement(M, {
		containerClassName: "pgn__card-image-cap-loader",
		height: _ === "horizontal" ? "100%" : o,
		width: s
	}), T = () => /*#__PURE__*/ g.createElement(M, {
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
		!t || r.src.endsWith(t) ? n === "imageCap" ? r.src = R : S(!1) : r.src = t;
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
B.propTypes = {
	className: x.default.string,
	src: x.default.string,
	fallbackSrc: x.default.string,
	srcAlt: x.default.string,
	logoSrc: x.default.string,
	fallbackLogoSrc: x.default.string,
	logoAlt: x.default.string,
	skeletonHeight: x.default.number,
	skeletonWidth: x.default.number,
	logoSkeleton: x.default.bool,
	logoSkeletonHeight: x.default.number,
	logoSkeletonWidth: x.default.number,
	imageLoadingType: x.default.oneOf(["eager", "lazy"]),
	skeletonDuringImageLoad: x.default.bool
}, B.defaultProps = {
	src: void 0,
	fallbackSrc: R,
	logoSrc: void 0,
	fallbackLogoSrc: void 0,
	className: void 0,
	srcAlt: void 0,
	logoAlt: void 0,
	skeletonHeight: z,
	logoSkeleton: !1,
	logoSkeletonHeight: ne,
	skeletonWidth: void 0,
	logoSkeletonWidth: void 0,
	imageLoadingType: "eager",
	skeletonDuringImageLoad: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardStatus.js
var V = /*#__PURE__*/ g.forwardRef(({ className: e, children: t, variant: n, icon: r, title: i, actions: o, ...s }, c) => {
	let { isLoading: l } = (0, g.useContext)(D);
	return l ? /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)("pgn__card-status", e),
		"data-testid": "card-status-skeleton",
		ref: c
	}, /*#__PURE__*/ g.createElement(M, null)) : /*#__PURE__*/ g.createElement("div", {
		className: (0, h.default)("pgn__card-status", `pgn__card-status__${n}`, e),
		ref: c,
		...s
	}, /*#__PURE__*/ g.createElement("div", { className: "pgn__card-status__content" }, r && /*#__PURE__*/ g.createElement(a, {
		className: "pgn__card-status__content-icon",
		src: r
	}), /*#__PURE__*/ g.createElement("div", { className: "pgn__card-status__message-content" }, i && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-status__heading" }, i), t)), !!o && /*#__PURE__*/ g.createElement("div", { className: "pgn__card-status__actions" }, o));
});
V.propTypes = {
	children: x.default.node.isRequired,
	className: x.default.string,
	icon: x.default.func,
	variant: x.default.oneOf([
		"primary",
		"success",
		"danger",
		"warning"
	]),
	title: x.default.oneOfType([x.default.element, x.default.string]),
	actions: x.default.node
}, V.defaultProps = {
	className: void 0,
	icon: void 0,
	variant: "warning",
	title: void 0,
	actions: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/index.js
var H = [
	"light",
	"dark",
	"muted"
], U = /*#__PURE__*/ g.forwardRef(({ orientation: e, isLoading: t, className: n, isClickable: r, muted: i, variant: a, ...o }, s) => {
	let c = i ? "muted" : a;
	return /*#__PURE__*/ g.createElement(O, {
		orientation: e,
		isLoading: t,
		variant: c
	}, /*#__PURE__*/ g.createElement(E, {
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
U.propTypes = {
	className: x.default.string,
	orientation: x.default.oneOf(["vertical", "horizontal"]),
	isClickable: x.default.bool,
	isLoading: x.default.bool,
	variant: x.default.oneOf(H),
	muted: x.default.bool
}, U.defaultProps = {
	...E.defaultProps,
	className: void 0,
	orientation: "vertical",
	isClickable: !1,
	variant: "light",
	isLoading: !1
};
var W = C(U, "Card", { muted: {
	deprType: S.REMOVED,
	message: "Use \"variant\" prop instead, i.e. variant=\"muted\""
} });
W.Status = V, W.Header = N, W.Divider = P, W.Section = F, W.Footer = L, W.ImageCap = B, W.Context = D, W.Body = w;
// src/card/common/student-ui/ContentHighlight.tsx
var G = m();
function K({ title: e, subtitle: t, description: n, orientation: r }) {
	return /* @__PURE__ */ (0, G.jsxs)("div", {
		className: `content-highlight card-measure ${r === "HORIZONTAL" ? "content-highlight--horizontal" : "content-highlight--vertical"}`,
		children: [
			/* @__PURE__ */ (0, G.jsx)("h4", {
				className: "content-highlight-subtitle text-accent",
				children: t
			}),
			/* @__PURE__ */ (0, G.jsx)("h3", {
				className: "content-highlight-title",
				children: e
			}),
			/* @__PURE__ */ (0, G.jsx)("p", {
				className: "content-highlight-description",
				children: n
			})
		]
	});
}
// src/card/common/student-ui/MaterialIcon.tsx
function q({ name: e, bg: t, fg: n, size: r }) {
	let i = `${r === "sm" ? "p-2" : "p-3"} ${t || "bg-secondary-500"} ${n || "text-light-100"} rounded-circle`, a = r === "sm" ? "2.5rem" : "3.5rem";
	return /* @__PURE__ */ (0, G.jsx)("div", {
		className: i,
		style: {
			width: a,
			height: a
		},
		children: /* @__PURE__ */ (0, G.jsx)("span", {
			className: "material-icons-outlined",
			children: e
		})
	});
}
// src/card/common/student-ui/RichList.tsx
function J({ items: e }) {
	return /* @__PURE__ */ (0, G.jsx)("div", {
		className: "rich-list card-measure",
		children: e.map((t, n) => /* @__PURE__ */ (0, G.jsxs)("div", {
			className: "rich-list-item",
			children: [/* @__PURE__ */ (0, G.jsxs)(f, {
				direction: "horizontal",
				className: "rich-list-row",
				children: [/* @__PURE__ */ (0, G.jsx)(q, { name: t.icon }), /* @__PURE__ */ (0, G.jsxs)("div", {
					className: "rich-list-content",
					children: [/* @__PURE__ */ (0, G.jsx)("h4", {
						className: "rich-list-title",
						children: t.title
					}), /* @__PURE__ */ (0, G.jsx)("p", {
						className: "rich-list-description",
						children: t.description
					})]
				})]
			}), n < e.length - 1 && /* @__PURE__ */ (0, G.jsx)("hr", { className: "rich-list-divider" })]
		}, n))
	});
}
// src/card/common/student-ui/HoverList.tsx
function Y({ items: e }) {
	let [t, n] = (0, g.useState)(null);
	return /* @__PURE__ */ (0, G.jsx)("ol", {
		className: "hover-list",
		children: e.map((e, r) => /* @__PURE__ */ (0, G.jsx)("li", {
			className: `hover-list-item ${t === r ? "is-active" : ""}`,
			onClick: () => n(t === r ? null : r),
			children: /* @__PURE__ */ (0, G.jsxs)("div", {
				className: "hover-list-content-wrapper",
				children: [/* @__PURE__ */ (0, G.jsx)("div", {
					className: "hover-list-description",
					"aria-hidden": t === r,
					style: t === r ? {
						visibility: "hidden",
						opacity: 0
					} : {},
					children: e.description
				}), e.hoverContent && /* @__PURE__ */ (0, G.jsxs)("div", {
					className: "hover-content",
					"aria-hidden": t !== r,
					style: t === r ? {
						visibility: "visible",
						opacity: 1
					} : {},
					children: [e.icon && /* @__PURE__ */ (0, G.jsx)(q, {
						name: e.icon,
						size: "sm",
						fg: "text-primary-500",
						bg: "bg-light-100"
					}), /* @__PURE__ */ (0, G.jsx)("div", {
						className: "hover-content-text",
						children: e.hoverContent
					})]
				})]
			})
		}, r))
	});
}
// src/card/common/student-ui/ContainedImageCap.tsx
var X = 1;
function re({ src: e, srcAlt: t }) {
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
			i(o > X ? "vertical-space" : s > X ? "horizontal-space" : null);
		};
		t.addEventListener("load", r), t.addEventListener("error", r);
		let a = new ResizeObserver(r);
		return a.observe(e), r(), () => {
			a.disconnect(), t.removeEventListener("load", r), t.removeEventListener("error", r);
		};
	}, [e]);
	let a;
	return r === "vertical-space" ? a = "complex-card-image-cap--inset" : r === "horizontal-space" && (a = "complex-card-image-cap--side-space"), /* @__PURE__ */ (0, G.jsx)(W.ImageCap, {
		ref: n,
		className: a,
		src: e,
		srcAlt: t
	});
}
// src/card/common/student-ui/ComplexCard.tsx
var ie = ({ orientation: e, secondaryContent: t, imageFit: n = "cover", imagePosition: r = "start", highlightFirst: i = !1, children: a }) => {
	let o = null;
	switch (t?.kind) {
		case "IMAGE": {
			let e = t;
			return e.useAsBackground ? a : /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [
				r === "end" && a,
				n === "contain" ? /* @__PURE__ */ (0, G.jsx)(re, {
					src: e.location,
					srcAlt: e.altText
				}) : /* @__PURE__ */ (0, G.jsx)(W.ImageCap, {
					src: e.location,
					srcAlt: e.altText
				}),
				r === "start" && a
			] });
		}
		case "CONTENT_HIGHLIGHT":
			o = /* @__PURE__ */ (0, G.jsx)(K, {
				...t,
				orientation: e
			});
			break;
		case "RICH_LIST":
			o = /* @__PURE__ */ (0, G.jsx)(J, { ...t });
			break;
		default: return a;
	}
	let s = e === "HORIZONTAL" ? "complex-card-layout complex-card-layout--horizontal" : "complex-card-layout complex-card-layout--vertical", c = i && t?.kind === "CONTENT_HIGHLIGHT", l = /* @__PURE__ */ (0, G.jsx)("div", {
		className: "complex-card-layout-panel complex-card-layout-panel--secondary",
		children: o
	});
	return /* @__PURE__ */ (0, G.jsxs)("div", {
		className: s,
		children: [
			c && l,
			/* @__PURE__ */ (0, G.jsx)("div", {
				className: "complex-card-layout-panel complex-card-layout-panel--primary",
				children: a
			}),
			!c && l
		]
	});
};
function ae({ orientation: e, data: t, beforeTitle: n, imageFit: r = "cover", imagePosition: i = "start", imageSize: a, highlightFirst: o = !1 }) {
	let l = c({ minWidth: u.medium.minWidth }) ? e : "VERTICAL", d = r === "contain", f = t.secondaryContent?.kind === "IMAGE" ? t.secondaryContent : null, p = f?.useAsBackground ?? !1, m = !!(a && f && !p), h = t.secondaryContent?.kind === "TEXT_ONLY", g = "complex-card";
	p && (g += " complex-card--image-background"), d && f && !p && (g += " complex-card--contained-image"), f && !p && i === "end" && (g += " complex-card--image-end"), m && (g += " complex-card--sized-image", a === "2/3" && (g += " complex-card--image-two-thirds")), h && (g += " complex-card--text-only");
	let _ = p ? { "--ccblk-card-background-image": `url("${f?.location}")` } : void 0, v = t.title;
	n && (v = /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [n, t.title && /* @__PURE__ */ (0, G.jsx)("span", { children: t.title })] }));
	let y = /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [
		/* @__PURE__ */ (0, G.jsx)(W.Header, {
			title: v,
			subtitle: t.subtitle
		}),
		t.description && /* @__PURE__ */ (0, G.jsx)(W.Section, { children: t.description }),
		t.ctaLabel && t.ctaLink && /* @__PURE__ */ (0, G.jsx)(W.Section, {
			className: "complex-card-cta-section",
			children: /* @__PURE__ */ (0, G.jsx)(s, {
				variant: "accent",
				className: "complex-card-cta-button rounded-pill",
				href: t.ctaLink,
				target: "_blank",
				rel: "noopener noreferrer",
				children: /* @__PURE__ */ (0, G.jsx)("strong", { children: t.ctaLabel })
			})
		}),
		t.secondaryContent?.kind === "HOVER_LIST" && /* @__PURE__ */ (0, G.jsx)(W.Section, { children: /* @__PURE__ */ (0, G.jsx)(Y, { ...t.secondaryContent }) })
	] });
	return /* @__PURE__ */ (0, G.jsx)(W, {
		orientation: l.toLowerCase(),
		className: g,
		style: _,
		children: /* @__PURE__ */ (0, G.jsx)(ie, {
			orientation: l,
			secondaryContent: t.secondaryContent,
			imageFit: r,
			imagePosition: i,
			highlightFirst: o,
			children: /* @__PURE__ */ (0, G.jsx)(W.Body, {
				className: t.secondaryContent?.kind === "IMAGE" && l === "HORIZONTAL" && !p ? "complex-card-body card-measure complex-card-body--horizontal-image" : "complex-card-body card-measure",
				children: m ? /* @__PURE__ */ (0, G.jsx)("div", {
					className: "complex-card-body-content",
					children: y
				}) : y
			})
		})
	});
}
// src/card/card-grid/student-ui/GridCard.tsx
function oe({ data: e, orientation: t, highlightFirst: n, columnSizes: r }) {
	let { secondaryContent: i } = e, a = t === "VERTICAL", o = i?.kind === "IMAGE" ? i : null, s = a && o ? o.size ?? "1/3" : void 0, c = a ? "cover" : "contain", l = "card-grid-card-column";
	return i?.kind === "CONTENT_HIGHLIGHT" && (l += " card-grid-card-column--highlight"), /* @__PURE__ */ (0, G.jsx)(d, {
		...r,
		className: l,
		children: /* @__PURE__ */ (0, G.jsx)(ae, {
			imageSize: s,
			imageFit: c,
			imagePosition: o?.position,
			orientation: t,
			highlightFirst: n,
			data: e
		})
	});
}
// src/card/card-grid/student-ui/useRowImageProportions.ts
var Z = 2, se = .5;
function Q(e) {
	let t = getComputedStyle(e);
	return (parseFloat(t.paddingTop) || 0) + (parseFloat(t.paddingBottom) || 0);
}
function $(e) {
	if (!e) return 0;
	let t = Q(e);
	for (let n of e.children) {
		let e = getComputedStyle(n);
		e.display !== "none" && (t += n.getBoundingClientRect().height, t += parseFloat(e.marginTop) || 0, t += parseFloat(e.marginBottom) || 0);
	}
	return t;
}
function ce(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.querySelectorAll(".card-grid-card-column")) {
		let e = n.querySelector(".complex-card");
		if (!e) continue;
		let { width: r } = e.getBoundingClientRect();
		if (r <= 0) continue;
		let i = e.querySelector(".complex-card-body"), a = i?.querySelector(".complex-card-body-content"), o = a && i ? a.getBoundingClientRect().height + Q(i) : $(i), s = e.classList.contains("complex-card--sized-image"), c = s ? r * se : $(e.querySelector(".content-highlight, .rich-list")), l = e.classList.contains("complex-card--image-two-thirds") ? 2 / 3 : 1 / 3, u = Math.round(n.getBoundingClientRect().top), d = t.get(u) ?? [];
		d.push({
			card: e,
			width: r,
			textHeight: o,
			secondaryHeight: c,
			hasSizedImage: s,
			imageFraction: l
		}), t.set(u, d);
	}
	return t.values();
}
function le(e) {
	let t = 0, n = 0, r = 0, i = 0, a = 0;
	for (let o of e) if (t = Math.max(t, o.textHeight), n = Math.max(n, o.secondaryHeight), i = Math.max(i, o.width * Z), o.hasSizedImage) {
		let e = o.textHeight / (1 - o.imageFraction);
		a = Math.max(a, e);
	} else r = Math.max(r, o.secondaryHeight);
	let o = t + n, s;
	return s = a > i || o > i ? Math.max(i, o) : Math.max(a, t + r), Math.ceil(s);
}
function ue(e, t, n) {
	(0, g.useLayoutEffect)(() => {
		let n = e.current;
		if (!t || !n) return;
		let r = /* @__PURE__ */ new Set(), i = () => {
			for (let e of ce(n)) {
				if (!e.some((e) => e.hasSizedImage)) continue;
				let t = le(e);
				for (let { card: n, textHeight: i, width: a, hasSizedImage: o, imageFraction: s } of e) {
					if (!o) continue;
					let e = t * s, c = t - i, l = a * Z * s, u = Math.max(0, Math.min(e, c, l));
					parseFloat(n.style.minHeight) !== t && (n.style.minHeight = `${t}px`), n.style.setProperty("--card-image-height", `${u}px`), r.add(n);
				}
			}
		}, a = new ResizeObserver(i);
		a.observe(n);
		for (let e of n.querySelectorAll(".card-measure > *")) a.observe(e);
		return i(), () => {
			a.disconnect();
			for (let e of r) e.style.removeProperty("min-height"), e.style.removeProperty("--card-image-height");
		};
	}, [
		e,
		t,
		n
	]);
}
// src/card/card-grid/student-ui/StudentUI.tsx
function de({ initData: { cards: e, description: t, orientation: n, highlightPosition: r, backgroundColor: i, footerDescription: a } }) {
	let o = (0, g.useRef)(null);
	ue(o, n === "VERTICAL", e);
	let s = {
		sm: 12,
		md: 6,
		lg: 4
	};
	n === "HORIZONTAL" && (s.lg = 6);
	let c = {};
	e.length === 1 ? c = {
		lg: {
			span: s.lg,
			offset: s.lg
		},
		md: {
			span: 6,
			offset: 3
		}
	} : e.length == 2 && n !== "HORIZONTAL" && (c = { lg: {
		span: s.lg,
		offset: s.lg / 2
	} });
	let l = r === "start", u = "card-grid-xblock";
	return n === "HORIZONTAL" ? u += " card-grid-xblock--horizontal" : n === "VERTICAL" && (u += " card-grid-xblock--vertical"), l && (u += " card-grid-xblock--highlight-start"), /* @__PURE__ */ (0, G.jsx)("div", {
		className: u,
		style: { backgroundColor: i },
		children: /* @__PURE__ */ (0, G.jsxs)("div", {
			className: "card-grid-container",
			children: [
				/* @__PURE__ */ (0, G.jsx)(b, {
					className: "card-grid-description-row",
					children: /* @__PURE__ */ (0, G.jsx)(d, {
						xs: 12,
						children: /* @__PURE__ */ (0, G.jsx)("div", {
							className: "card-grid-description",
							dangerouslySetInnerHTML: { __html: t }
						})
					})
				}),
				/* @__PURE__ */ (0, G.jsx)(b, {
					ref: o,
					className: "card-grid-cards-row",
					children: e.map((e, t) => /* @__PURE__ */ (0, G.jsx)(oe, {
						data: e,
						orientation: n,
						highlightFirst: l,
						columnSizes: t === 0 ? {
							...s,
							...c
						} : s
					}, e.id ?? t))
				}),
				/* @__PURE__ */ (0, G.jsx)(b, {
					className: "card-grid-footer-row",
					children: /* @__PURE__ */ (0, G.jsx)(d, {
						xs: 12,
						children: /* @__PURE__ */ (0, G.jsx)("div", {
							className: "card-grid-footer-description",
							dangerouslySetInnerHTML: { __html: a }
						})
					})
				})
			]
		})
	});
}
// src/card/common/student-ui/main.css?inline
var fe = ".complex-card{--ccblk-typography-headings-color:var(--card-heading-color,inherit);--ccblk-card-padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));--ccblk-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px));--ccblk-card-radius-lg:var(--card-radius,var(--pgn-size-border-radius-lg,24px));height:100%}.complex-card .text-accent{color:var(--card-badge-color,var(--pgn-color-accent-a))}.complex-card .btn-accent{background-color:var(--card-badge-background-color,var(--pgn-color-accent-a));color:var(--card-inverse-color,var(--pgn-color-light-100));background-image:unset}.complex-card.complex-card--image-background{background-image:var(--ccblk-card-background-image);color:var(--card-inverse-color,var(--pgn-color-light-100));--ccblk-typography-headings-color:var(--card-inverse-color,var(--pgn-color-light-100));background-position:50%;background-repeat:no-repeat;background-size:cover;position:relative;overflow:hidden}.card-grid-xblock .complex-card.complex-card--image-background:before{content:\"\";z-index:0;pointer-events:none;background:#00000073;position:absolute;inset:0}.card-grid-xblock .complex-card.complex-card--image-background>*{z-index:1;position:relative}.complex-card.complex-card--image-background .pgn__card-section,.complex-card.complex-card--image-background .pgn__card-header-subtitle-md{color:var(--card-inverse-color,var(--pgn-color-light-100))}.complex-card .pgn__card{height:100%}.complex-card .pgn__card.horizontal{column-gap:var(--ccblk-grid-gap)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal,.complex-card .pgn__card .complex-card-body--horizontal-image{flex:0 0 calc(50% - var(--ccblk-grid-gap) / 2);max-width:calc(50% - var(--ccblk-grid-gap) / 2)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal .pgn__card-image-cap{object-fit:cover;width:100%;max-width:100%;height:100%}.complex-card .pgn__card .pgn__card-header .pgn__card-header-content{margin-top:var(--card-item-spacing,var(--pgn-spacing-card-spacer-x))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-title-md{font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family));color:var(--ccblk-typography-headings-color);font-size:var(--card-heading-font-size,var(--pgn-typography-font-size-h4-base))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-subtitle-md{color:var(--ccblk-typography-headings-color);font-size:var(--card-body-font-size,var(--pgn-typography-font-size-base));font-weight:700;font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family))}.complex-card .complex-card-body{padding:var(--ccblk-card-padding)}.complex-card .complex-card-layout{width:100%;height:100%}.complex-card .complex-card-layout--horizontal{column-gap:var(--ccblk-grid-gap);grid-template-columns:minmax(0,1fr) minmax(0,1fr);display:grid}.complex-card .complex-card-layout--vertical{flex-direction:column;justify-content:space-between;display:flex}.complex-card .complex-card-layout-panel{min-width:0}.complex-card .complex-card-layout-panel--primary,.complex-card .complex-card-layout-panel--secondary{flex:auto}.complex-card .complex-card-cta-section{justify-content:flex-end;display:flex}.complex-card .complex-card-cta-button{padding-inline:var(--ccblk-card-button-padding-inline,32px)}.complex-card.complex-card--text-only .complex-card-body{text-align:center;flex-direction:column;flex:auto;justify-content:center;display:flex}.complex-card.complex-card--text-only .pgn__card-header{justify-content:center}.complex-card.complex-card--text-only .pgn__card-header .pgn__card-header-content,.complex-card.complex-card--text-only .pgn__card-header .pgn__card-header-title-md,.complex-card.complex-card--text-only .pgn__card-header .pgn__card-header-subtitle-md{text-align:center}.complex-card.complex-card--text-only .complex-card-body .pgn__card-section{text-align:center;flex-grow:0}.complex-card.complex-card--text-only .complex-card-cta-section{justify-content:center}.content-highlight{height:100%;padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));background-color:var(--card-accent-background-color,var(--pgn-color-primary-500))}.content-highlight--horizontal{border-top-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight--vertical{border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-left-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight-subtitle,.content-highlight-title,.content-highlight-description{margin-top:0}.content-highlight-title{margin-bottom:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px));color:var(--card-inverse-color,var(--pgn-color-light-100))}.content-highlight-description{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-bottom:0}.rich-list{padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px))}.rich-list-content{margin-left:var(--card-section-gap,var(--pgn-spacing-spacer-4,24px))}.rich-list-title{margin-top:0}.rich-list-description{margin-bottom:0}.rich-list-divider{margin-block:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px))}.horizontal .hover-list{column-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.hover-list-description,.hover-content{padding:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)))}.hover-list-content-wrapper{min-height:calc(( var(--card-spacer-base,var(--pgn-spacing-spacer-base)) + var(--card-body-font-size,var(--pgn-typography-font-size-base)) * var(--card-body-line-height,var(--pgn-typography-line-height-base)) ) * 2);position:relative}.hover-list-description{opacity:1;visibility:visible;z-index:0}.hover-content{background-color:var(--card-accent-background-color,var(--pgn-color-primary-500));width:100%;color:var(--card-inverse-color,var(--pgn-color-light-100));border-radius:var(--card-radius-sm,var(--pgn-size-border-radius-base));opacity:0;visibility:hidden;z-index:10;align-items:center;display:flex;position:absolute;top:0;left:0}.hover-list-item:has(.hover-content){cursor:pointer}:is(.hover-list-item:has(.hover-content):hover,.hover-list-item:has(.hover-content).is-active){margin-left:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)) * -2.5);list-style:none}.hover-list-item:has(.hover-content):hover .hover-list-description{opacity:0;visibility:hidden}.hover-list-item:has(.hover-content):hover .hover-content{opacity:1;visibility:visible}.hover-content-icon-wrapper{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-right:var(--card-spacer-base,var(--pgn-spacing-spacer-base))}.hover-content-text{margin-left:var(--card-row-gap,var(--pgn-spacing-spacer-2,8px))}.material-icons-outlined{text-transform:none;letter-spacing:normal;word-wrap:normal;white-space:nowrap;-webkit-font-smoothing:antialiased;text-rendering:optimizelegibility;-moz-osx-font-smoothing:grayscale;font-feature-settings:\"liga\";direction:ltr;font-family:Material Icons Outlined;font-size:24px;font-style:normal;font-weight:400;line-height:1;display:inline-block}@media (width>=768px){.card-grid-xblock--horizontal .content-highlight{text-align:center;grid-template-columns:minmax(0,1fr);align-content:center;display:grid}.card-grid-xblock--horizontal .content-highlight>:empty{display:none}.card-grid-xblock--horizontal .content-highlight>:not(:has(~:not(:empty))){margin-bottom:0}}.card-carousel-xblock *,.card-carousel-xblock :before,.card-carousel-xblock :after{box-sizing:border-box}.card-carousel-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-carousel-container .pgn__card-carousel-title{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-carousel-container .pgn__overflow-scroll-overflow-container{scrollbar-width:none}.card-grid-xblock{--card-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-xblock *,.card-grid-xblock :before,.card-grid-xblock :after{box-sizing:border-box}.card-grid-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-grid-description-row,.card-grid-footer-row,.card-grid-cards-row{margin-inline:calc(var(--card-grid-gap) / -2)}.card-grid-description-row>[class*=col],.card-grid-footer-row>[class*=col],.card-grid-card-column{padding-inline:calc(var(--card-grid-gap) / 2)}.card-grid-description-row{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-cards-row{row-gap:var(--card-grid-gap)}.card-grid-card-column{display:flex}.card-grid-xblock--vertical .card-grid-cards-row{gap:var(--card-grid-gap);grid-template-columns:minmax(0,1fr);grid-auto-rows:auto fit-content(0);margin-inline:0;display:grid}.card-grid-xblock--vertical.card-grid-xblock--highlight-start .card-grid-cards-row{grid-auto-rows:fit-content(0) auto}.card-grid-xblock--highlight-start .content-highlight--horizontal{border-radius:var(--ccblk-card-radius-lg) 0 0 var(--ccblk-card-radius-lg)}.card-grid-xblock--highlight-start .content-highlight--vertical{border-radius:var(--ccblk-card-radius-lg) var(--ccblk-card-radius-lg) 0 0}.card-grid-xblock--vertical .card-grid-card-column{grid-template-rows:subgrid;grid-row:span 2;row-gap:0;min-width:0;max-width:none;margin-left:0;padding-inline:0;display:grid}.card-grid-xblock--vertical .card-grid-card-column>.complex-card{grid-row:1/-1;min-width:0}.card-grid-xblock--vertical .card-grid-card-column--highlight :is(.complex-card,.complex-card-layout--vertical){grid-template-rows:subgrid;grid-row:1/-1;grid-template-columns:minmax(0,1fr);row-gap:0;height:auto;display:grid}.card-grid-xblock--vertical .card-grid-card-column:not(.card-grid-card-column--highlight)>.complex-card{min-height:0}@media (width>=768px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(4,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column{grid-column:span 2}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:2/span 2}}@media (width>=992px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(6,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:3/span 2}.card-grid-xblock--vertical .card-grid-card-column:first-child:nth-last-child(2){grid-column:2/span 2}}.complex-card.pgn__card.complex-card--contained-image .pgn__card-wrapper-image-cap{border-start-start-radius:inherit;border-end-start-radius:inherit;overflow:hidden}.complex-card.pgn__card.complex-card--contained-image .pgn__card-wrapper-image-cap .pgn__card-image-cap{--card-image-inset:0px;inset:var(--card-image-inset);width:calc(100% - 2 * var(--card-image-inset));max-width:100%;height:calc(100% - 2 * var(--card-image-inset));object-fit:contain;object-position:left center;border-radius:0;position:absolute}.complex-card.pgn__card.complex-card--contained-image.horizontal .complex-card-image-cap--inset .pgn__card-image-cap{--card-image-inset:var(--pgn-spacing-spacer-3,16px);object-position:center}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .pgn__card-wrapper-image-cap{flex:0 0 var(--pgn-size-card-image-vertical-max-height,140px);border-start-end-radius:inherit;border-end-start-radius:0}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .pgn__card-image-cap{object-position:center}.complex-card.pgn__card.complex-card--contained-image:not(.horizontal) .complex-card-image-cap--side-space .pgn__card-image-cap{--card-image-inset:var(--pgn-spacing-spacer-3,16px)}.card-grid-footer-row{margin-top:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-xblock--vertical .card-grid-card-column:has(>.complex-card--sized-image){display:flex}.card-grid-xblock--vertical .complex-card.pgn__card.complex-card--sized-image{--card-image-height:0px;grid-template-columns:minmax(0,1fr);grid-template-rows:var(--card-image-height) minmax(0, 1fr);width:100%;height:auto;display:grid}.card-grid-xblock--vertical .complex-card.pgn__card.complex-card--sized-image.complex-card--image-end{grid-template-rows:minmax(0, 1fr) var(--card-image-height)}.complex-card.pgn__card.complex-card--sized-image .complex-card-body{overflow-wrap:anywhere;min-width:0}.complex-card.pgn__card.complex-card--sized-image .pgn__card-wrapper-image-cap{border-start-start-radius:inherit;border-start-end-radius:inherit;min-height:0;max-height:none;position:relative;overflow:hidden}.complex-card.pgn__card.complex-card--sized-image .pgn__card-image-cap{object-fit:cover;object-position:center;border-radius:0;width:100%;height:100%;max-height:none;position:absolute;inset:0}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end .pgn__card-wrapper-image-cap{border-radius:0;border-end-end-radius:inherit;border-end-start-radius:inherit;overflow:hidden}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end.horizontal .pgn__card-wrapper-image-cap{border-radius:0;border-start-end-radius:inherit;border-end-end-radius:inherit}.card-grid-xblock .complex-card.pgn__card.complex-card--image-end .pgn__card-image-cap{border-radius:0}.card-grid-description,.card-grid-footer-description{line-height:var(--card-body-line-height,var(--pgn-typography-line-height-base,1.5))}.card-grid-description>:last-child,.card-grid-footer-description>:last-child{margin-bottom:0}", pe = (e, t, r) => {
	n({
		runtime: t,
		element: e,
		config: r.config,
		styles: fe
	})(/* @__PURE__ */ (0, G.jsx)(de, {
		runtime: t,
		initData: r.data
	}));
};
export { pe as renderBlock };
