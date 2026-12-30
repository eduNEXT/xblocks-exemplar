import { n as e } from "./rolldown-runtime-CYdcPHCu.js";
import { $ as t, B as n, K as r, Q as i, Z as a, _ as o, a as s, b as c, c as l, d as u, f as d, g as f, h as p, i as m, m as h, n as g, nt as ee, p as _, q as v, rt as te, tt as ne, ut as y, v as b } from "./palettes-0ekPdzfG.js";
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Container.js
var x = /* @__PURE__ */ e(t()), S = /* @__PURE__ */ e(y()), C = [
	"bsPrefix",
	"fluid",
	"as",
	"className"
], w = { fluid: !1 }, T = /*#__PURE__*/ S.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.fluid, o = e.as, s = o === void 0 ? "div" : o, c = e.className, l = a(e, C), u = v(n, "container"), d = typeof r == "string" ? "-" + r : "-fluid";
	return /*#__PURE__*/ S.createElement(s, i({ ref: t }, l, { className: (0, x.default)(c, r ? "" + u + d : u) }));
});
T.displayName = "Container", T.defaultProps = w;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Image.js
var E = /* @__PURE__ */ e(r()), D = [
	"bsPrefix",
	"className",
	"fluid",
	"rounded",
	"roundedCircle",
	"thumbnail"
];
E.default.string, E.default.bool, E.default.bool, E.default.bool, E.default.bool;
var O = {
	fluid: !1,
	rounded: !1,
	roundedCircle: !1,
	thumbnail: !1
}, k = /*#__PURE__*/ S.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, o = e.fluid, s = e.rounded, c = e.roundedCircle, l = e.thumbnail, u = a(e, D);
	n = v(n, "img");
	var d = (0, x.default)(o && n + "-fluid", s && "rounded", c && "rounded-circle", l && n + "-thumbnail");
	return /*#__PURE__*/ S.createElement("img", i({ ref: t }, u, { className: (0, x.default)(r, d) }));
});
k.displayName = "Image", k.defaultProps = O;
// node_modules/.pnpm/react-bootstrap@1.6.8_react-dom@18.3.1_react@18.3.1__react@18.3.1/node_modules/react-bootstrap/esm/Row.js
var A = [
	"bsPrefix",
	"className",
	"noGutters",
	"as"
], j = [
	"xl",
	"lg",
	"md",
	"sm",
	"xs"
], re = { noGutters: !1 }, M = /*#__PURE__*/ S.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, o = e.noGutters, s = e.as, c = s === void 0 ? "div" : s, l = a(e, A), u = v(n, "row"), d = u + "-cols", f = [];
	return j.forEach(function(e) {
		var t = l[e];
		delete l[e];
		var n = typeof t == "object" && t ? t.cols : t, r = e === "xs" ? "" : "-" + e;
		n != null && f.push("" + d + r + "-" + n);
	}), /*#__PURE__*/ S.createElement(c, i({ ref: t }, l, { className: x.default.apply(void 0, [
		r,
		u,
		o && "no-gutters"
	].concat(f)) }));
});
M.displayName = "Row", M.defaultProps = re;
// node_modules/.pnpm/@openedx+paragon@23.23.2_@types+node@24.19.2_@types+react@18.3.31_jquery@4.0.0_popper.j_4d3d78a27b7b6469417ee8e6fd4ead53/node_modules/@openedx/paragon/icons/es5/ArrowForward.js
var ie = (e) => /*#__PURE__*/ S.createElement("svg", {
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg",
	...e
}, /*#__PURE__*/ S.createElement("path", {
	d: "m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8Z",
	fill: "currentColor"
})), N = (e) => /*#__PURE__*/ S.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ S.createElement("path", {
	d: "M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z",
	fill: "currentColor"
})), P = (e) => /*#__PURE__*/ S.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ S.createElement("path", {
	d: "M19 7v4H5.83l3.58-3.59L8 6l-6 6 6 6 1.41-1.41L5.83 13H21V7h-2z",
	fill: "currentColor"
})), F = (e) => /*#__PURE__*/ S.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	...e
}, /*#__PURE__*/ S.createElement("path", {
	d: "M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z",
	fill: "currentColor"
})), I = /*#__PURE__*/ function(e) {
	return e.xs = "container-mw-xs", e.sm = "container-mw-sm", e.md = "container-mw-md", e.lg = "container-mw-lg", e.xl = "container-mw-xl", e;
}(I || {}), L = /*#__PURE__*/ (0, S.forwardRef)(({ size: e, children: t, as: n = "div", bsPrefix: r = "container", fluid: i = !0, ...a }, o) => /*#__PURE__*/ S.createElement(T, {
	...a,
	as: n,
	bsPrefix: r,
	fluid: i,
	ref: o,
	className: (0, x.default)(a.className, e && I[e])
}, t)), R = ["top", "bottom"], z = /*#__PURE__*/ S.forwardRef(({ position: e, children: t, offset: n, className: r, ...i }, a) => {
	let [o, s] = (0, S.useState)(!1), c = S.useRef(), l = a || c;
	return (0, S.useLayoutEffect)(() => {
		if (l.current) {
			let t = l.current, n = window.getComputedStyle(t)[e || "top"], r = 1 + (parseInt(n, 10) || 0), i = new IntersectionObserver(([e]) => s(e.intersectionRatio < 1), {
				threshold: [1],
				rootMargin: e === "bottom" ? `0px 0px -${r}px 0px` : `-${r}px 0px 0px 0px`
			});
			return i.observe(t), () => {
				i.unobserve(t);
			};
		}
	}, [e, l]), /*#__PURE__*/ S.createElement("div", {
		className: (0, x.default)("pgn__sticky", `pgn__sticky-${e || "top"}`, n ? `pgn__sticky-offset--${n}` : "", { "pgn__sticky-shadow": o }, r),
		ref: l,
		...i
	}, t);
});
z.propTypes = {
	children: E.default.node.isRequired,
	position: E.default.oneOf(R),
	offset: E.default.oneOfType([E.default.number, E.default.string]),
	className: E.default.string
}, z.defaultProps = {
	position: "top",
	offset: void 0,
	className: void 0
};
// src/unfolding-scenario-block/student-ui/components/Intro.tsx
var B = te(), V = ({ name: e, introduction: t, onLaunch: r }) => {
	let i = c({ maxWidth: o.extraSmall.maxWidth });
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "rounded-lg overflow-hidden scenario-intro bg-interact-default",
		children: /* @__PURE__ */ (0, B.jsxs)(M, {
			className: "p-0",
			children: [/* @__PURE__ */ (0, B.jsxs)(n, {
				xs: "12",
				lg: "8",
				className: "p-5 d-flex flex-column",
				children: [
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "scenario-name border border-primary d-flex align-items-center p-3 mb-5",
						children: [/* @__PURE__ */ (0, B.jsx)("div", {
							className: "border-right",
							children: /* @__PURE__ */ (0, B.jsx)(b, {
								src: N,
								className: "mr-2"
							})
						}), /* @__PURE__ */ (0, B.jsx)("h5", {
							className: "m-0 ml-3",
							children: e
						})]
					}),
					/* @__PURE__ */ (0, B.jsx)("h4", {
						className: "text-interact-accent",
						children: t.heading
					}),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "flex-grow-1 text-sec-content",
						dangerouslySetInnerHTML: { __html: t.description }
					}),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "d-flex justify-content-end",
						children: /* @__PURE__ */ (0, B.jsx)(f, {
							variant: "primary",
							className: `mt-4 ${i ? "w-100" : ""}`,
							onClick: r,
							block: i,
							children: "Launch Interactive"
						})
					})
				]
			}), /* @__PURE__ */ (0, B.jsx)(n, {
				xs: "12",
				lg: "4",
				className: "p-0",
				children: /* @__PURE__ */ (0, B.jsx)(k, {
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
}, H = ({ option: e, interactionType: t, isContinueEnabled: n, onContinue: r, onReturn: i }) => {
	let a = c({ maxWidth: o.extraSmall.maxWidth });
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "option-feedback-wrapper",
		children: /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "option-feedback-wrapper-inner",
			children: [/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "flex-grow-1 d-flex flex-column justify-content-center",
				children: [
					/* @__PURE__ */ (0, B.jsx)("h5", {
						className: "text-interact-headings",
						children: e.value
					}),
					/* @__PURE__ */ (0, B.jsx)(U, { option: e }),
					/* @__PURE__ */ (0, B.jsx)(u, {
						className: "text-icon-action-sec-neutral mt-2 mb-4",
						src: P,
						alt: "Return",
						onClick: i
					})
				]
			}), t == "SelectOne" && /* @__PURE__ */ (0, B.jsx)(z, {
				className: a ? "" : "justify-content-end",
				position: "bottom",
				children: /* @__PURE__ */ (0, B.jsx)(f, {
					variant: "primary",
					className: `${a ? "w-100" : ""} mb-4`,
					disabled: !n,
					onClick: r,
					children: "Continue"
				})
			})]
		})
	});
}, U = ({ option: e }) => {
	let t = null, n = "", r = "";
	switch (e.type) {
		case "Correct":
			t = h, n = "Correct", r = "positive";
			break;
		case "Incorrect":
			t = p, n = "Incorrect", r = "negative";
			break;
		case "Warning": t = d, n = "Warning", r = "warning";
	}
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("p", {
		className: "d-flex",
		children: [/* @__PURE__ */ (0, B.jsx)(b, {
			src: t,
			className: `text-icon-interact-${r} mr-2`
		}), /* @__PURE__ */ (0, B.jsx)("span", {
			className: `text-feedback-${r}`,
			children: n
		})]
	}), e.feedback ? /* @__PURE__ */ (0, B.jsx)("p", {
		className: "text-interact-content",
		children: e.feedback
	}) : null] });
}, W = ({ scenarios: e, selectedOptions: t }) => /* @__PURE__ */ (0, B.jsx)(L, {
	fluid: !0,
	children: e.map((e, r) => {
		let i = e.options[t.get(r)];
		return /* @__PURE__ */ (0, B.jsxs)(M, {
			className: "outcome-option-row",
			children: [/* @__PURE__ */ (0, B.jsxs)(n, {
				xs: "12",
				md: "6",
				className: "bg-interact-raised rounded-lg p-3",
				children: [/* @__PURE__ */ (0, B.jsxs)("p", {
					className: "font-weight-bold text-interact-headings",
					children: ["Step ", r + 1]
				}), /* @__PURE__ */ (0, B.jsx)("p", {
					className: "text-interact-content",
					children: i.value
				})]
			}), /* @__PURE__ */ (0, B.jsx)(n, {
				xs: "12",
				md: "6",
				className: "pt-4",
				children: /* @__PURE__ */ (0, B.jsx)(U, { option: i })
			})]
		});
	})
}), G = ({ outcome: e, interactionType: t, scenarios: n, selectedOptions: r, onRestart: i, onExit: a, imageURL: s }) => {
	let l = c({ maxWidth: o.extraSmall.maxWidth }), u = /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "outcome-actions",
		children: [/* @__PURE__ */ (0, B.jsx)(f, {
			variant: "outline-primary",
			iconAfter: F,
			className: l ? "w-100" : "",
			onClick: i,
			children: "Restart"
		}), /* @__PURE__ */ (0, B.jsx)(f, {
			variant: "primary",
			iconAfter: _,
			className: l ? "w-100" : "",
			onClick: a,
			children: "Exit"
		})]
	});
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "d-flex flex-grow-1 flex-wrap mh-100 overflow-auto",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: `${l ? "p-4" : "py-4 scenario-gutter"} bg-interact-default`,
				style: { flex: `0 0 ${l ? "100%" : "60%"}` },
				children: [
					/* @__PURE__ */ (0, B.jsx)("h5", {
						className: "text-interact-accent",
						children: e.heading
					}),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "text-interact-content pb-3",
						dangerouslySetInnerHTML: { __html: e.description }
					}),
					e.displaySelectedOptions && t === "SelectOne" && /* @__PURE__ */ (0, B.jsx)(W, {
						scenarios: n,
						selectedOptions: r
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "d-flex flex-column",
				style: {
					flex: `0 0 ${l ? "100%" : "40%"}`,
					backgroundImage: `url("${s}")`,
					backgroundSize: "cover",
					minHeight: "10rem"
				},
				children: !l && u
			}),
			l && u
		]
	});
}, K = ({ index: e, total: t, onReset: n, variant: r }) => /* @__PURE__ */ (0, B.jsxs)("div", {
	className: `scenario-stepper scenario-stepper-${r}`,
	children: [
		/* @__PURE__ */ (0, B.jsx)(u, {
			className: "text-icon-action-default bg-main mr-3",
			src: F,
			onClick: n,
			alt: "Reset activity",
			size: "inline"
		}),
		Array.from(Array(t)).map((n, r) => /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("div", {
			className: `step-indicator ${r <= e ? "active" : ""}`,
			children: r + 1
		}), r < t - 1 && /* @__PURE__ */ (0, B.jsx)("div", { className: "step-indicator-separator" })] })),
		e >= t && /* @__PURE__ */ (0, B.jsx)("div", {
			className: "step-indicator-completed",
			children: "Completed!"
		})
	]
}), q = ({ onClose: e }) => /* @__PURE__ */ (0, B.jsx)(u, {
	className: "text-icon-action-sec-neutral flex-shrink-0",
	src: _,
	onClick: e,
	alt: "Close activity"
}), J = ({ onClose: e, title: t, onReset: r, activeScenarioIndex: i, totalScenarios: a }) => /* @__PURE__ */ (0, B.jsx)("div", {
	className: "sticky-top scenario-gutter bg-interact-default",
	children: /* @__PURE__ */ (0, B.jsxs)(M, {
		noGutters: !0,
		children: [
			/* @__PURE__ */ (0, B.jsx)(n, {
				className: "d-flex align-items-center",
				children: /* @__PURE__ */ (0, B.jsx)("h5", {
					className: "text-interact-headings",
					children: t
				})
			}),
			/* @__PURE__ */ (0, B.jsx)(n, {
				className: "d-flex justify-content-center px-3",
				children: /* @__PURE__ */ (0, B.jsx)(K, {
					variant: "desktop",
					onReset: r,
					index: i,
					total: a
				})
			}),
			/* @__PURE__ */ (0, B.jsx)(n, {
				className: "d-flex justify-content-end align-items-center",
				children: /* @__PURE__ */ (0, B.jsx)(q, { onClose: e })
			})
		]
	})
}), ae = ({ onClose: e, title: t, activeScenarioIndex: n, totalScenarios: r }) => /* @__PURE__ */ (0, B.jsx)("div", {
	className: "sticky-top d-flex mx-2 pt-4 pb-2 bg-interact-default",
	children: /* @__PURE__ */ (0, B.jsxs)(L, {
		fluid: !0,
		className: "d-flex align-items-center",
		children: [
			/* @__PURE__ */ (0, B.jsx)(oe, {
				current: Math.min(n + 1, r),
				total: r
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "scenario-header-title px-2 mx-1 flex-grow-1",
				children: [/* @__PURE__ */ (0, B.jsx)("h5", {
					className: "text-interact-headings m-0",
					children: t
				}), n >= r && /* @__PURE__ */ (0, B.jsx)("small", {
					className: "text-interact-accent mt-n1",
					children: /* @__PURE__ */ (0, B.jsx)("strong", { children: "Completed!" })
				})]
			}),
			/* @__PURE__ */ (0, B.jsx)(q, { onClose: e })
		]
	})
}), oe = ({ current: e, total: t }) => {
	let n = 52 * Math.PI, r = t > 0 ? e / t : 0, i = n * (1 - r);
	return /* @__PURE__ */ (0, B.jsxs)("svg", {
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
			/* @__PURE__ */ (0, B.jsx)("circle", {
				r: 26,
				cx: 28,
				cy: 28,
				fill: "none",
				stroke: "var(--unfolding-scenario-color-interact-emphasis)",
				strokeWidth: 4,
				strokeDashoffset: n - i,
				strokeDasharray: n,
				transform: `rotate(${360 * r - 90} 28 28)`
			}),
			/* @__PURE__ */ (0, B.jsx)("circle", {
				r: 26,
				cx: 28,
				cy: 28,
				fill: "none",
				stroke: "var(--unfolding-scenario-color-interact-raised-emphasis)",
				strokeWidth: 4,
				strokeDashoffset: i,
				strokeDasharray: n,
				transform: "rotate(-90 28 28)"
			}),
			/* @__PURE__ */ (0, B.jsx)("foreignObject", {
				x: "0",
				y: "0",
				width: 56,
				height: 56,
				children: /* @__PURE__ */ (0, B.jsxs)("div", {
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
}, se = ({ onClose: e, title: t, onReset: r, activeScenarioIndex: i, totalScenarios: a }) => /* @__PURE__ */ (0, B.jsxs)("div", {
	className: "sticky-top scenario-gutter pb-2 bg-interact-default",
	children: [/* @__PURE__ */ (0, B.jsxs)(M, {
		noGutters: !0,
		children: [/* @__PURE__ */ (0, B.jsx)(n, {
			className: "d-flex align-items-center py-3",
			children: /* @__PURE__ */ (0, B.jsx)("h5", {
				className: "text-interact-headings m-0",
				children: t
			})
		}), /* @__PURE__ */ (0, B.jsx)(n, {
			className: "d-flex justify-content-end align-items-center",
			children: /* @__PURE__ */ (0, B.jsx)(q, { onClose: e })
		})]
	}), /* @__PURE__ */ (0, B.jsx)(M, {
		noGutters: !0,
		children: /* @__PURE__ */ (0, B.jsx)(n, {
			className: "d-flex justify-content-center",
			children: /* @__PURE__ */ (0, B.jsx)(K, {
				variant: "tablet",
				onReset: r,
				index: i,
				total: a
			})
		})
	})]
}), ce = ({ onClose: e, title: t, onReset: n, activeScenarioIndex: r, totalScenarios: i }) => {
	let a = c({ maxWidth: o.extraSmall.maxWidth }), s = c({ maxWidth: o.large.maxWidth });
	return a ? /* @__PURE__ */ (0, B.jsx)(ae, {
		onClose: e,
		title: t,
		activeScenarioIndex: r,
		totalScenarios: i
	}) : s ? /* @__PURE__ */ (0, B.jsx)(se, {
		onClose: e,
		title: t,
		onReset: n,
		activeScenarioIndex: r,
		totalScenarios: i
	}) : /* @__PURE__ */ (0, B.jsx)(J, {
		onClose: e,
		title: t,
		onReset: n,
		activeScenarioIndex: r,
		totalScenarios: i
	});
}, Y = ({ onClick: e, children: t, active: n, preSelected: r }) => /* @__PURE__ */ (0, B.jsxs)("button", {
	className: `scenario-option-btn ${n ? "text-interact-content-inverse bg-interact-raised-emphasis active" : "bg-interact-raised text-interact-content"} ${r ? "pre-selected" : ""}`,
	onClick: e,
	children: [/* @__PURE__ */ (0, B.jsx)("div", {
		className: "flex-grow-1 text-left mx-3 px-3 my-3",
		children: t
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "hover-arrow",
		children: /* @__PURE__ */ (0, B.jsx)(b, {
			src: ie,
			size: "lg"
		})
	})]
}), le = ({ scenario: e, activeOptionIndex: t, preSelectedOptions: n, isContinueEnabled: r, onContinue: i, onSelectOption: a }) => {
	let o = t !== null;
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "h-100",
		children: /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "position-relative w-100 h-100",
			style: { overflowX: "hidden" },
			children: [
				/* @__PURE__ */ (0, B.jsx)("div", {
					className: `w-50 position-absolute scenario-gutter pt-4.5 pb-4 ${o ? "active" : ""} options-pane options-pane-1`,
					children: /* @__PURE__ */ (0, B.jsxs)("div", { children: [
						/* @__PURE__ */ (0, B.jsx)("h5", {
							className: "text-interact-accent",
							children: e.heading
						}),
						/* @__PURE__ */ (0, B.jsx)("div", {
							className: "scenario-body text-interact-content",
							dangerouslySetInnerHTML: { __html: e.description }
						}),
						/* @__PURE__ */ (0, B.jsxs)("div", {
							className: "scenario-instruction-title d-flex align-items-center mt-4.5 mb-2",
							children: [/* @__PURE__ */ (0, B.jsx)("div", {
								className: "arrow-bubble",
								children: /* @__PURE__ */ (0, B.jsx)(b, { src: N })
							}), /* @__PURE__ */ (0, B.jsx)("span", {
								className: "text-interact-headings font-size-medium font-weight-bold pl-2",
								children: e.instructionTitle
							})]
						}),
						/* @__PURE__ */ (0, B.jsx)("div", {
							className: "text-interact-content",
							dangerouslySetInnerHTML: { __html: e.instructionDescription }
						})
					] })
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: `d-flex flex-column w-50 position-absolute scenario-gutter pt-4.5 pb-4 ${o ? "active" : ""} options-pane options-pane-2`,
					children: [/* @__PURE__ */ (0, B.jsx)("div", {
						className: "flex-grow-1",
						children: /* @__PURE__ */ (0, B.jsxs)("div", {
							className: "d-flex",
							children: [o && /* @__PURE__ */ (0, B.jsx)("div", {
								className: "d-flex mr-3 align-items-center",
								children: /* @__PURE__ */ (0, B.jsx)(u, {
									className: "text-icon-action-sec-neutral",
									src: P,
									alt: "Return",
									onClick: () => a(null)
								})
							}), /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "flex-grow-1",
								children: [/* @__PURE__ */ (0, B.jsx)("h5", {
									className: "scenario-prompt text-interact-headings mb-4.5",
									children: e.prompt
								}), /* @__PURE__ */ (0, B.jsx)("div", {
									className: "d-flex flex-column",
									children: e.options.map((e, r) => /* @__PURE__ */ (0, B.jsx)(Y, {
										active: t === r,
										onClick: () => a(r),
										preSelected: n.has(r),
										children: e.value
									}))
								})]
							})]
						})
					}), /* @__PURE__ */ (0, B.jsx)("div", {
						className: "d-flex justify-content-end",
						children: /* @__PURE__ */ (0, B.jsx)(f, {
							variant: "primary",
							disabled: !r,
							onClick: i,
							children: "Continue"
						})
					})]
				}),
				/* @__PURE__ */ (0, B.jsx)("div", {
					className: `w-50 p-6 position-absolute d-flex flex-column align-items-start justify-content-center ${o ? "active" : ""} options-pane options-pane-3`,
					children: t === null ? null : /* @__PURE__ */ (0, B.jsx)(U, { option: e.options[t] })
				})
			]
		})
	});
}, ue = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o }) => /* @__PURE__ */ (0, B.jsxs)("div", {
	className: "position-relative w-100 h-100",
	style: { overflowX: "hidden" },
	children: [/* @__PURE__ */ (0, B.jsxs)("div", {
		className: `w-100 position-absolute py-4 scenario-gutter d-flex flex-column ${n === null ? "" : "active"} tablet-options-pane tablet-options-pane-1`,
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", { children: [
				/* @__PURE__ */ (0, B.jsx)("h5", {
					className: "text-interact-accent",
					children: t.heading
				}),
				/* @__PURE__ */ (0, B.jsx)("div", {
					className: "scenario-body text-interact-content",
					dangerouslySetInnerHTML: { __html: t.description }
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "scenario-instruction-title d-flex align-items-center mt-4.5 mb-2",
					children: [/* @__PURE__ */ (0, B.jsx)("div", {
						className: "arrow-bubble",
						children: /* @__PURE__ */ (0, B.jsx)(b, { src: N })
					}), /* @__PURE__ */ (0, B.jsx)("span", {
						className: "text-interact-headings font-size-medium font-weight-bold pl-2",
						children: t.instructionTitle
					})]
				})
			] }),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "scenario-body text-interact-content",
				dangerouslySetInnerHTML: { __html: t.instructionDescription }
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "flex-grow-1",
				children: [/* @__PURE__ */ (0, B.jsx)("h5", {
					className: "scenario-prompt text-interact-headings mt-4.5 mb-4.5",
					children: t.prompt
				}), /* @__PURE__ */ (0, B.jsx)("div", {
					className: "d-flex flex-column flex-grow-1",
					children: t.options.map((e, t) => /* @__PURE__ */ (0, B.jsx)(Y, {
						active: n === t,
						onClick: () => o(t),
						preSelected: r.has(t),
						children: e.value
					}))
				})]
			}),
			e != "SelectOne" && /* @__PURE__ */ (0, B.jsx)("div", {
				className: "d-flex justify-content-end",
				children: /* @__PURE__ */ (0, B.jsx)(f, {
					variant: "primary",
					disabled: !i,
					onClick: a,
					children: "Continue"
				})
			})
		]
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: `w-100 position-absolute d-flex flex-column justify-content-center p-3 m-3 bg-interact-raised ${n === null ? "" : "active"} tablet-options-pane tablet-options-pane-2`,
		children: n !== null && /* @__PURE__ */ (0, B.jsx)(H, {
			option: t.options[n],
			interactionType: e,
			isContinueEnabled: i,
			onContinue: a,
			onReturn: () => o(null)
		})
	})]
}), de = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o }) => {
	let [s, c] = (0, S.useState)("description");
	return s == "description" ? /* @__PURE__ */ (0, B.jsx)(fe, {
		scenario: t,
		onNext: () => c("options")
	}) : /* @__PURE__ */ (0, B.jsx)(pe, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: n,
		isContinueEnabled: i,
		onContinue: a,
		onSelectOption: o,
		preSelectedOptions: r,
		onBack: () => c("description")
	});
}, fe = ({ scenario: e, onNext: t }) => /* @__PURE__ */ (0, B.jsx)("div", {
	className: "mobile-options-pane",
	children: /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "mobile-options-pane-inner",
		children: [
			/* @__PURE__ */ (0, B.jsx)("h5", {
				className: "text-interact-accent",
				children: e.heading
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "scenario-body text-interact-content",
				dangerouslySetInnerHTML: { __html: e.description }
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "scenario-instruction-title d-flex align-items-center mt-4.5 mb-2",
				children: [/* @__PURE__ */ (0, B.jsx)("div", {
					className: "arrow-bubble",
					children: /* @__PURE__ */ (0, B.jsx)(b, { src: N })
				}), /* @__PURE__ */ (0, B.jsx)("span", {
					className: "text-interact-headings font-size-medium font-weight-bold pl-2",
					children: e.instructionTitle
				})]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "text-interact-content flex-grow-1",
				dangerouslySetInnerHTML: { __html: e.instructionDescription }
			}),
			/* @__PURE__ */ (0, B.jsx)(z, {
				position: "bottom",
				children: /* @__PURE__ */ (0, B.jsx)(f, {
					variant: "primary",
					className: "w-100 mb-4",
					onClick: t,
					children: "Continue"
				})
			})
		]
	})
}), pe = ({ interactionType: e, scenario: t, activeOptionIndex: n, preSelectedOptions: r, isContinueEnabled: i, onContinue: a, onSelectOption: o, onBack: s }) => /* @__PURE__ */ (0, B.jsx)("div", {
	className: "mobile-options-pane",
	children: /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "mobile-options-pane-inner",
		children: [
			/* @__PURE__ */ (0, B.jsx)(u, {
				className: "flex-shrink-0 text-icon-action-sec-neutral",
				src: P,
				alt: "Return",
				onClick: s
			}),
			/* @__PURE__ */ (0, B.jsx)("h5", {
				className: "scenario-prompt text-interact-headings mb-4.5",
				children: t.prompt
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "d-flex flex-column flex-grow-1",
				children: t.options.map((e, t) => /* @__PURE__ */ (0, B.jsx)(Y, {
					active: n === t,
					onClick: () => o(t),
					preSelected: r.has(t),
					children: e.value
				}))
			}),
			e != "SelectOne" && /* @__PURE__ */ (0, B.jsx)(z, {
				position: "bottom",
				children: /* @__PURE__ */ (0, B.jsx)(f, {
					variant: "primary",
					className: "w-100 mb-4",
					disabled: !i,
					onClick: a,
					children: "Continue"
				})
			}),
			n === null ? null : /* @__PURE__ */ (0, B.jsx)(H, {
				interactionType: e,
				isContinueEnabled: i,
				onContinue: a,
				option: t.options[n],
				onReturn: () => o(null)
			})
		]
	})
}), X = ({ interactionType: e, scenario: t, onContinue: n, onSelectOption: r }) => {
	let [i, a] = (0, S.useState)(null), [s, l] = (0, S.useState)(/* @__PURE__ */ new Set()), u = e == "Explore" && s.size == t.options.length || e == "SelectOne" && i !== null, d = c({ maxWidth: o.extraSmall.maxWidth }), f = c({ maxWidth: o.large.maxWidth });
	return d ? /* @__PURE__ */ (0, B.jsx)(de, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: i,
		preSelectedOptions: s,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? a(null) : (l(/* @__PURE__ */ new Set([...s, e])), a(e), r(e));
		}
	}) : f ? /* @__PURE__ */ (0, B.jsx)(ue, {
		interactionType: e,
		scenario: t,
		activeOptionIndex: i,
		preSelectedOptions: s,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? a(null) : (l(/* @__PURE__ */ new Set([...s, e])), a(e), r(e));
		}
	}) : /* @__PURE__ */ (0, B.jsx)(le, {
		scenario: t,
		activeOptionIndex: i,
		preSelectedOptions: s,
		isContinueEnabled: u,
		onContinue: n,
		onSelectOption: (e) => {
			e === null ? a(null) : (l(/* @__PURE__ */ new Set([...s, e])), a(e), r(e));
		}
	});
}, Z = ({ onCancel: e, title: t, children: n }) => /* @__PURE__ */ (0, B.jsx)(l, {
	allowPinchZoom: !0,
	scrollLock: !0,
	enabled: !0,
	onEscapeKey: e,
	onClickOutside: () => {},
	className: "pgn__modal-layer",
	children: /* @__PURE__ */ (0, B.jsxs)(s, { children: [/* @__PURE__ */ (0, B.jsx)(m, { onClick: e }), /* @__PURE__ */ (0, B.jsx)("div", {
		role: "dialog",
		"aria-label": t,
		className: "pgn__modal pgn__modal-md pgn__modal-default p-3",
		children: n
	})] })
}), me = ({ onCancel: e, onConfirm: t }) => {
	let n = c({ maxWidth: o.extraSmall.maxWidth });
	return /* @__PURE__ */ (0, B.jsx)(Z, {
		onCancel: e,
		title: "Leave interactive?",
		children: /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "m-3",
			children: [
				/* @__PURE__ */ (0, B.jsx)("h5", {
					className: "text-interact-headings",
					children: "Leave interactive?"
				}),
				/* @__PURE__ */ (0, B.jsx)("p", {
					className: "text-sec-content",
					children: "If you leave now, your progress in this interactive will be lost."
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, B.jsx)(f, {
						variant: "outline-primary",
						className: `${n ? "w-100 mb-3" : ""}`,
						onClick: t,
						block: n,
						children: "Leave"
					}), /* @__PURE__ */ (0, B.jsx)(f, {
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
}, he = ({ onCancel: e, onConfirm: t }) => {
	let n = c({ maxWidth: o.extraSmall.maxWidth });
	return /* @__PURE__ */ (0, B.jsx)(Z, {
		onCancel: e,
		title: "Restart interactive?",
		children: /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "m-3",
			children: [
				/* @__PURE__ */ (0, B.jsx)("h5", {
					className: "text-interact-headings",
					children: "Restart interactive?"
				}),
				/* @__PURE__ */ (0, B.jsx)("p", {
					className: "text-sec-content",
					children: "If you restart, your progress in this interactive will be lost."
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, B.jsx)(f, {
						variant: "outline-primary",
						className: `${n ? "w-100 mb-3" : ""}`,
						onClick: t,
						block: n,
						children: "Restart"
					}), /* @__PURE__ */ (0, B.jsx)(f, {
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
}, ge = ({ data: e, onExit: t }) => {
	let [n, r] = (0, S.useState)(0), [i, a] = (0, S.useState)(null), [o, s] = (0, S.useState)(/* @__PURE__ */ new Map());
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "fullscreen-activity",
		children: [
			/* @__PURE__ */ (0, B.jsx)(ce, {
				onClose: () => a("leave"),
				title: e.name,
				onReset: () => a("restart"),
				activeScenarioIndex: n,
				totalScenarios: e.scenarios.length
			}),
			n < e.scenarios.length ? /* @__PURE__ */ (0, B.jsx)(X, {
				scenario: e.scenarios[n],
				interactionType: e.interactionType,
				onContinue: () => {
					(0, S.startTransition)(() => {
						r(n + 1);
					});
				},
				onSelectOption: (e) => s(new Map(o).set(n, e))
			}, n) : e.outcome && /* @__PURE__ */ (0, B.jsx)(G, {
				outcome: e.outcome,
				interactionType: e.interactionType,
				scenarios: e.scenarios,
				selectedOptions: o,
				onRestart: () => a("restart"),
				onExit: () => a("leave"),
				imageURL: e.introduction.imageURL
			}),
			i == "leave" && /* @__PURE__ */ (0, B.jsx)(me, {
				onConfirm: t,
				onCancel: () => a(null)
			}),
			i == "restart" && /* @__PURE__ */ (0, B.jsx)(he, {
				onConfirm: () => {
					r(0), a(null);
				},
				onCancel: () => a(null)
			})
		]
	});
}, Q = "unfolding-scenario-modal", $ = (e) => `xblock-unfolding-scenario-block xblock-unfolding-scenario-wrapper ${g(e)}`, _e = (e) => new URLSearchParams(window.location.search).has(Q) ? /* @__PURE__ */ (0, B.jsx)(ve, { ...e }) : /* @__PURE__ */ (0, B.jsx)(ye, { ...e }), ve = ({ data: e }) => /* @__PURE__ */ (0, B.jsx)("div", {
	className: $(e.scenarioData.colorVariant),
	children: /* @__PURE__ */ (0, B.jsx)(ge, {
		data: e.scenarioData,
		onExit: () => {
			window.parent.postMessage({ type: "plugin.modal-close" }, "*");
		}
	})
}), ye = ({ data: e, usageId: t }) => ((0, S.useEffect)(() => {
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
}, []), /* @__PURE__ */ (0, B.jsx)("div", {
	className: `${$(e.scenarioData.colorVariant)} unfolding-scenario-container`,
	children: /* @__PURE__ */ (0, B.jsx)(V, {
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
})), be = ".xblock-unfolding-scenario-wrapper.us-palette-primary-navy,.us-editor .us-palette-primary-navy{--unfolding-scenario-color-bg-main:#002855;--unfolding-scenario-color-bg-emphasis:#001124;--unfolding-scenario-color-txt-content:#fff}.xblock-unfolding-scenario-wrapper.us-palette-primary-blue,.us-editor .us-palette-primary-blue{--unfolding-scenario-color-bg-main:#0070f0;--unfolding-scenario-color-bg-emphasis:#003e84;--unfolding-scenario-color-txt-content:#fff}.xblock-unfolding-scenario-wrapper.us-palette-primary-lake,.us-editor .us-palette-primary-lake{--unfolding-scenario-color-bg-main:#46b1ef;--unfolding-scenario-color-bg-emphasis:#1d4a64;--unfolding-scenario-color-txt-content:#002855}.xblock-unfolding-scenario-block{--pgn-size-border-radius-base:.375rem;--pgn-spacing-input-btn-padding-y:.5625rem;--pgn-spacing-input-btn-padding-x:1rem;--unfolding-scenario-button-min-width:auto;--unfolding-scenario-color-bg-main:#1b324a;--unfolding-scenario-color-bg-emphasis:#223e5d;--unfolding-scenario-color-interact-default:#ecf5f7;--unfolding-scenario-color-interact-emphasis:#d9ebef;--unfolding-scenario-color-interact-raised:#fff;--unfolding-scenario-color-interact-raised-emphasis:#327d8a;--unfolding-scenario-color-border-default:#4e657d;--unfolding-scenario-color-border-interact-default:#b2d8de;--unfolding-scenario-color-border-interact-emphasis:#327d8a;--unfolding-scenario-color-border-sec-action-focus:#0e1d2f;--unfolding-scenario-color-text-interactive:#2f808e;--unfolding-scenario-color-txt-content:#fff;--unfolding-scenario-color-txt-sec-content:#223e5d;--unfolding-scenario-color-txt-interact-content:#223e5d;--unfolding-scenario-color-txt-interact-content-inverse:#fff;--unfolding-scenario-color-txt-interact-headings:#327d8a;--unfolding-scenario-color-txt-interact-accent:#2a578d;--unfolding-scenario-color-txt-feedback-negative:#db493d;--unfolding-scenario-color-txt-feedback-positive:#149418;--unfolding-scenario-color-txt-feedback-warning:#ffd900;--unfolding-scenario-color-icon-default:#8cc4ce;--unfolding-scenario-color-icon-inverse:#fff;--unfolding-scenario-color-icon-action-default:#fff;--unfolding-scenario-color-icon-action-sec-neutral:#1c3a5e;--unfolding-scenario-color-icon-interact-default:#327d8a;--unfolding-scenario-color-icon-interact-negative:#db493d;--unfolding-scenario-color-icon-interact-positive:#149418;--unfolding-scenario-color-icon-interact-warning:#ffd900;--unfolding-scenario-option-box-shadow:0 .875rem 1.25rem #0e1d2f0f;--pgn-size-btn-border-radius-base:var(--pgn-size-border-radius-base);--pgn-spacing-btn-padding-y-base:var(--pgn-spacing-input-btn-padding-y);--pgn-spacing-btn-padding-x-base:var(--pgn-spacing-input-btn-padding-x);--unfolding-scenario-button-border-radius:var(--pgn-size-btn-border-radius-base);--unfolding-scenario-button-padding-y:var(--pgn-spacing-btn-padding-y-base);--unfolding-scenario-button-padding-x:var(--pgn-spacing-btn-padding-x-base)}.unfolding-scenario-container{box-sizing:border-box;max-width:var(--pgn-exemplar-xblock-container-max-width,1280px);padding:var(--pgn-exemplar-xblock-container-padding,32px);margin:0 auto}.xblock-unfolding-scenario-wrapper .scenario-gutter{padding-inline:clamp(var(--pgn-spacing-spacer-4-5), 2vw, var(--pgn-spacing-spacer-5))}.xblock-unfolding-scenario-wrapper .scenario-header-title{overflow-wrap:anywhere;min-width:0}.xblock-unfolding-scenario-wrapper .btn{min-width:var(--unfolding-scenario-button-min-width);padding:var(--unfolding-scenario-button-padding-y) var(--unfolding-scenario-button-padding-x);border-radius:var(--unfolding-scenario-button-border-radius);--pgn-size-btn-focus-border-radius-base:calc(var(--unfolding-scenario-button-border-radius) + var(--pgn-spacing-btn-focus-border-gap))}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name{color:var(--unfolding-scenario-color-text-interactive);background-color:var(--unfolding-scenario-color-interact-emphasis);border-radius:var(--pgn-spacing-spacer-base);border-bottom-left-radius:0;border-color:var(--unfolding-scenario-color-border-interact-default)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name h5{color:var(--unfolding-scenario-color-text-interactive)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name .border-right{border-color:var(--unfolding-scenario-color-border-interact-default)!important}.xblock-unfolding-scenario-wrapper .scenario-intro .scenario-name .pgn__icon{color:var(--unfolding-scenario-color-interact-raised-emphasis);zoom:2}.xblock-unfolding-scenario-wrapper .scenario-body>:last-child{margin-bottom:0}.xblock-unfolding-scenario-wrapper .scenario-option-btn{min-height:calc(var(--pgn-typography-line-height-base) * var(--pgn-typography-font-size-base) * 3 + var(--pgn-spacing-spacer-base) * 2);border-radius:var(--pgn-size-border-radius-sm);box-shadow:var(--unfolding-scenario-option-box-shadow);margin-bottom:var(--pgn-spacing-spacer-base);border:0;justify-content:flex-start;align-items:center;padding:0;display:flex;overflow:hidden}.xblock-unfolding-scenario-wrapper .scenario-option-btn.pre-selected{outline:2px solid var(--unfolding-scenario-color-border-interact-emphasis)}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow{flex:0 0 calc(var(--pgn-spacing-spacer-base,16px) * 3);background-image:linear-gradient(var(--unfolding-scenario-color-interact-raised-emphasis), var(--unfolding-scenario-color-interact-raised-emphasis));background-position:100%;background-repeat:no-repeat;background-size:10px 100%;justify-content:center;align-self:stretch;align-items:center;display:flex}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow .pgn__icon{visibility:hidden;color:var(--unfolding-scenario-color-icon-inverse)}.xblock-unfolding-scenario-wrapper .scenario-option-btn:hover .hover-arrow,.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible .hover-arrow,.xblock-unfolding-scenario-wrapper .scenario-option-btn.active .hover-arrow{background-size:100% 100%}.xblock-unfolding-scenario-wrapper .scenario-option-btn:hover .hover-arrow .pgn__icon,.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible .hover-arrow .pgn__icon,.xblock-unfolding-scenario-wrapper .scenario-option-btn.active .hover-arrow .pgn__icon{visibility:visible}.xblock-unfolding-scenario-wrapper .scenario-option-btn:focus-visible{outline:2px solid var(--unfolding-scenario-color-border-sec-action-focus);outline-offset:2px}@media (hover:none){.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow{background-size:100% 100%}.xblock-unfolding-scenario-wrapper .scenario-option-btn .hover-arrow .pgn__icon{visibility:visible}}.xblock-unfolding-scenario-wrapper .arrow-bubble{background-color:var(--unfolding-scenario-color-interact-emphasis);color:var(--unfolding-scenario-color-icon-interact-default);border:1px solid var(--unfolding-scenario-color-border-interact-default);border-radius:var(--pgn-spacing-spacer-base);padding:calc(var(--pgn-spacing-spacer-base) * .5);border-bottom-left-radius:0;display:inline-block}.xblock-unfolding-scenario-wrapper .options-pane{min-height:100%;transition:left .5s}@media (prefers-reduced-motion:reduce){.xblock-unfolding-scenario-wrapper .options-pane{transition:unset}}.xblock-unfolding-scenario-wrapper .options-pane-1{left:0%}.xblock-unfolding-scenario-wrapper .options-pane-2{left:50%}.xblock-unfolding-scenario-wrapper .options-pane-3{left:100%}.xblock-unfolding-scenario-wrapper .active.options-pane-1{left:-50%}.xblock-unfolding-scenario-wrapper .active.options-pane-2{left:0%}.xblock-unfolding-scenario-wrapper .active.options-pane-3{left:50%}.xblock-unfolding-scenario-wrapper .tablet-options-pane{min-height:100%;transition:left .5s}@media (prefers-reduced-motion:reduce){.xblock-unfolding-scenario-wrapper .tablet-options-pane{transition:unset}}.xblock-unfolding-scenario-wrapper .tablet-options-pane-1{left:0%}.xblock-unfolding-scenario-wrapper .tablet-options-pane-2{border-left:var(--pgn-spacing-spacer-3) solid var(--unfolding-scenario-color-interact-default);left:100%}.xblock-unfolding-scenario-wrapper .active.tablet-options-pane-1{left:-100%}.xblock-unfolding-scenario-wrapper .active.tablet-options-pane-2{left:0%}.xblock-unfolding-scenario-wrapper .mobile-options-pane{background-color:var(--unfolding-scenario-color-interact-default-inner);width:100%;height:100%;overflow:scroll}.xblock-unfolding-scenario-wrapper .mobile-options-pane .mobile-options-pane-inner{padding:calc(var(--pgn-spacing-spacer-base) * 1.5);flex-direction:column;min-height:100%;padding-bottom:0;display:flex}.xblock-unfolding-scenario-wrapper .option-feedback-wrapper{z-index:var(--pgn-elevation-zindex-fixed);border-left:var(--pgn-spacing-spacer-4) solid var(--unfolding-scenario-color-interact-default);background-color:var(--unfolding-scenario-color-interact-raised);width:100%;height:100%;position:fixed;inset:0;overflow:scroll}.xblock-unfolding-scenario-wrapper .option-feedback-wrapper .option-feedback-wrapper-inner{width:100%;min-height:100%;padding:calc(var(--pgn-spacing-spacer-base) * 1.5);flex-direction:column;justify-content:center;padding-bottom:0;display:flex;position:relative}.xblock-unfolding-scenario-wrapper .outcome-option-row+.outcome-option-row{margin-top:var(--pgn-spacing-spacer-4);padding-top:var(--pgn-spacing-spacer-4);border-top:1px solid var(--unfolding-scenario-color-border-interact-default)}.xblock-unfolding-scenario-wrapper .outcome-actions{justify-content:flex-end;gap:var(--pgn-spacing-spacer-3);width:100%;padding:var(--pgn-spacing-spacer-5) var(--pgn-spacing-spacer-4) var(--pgn-spacing-spacer-4);background-image:linear-gradient(to bottom, transparent, var(--unfolding-scenario-color-interact-default) var(--pgn-spacing-spacer-6));flex-wrap:wrap;margin-top:auto;display:flex;position:sticky;bottom:0}.xblock-unfolding-scenario-wrapper .scenario-stepper-desktop{border-bottom-right-radius:var(--pgn-size-border-radius-lg);border-bottom-left-radius:var(--pgn-size-border-radius-lg);padding-left:calc(var(--pgn-spacing-spacer-base) * .5);display:inline-flex}.xblock-unfolding-scenario-wrapper .scenario-stepper-tablet{border-radius:var(--pgn-size-border-radius-lg);width:100%;display:flex}.xblock-unfolding-scenario-wrapper .scenario-stepper{background-color:var(--unfolding-scenario-color-bg-main);padding:var(--pgn-spacing-spacer-base);justify-content:center;align-items:center}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator{padding:calc(var(--pgn-spacing-spacer-base) * .25);height:var(--pgn-spacing-spacer-4-5);width:var(--pgn-spacing-spacer-4-5);font-size:calc(var(--pgn-typography-font-size-base) * 1.125);color:var(--unfolding-scenario-color-txt-content);background-color:var(--unfolding-scenario-color-bg-emphasis);border-radius:100%;justify-content:center;align-items:center;display:flex}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator.active{background-color:var(--unfolding-scenario-color-icon-default);color:var(--unfolding-scenario-color-txt-interact-content)}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator-separator{background-color:var(--unfolding-scenario-color-border-default);width:17px;height:1px}.xblock-unfolding-scenario-wrapper .scenario-stepper .step-indicator-completed{font-size:calc(var(--pgn-typography-font-size-base) * 1.125);font-weight:var(--pgn-typography-headings-font-weight);margin-left:calc(var(--pgn-spacing-spacer-base) * 1.5);color:var(--unfolding-scenario-color-txt-content)!important}.xblock-unfolding-scenario-wrapper .fullscreen-activity{background-color:var(--unfolding-scenario-color-interact-default);flex-direction:column;display:flex;position:fixed;inset:0}.xblock-unfolding-scenario-wrapper .text-feedback-negative{color:var(--unfolding-scenario-color-txt-feedback-negative)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-negative{color:var(--unfolding-scenario-color-icon-interact-negative)!important}.xblock-unfolding-scenario-wrapper .text-feedback-positive{color:var(--unfolding-scenario-color-txt-feedback-positive)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-positive{color:var(--unfolding-scenario-color-icon-interact-positive)!important}.xblock-unfolding-scenario-wrapper .text-feedback-warning{color:var(--unfolding-scenario-color-txt-feedback-warning)!important}.xblock-unfolding-scenario-wrapper .text-icon-interact-warning{color:var(--unfolding-scenario-color-icon-interact-warning)!important}.xblock-unfolding-scenario-wrapper .text-interact-headings{color:var(--unfolding-scenario-color-txt-interact-headings)!important}.xblock-unfolding-scenario-wrapper .text-interact-accent{color:var(--unfolding-scenario-color-txt-interact-accent)!important}.xblock-unfolding-scenario-wrapper .text-interact-content{color:var(--unfolding-scenario-color-txt-interact-content)!important}.xblock-unfolding-scenario-wrapper .text-interact-content-inverse{color:var(--unfolding-scenario-color-txt-interact-content-inverse)!important}.xblock-unfolding-scenario-wrapper .text-content{color:var(--unfolding-scenario-color-txt-content)!important}.xblock-unfolding-scenario-wrapper .text-sec-content{color:var(--unfolding-scenario-color-txt-sec-content)!important}.xblock-unfolding-scenario-wrapper .text-icon-action-default{color:var(--unfolding-scenario-color-icon-action-default)!important}.xblock-unfolding-scenario-wrapper .text-icon-action-sec-neutral{color:var(--unfolding-scenario-color-icon-action-sec-neutral)!important}.xblock-unfolding-scenario-wrapper .bg-interact-raised-emphasis{background-color:var(--unfolding-scenario-color-interact-raised-emphasis)!important}.xblock-unfolding-scenario-wrapper .bg-interact-raised{background-color:var(--unfolding-scenario-color-interact-raised)!important}.xblock-unfolding-scenario-wrapper .bg-emphasis{background-color:var(--unfolding-scenario-color-bg-emphasis)!important}.xblock-unfolding-scenario-wrapper .bg-icon-default{background-color:var(--unfolding-scenario-color-icon-default)!important}.xblock-unfolding-scenario-wrapper .bg-interact-default{background-color:var(--unfolding-scenario-color-interact-default)!important}.xblock-unfolding-scenario-wrapper .bg-main{background-color:var(--unfolding-scenario-color-bg-main)!important}", xe = (e, t, n) => {
	let r = ee(t), i = r.getAttribute("data-usage-id") ?? "";
	ne({
		runtime: e,
		element: r,
		config: n.config,
		styles: be
	})(/* @__PURE__ */ (0, B.jsx)(_e, {
		usageId: i,
		data: n.data
	}));
};
export { xe as renderBlock };
