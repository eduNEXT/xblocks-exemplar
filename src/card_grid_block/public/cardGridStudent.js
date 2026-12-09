import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { M as t, a as n, c as r, d as i, f as a, h as o, l as s, n as c, r as l, t as u, u as d, y as f } from "./Stack-CocSt0mv.js";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Row.js
var p = /* @__PURE__ */ e(a()), m = /* @__PURE__ */ e(t()), h = [
	"bsPrefix",
	"className",
	"noGutters",
	"as"
], g = [
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], _ = { noGutters: !1 }, v = /*#__PURE__*/ m.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, a = e.noGutters, o = e.as, c = o === void 0 ? "div" : o, l = d(e, h), u = s(n, "row"), f = u + "-cols", _ = [];
	return g.forEach(function(e) {
		var t = l[e];
		delete l[e];
		var n = typeof t == "object" && t ? t.cols : t, r = e === "xs" ? "" : "-" + e;
		n != null && _.push("" + f + r + "-" + n);
	}), /*#__PURE__*/ m.createElement(c, i({ ref: t }, l, { className: p.default.apply(void 0, [
		r,
		u,
		a && "no-gutters"
	].concat(_)) }));
});
v.displayName = "Row", v.defaultProps = _;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/withDeprecatedProps.js
var y = /* @__PURE__ */ e(r()), b = /*#__PURE__*/ function(e) {
	return e.MOVED = "MOVED", e.REMOVED = "REMOVED", e.FORMAT = "FORMAT", e.MOVED_AND_FORMAT = "MOVED_AND_FORMAT", e;
}({});
function x(e, t, n) {
	class r extends m.Component {
		static displayName = `withDeprecatedProps(${t})`;
		constructor(e) {
			super(e), this.transformProps = this.transformProps.bind(this);
		}
		warn(e) {}
		transformProps(e, r) {
			if (n[r] === void 0) return e[r] = this.props[r], e;
			let { deprType: i, newName: a, expect: o, transform: s, message: c } = n[r];
			switch (i) {
				case b.MOVED:
					this.warn(`${t}: The prop '${r}' has been moved to '${a}'.`), e[a] = this.props[r];
					break;
				case b.REMOVED:
					this.warn(`${t}: The prop '${r}' has been removed. '${c}'`);
					break;
				case b.FORMAT:
					o(this.props[r]) ? e[r] = this.props[r] : (this.warn(`${t}: The prop '${r}' expects a new format. ${c}`), e[r] = s(this.props[r], this.props));
					break;
				case b.MOVED_AND_FORMAT: {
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
			return /*#__PURE__*/ m.createElement(e, { ...n }, this.props.children || t);
		}
	}
	return r;
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardBody.js
var S = /*#__PURE__*/ m.forwardRef(({ className: e, children: t, ...n }, r) => /*#__PURE__*/ m.createElement("div", {
	className: (0, p.default)("pgn__card-body", e),
	ref: r,
	...n
}, t)), C = "card", w = /*#__PURE__*/ m.forwardRef(({ prefix: e, className: t, bgColor: n, textColor: r, borderColor: i, hasBody: a = !1, children: o, as: s = "div", ...c }, l) => {
	let u = (0, p.default)(t, e ? `${e}-${C}` : C, n && `bg-${n}`, r && `text-${r}`, i && `border-${i}`);
	return /*#__PURE__*/ m.createElement(s, {
		ref: l,
		...c,
		className: u
	}, a ? /*#__PURE__*/ m.createElement(S, null, o) : o);
}), T = /*#__PURE__*/ (0, m.createContext)({
	orientation: "vertical",
	isLoading: !1,
	variant: "light"
});
function E({ orientation: e = "vertical", children: t, isLoading: n = !1, variant: r = "light" }) {
	return /*#__PURE__*/ m.createElement(T.Provider, { value: {
		orientation: e,
		isLoading: n,
		variant: r
	} }, t);
}
// node_modules/.pnpm/react-loading-skeleton@3.5.0_react@18.3.1/node_modules/react-loading-skeleton/dist/index.js
var D = m.createContext({}), O = !0;
function k({ baseColor: e, highlightColor: t, width: n, height: r, borderRadius: i, circle: a, direction: o, duration: s, enableAnimation: c = O, customHighlightBackground: l }) {
	let u = {};
	return o === "rtl" && (u["--animation-direction"] = "reverse"), typeof s == "number" && (u["--animation-duration"] = `${s}s`), c || (u["--pseudo-element-display"] = "none"), (typeof n == "string" || typeof n == "number") && (u.width = n), (typeof r == "string" || typeof r == "number") && (u.height = r), (typeof i == "string" || typeof i == "number") && (u.borderRadius = i), a && (u.borderRadius = "50%"), e !== void 0 && (u["--base-color"] = e), t !== void 0 && (u["--highlight-color"] = t), typeof l == "string" && (u["--custom-highlight-background"] = l), u;
}
function A({ count: e = 1, wrapper: t, className: n, containerClassName: r, containerTestId: i, circle: a = !1, style: o, ...s }) {
	let c = m.useContext(D), l = { ...s };
	for (let [e, t] of Object.entries(s)) t === void 0 && delete l[e];
	let u = {
		...c,
		...l,
		circle: a
	}, d = {
		...o,
		...k(u)
	}, f = "react-loading-skeleton";
	n && (f += ` ${n}`);
	let p = u.inline ?? !1, h = [], g = Math.ceil(e);
	for (let t = 0; t < g; t++) {
		let n = d;
		if (g > e && t === g - 1) {
			let t = n.width ?? "100%", r = e % 1, i = typeof t == "number" ? t * r : `calc(${t} * ${r})`;
			n = {
				...n,
				width: i
			};
		}
		let r = m.createElement("span", {
			className: f,
			style: n,
			key: t
		}, "‌");
		p ? h.push(r) : h.push(m.createElement(m.Fragment, { key: t }, r, m.createElement("br", null)));
	}
	return m.createElement("span", {
		className: r,
		"data-testid": i,
		"aria-live": "polite",
		"aria-busy": u.enableAnimation ?? O
	}, t ? h.map((e, n) => m.createElement(t, { key: n }, e)) : h);
}
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardHeader.js
var j = 20, M = /*#__PURE__*/ m.forwardRef(({ actions: e, className: t, size: n, subtitle: r, title: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, m.useContext)(T), l = (0, m.useCallback)((e) => {
		if (/*#__PURE__*/ m.isValidElement(e)) {
			let { children: t } = e.props, r = {
				size: n,
				children: Array.isArray(t) ? t.map(l) : l(t)
			};
			return /*#__PURE__*/ m.cloneElement(e, r);
		}
		return e;
	}, [n]);
	return c ? /*#__PURE__*/ m.createElement("div", { className: (0, p.default)("pgn__card-header", t) }, /*#__PURE__*/ m.createElement(A, {
		containerClassName: "pgn__card-header-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ m.createElement("div", {
		className: (0, p.default)("pgn__card-header", t),
		ref: s
	}, /*#__PURE__*/ m.createElement("div", { className: "pgn__card-header-content" }, i && /*#__PURE__*/ m.createElement("div", { className: `pgn__card-header-title-${n}` }, i), r && /*#__PURE__*/ m.createElement("div", { className: `pgn__card-header-subtitle-${n}` }, r)), e && /*#__PURE__*/ m.createElement("div", { className: "pgn__card-header-actions" }, n === "md" ? e : l(e)));
});
M.propTypes = {
	actions: y.default.node,
	className: y.default.string,
	title: y.default.node,
	size: y.default.oneOf(["sm", "md"]),
	subtitle: y.default.node,
	skeletonHeight: y.default.number,
	skeletonWidth: y.default.number
}, M.defaultProps = {
	actions: null,
	className: null,
	size: "md",
	title: null,
	subtitle: null,
	skeletonHeight: j,
	skeletonWidth: null
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardDivider.js
var N = /*#__PURE__*/ (0, m.forwardRef)(({ className: e, ...t }, n) => /*#__PURE__*/ m.createElement("div", {
	className: (0, p.default)("pgn__card-divider", e),
	ref: n,
	...t
})), P = 100, F = /*#__PURE__*/ m.forwardRef(({ className: e, children: t, title: n, actions: r, muted: i, skeletonHeight: a, skeletonWidth: o }, s) => {
	let { isLoading: c } = (0, m.useContext)(T);
	return c ? /*#__PURE__*/ m.createElement("div", { className: (0, p.default)("pgn__card-section", e, { "is-muted": i }) }, /*#__PURE__*/ m.createElement(A, {
		containerClassName: "pgn__card-section-loader",
		height: a,
		width: o
	})) : /*#__PURE__*/ m.createElement("div", {
		className: (0, p.default)("pgn__card-section", e, { "is-muted": i }),
		ref: s
	}, n && /*#__PURE__*/ m.createElement("div", { className: "pgn__card-section-title" }, n), t, r && /*#__PURE__*/ m.createElement("div", { className: "pgn__card-section-actions" }, r));
});
F.propTypes = {
	className: y.default.string,
	children: y.default.node,
	title: y.default.node,
	actions: y.default.node,
	muted: y.default.bool,
	skeletonHeight: y.default.number,
	skeletonWidth: y.default.number
}, F.defaultProps = {
	children: null,
	className: void 0,
	title: void 0,
	actions: void 0,
	muted: !1,
	skeletonHeight: P,
	skeletonWidth: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardFooter.js
var I = 18, L = /*#__PURE__*/ m.forwardRef(({ children: e, className: t, isStacked: n, textElement: r, skeletonHeight: i, skeletonWidth: a, orientation: o }, s) => {
	let { orientation: c, isLoading: l } = (0, m.useContext)(T), u = o || c, d = `pgn__card-footer ${u}${n ? "-stacked" : ""}`, f = `pgn__card-footer-text ${u}${n ? "-stacked" : ""}`;
	return l ? /*#__PURE__*/ m.createElement("div", { className: (0, p.default)(t, d) }, /*#__PURE__*/ m.createElement(A, {
		containerClassName: "pgn__card-footer-loader",
		height: i,
		width: a
	})) : /*#__PURE__*/ m.createElement("div", {
		className: (0, p.default)(t, d),
		ref: s
	}, r && /*#__PURE__*/ m.createElement("div", { className: f }, r), e);
});
L.propTypes = {
	children: y.default.node,
	className: y.default.string,
	textElement: y.default.node,
	isStacked: y.default.bool,
	orientation: y.default.oneOf(["horizontal", "vertical"]),
	skeletonHeight: y.default.number,
	skeletonWidth: y.default.number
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
var R = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXwAAACMCAYAAAB/AhJnAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAH6SURBVHgB7dRBEYBADACxwuDf5j0QUXywiYhc7zk7APzd3gNAgvABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIoQPECF8gAjhA0QIHyBC+AARwgeIED5AhPABIp4BaNpp2Q/3/wfPkGyXOQAAAABJRU5ErkJggg==", z = 140, B = 41, V = /*#__PURE__*/ m.forwardRef(({ src: e, fallbackSrc: t, srcAlt: n, logoSrc: r, fallbackLogoSrc: i, logoAlt: a, skeletonHeight: o, skeletonWidth: s, logoSkeleton: c, logoSkeletonHeight: l, logoSkeletonWidth: u, className: d, imageLoadingType: f, skeletonDuringImageLoad: h }, g) => {
	let { orientation: _, isLoading: v } = (0, m.useContext)(T), [y, b] = (0, m.useState)(!1), [x, S] = (0, m.useState)(!1), C = `pgn__card-wrapper-image-cap ${_}`, w = () => /*#__PURE__*/ m.createElement(A, {
		containerClassName: "pgn__card-image-cap-loader",
		height: _ === "horizontal" ? "100%" : o,
		width: s
	}), E = () => /*#__PURE__*/ m.createElement(A, {
		containerClassName: "pgn__card-logo-cap",
		height: l,
		width: u
	});
	if (v) return /*#__PURE__*/ m.createElement("div", {
		className: (0, p.default)(C, d),
		"data-testid": "image-loader-wrapper"
	}, w(), c && E());
	let D = (e, t, n) => {
		let { currentTarget: r } = e;
		!t || r.src.endsWith(t) ? n === "imageCap" ? r.src = R : S(!1) : r.src = t;
	};
	return /*#__PURE__*/ m.createElement("div", {
		className: (0, p.default)(d, C),
		ref: g
	}, !!e && /*#__PURE__*/ m.createElement(m.Fragment, null, h && !y && w(), /*#__PURE__*/ m.createElement("img", {
		className: (0, p.default)("pgn__card-image-cap", { show: y }),
		src: e,
		onError: (e) => D(e, t, "imageCap"),
		onLoad: () => b(!0),
		alt: n,
		loading: f
	})), !!r && /*#__PURE__*/ m.createElement(m.Fragment, null, h && !x && E(), /*#__PURE__*/ m.createElement("img", {
		className: (0, p.default)("pgn__card-logo-cap", { show: x }),
		src: r,
		onError: (e) => D(e, i, "logoCap"),
		onLoad: () => S(!0),
		alt: a,
		loading: f
	})));
});
V.propTypes = {
	className: y.default.string,
	src: y.default.string,
	fallbackSrc: y.default.string,
	srcAlt: y.default.string,
	logoSrc: y.default.string,
	fallbackLogoSrc: y.default.string,
	logoAlt: y.default.string,
	skeletonHeight: y.default.number,
	skeletonWidth: y.default.number,
	logoSkeleton: y.default.bool,
	logoSkeletonHeight: y.default.number,
	logoSkeletonWidth: y.default.number,
	imageLoadingType: y.default.oneOf(["eager", "lazy"]),
	skeletonDuringImageLoad: y.default.bool
}, V.defaultProps = {
	src: void 0,
	fallbackSrc: R,
	logoSrc: void 0,
	fallbackLogoSrc: void 0,
	className: void 0,
	srcAlt: void 0,
	logoAlt: void 0,
	skeletonHeight: z,
	logoSkeleton: !1,
	logoSkeletonHeight: B,
	skeletonWidth: void 0,
	logoSkeletonWidth: void 0,
	imageLoadingType: "eager",
	skeletonDuringImageLoad: !1
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/CardStatus.js
var H = /*#__PURE__*/ m.forwardRef(({ className: e, children: t, variant: n, icon: r, title: i, actions: a, ...o }, s) => {
	let { isLoading: c } = (0, m.useContext)(T);
	return c ? /*#__PURE__*/ m.createElement("div", {
		className: (0, p.default)("pgn__card-status", e),
		"data-testid": "card-status-skeleton",
		ref: s
	}, /*#__PURE__*/ m.createElement(A, null)) : /*#__PURE__*/ m.createElement("div", {
		className: (0, p.default)("pgn__card-status", `pgn__card-status__${n}`, e),
		ref: s,
		...o
	}, /*#__PURE__*/ m.createElement("div", { className: "pgn__card-status__content" }, r && /*#__PURE__*/ m.createElement(l, {
		className: "pgn__card-status__content-icon",
		src: r
	}), /*#__PURE__*/ m.createElement("div", { className: "pgn__card-status__message-content" }, i && /*#__PURE__*/ m.createElement("div", { className: "pgn__card-status__heading" }, i), t)), !!a && /*#__PURE__*/ m.createElement("div", { className: "pgn__card-status__actions" }, a));
});
H.propTypes = {
	children: y.default.node.isRequired,
	className: y.default.string,
	icon: y.default.func,
	variant: y.default.oneOf([
		"primary",
		"success",
		"danger",
		"warning"
	]),
	title: y.default.oneOfType([y.default.element, y.default.string]),
	actions: y.default.node
}, H.defaultProps = {
	className: void 0,
	icon: void 0,
	variant: "warning",
	title: void 0,
	actions: void 0
};
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/Card/index.js
var U = [
	"light",
	"dark",
	"muted"
], W = /*#__PURE__*/ m.forwardRef(({ orientation: e, isLoading: t, className: n, isClickable: r, muted: i, variant: a, ...o }, s) => {
	let c = i ? "muted" : a;
	return /*#__PURE__*/ m.createElement(E, {
		orientation: e,
		isLoading: t,
		variant: c
	}, /*#__PURE__*/ m.createElement(w, {
		...o,
		className: (0, p.default)(n, "pgn__card", {
			horizontal: e === "horizontal",
			clickable: r,
			[`pgn__card-${c}`]: c
		}),
		ref: s,
		tabIndex: r ? 0 : -1
	}));
});
W.propTypes = {
	className: y.default.string,
	orientation: y.default.oneOf(["vertical", "horizontal"]),
	isClickable: y.default.bool,
	isLoading: y.default.bool,
	variant: y.default.oneOf(U),
	muted: y.default.bool
}, W.defaultProps = {
	...w.defaultProps,
	className: void 0,
	orientation: "vertical",
	isClickable: !1,
	variant: "light",
	isLoading: !1
};
var G = x(W, "Card", { muted: {
	deprType: b.REMOVED,
	message: "Use \"variant\" prop instead, i.e. variant=\"muted\""
} });
G.Status = H, G.Header = M, G.Divider = N, G.Section = F, G.Footer = L, G.ImageCap = V, G.Context = T, G.Body = S;
// src/card/common/student-ui/ContentHighlight.tsx
var K = f();
function q({ title: e, subtitle: t, description: n, orientation: r }) {
	return /* @__PURE__ */ (0, K.jsxs)("div", {
		className: `content-highlight ${r === "HORIZONTAL" ? "content-highlight--horizontal" : "content-highlight--vertical"}`,
		children: [
			/* @__PURE__ */ (0, K.jsx)("h4", {
				className: "content-highlight-subtitle text-accent",
				children: t
			}),
			/* @__PURE__ */ (0, K.jsx)("h3", {
				className: "content-highlight-title",
				children: e
			}),
			/* @__PURE__ */ (0, K.jsx)("p", {
				className: "content-highlight-description",
				children: n
			})
		]
	});
}
// src/card/common/student-ui/MaterialIcon.tsx
function J({ name: e, bg: t, fg: n, size: r }) {
	let i = `${r === "sm" ? "p-2" : "p-3"} ${t || "bg-secondary-500"} ${n || "text-light-100"} rounded-circle`, a = r === "sm" ? "2.5rem" : "3.5rem";
	return /* @__PURE__ */ (0, K.jsx)("div", {
		className: i,
		style: {
			width: a,
			height: a
		},
		children: /* @__PURE__ */ (0, K.jsx)("span", {
			className: "material-icons-outlined",
			children: e
		})
	});
}
// src/card/common/student-ui/RichList.tsx
function Y({ items: e }) {
	return /* @__PURE__ */ (0, K.jsx)("div", {
		className: "rich-list",
		children: e.map((t, n) => /* @__PURE__ */ (0, K.jsxs)("div", {
			className: "rich-list-item",
			children: [/* @__PURE__ */ (0, K.jsxs)(u, {
				direction: "horizontal",
				className: "rich-list-row",
				children: [/* @__PURE__ */ (0, K.jsx)(J, { name: t.icon }), /* @__PURE__ */ (0, K.jsxs)("div", {
					className: "rich-list-content",
					children: [/* @__PURE__ */ (0, K.jsx)("h4", {
						className: "rich-list-title",
						children: t.title
					}), /* @__PURE__ */ (0, K.jsx)("p", {
						className: "rich-list-description",
						children: t.description
					})]
				})]
			}), n < e.length - 1 && /* @__PURE__ */ (0, K.jsx)("hr", { className: "rich-list-divider" })]
		}, n))
	});
}
// src/card/common/student-ui/HoverList.tsx
function X({ items: e }) {
	let [t, n] = (0, m.useState)(null);
	return /* @__PURE__ */ (0, K.jsx)("ol", {
		className: "hover-list",
		children: e.map((e, r) => /* @__PURE__ */ (0, K.jsx)("li", {
			className: `hover-list-item ${t === r ? "is-active" : ""}`,
			onClick: () => n(t === r ? null : r),
			children: /* @__PURE__ */ (0, K.jsxs)("div", {
				className: "hover-list-content-wrapper",
				children: [/* @__PURE__ */ (0, K.jsx)("div", {
					className: "hover-list-description",
					"aria-hidden": t === r,
					style: t === r ? {
						visibility: "hidden",
						opacity: 0
					} : {},
					children: e.description
				}), e.hoverContent && /* @__PURE__ */ (0, K.jsxs)("div", {
					className: "hover-content",
					"aria-hidden": t !== r,
					style: t === r ? {
						visibility: "visible",
						opacity: 1
					} : {},
					children: [e.icon && /* @__PURE__ */ (0, K.jsx)(J, {
						name: e.icon,
						size: "sm",
						fg: "text-primary-500",
						bg: "bg-light-100"
					}), /* @__PURE__ */ (0, K.jsx)("div", {
						className: "hover-content-text",
						children: e.hoverContent
					})]
				})]
			})
		}, r))
	});
}
// src/card/common/student-ui/ComplexCard.tsx
var Z = ({ orientation: e, secondaryContent: t, children: n }) => {
	let r = null;
	switch (t?.kind) {
		case "IMAGE": {
			let e = t;
			return e.useAsBackground ? n : /* @__PURE__ */ (0, K.jsxs)(K.Fragment, { children: [/* @__PURE__ */ (0, K.jsx)(G.ImageCap, {
				src: e.location,
				srcAlt: e.altText
			}), n] });
		}
		case "CONTENT_HIGHLIGHT":
			r = /* @__PURE__ */ (0, K.jsx)(q, {
				...t,
				orientation: e
			});
			break;
		case "RICH_LIST":
			r = /* @__PURE__ */ (0, K.jsx)(Y, { ...t });
			break;
		default: return n;
	}
	return /* @__PURE__ */ (0, K.jsxs)("div", {
		className: e === "HORIZONTAL" ? "complex-card-layout complex-card-layout--horizontal" : "complex-card-layout complex-card-layout--vertical",
		children: [/* @__PURE__ */ (0, K.jsx)("div", {
			className: "complex-card-layout-panel complex-card-layout-panel--primary",
			children: n
		}), /* @__PURE__ */ (0, K.jsx)("div", {
			className: "complex-card-layout-panel complex-card-layout-panel--secondary",
			children: r
		})]
	});
};
function Q({ orientation: e, data: t }) {
	let n = t.secondaryContent?.kind === "IMAGE" ? t.secondaryContent : null, r = n?.useAsBackground ?? !1, i = r ? { "--ccblk-card-background-image": `url("${n?.location}")` } : void 0;
	return /* @__PURE__ */ (0, K.jsx)(G, {
		orientation: e.toLowerCase(),
		className: "complex-card" + (r ? " complex-card--image-background" : ""),
		style: i,
		children: /* @__PURE__ */ (0, K.jsx)(Z, {
			orientation: e,
			secondaryContent: t.secondaryContent,
			children: /* @__PURE__ */ (0, K.jsxs)(G.Body, {
				className: t.secondaryContent?.kind === "IMAGE" && e === "HORIZONTAL" && !r ? "complex-card-body complex-card-body--horizontal-image" : "complex-card-body",
				children: [
					/* @__PURE__ */ (0, K.jsx)(G.Header, {
						title: t.title,
						subtitle: t.subtitle
					}),
					t.description && /* @__PURE__ */ (0, K.jsx)(G.Section, { children: t.description }),
					t.ctaLabel && t.ctaLink && /* @__PURE__ */ (0, K.jsx)(G.Section, {
						className: "complex-card-cta-section",
						children: /* @__PURE__ */ (0, K.jsx)(c, {
							variant: "accent",
							className: "complex-card-cta-button rounded-pill",
							href: t.ctaLink,
							target: "_blank",
							rel: "noopener noreferrer",
							children: /* @__PURE__ */ (0, K.jsx)("strong", { children: t.ctaLabel })
						})
					}),
					t.secondaryContent?.kind === "HOVER_LIST" && /* @__PURE__ */ (0, K.jsx)(G.Section, { children: /* @__PURE__ */ (0, K.jsx)(X, { ...t.secondaryContent }) })
				]
			})
		})
	});
}
// src/card/card-grid/student-ui/StudentUI.tsx
function $({ initData: { cards: e, description: t, orientation: r, backgroundColor: i, footerDescription: a } }) {
	let o = {
		sm: 12,
		md: 6,
		lg: 4
	};
	r === "HORIZONTAL" && (o.lg = 6);
	let s = {};
	return e.length === 1 ? s = {
		lg: {
			span: o.lg,
			offset: o.lg
		},
		md: {
			span: 6,
			offset: 3
		}
	} : e.length == 2 && r !== "HORIZONTAL" && (s = { lg: {
		span: o.lg,
		offset: o.lg / 2
	} }), /* @__PURE__ */ (0, K.jsx)("div", {
		className: `card-grid-xblock${r === "VERTICAL" ? " card-grid-xblock--vertical" : ""}`,
		style: { backgroundColor: i },
		children: /* @__PURE__ */ (0, K.jsxs)("div", {
			className: "card-grid-container",
			children: [
				/* @__PURE__ */ (0, K.jsx)(v, {
					className: "card-grid-description-row",
					children: /* @__PURE__ */ (0, K.jsx)(n, {
						xs: 12,
						children: /* @__PURE__ */ (0, K.jsx)("div", {
							className: "card-grid-description",
							dangerouslySetInnerHTML: { __html: t }
						})
					})
				}),
				/* @__PURE__ */ (0, K.jsx)(v, {
					className: "card-grid-cards-row",
					children: e.map((e, t) => /* @__PURE__ */ (0, m.createElement)(n, {
						...o,
						className: `card-grid-card-column${e.secondaryContent?.kind === "CONTENT_HIGHLIGHT" ? " card-grid-card-column--highlight" : ""}`,
						...t === 0 && s,
						key: e.id ?? t
					}, /* @__PURE__ */ (0, K.jsx)(Q, {
						orientation: r,
						data: e
					})))
				}),
				/* @__PURE__ */ (0, K.jsx)(v, {
					className: "card-grid-footer-row",
					children: /* @__PURE__ */ (0, K.jsx)(n, {
						xs: 12,
						children: /* @__PURE__ */ (0, K.jsx)("div", {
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
var ee = ".complex-card{--ccblk-typography-headings-color:var(--card-heading-color,inherit);--ccblk-card-padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));--ccblk-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px));--ccblk-card-radius-lg:var(--card-radius,var(--pgn-size-border-radius-lg,24px));height:100%}.complex-card .text-accent{color:var(--card-badge-color,var(--pgn-color-accent-a))}.complex-card .btn-accent{background-color:var(--card-badge-background-color,var(--pgn-color-accent-a));color:var(--card-inverse-color,var(--pgn-color-light-100));background-image:unset}.complex-card.complex-card--image-background{background-image:var(--ccblk-card-background-image);color:var(--card-inverse-color,var(--pgn-color-light-100));--ccblk-typography-headings-color:var(--card-inverse-color,var(--pgn-color-light-100));background-position:50%;background-repeat:no-repeat;background-size:cover;position:relative;overflow:hidden}.complex-card.complex-card--image-background:before{content:\"\";z-index:0;pointer-events:none;background:#00000073;position:absolute;inset:0}.complex-card.complex-card--image-background>*{z-index:1;position:relative}.complex-card.complex-card--image-background .pgn__card-section,.complex-card.complex-card--image-background .pgn__card-header-subtitle-md{color:var(--card-inverse-color,var(--pgn-color-light-100))}.complex-card .pgn__card{height:100%}.complex-card .pgn__card.horizontal{column-gap:var(--ccblk-grid-gap)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal,.complex-card .pgn__card .complex-card-body--horizontal-image{flex:0 0 calc(50% - var(--ccblk-grid-gap) / 2);max-width:calc(50% - var(--ccblk-grid-gap) / 2)}.complex-card .pgn__card .pgn__card-wrapper-image-cap.horizontal .pgn__card-image-cap{object-fit:cover;width:100%;max-width:100%;height:100%}.complex-card .pgn__card .pgn__card-header .pgn__card-header-content{margin-top:var(--card-item-spacing,var(--pgn-spacing-card-spacer-x))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-title-md{font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family));color:var(--ccblk-typography-headings-color);font-size:var(--card-heading-font-size,var(--pgn-typography-font-size-h4-base))}.complex-card .pgn__card .pgn__card-header .pgn__card-header-subtitle-md{color:var(--ccblk-typography-headings-color);font-size:var(--card-body-font-size,var(--pgn-typography-font-size-base));font-weight:700;font-family:var(--card-heading-font-family,var(--pgn-typography-headings-font-family))}.complex-card .complex-card-body{padding:var(--ccblk-card-padding)}.complex-card .complex-card-layout{width:100%;height:100%}.complex-card .complex-card-layout--horizontal{column-gap:var(--ccblk-grid-gap);grid-template-columns:minmax(0,1fr) minmax(0,1fr);display:grid}.complex-card .complex-card-layout--vertical{flex-direction:column;justify-content:space-between;display:flex}.complex-card .complex-card-layout-panel{min-width:0}.complex-card .complex-card-layout-panel--primary,.complex-card .complex-card-layout-panel--secondary{flex:auto}.complex-card .complex-card-cta-section{justify-content:flex-end;display:flex}.complex-card .complex-card-cta-button{padding-inline:var(--ccblk-card-button-padding-inline,32px)}.content-highlight{height:100%;padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px));background-color:var(--card-accent-background-color,var(--pgn-color-primary-500))}.content-highlight--horizontal{border-top-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight--vertical{border-bottom-right-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px));border-bottom-left-radius:var(--card-radius,var(--pgn-size-border-radius-lg,24px))}.content-highlight-subtitle,.content-highlight-title,.content-highlight-description{margin-top:0}.content-highlight-title{margin-bottom:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px));color:var(--card-inverse-color,var(--pgn-color-light-100))}.content-highlight-description{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-bottom:0}.rich-list{padding:var(--card-padding,var(--pgn-spacing-spacer-4-5,32px))}.rich-list-content{margin-left:var(--card-section-gap,var(--pgn-spacing-spacer-4,24px))}.rich-list-title{margin-top:0}.rich-list-description{margin-bottom:0}.rich-list-divider{margin-block:var(--card-inner-gap,var(--pgn-spacing-spacer-3,16px))}.horizontal .hover-list{column-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.hover-list-description,.hover-content{padding:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)))}.hover-list-content-wrapper{min-height:calc(( var(--card-spacer-base,var(--pgn-spacing-spacer-base)) + var(--card-body-font-size,var(--pgn-typography-font-size-base)) * var(--card-body-line-height,var(--pgn-typography-line-height-base)) ) * 2);position:relative}.hover-list-description{opacity:1;visibility:visible;z-index:0}.hover-content{background-color:var(--card-accent-background-color,var(--pgn-color-primary-500));width:100%;color:var(--card-inverse-color,var(--pgn-color-light-100));border-radius:var(--card-radius-sm,var(--pgn-size-border-radius-base));opacity:0;visibility:hidden;z-index:10;align-items:center;display:flex;position:absolute;top:0;left:0}.hover-list-item:has(.hover-content){cursor:pointer}:is(.hover-list-item:has(.hover-content):hover,.hover-list-item:has(.hover-content).is-active){margin-left:calc(var(--card-spacer-base,var(--pgn-spacing-spacer-base)) * -2.5);list-style:none}.hover-list-item:has(.hover-content):hover .hover-list-description{opacity:0;visibility:hidden}.hover-list-item:has(.hover-content):hover .hover-content{opacity:1;visibility:visible}.hover-content-icon-wrapper{color:var(--card-inverse-color,var(--pgn-color-light-100));margin-right:var(--card-spacer-base,var(--pgn-spacing-spacer-base))}.hover-content-text{margin-left:var(--card-row-gap,var(--pgn-spacing-spacer-2,8px))}.material-icons-outlined{text-transform:none;letter-spacing:normal;word-wrap:normal;white-space:nowrap;-webkit-font-smoothing:antialiased;text-rendering:optimizelegibility;-moz-osx-font-smoothing:grayscale;font-feature-settings:\"liga\";direction:ltr;font-family:Material Icons Outlined;font-size:24px;font-style:normal;font-weight:400;line-height:1;display:inline-block}.card-carousel-xblock *,.card-carousel-xblock :before,.card-carousel-xblock :after{box-sizing:border-box}.card-carousel-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-carousel-container .pgn__card-carousel-title{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-carousel-container .pgn__overflow-scroll-overflow-container{scrollbar-width:none}.card-grid-xblock{--card-grid-gap:var(--card-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-xblock *,.card-grid-xblock :before,.card-grid-xblock :after{box-sizing:border-box}.card-grid-container{max-width:1280px;padding:var(--card-container-padding,var(--pgn-spacing-spacer-4-5,32px));margin:0 auto}.card-grid-description-row,.card-grid-footer-row,.card-grid-cards-row{margin-inline:calc(var(--card-grid-gap) / -2)}.card-grid-description-row>[class*=col],.card-grid-footer-row>[class*=col],.card-grid-card-column{padding-inline:calc(var(--card-grid-gap) / 2)}.card-grid-description-row{margin-bottom:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-cards-row{row-gap:var(--card-grid-gap)}.card-grid-card-column{display:flex}.card-grid-xblock--vertical .card-grid-cards-row{gap:var(--card-grid-gap);grid-template-columns:minmax(0,1fr);grid-auto-rows:auto fit-content(0);margin-inline:0;display:grid}.card-grid-xblock--vertical .card-grid-card-column{grid-template-rows:subgrid;grid-row:span 2;row-gap:0;min-width:0;max-width:none;margin-left:0;padding-inline:0;display:grid}.card-grid-xblock--vertical .card-grid-card-column>.complex-card{grid-row:1/-1;min-width:0}.card-grid-xblock--vertical .card-grid-card-column--highlight :is(.complex-card,.complex-card-layout--vertical){grid-template-rows:subgrid;grid-row:1/-1;grid-template-columns:minmax(0,1fr);row-gap:0;height:auto;display:grid}.card-grid-xblock--vertical .card-grid-card-column:not(.card-grid-card-column--highlight)>.complex-card{min-height:0}@media (width>=768px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(4,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column{grid-column:span 2}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:2/span 2}}@media (width>=992px){.card-grid-xblock--vertical .card-grid-cards-row{grid-template-columns:repeat(6,minmax(0,1fr))}.card-grid-xblock--vertical .card-grid-card-column:only-child{grid-column:3/span 2}.card-grid-xblock--vertical .card-grid-card-column:first-child:nth-last-child(2){grid-column:2/span 2}}.card-grid-footer-row{margin-top:var(--card-section-gap,var(--pgn-spacing-spacer-4-5,32px))}.card-grid-description,.card-grid-footer-description{line-height:var(--card-body-line-height,var(--pgn-typography-line-height-base,1.5))}.card-grid-description>:last-child,.card-grid-footer-description>:last-child{margin-bottom:0}", te = (e, t, n) => {
	o({
		runtime: t,
		element: e,
		config: n.config,
		styles: ee
	})(/* @__PURE__ */ (0, K.jsx)($, {
		runtime: t,
		initData: n.data
	}));
};
export { te as renderBlock };
