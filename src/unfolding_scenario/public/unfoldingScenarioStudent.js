import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { G as t, K as n, Q as r, X as i, Z as a, _ as o, a as s, c, d as l, et as u, f as d, g as f, h as p, i as m, lt as h, m as ee, n as g, nt as _, p as v, tt as y, v as b, z as x } from "./palettes-pTVHV6aQ.js";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Container.js
var S = /* @__PURE__ */ e(r()), C = /* @__PURE__ */ e(h()), w = [
	"bsPrefix",
	"fluid",
	"as",
	"className"
], T = { fluid: !1 }, E = /*#__PURE__*/ C.forwardRef(function(e, t) {
	var r = e.bsPrefix, o = e.fluid, s = e.as, c = s === void 0 ? "div" : s, l = e.className, u = i(e, w), d = n(r, "container"), f = typeof o == "string" ? "-" + o : "-fluid";
	return /*#__PURE__*/ C.createElement(c, a({ ref: t }, u, { className: (0, S.default)(l, o ? "" + d + f : d) }));
});
E.displayName = "Container", E.defaultProps = T;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Image.js
var D = /* @__PURE__ */ e(t()), te = [
	"bsPrefix",
	"className",
	"fluid",
	"rounded",
	"roundedCircle",
	"thumbnail"
];
D.default.string, D.default.bool, D.default.bool, D.default.bool, D.default.bool;
var ne = {
	fluid: !1,
	rounded: !1,
	roundedCircle: !1,
	thumbnail: !1
}, O = /*#__PURE__*/ C.forwardRef(function(e, t) {
	var r = e.bsPrefix, o = e.className, s = e.fluid, c = e.rounded, l = e.roundedCircle, u = e.thumbnail, d = i(e, te);
	r = n(r, "img");
	var f = (0, S.default)(s && r + "-fluid", c && "rounded", l && "rounded-circle", u && r + "-thumbnail");
	return /*#__PURE__*/ C.createElement("img", a({ ref: t }, d, { className: (0, S.default)(o, f) }));
});
O.displayName = "Image", O.defaultProps = ne;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Row.js
var re = [
	"bsPrefix",
	"className",
	"noGutters",
	"as"
], ie = [
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], k = { noGutters: !1 }, A = /*#__PURE__*/ C.forwardRef(function(e, t) {
	var r = e.bsPrefix, o = e.className, s = e.noGutters, c = e.as, l = c === void 0 ? "div" : c, u = i(e, re), d = n(r, "row"), f = d + "-cols", p = [];
	return ie.forEach(function(e) {
		var t = u[e];
		delete u[e];
		var n = typeof t == "object" && t ? t.cols : t, r = e === "xs" ? "" : "-" + e;
		n != null && p.push("" + f + r + "-" + n);
	}), /*#__PURE__*/ C.createElement(l, a({ ref: t }, u, { className: S.default.apply(void 0, [
		o,
		d,
		s && "no-gutters"
	].concat(p)) }));
});
A.displayName = "Row", A.defaultProps = k;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/icons/es5/ArrowForward.js
var j = (e) => /*#__PURE__*/ C.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ C.createElement("path", {
	d: "m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8Z",
	fill: "currentColor"
})), M = (e) => /*#__PURE__*/ C.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ C.createElement("path", {
	d: "M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z",
	fill: "currentColor"
})), N = (e) => /*#__PURE__*/ C.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ C.createElement("path", {
	d: "M19 7v4H5.83l3.58-3.59L8 6l-6 6 6 6 1.41-1.41L5.83 13H21V7h-2z",
	fill: "currentColor"
})), P = (e) => /*#__PURE__*/ C.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ C.createElement("path", {
	d: "M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z",
	fill: "currentColor"
})), F = /*#__PURE__*/ function(e) {
	return e.xs = "container-mw-xs", e.sm = "container-mw-sm", e.md = "container-mw-md", e.lg = "container-mw-lg", e.xl = "container-mw-xl", e;
}(F || {}), I = /*#__PURE__*/ (0, C.forwardRef)(({ size: e, children: t, as: n = "div", bsPrefix: r = "container", fluid: i = !0, ...a }, o) => /*#__PURE__*/ C.createElement(E, {
	...a,
	as: n,
	bsPrefix: r,
	fluid: i,
	ref: o,
	className: (0, S.default)(a.className, e && F[e])
}, t));
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/dist/hooks/useWindowSizeHook.js
function L() {
	let [e, t] = (0, C.useState)({
		width: void 0,
		height: void 0
	});
	return (0, C.useLayoutEffect)(() => {
		function e() {
			t({
				width: globalThis.innerWidth,
				height: globalThis.innerHeight
			});
		}
		return globalThis.addEventListener("resize", e), e(), () => globalThis.removeEventListener("resize", e);
	}, []), e;
}
// src/unfolding-scenario-block/student-ui/components/Intro.tsx
var R = _(), z = ({ name: e, introduction: t, onLaunch: n }) => {
	let r = (L().width || window.innerWidth) < o.extraSmall.maxWidth;
	return /* @__PURE__ */ (0, R.jsx)("div", {
		className: "rounded-lg overflow-hidden scenario-intro bg-interact-default",
		children: /* @__PURE__ */ (0, R.jsxs)(A, {
			className: "p-0",
			children: [/* @__PURE__ */ (0, R.jsxs)(x, {
				xs: "12",
				lg: "8",
				className: "p-5 d-flex flex-column",
				children: [
					/* @__PURE__ */ (0, R.jsxs)("div", {
						className: "scenario-name border border-primary d-flex align-items-center p-3 mb-5",
						children: [/* @__PURE__ */ (0, R.jsx)("div", {
							className: "border-right",
							children: /* @__PURE__ */ (0, R.jsx)(b, {
								src: M,
								className: "mr-2"
							})
						}), /* @__PURE__ */ (0, R.jsx)("h5", {
							className: "m-0 ml-3",
							children: e
						})]
					}),
					/* @__PURE__ */ (0, R.jsx)("h4", {
						className: "text-interact-accent",
						children: t.heading
					}),
					/* @__PURE__ */ (0, R.jsx)("div", {
						className: "flex-grow-1 text-sec-content",
						dangerouslySetInnerHTML: { __html: t.description }
					}),
					/* @__PURE__ */ (0, R.jsx)("div", {
						className: "d-flex justify-content-end",
						children: /* @__PURE__ */ (0, R.jsx)(f, {
							variant: "primary",
							className: `mt-4 ${r ? "w-100" : ""}`,
							onClick: n,
							block: r,
							children: "Launch Interactive"
						})
					})
				]
			}), /* @__PURE__ */ (0, R.jsx)(x, {
				xs: "12",
				lg: "4",
				className: "p-0",
				children: /* @__PURE__ */ (0, R.jsx)(O, {
					src: t.imageURL,
					style: {
						objectFit: "cover",
						width: "100%",
						height: "100%"
					}
				})
			})]
		})
	});
}, B = ({ option: e, interactionType: t, isContinueEnabled: n, onContinue: r, onReturn: i }) => {
	let a = (L().width || window.innerWidth) < o.extraSmall.maxWidth;
	return /* @__PURE__ */ (0, R.jsx)("div", {
		className: "option-feedback-wrapper bg-interact-raised p-4",
		children: /* @__PURE__ */ (0, R.jsxs)("div", {
			className: "w-100 h-100 position-relative d-flex flex-column justify-content-center",
			children: [
				/* @__PURE__ */ (0, R.jsx)("h5", {
					className: "text-interact-headings",
					children: e.value
				}),
				/* @__PURE__ */ (0, R.jsx)(V, { option: e }),
				/* @__PURE__ */ (0, R.jsx)(l, {
					className: "text-icon-action-sec-neutral",
					src: N,
					alt: "Return",
					onClick: i
				}),
				t == "SelectOne" && /* @__PURE__ */ (0, R.jsx)("div", {
					className: "position-absolute w-100 text-right",
					style: { bottom: 0 },
					children: /* @__PURE__ */ (0, R.jsx)(f, {
						variant: "primary",
						className: `${a ? "w-100" : ""}`,
						disabled: !n,
						onClick: r,
						children: "Continue"
					})
				})
			]
		})
	});
}, V = ({ option: e }) => {
	let t = null, n = "", r = "";
	switch (e.type) {
		case "Correct":
			t = ee, n = "Correct", r = "positive";
			break;
		case "Incorrect":
			t = p, n = "Incorrect", r = "negative";
			break;
		case "Warning": t = d, n = "Warning", r = "warning";
	}
	return /* @__PURE__ */ (0, R.jsxs)(R.Fragment, { children: [/* @__PURE__ */ (0, R.jsxs)("p", {
		className: "d-flex",
		children: [/* @__PURE__ */ (0, R.jsx)(b, {
			src: t,
			className: `text-icon-interact-${r} mr-2`
		}), /* @__PURE__ */ (0, R.jsx)("span", {
			className: `text-feedback-${r}`,
			children: n
		})]
	}), /* @__PURE__ */ (0, R.jsx)("p", {
		className: "text-interact-content",
		children: e.feedback
	})] });
}, H = ({ scenarios: e, selectedOptions: t }) => /* @__PURE__ */ (0, R.jsx)(I, {
	fluid: !0,
	children: e.map((e, n) => {
		let r = e.options[t.get(n)];
		return /* @__PURE__ */ (0, R.jsxs)(A, {
			className: "outcome-option-row",
			children: [/* @__PURE__ */ (0, R.jsxs)(x, {
				xs: "12",
				md: "6",
				className: "bg-interact-raised rounded-lg p-3",
				children: [/* @__PURE__ */ (0, R.jsxs)("p", {
					className: "font-weight-bold text-interact-headings",
					children: ["Step ", n + 1]
				}), /* @__PURE__ */ (0, R.jsx)("p", {
					className: "text-interact-content",
					children: r.value
				})]
			}), /* @__PURE__ */ (0, R.jsx)(x, {
				xs: "12",
				md: "6",
				className: "pt-4",
				children: /* @__PURE__ */ (0, R.jsx)(V, { option: r })
			})]
		});
	})
}), U = ({ outcome: e, interactionType: t, scenarios: n, selectedOptions: r, onRestart: i, onExit: a, imageURL: s }) => {
	let c = L().width || window.innerWidth, l = "desktop";
	return c < o.extraSmall.maxWidth && (l = "mobile"), /* @__PURE__ */ (0, R.jsxs)("div", {
		className: "d-flex flex-grow-1 flex-wrap mh-100 overflow-auto",
		children: [/* @__PURE__ */ (0, R.jsxs)("div", {
			className: "p-4 bg-interact-default",
			style: { flex: `0 0 ${l == "desktop" ? "60%" : "100%"}` },
			children: [
				/* @__PURE__ */ (0, R.jsx)("h5", {
					className: "text-interact-accent",
					children: e.heading
				}),
				/* @__PURE__ */ (0, R.jsx)("div", {
					className: "text-interact-content pb-3",
					dangerouslySetInnerHTML: { __html: e.description }
				}),
				e.displaySelectedOptions && t === "SelectOne" && /* @__PURE__ */ (0, R.jsx)(H, {
					scenarios: n,
					selectedOptions: r
				})
			]
		}), /* @__PURE__ */ (0, R.jsx)("div", {
			className: "d-flex flex-column",
			style: {
				flex: `0 0 ${l == "desktop" ? "40%" : "100%"}`,
				backgroundImage: `linear-gradient(to bottom, transparent 60%, #FFF), url("${s}")`,
				backgroundSize: "cover",
				minHeight: "10rem"
			},
			children: /* @__PURE__ */ (0, R.jsxs)("div", {
				className: "fixed-bottom align-content-end text-right p-3 m-3",
				children: [/* @__PURE__ */ (0, R.jsx)(f, {
					variant: "outline-primary",
					size: "lg",
					iconAfter: P,
					className: `rounded-pill ${l == "mobile" ? "w-100 mb-3" : ""}`,
					onClick: i,
					block: l == "mobile",
					children: "Restart"
				}), /* @__PURE__ */ (0, R.jsx)(f, {
					variant: "primary",
					size: "lg",
					iconAfter: v,
					className: `rounded-pill ${l == "mobile" ? "w-100" : "ml-3"}`,
					onClick: a,
					block: l == "mobile",
					children: "Exit"
				})]
			})
		})]
	});
}, W = ({ index: e, total: t, onReset: n, variant: r }) => /* @__PURE__ */ (0, R.jsxs)("div", {
	className: `scenario-stepper scenario-stepper-${r}`,
	children: [
		/* @__PURE__ */ (0, R.jsx)(l, {
			className: "text-icon-action-default bg-main mr-3",
			src: P,
			onClick: n,
			alt: "Reset activity",
			size: "inline"
		}),
		Array.from(Array(t)).map((n, r) => /* @__PURE__ */ (0, R.jsxs)(R.Fragment, { children: [/* @__PURE__ */ (0, R.jsx)("div", {
			className: `step-indicator ${r <= e ? "active" : ""}`,
			children: r + 1
		}), r < t - 1 && /* @__PURE__ */ (0, R.jsx)("div", { className: "step-indicator-separator" })] })),
		e >= t && /* @__PURE__ */ (0, R.jsx)("div", {
			className: "step-indicator-completed",
			children: "Completed!"
		})
	]
}), G = ({ onClose: e }) => /* @__PURE__ */ (0, R.jsx)(l, {
	className: "text-icon-action-sec-neutral flex-shrink-0",
	src: v,
	onClick: e,
	alt: "Close activity"
}), K = ({ onClose: e, title: t, onReset: n, activeScenarioIndex: r, totalScenarios: i }) => /* @__PURE__ */ (0, R.jsx)("div", {
	className: "sticky-top d-flex w-100 bg-interact-default",
	children: /* @__PURE__ */ (0, R.jsx)(I, {
		fluid: !0,
		children: /* @__PURE__ */ (0, R.jsxs)(A, {
			className: "px-3",
			children: [
				/* @__PURE__ */ (0, R.jsx)(x, {
					className: "d-flex align-items-center mx-3",
					children: /* @__PURE__ */ (0, R.jsx)("h5", {
						className: "text-interact-headings",
						children: t
					})
				}),
				/* @__PURE__ */ (0, R.jsx)(x, {
					className: "d-flex justify-content-center",
					children: /* @__PURE__ */ (0, R.jsx)(W, {
						variant: "desktop",
						onReset: n,
						index: r,
						total: i
					})
				}),
				/* @__PURE__ */ (0, R.jsx)(x, {
					className: "d-flex justify-content-end align-items-center mx-3",
					children: /* @__PURE__ */ (0, R.jsx)(G, { onClose: e })
				})
			]
		})
	})
}), q = ({ onClose: e, title: t, activeScenarioIndex: n, totalScenarios: r }) => /* @__PURE__ */ (0, R.jsx)("div", {
	className: "sticky-top d-flex mx-2 pt-4 pb-2 bg-interact-default",
	children: /* @__PURE__ */ (0, R.jsxs)(I, {
		fluid: !0,
		className: "d-flex align-items-center",
		children: [
			/* @__PURE__ */ (0, R.jsx)(J, {
				current: Math.min(n + 1, r),
				total: r
			}),
			/* @__PURE__ */ (0, R.jsxs)("div", {
				className: "scenario-header-title px-2 mx-1 flex-grow-1",
				children: [/* @__PURE__ */ (0, R.jsx)("h5", {
					className: "text-interact-headings m-0",
					children: t
				}), n >= r && /* @__PURE__ */ (0, R.jsx)("small", {
					className: "text-interact-accent mt-n1",
					children: /* @__PURE__ */ (0, R.jsx)("strong", { children: "Completed!" })
				})]
			}),
			/* @__PURE__ */ (0, R.jsx)(G, { onClose: e })
		]
	})
}), J = ({ current: e, total: t }) => {
	let n = 52 * Math.PI, r = t > 0 ? e / t : 0, i = n * (1 - r);
	return /* @__PURE__ */ (0, R.jsxs)("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: 56,
		height: 56,
		viewBox: "0 0 56 56",
		className: "flex-shrink-0",
		role: "progressbar",
		"aria-label": "Scenario progress",
		"aria-valuemin": 0,
		"aria-valuemax": Math.max(t, 1),
		"aria-valuenow": e,
		"aria-valuetext": `${e} of ${t}`,
		children: [
			/* @__PURE__ */ (0, R.jsx)("circle", {
				r: 26,
				cx: 28,
				cy: 28,
				fill: "none",
				stroke: "var(--unfolding-scenario-color-interact-emphasis-inner)",
				strokeWidth: 4,
				strokeDashoffset: n - i,
				strokeDasharray: n,
				transform: `rotate(${360 * r - 90} 28 28)`
			}),
			/* @__PURE__ */ (0, R.jsx)("circle", {
				r: 26,
				cx: 28,
				cy: 28,
				fill: "none",
				stroke: "var(--unfolding-scenario-color-interact-raised-emphasis-inner)",
				strokeWidth: 4,
				strokeDashoffset: i,
				strokeDasharray: n,
				transform: "rotate(-90 28 28)"
			}),
			/* @__PURE__ */ (0, R.jsx)("foreignObject", {
				x: "0",
				y: "0",
				width: 56,
				height: 56,
				children: /* @__PURE__ */ (0, R.jsxs)("div", {
					className: "h-100 d-flex justify-content-center align-items-center text-interact-content",
					style: { fontSize: "12px" },
					children: [
						e,
						" of ",
						t
					]
				})
			})
		]
	});
}, Y = ({ onClose: e, title: t, onReset: n, activeScenarioIndex: r, totalScenarios: i }) => /* @__PURE__ */ (0, R.jsx)("div", {
	className: "sticky-top d-flex w-100 pb-2 bg-interact-default",
	children: /* @__PURE__ */ (0, R.jsxs)(I, {
		className: "mx-3",
		fluid: !0,
		children: [/* @__PURE__ */ (0, R.jsxs)(A, { children: [/* @__PURE__ */ (0, R.jsx)(x, {
			className: "d-flex align-items-center py-3",
			children: /* @__PURE__ */ (0, R.jsx)("h5", {
				className: "text-interact-headings m-0",
				children: t
			})
		}), /* @__PURE__ */ (0, R.jsx)(x, {
			className: "d-flex justify-content-end align-items-center",
			children: /* @__PURE__ */ (0, R.jsx)(G, { onClose: e })
		})] }), /* @__PURE__ */ (0, R.jsx)(A, { children: /* @__PURE__ */ (0, R.jsx)(x, {
			className: "d-flex justify-content-center",
			children: /* @__PURE__ */ (0, R.jsx)(W, {
				variant: "tablet",
				onReset: n,
				index: r,
				total: i
			})
		}) })]
	})
}), ae = ({ onClose: e, title: t, onReset: n, activeScenarioIndex: r, totalScenarios: i }) => {
	let a = L().width || window.innerWidth;
	return a < o.extraSmall.maxWidth ? /* @__PURE__ */ (0, R.jsx)(q, {
		onClose: e,
		title: t,
		activeScenarioIndex: r,
		totalScenarios: i
	}) : a < o.large.maxWidth ? /* @__PURE__ */ (0, R.jsx)(Y, {
		onClose: e,
		title: t,
		onReset: n,
		activeScenarioIndex: r,
		totalScenarios: i
	}) : /* @__PURE__ */ (0, R.jsx)(K, {
		onClose: e,
		title: t,
		onReset: n,
		activeScenarioIndex: r,
		totalScenarios: i
	});
}, X = ({ onClick: e, children: t, active: n, preSelected: r }) => /* @__PURE__ */ (0, R.jsxs)("button", {
	className: `scenario-option-btn ${n ? "text-interact-content-inverse bg-interact-raised-emphasis active" : "bg-interact-raised text-interact-content"} ${r ? "pre-selected" : ""}`,
	onClick: e,
	children: [/* @__PURE__ */ (0, R.jsx)("div", {
		className: "flex-grow-1 text-left mx-3 px-3 my-3",
		children: t
	}), /* @__PURE__ */ (0, R.jsx)("div", {
		className: "hover-arrow",
		children: /* @__PURE__ */ (0, R.jsx)(b, {
			src: j,
			size: "lg"
		})
	})]
}), oe = ({ scenario: e, activeOptionIndex: t, preSelectedOptions: n, isContinueEnabled: r, onContinue: i, onSelectOption: a }) => /* @__PURE__ */ (0, R.jsx)("div", {
	className: "pt-3 mx-3 h-100",
	children: /* @__PURE__ */ (0, R.jsxs)("div", {
		className: "position-relative w-100 h-100",
		style: { overflowX: "hidden" },
		children: [
			/* @__PURE__ */ (0, R.jsx)("div", {
				className: `d-flex h-100 w-50 position-absolute align-items-center ${t === null ? "" : "active"} options-pane options-pane-1`,
				children: /* @__PURE__ */ (0, R.jsxs)("div", { children: [
					/* @__PURE__ */ (0, R.jsx)("h5", {
						className: "text-interact-accent",
						children: e.heading
					}),
					/* @__PURE__ */ (0, R.jsx)("div", {
						className: "text-interact-content pb-3",
						dangerouslySetInnerHTML: { __html: e.description }
					}),
					/* @__PURE__ */ (0, R.jsxs)("div", {
						className: "d-flex align-items-center mt-3 mb-2",
						children: [/* @__PURE__ */ (0, R.jsx)("div", {
							className: "arrow-bubble",
							children: /* @__PURE__ */ (0, R.jsx)(b, { src: M })
						}), /* @__PURE__ */ (0, R.jsx)("span", {
							className: "text-interact-headings font-size-medium font-weight-bold pl-2",
							children: e.instructionTitle
						})]
					}),
					/* @__PURE__ */ (0, R.jsx)("div", {
						className: "text-interact-content",
						dangerouslySetInnerHTML: { __html: e.instructionDescription }
					})
				] })
			}),
			/* @__PURE__ */ (0, R.jsxs)("div", {
				className: `d-flex w-50 h-100 position-absolute align-items-center ${t === null ? "" : "active"} options-pane options-pane-2`,
				children: [t !== null && /* @__PURE__ */ (0, R.jsx)("div", {
					className: "d-flex mr-3 align-items-center",
					children: /* @__PURE__ */ (0, R.jsx)(l, {
						className: "text-icon-action-sec-neutral",
						src: N,
						alt: "Return",
						onClick: () => a(null)
					})
				}), /* @__PURE__ */ (0, R.jsxs)("div", {
					className: "flex-grow-1",
					children: [
						/* @__PURE__ */ (0, R.jsx)("h5", {
							className: "text-interact-headings",
							children: e.prompt
						}),
						/* @__PURE__ */ (0, R.jsx)("div", {
							className: "d-flex flex-column flex-grow-1",
							children: e.options.map((e, r) => /* @__PURE__ */ (0, R.jsx)(X, {
								active: t === r,
								onClick: () => a(r),
								preSelected: n.has(r),
								children: e.value
							}))
						}),
						/* @__PURE__ */ (0, R.jsx)("div", {
							className: "d-flex justify-content-end",
							children: /* @__PURE__ */ (0, R.jsx)(f, {
								variant: "primary",
								disabled: !r,
								onClick: i,
								children: "Continue"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, R.jsx)("div", {
				className: `w-50 h-100 p-6 position-absolute d-flex flex-column align-items-start justify-content-center ${t === null ? "" : "active"} options-pane options-pane-3`,
				children: t === null ? null : /* @__PURE__ */ (0, R.jsx)(V, { option: e.options[t] })
			})
		]
	})
}), se = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o }) => /* @__PURE__ */ (0, R.jsxs)("div", {
	className: "position-relative w-100 h-100",
	style: { overflowX: "hidden" },
	children: [/* @__PURE__ */ (0, R.jsxs)("div", {
		className: `w-100 h-100 position-absolute p-4 d-flex flex-column ${n === null ? "" : "active"} tablet-options-pane tablet-options-pane-1`,
		children: [
			/* @__PURE__ */ (0, R.jsxs)("div", { children: [
				/* @__PURE__ */ (0, R.jsx)("h5", {
					className: "text-interact-accent",
					children: t.heading
				}),
				/* @__PURE__ */ (0, R.jsx)("div", {
					className: "text-interact-content pb-3",
					dangerouslySetInnerHTML: { __html: t.description }
				}),
				/* @__PURE__ */ (0, R.jsxs)("div", {
					className: "d-flex align-items-center mt-3 mb-2",
					children: [/* @__PURE__ */ (0, R.jsx)("div", {
						className: "arrow-bubble",
						children: /* @__PURE__ */ (0, R.jsx)(b, { src: M })
					}), /* @__PURE__ */ (0, R.jsx)("span", {
						className: "text-interact-headings font-size-medium font-weight-bold pl-2",
						children: t.instructionTitle
					})]
				})
			] }),
			/* @__PURE__ */ (0, R.jsx)("div", {
				className: "text-interact-content",
				dangerouslySetInnerHTML: { __html: t.instructionDescription }
			}),
			/* @__PURE__ */ (0, R.jsxs)("div", {
				className: "flex-grow-1",
				children: [/* @__PURE__ */ (0, R.jsx)("h5", {
					className: "text-interact-headings",
					children: t.prompt
				}), /* @__PURE__ */ (0, R.jsx)("div", {
					className: "d-flex flex-column flex-grow-1",
					children: t.options.map((e, t) => /* @__PURE__ */ (0, R.jsx)(X, {
						active: n === t,
						onClick: () => o(t),
						preSelected: r.has(t),
						children: e.value
					}))
				})]
			}),
			e != "SelectOne" && /* @__PURE__ */ (0, R.jsx)("div", {
				className: "d-flex justify-content-end",
				children: /* @__PURE__ */ (0, R.jsx)(f, {
					variant: "primary",
					disabled: !i,
					onClick: a,
					children: "Continue"
				})
			})
		]
	}), /* @__PURE__ */ (0, R.jsx)("div", {
		className: `w-100 h-100 position-absolute d-flex flex-column justify-content-center p-3 m-3 bg-interact-raised ${n === null ? "" : "active"} tablet-options-pane tablet-options-pane-2`,
		children: n !== null && /* @__PURE__ */ (0, R.jsxs)(R.Fragment, { children: [/* @__PURE__ */ (0, R.jsx)(B, {
			option: t.options[n],
			interactionType: e,
			isContinueEnabled: i,
			onContinue: a,
			onReturn: () => o(null)
		}), e == "SelectOne" && /* @__PURE__ */ (0, R.jsx)("div", {
			className: "d-flex justify-content-end",
			children: /* @__PURE__ */ (0, R.jsx)(f, {
				variant: "primary",
				disabled: !i,
				onClick: a,
				children: "Continue"
			})
		})] })
	})]
}), ce = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o }) => {
	let [s, c] = (0, C.useState)("description");
	return s == "description" ? /* @__PURE__ */ (0, R.jsx)(le, {
		scenario: t,
		onNext: () => c("options")
	}) : /* @__PURE__ */ (0, R.jsx)(ue, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: n,
		isContinueEnabled: i,
		onContinue: a,
		onSelectOption: o,
		preSelectedOptions: r,
		onBack: () => c("description")
	});
}, le = ({ scenario: e, onNext: t }) => /* @__PURE__ */ (0, R.jsx)("div", {
	className: "d-flex flex-column h-100 w-100",
	children: /* @__PURE__ */ (0, R.jsxs)("div", {
		className: "d-flex flex-column pt-4 px-4 flex-grow-1 w-100 bg-interact-default",
		children: [
			/* @__PURE__ */ (0, R.jsx)("h5", {
				className: "text-interact-accent",
				children: e.heading
			}),
			/* @__PURE__ */ (0, R.jsx)("div", {
				className: "text-interact-content pb-3",
				dangerouslySetInnerHTML: { __html: e.description }
			}),
			/* @__PURE__ */ (0, R.jsxs)("div", {
				className: "d-flex align-items-center mt-3 mb-2",
				children: [/* @__PURE__ */ (0, R.jsx)("div", {
					className: "arrow-bubble",
					children: /* @__PURE__ */ (0, R.jsx)(b, { src: M })
				}), /* @__PURE__ */ (0, R.jsx)("span", {
					className: "text-interact-headings font-size-medium font-weight-bold pl-2",
					children: e.instructionTitle
				})]
			}),
			/* @__PURE__ */ (0, R.jsx)("div", {
				className: "text-interact-content",
				dangerouslySetInnerHTML: { __html: e.instructionDescription }
			}),
			/* @__PURE__ */ (0, R.jsx)("div", {
				className: "d-flex flex-column justify-content-end flex-grow-1 w-100 bg-interact-default",
				children: /* @__PURE__ */ (0, R.jsx)(f, {
					variant: "primary",
					className: "w-100 mb-4",
					onClick: t,
					children: "Continue"
				})
			})
		]
	})
}), ue = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o, onBack: s }) => /* @__PURE__ */ (0, R.jsxs)("div", {
	className: "p-4 h-100 w-100 d-flex flex-column bg-interact-default",
	children: [
		/* @__PURE__ */ (0, R.jsx)(l, {
			className: "text-icon-action-sec-neutral",
			src: N,
			alt: "Return",
			onClick: s
		}),
		/* @__PURE__ */ (0, R.jsx)("h5", {
			className: "text-interact-headings",
			children: t.prompt
		}),
		/* @__PURE__ */ (0, R.jsx)("div", {
			className: "d-flex flex-column flex-grow-1",
			children: t.options.map((e, t) => /* @__PURE__ */ (0, R.jsx)(X, {
				active: n === t,
				onClick: () => o(t),
				preSelected: r.has(t),
				children: e.value
			}))
		}),
		e != "SelectOne" && /* @__PURE__ */ (0, R.jsx)(f, {
			variant: "primary",
			className: "w-100",
			disabled: !i,
			onClick: a,
			children: "Continue"
		}),
		n === null ? null : /* @__PURE__ */ (0, R.jsx)(B, {
			interactionType: e,
			isContinueEnabled: i,
			onContinue: a,
			option: t.options[n],
			onReturn: () => o(null)
		})
	]
}), de = ({ interactionType: e, scenario: t, onContinue: n, onSelectOption: r }) => {
	let i = L(), [a, s] = (0, C.useState)(null), [c, l] = (0, C.useState)(/* @__PURE__ */ new Set()), u = e == "Explore" && c.size == t.options.length || e == "SelectOne" && a !== null, d = i.width || window.innerWidth;
	return d < o.extraSmall.maxWidth ? /* @__PURE__ */ (0, R.jsx)(ce, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: a,
		preSelectedOptions: c,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? s(null) : (l(/* @__PURE__ */ new Set([...c, e])), s(e), r(e));
		}
	}) : d < o.large.maxWidth ? /* @__PURE__ */ (0, R.jsx)(se, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: a,
		preSelectedOptions: c,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? s(null) : (l(/* @__PURE__ */ new Set([...c, e])), s(e), r(e));
		}
	}) : /* @__PURE__ */ (0, R.jsx)(oe, {
		scenario: t,
		activeOptionIndex: a,
		preSelectedOptions: c,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? s(null) : (l(/* @__PURE__ */ new Set([...c, e])), s(e), r(e));
		}
	});
}, Z = ({ onCancel: e, title: t, children: n }) => /* @__PURE__ */ (0, R.jsx)(c, {
	allowPinchZoom: !0,
	scrollLock: !0,
	enabled: !0,
	onEscapeKey: e,
	onClickOutside: () => {},
	className: "pgn__modal-layer",
	children: /* @__PURE__ */ (0, R.jsxs)(s, { children: [/* @__PURE__ */ (0, R.jsx)(m, { onClick: e }), /* @__PURE__ */ (0, R.jsx)("div", {
		role: "dialog",
		"aria-label": t,
		className: "pgn__modal pgn__modal-md pgn__modal-default p-3",
		children: n
	})] })
}), fe = ({ onCancel: e, onConfirm: t }) => {
	let n = (L().width || window.innerWidth) < o.extraSmall.maxWidth;
	return /* @__PURE__ */ (0, R.jsx)(Z, {
		onCancel: e,
		title: "Leave interactive?",
		children: /* @__PURE__ */ (0, R.jsxs)("div", {
			className: "m-3",
			children: [
				/* @__PURE__ */ (0, R.jsx)("h5", {
					className: "text-interact-headings",
					children: "Leave interactive?"
				}),
				/* @__PURE__ */ (0, R.jsx)("p", {
					className: "text-sec-content",
					children: "If you leave now, your progress in this interactive will be lost."
				}),
				/* @__PURE__ */ (0, R.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, R.jsx)(f, {
						variant: "outline-primary",
						className: `${n ? "w-100 mb-3" : ""}`,
						onClick: t,
						block: n,
						children: "Leave"
					}), /* @__PURE__ */ (0, R.jsx)(f, {
						variant: "primary",
						className: `${n ? "w-100" : "ml-3"}`,
						onClick: e,
						block: n,
						children: "Stay"
					})]
				})
			]
		})
	});
}, pe = ({ onCancel: e, onConfirm: t }) => {
	let n = (L().width || window.innerWidth) < o.extraSmall.maxWidth;
	return /* @__PURE__ */ (0, R.jsx)(Z, {
		onCancel: e,
		title: "Restart interactive?",
		children: /* @__PURE__ */ (0, R.jsxs)("div", {
			className: "m-3",
			children: [
				/* @__PURE__ */ (0, R.jsx)("h5", {
					className: "text-interact-headings",
					children: "Restart interactive?"
				}),
				/* @__PURE__ */ (0, R.jsx)("p", {
					className: "text-sec-content",
					children: "If you restart, your progress in this interactive will be lost."
				}),
				/* @__PURE__ */ (0, R.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, R.jsx)(f, {
						variant: "outline-primary",
						className: `${n ? "w-100 mb-3" : ""}`,
						onClick: t,
						block: n,
						children: "Restart"
					}), /* @__PURE__ */ (0, R.jsx)(f, {
						variant: "primary",
						className: `${n ? "w-100" : "ml-3"}`,
						onClick: e,
						block: n,
						children: "Stay"
					})]
				})
			]
		})
	});
}, me = ({ data: e, onExit: t }) => {
	let [n, r] = (0, C.useState)(0), [i, a] = (0, C.useState)(null), [o, s] = (0, C.useState)(/* @__PURE__ */ new Map());
	return /* @__PURE__ */ (0, R.jsxs)("div", {
		className: "fullscreen-activity",
		children: [
			/* @__PURE__ */ (0, R.jsx)(ae, {
				onClose: () => a("leave"),
				title: e.name,
				onReset: () => a("restart"),
				activeScenarioIndex: n,
				totalScenarios: e.scenarios.length
			}),
			n < e.scenarios.length ? /* @__PURE__ */ (0, R.jsx)(de, {
				scenario: e.scenarios[n],
				interactionType: e.interactionType,
				onContinue: () => {
					(0, C.startTransition)(() => {
						r(n + 1);
					});
				},
				onSelectOption: (e) => s(new Map(o).set(n, e))
			}, n) : e.outcome && /* @__PURE__ */ (0, R.jsx)(U, {
				outcome: e.outcome,
				interactionType: e.interactionType,
				scenarios: e.scenarios,
				selectedOptions: o,
				onRestart: () => a("restart"),
				onExit: () => a("leave"),
				imageURL: e.introduction.imageURL
			}),
			i == "leave" && /* @__PURE__ */ (0, R.jsx)(fe, {
				onConfirm: t,
				onCancel: () => a(null)
			}),
			i == "restart" && /* @__PURE__ */ (0, R.jsx)(pe, {
				onConfirm: () => {
					r(0), a(null);
				},
				onCancel: () => a(null)
			})
		]
	});
}, Q = "unfolding-scenario-modal", $ = (e) => `xblock-unfolding-scenario-wrapper ${g(e)}`, he = (e) => new URLSearchParams(window.location.search).has(Q) ? /* @__PURE__ */ (0, R.jsx)(ge, { ...e }) : /* @__PURE__ */ (0, R.jsx)(_e, { ...e }), ge = ({ data: e }) => /* @__PURE__ */ (0, R.jsx)("div", {
	className: $(e.scenarioData.colorVariant),
	children: /* @__PURE__ */ (0, R.jsx)(me, {
		data: e.scenarioData,
		onExit: () => {
			window.parent.postMessage({ type: "plugin.modal-close" }, "*");
		}
	})
}), _e = ({ data: e, usageId: t }) => ((0, C.useEffect)(() => {
	let e = (e) => {
		if (e.source === window.parent && e.data?.type === "plugin.modal-close") {
			let e = document.getElementById("content") ?? document.body;
			window.parent.postMessage({
				type: "plugin.resize",
				payload: {
					width: e.offsetWidth,
					height: e.offsetHeight
				}
			}, "*"), window.setTimeout(() => {
				window.parent.postMessage({
					type: "plugin.videoFullScreen",
					payload: { open: !1 }
				}, "*");
			}, 150);
		}
	};
	return window.addEventListener("message", e), () => window.removeEventListener("message", e);
}, []), /* @__PURE__ */ (0, R.jsx)("div", {
	className: `${$(e.scenarioData.colorVariant)} unfolding-scenario-container`,
	children: /* @__PURE__ */ (0, R.jsx)(z, {
		name: e.scenarioData.name,
		introduction: e.scenarioData.introduction,
		onLaunch: () => {
			window.parent.postMessage({
				type: "plugin.videoFullScreen",
				payload: { open: !0 }
			}, "*");
			let n = new URLSearchParams(window.location.search);
			n.set(Q, "1"), window.parent.postMessage({
				type: "plugin.modal",
				payload: {
					url: `${window.location.origin}/xblock/${t}?${n}`,
					title: e.displayName,
					isFullscreen: !0,
					height: "100vh",
					modalBodyClassName: "unfolding-scenario-fullscreen-modal p-0 overflow-hidden w-100 vh-100"
				}
			}, "*");
		}
	})
})), ve = ".xblock-unfolding-scenario-wrapper.us-palette-primary-navy,.us-editor .us-palette-primary-navy{--unfolding-scenario-color-bg-main:var(--unfolding-scenario-color-background-main-navy,#002855);--unfolding-scenario-color-bg-emphasis:var(--unfolding-scenario-color-navy-900,#001124);--unfolding-scenario-color-text-content:var(--unfolding-scenario-color-text-pure-white,#fff)}.xblock-unfolding-scenario-wrapper.us-palette-primary-blue,.us-editor .us-palette-primary-blue{--unfolding-scenario-color-bg-main:var(--unfolding-scenario-color-background-main-blue,#0070f0);--unfolding-scenario-color-bg-emphasis:var(--unfolding-scenario-color-blue-800,#003e84);--unfolding-scenario-color-text-content:var(--unfolding-scenario-color-text-pure-white,#fff)}.xblock-unfolding-scenario-wrapper.us-palette-primary-lake,.us-editor .us-palette-primary-lake{--unfolding-scenario-color-bg-main:var(--unfolding-scenario-color-background-main-lake,#46b1ef);--unfolding-scenario-color-bg-emphasis:var(--unfolding-scenario-color-lake-900,#1d4a64);--unfolding-scenario-color-text-content:var(--unfolding-scenario-color-text-main-navy,#002855)}.unfolding-scenario-container{box-sizing:border-box;max-width:var(--pgn-exemplar-xblock-container-max-width,1280px);padding:var(--pgn-exemplar-xblock-container-padding,32px);margin:0 auto}.xblock-unfolding-scenario-wrapper{--unfolding-scenario-button-border-radius-inner:var(--unfolding-scenario-button-radius,var(--pgn-size-btn-border-radius-base,0));--unfolding-scenario-text-interact-accent-inner:var(--unfolding-scenario-text-interact-accent,#2a578d);--unfolding-scenario-color-background-interactive-inner:var(--unfolding-scenario-color-background-interactive,#8cc9d1);--unfolding-scenario-color-text-interactive-inner:var(--unfolding-scenario-color-text-interactive,#2f808e);--unfolding-scenario-color-bg-emphasis-inner:var(--unfolding-scenario-color-bg-emphasis,#223e5d);--unfolding-scenario-color-bg-main-inner:var(--unfolding-scenario-color-bg-main,#1b324a);--unfolding-scenario-color-border-interact-default-inner:var(--unfolding-scenario-color-border-interact-default,#b2d8de);--unfolding-scenario-color-border-interact-emphasis-inner:var(--unfolding-scenario-color-border-interact-emphasis,#327d8a);--unfolding-scenario-color-border-sec-action-focus-inner:var(--unfolding-scenario-color-border-sec-action-focus,#0e1d2f);--unfolding-scenario-color-icon-action-sec-default-inner:var(--unfolding-scenario-color-icon-action-sec-default,#3874bc);--unfolding-scenario-color-icon-interact-default-inner:var(--unfolding-scenario-color-icon-interact-default,#327d8a);--unfolding-scenario-color-interact-default-inner:var(--unfolding-scenario-color-interact-default,#ecf5f7);--unfolding-scenario-color-interact-emphasis-inner:var(--unfolding-scenario-color-interact-emphasis,#d9ebef);--unfolding-scenario-color-interact-raised-emphasis-inner:var(--unfolding-scenario-color-interact-raised-emphasis,#327d8a);--unfolding-scenario-color-txt-interact-content-inverse-inner:var(--unfolding-scenario-color-txt-interact-content-inverse,#fff);--unfolding-scenario-color-txt-interact-content-inner:var(--unfolding-scenario-color-txt-interact-content,#223e5d);--unfolding-scenario-color-txt-interact-headings-inner:var(--unfolding-scenario-color-txt-interact-headings,#327d8a);--unfolding-scenario-color-txt-action-prim-default-inner:var(--unfolding-scenario-color-txt-action-prim-default,#fff);--unfolding-scenario-color-txt-content-inner:var(--unfolding-scenario-color-txt-content,#fff);--unfolding-scenario-color-txt-sec-content-inner:var(--unfolding-scenario-color-txt-sec-content,#223e5d);--unfolding-scenario-color-icon-action-default-inner:var(--unfolding-scenario-color-icon-action-default,#fff);--unfolding-scenario-color-border-default-inner:var(--unfolding-scenario-color-border-default,#4e657d);--unfolding-scenario-color-interact-raised-inner:var(--unfolding-scenario-color-interact-raised,#fff);--unfolding-scenario-color-icon-inverse-inner:var(--unfolding-scenario-color-icon-inverse,#fff);--unfolding-scenario-color-icon-default-inner:var(--unfolding-scenario-color-icon-default,#8cc4ce);--unfolding-scenario-color-icon-action-sec-neutral-inner:var(--unfolding-scenario-color-icon-action-sec-neutral,#1c3a5e);--unfolding-scenario-color-txt-feedback-negative-inner:var(--unfolding-scenario-color-txt-feedback-negative,#db493d);--unfolding-scenario-color-icon-interact-negative-inner:var(--unfolding-scenario-color-icon-interact-negative,#db493d);--unfolding-scenario-color-txt-feedback-positive-inner:var(--unfolding-scenario-color-txt-feedback-positive,#149418);--unfolding-scenario-color-icon-interact-positive-inner:var(--unfolding-scenario-color-icon-interact-positive,#149418);--unfolding-scenario-color-txt-feedback-warning-inner:var(--unfolding-scenario-color-txt-feedback-warning,#ffd900);--unfolding-scenario-color-icon-interact-warning-inner:var(--unfolding-scenario-color-icon-interact-warning,#ffd900)}.xblock-unfolding-scenario-wrapper .scenario-header-title{overflow-wrap:anywhere;min-width:0}.xblock-unfolding-scenario-wrapper .btn{border-radius:var(--unfolding-scenario-button-border-radius-inner)}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name{color:var(--unfolding-scenario-color-text-interactive-inner);background-color:var(--unfolding-scenario-color-interact-emphasis-inner);border-radius:var(--pgn-spacing-spacer-base);border-bottom-left-radius:0;border-color:var(--unfolding-scenario-color-border-interact-default-inner)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name h5{color:var(--unfolding-scenario-color-text-interactive-inner)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name .border-right{border-color:var(--unfolding-scenario-color-border-interact-default-inner)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name .pgn__icon{color:var(--unfolding-scenario-color-interact-raised-emphasis-inner);zoom:2}.xblock-unfolding-scenario-wrapper .scenario-option-btn{min-height:calc(var(--pgn-typography-line-height-base) * var(--pgn-typography-font-size-base) * 3 + var(--pgn-spacing-spacer-base) * 2);border-radius:var(--pgn-size-border-radius-sm);margin-bottom:var(--pgn-spacing-spacer-base);border:0;justify-content:flex-start;align-items:center;padding:0;display:flex;overflow:hidden}.xblock-unfolding-scenario-wrapper .scenario-option-btn.pre-selected{outline:2px solid var(--unfolding-scenario-color-border-interact-emphasis-inner)}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow{flex:0 0 calc(var(--pgn-spacing-spacer-base,16px) * 3);background-image:linear-gradient(var(--unfolding-scenario-color-interact-raised-emphasis-inner), var(--unfolding-scenario-color-interact-raised-emphasis-inner));background-position:100%;background-repeat:no-repeat;background-size:10px 100%;justify-content:center;align-self:stretch;align-items:center;display:flex}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow .pgn__icon{visibility:hidden;color:var(--unfolding-scenario-color-icon-inverse-inner)}.xblock-unfolding-scenario-wrapper .scenario-option-btn:hover .hover-arrow,.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible .hover-arrow,.xblock-unfolding-scenario-wrapper .scenario-option-btn.active .hover-arrow{background-size:100% 100%}.xblock-unfolding-scenario-wrapper .scenario-option-btn:hover .hover-arrow .pgn__icon,.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible .hover-arrow .pgn__icon,.xblock-unfolding-scenario-wrapper .scenario-option-btn.active .hover-arrow .pgn__icon{visibility:visible}.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible{outline:2px solid var(--unfolding-scenario-color-border-sec-action-focus-inner);outline-offset:2px}@media (hover:none){.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow{background-size:100% 100%}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow .pgn__icon{visibility:visible}}.xblock-unfolding-scenario-wrapper .arrow-bubble{background-color:var(--unfolding-scenario-color-interact-emphasis-inner);color:var(--unfolding-scenario-color-icon-interact-default-inner);border:1px solid var(--unfolding-scenario-color-border-interact-default-inner);border-radius:var(--pgn-spacing-spacer-base);padding:calc(var(--pgn-spacing-spacer-base) * .5);border-bottom-left-radius:0;display:inline-block}.xblock-unfolding-scenario-wrapper .options-pane{transition:left .5s}@media (prefers-reduced-motion:reduce){.xblock-unfolding-scenario-wrapper .options-pane{transition:unset}}.xblock-unfolding-scenario-wrapper .options-pane-1{left:0%}.xblock-unfolding-scenario-wrapper .options-pane-2{left:50%}.xblock-unfolding-scenario-wrapper .options-pane-3{left:100%}.xblock-unfolding-scenario-wrapper .active.options-pane-1{left:-50%}.xblock-unfolding-scenario-wrapper .active.options-pane-2{left:0%}.xblock-unfolding-scenario-wrapper .active.options-pane-3{left:50%}.xblock-unfolding-scenario-wrapper .tablet-options-pane{transition:left .5s}@media (prefers-reduced-motion:reduce){.xblock-unfolding-scenario-wrapper .tablet-options-pane{transition:unset}}.xblock-unfolding-scenario-wrapper .tablet-options-pane-1{left:0%}.xblock-unfolding-scenario-wrapper .tablet-options-pane-2{border-left:var(--pgn-spacing-spacer-3) solid var(--unfolding-scenario-color-interact-default-inner);left:100%}.xblock-unfolding-scenario-wrapper .active.tablet-options-pane-1{left:-100%}.xblock-unfolding-scenario-wrapper .active.tablet-options-pane-2{left:0%}.xblock-unfolding-scenario-wrapper .option-feedback-wrapper{z-index:var(--pgn-elevation-zindex-fixed);border-left:var(--pgn-spacing-spacer-4) solid var(--unfolding-scenario-color-interact-default-inner);width:100%;height:100%;position:fixed;inset:0}.xblock-unfolding-scenario-wrapper .outcome-option-row+.outcome-option-row{margin-top:var(--pgn-spacing-spacer-4);padding-top:var(--pgn-spacing-spacer-4);border-top:1px solid var(--unfolding-scenario-color-border-interact-default-inner)}.xblock-unfolding-scenario-wrapper .scenario-stepper-desktop{border-bottom-right-radius:var(--pgn-size-border-radius-lg);border-bottom-left-radius:var(--pgn-size-border-radius-lg);padding-left:calc(var(--pgn-spacing-spacer-base) * .5);display:inline-flex}.xblock-unfolding-scenario-wrapper .scenario-stepper-tablet{border-radius:var(--pgn-size-border-radius-lg);width:100%;display:flex}.xblock-unfolding-scenario-wrapper .scenario-stepper{background-color:var(--unfolding-scenario-color-bg-main-inner);padding:var(--pgn-spacing-spacer-base);justify-content:center;align-items:center}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator{padding:calc(var(--pgn-spacing-spacer-base) * .25);height:var(--pgn-spacing-spacer-4-5);width:var(--pgn-spacing-spacer-4-5);font-size:calc(var(--pgn-typography-font-size-base) * 1.125);color:var(--unfolding-scenario-color-txt-content-inner);background-color:var(--unfolding-scenario-color-bg-emphasis-inner);border-radius:100%;justify-content:center;align-items:center;display:flex}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator.active{background-color:var(--unfolding-scenario-color-icon-default-inner);color:var(--unfolding-scenario-color-txt-interact-content-inner)}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator-separator{background-color:var(--unfolding-scenario-color-border-default-inner);width:17px;height:1px}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator-completed{font-size:calc(var(--pgn-typography-font-size-base) * 1.125);font-weight:var(--pgn-typography-headings-font-weight);margin-left:calc(var(--pgn-spacing-spacer-base) * 1.5);color:var(--unfolding-scenario-color-txt-content-inner)!important}.xblock-unfolding-scenario-wrapper .fullscreen-activity{background-color:var(--unfolding-scenario-color-interact-default-inner);flex-direction:column;display:flex;position:fixed;inset:0}.xblock-unfolding-scenario-wrapper .text-feedback-negative{color:var(--unfolding-scenario-color-txt-feedback-negative-inner)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-negative{color:var(--unfolding-scenario-color-icon-interact-negative-inner)!important}.xblock-unfolding-scenario-wrapper .text-feedback-positive{color:var(--unfolding-scenario-color-txt-feedback-positive-inner)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-positive{color:var(--unfolding-scenario-color-icon-interact-positive-inner)!important}.xblock-unfolding-scenario-wrapper .text-feedback-warning{color:var(--unfolding-scenario-color-txt-feedback-warning-inner)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-warning{color:var(--unfolding-scenario-color-icon-interact-warning-inner)!important}.xblock-unfolding-scenario-wrapper .text-interact-headings{color:var(--unfolding-scenario-color-txt-interact-headings-inner)!important}.xblock-unfolding-scenario-wrapper .text-interact-accent{color:var(--unfolding-scenario-color-txt-interact-accent-inner)!important}.xblock-unfolding-scenario-wrapper .text-interact-content{color:var(--unfolding-scenario-color-txt-interact-content-inner)!important}.xblock-unfolding-scenario-wrapper .text-interact-content-inverse{color:var(--unfolding-scenario-color-txt-interact-content-inverse-inner)!important}.xblock-unfolding-scenario-wrapper .text-content{color:var(--unfolding-scenario-color-txt-content-inner)!important}.xblock-unfolding-scenario-wrapper .text-sec-content{color:var(--unfolding-scenario-color-txt-sec-content-inner)!important}.xblock-unfolding-scenario-wrapper .text-icon-action-default{color:var(--unfolding-scenario-color-icon-action-default-inner)!important}.xblock-unfolding-scenario-wrapper .text-icon-action-sec-neutral{color:var(--unfolding-scenario-color-icon-action-sec-neutral-inner)!important}.xblock-unfolding-scenario-wrapper .bg-interact-raised-emphasis{background-color:var(--unfolding-scenario-color-interact-raised-emphasis-inner)!important}.xblock-unfolding-scenario-wrapper .bg-interact-raised{background-color:var(--unfolding-scenario-color-interact-raised-inner)!important}.xblock-unfolding-scenario-wrapper .bg-emphasis{background-color:var(--unfolding-scenario-color-bg-emphasis-inner)!important}.xblock-unfolding-scenario-wrapper .bg-icon-default{background-color:var(--unfolding-scenario-color-icon-default-inner)!important}.xblock-unfolding-scenario-wrapper .bg-interact-default{background-color:var(--unfolding-scenario-color-interact-default-inner)!important}.xblock-unfolding-scenario-wrapper .bg-main{background-color:var(--unfolding-scenario-color-bg-main-inner)!important}", ye = (e, t, n) => {
	let r = y(t), i = r.getAttribute("data-usage-id") ?? "";
	u({
		runtime: e,
		element: r,
		config: n.config,
		styles: ve
	})(/* @__PURE__ */ (0, R.jsx)(he, {
		usageId: i,
		data: n.data
	}));
};
export { ye as renderBlock };
