import "./rolldown-runtime-CYdcPHCu.js";
import { C as e, _ as t, a as n, c as r, g as i, n as a, o, s } from "./dist-gmNWkE4Y.js";
e();
var c = (e, t) => t ? t.match(/^#([0-9]|[a-f]){6}$/i) ? { color: t } : (console.error(`Bogus color found for ${e}: ${t}`), {}) : {}, l = (e) => ({
	top_header: c("top_header", e.top_header_color),
	description: c("description", e.description_color),
	main_header: c("main_header", e.main_header_color),
	subheader: c("subheader", e.subheader_color)
}), u = r(), d = (e) => {
	let n = l(e);
	return /* @__PURE__ */ (0, u.jsxs)("div", {
		className: "xblock-cover-block course-cover",
		"data-testid": "course-cover",
		children: [/* @__PURE__ */ (0, u.jsx)("div", {
			className: "course-cover-image-container",
			children: /* @__PURE__ */ (0, u.jsx)("img", {
				className: "course-cover-image",
				src: e.media_url,
				alt: e.media_alt_text
			})
		}), /* @__PURE__ */ (0, u.jsx)(i, {
			className: "course-cover-content-row",
			children: /* @__PURE__ */ (0, u.jsx)(t, {
				xs: 12,
				md: 10,
				lg: 6,
				xl: 5,
				className: "course-cover-content-column",
				children: /* @__PURE__ */ (0, u.jsx)("div", {
					className: "course-cover-text-container",
					children: /* @__PURE__ */ (0, u.jsxs)("div", {
						className: "course-cover-text-content",
						children: [
							/* @__PURE__ */ (0, u.jsx)("h2", {
								className: "course-cover-top-header",
								style: n.top_header,
								children: e.top_header
							}),
							/* @__PURE__ */ (0, u.jsx)("h2", {
								className: "course-cover-main-header",
								style: n.main_header,
								children: e.main_header
							}),
							/* @__PURE__ */ (0, u.jsx)("h5", {
								className: "course-cover-subheader",
								style: n.subheader,
								children: e.subheader
							}),
							/* @__PURE__ */ (0, u.jsx)("p", {
								className: "course-cover-description",
								style: n.description,
								children: e.description
							})
						]
					})
				})
			})
		})]
	});
}, f = (e) => {
	let r = e.image_position === n.left ? "section-cover--image-left" : "section-cover--image-right";
	return /* @__PURE__ */ (0, u.jsx)("div", {
		className: `xblock-cover-block section-cover ${r}`,
		"data-testid": "section-cover",
		children: /* @__PURE__ */ (0, u.jsxs)(i, {
			className: "section-cover-layout",
			children: [/* @__PURE__ */ (0, u.jsx)(t, {
				xs: 12,
				lg: 5,
				className: "section-cover-image-column",
				children: /* @__PURE__ */ (0, u.jsx)("img", {
					className: "section-block-image",
					src: e.media_url,
					alt: e.media_alt_text
				})
			}), /* @__PURE__ */ (0, u.jsx)(t, {
				xs: 12,
				lg: 5,
				className: "section-cover-text-column",
				children: /* @__PURE__ */ (0, u.jsxs)("div", {
					className: "section-cover-text-content",
					children: [
						/* @__PURE__ */ (0, u.jsx)("div", {
							className: "section-cover-top-header",
							children: e.top_header
						}),
						/* @__PURE__ */ (0, u.jsx)("h2", {
							className: "section-cover-main-header",
							children: e.main_header
						}),
						/* @__PURE__ */ (0, u.jsx)("h5", {
							className: "section-cover-subheader",
							children: e.subheader
						}),
						/* @__PURE__ */ (0, u.jsx)("p", {
							className: "section-cover-description",
							children: e.description
						})
					]
				})
			})]
		})
	});
}, p = (e) => {
	let n = l(e), r = e.text_alignment === o.center ? void 0 : e.text_alignment, a = (e) => !r || !!e?.trim();
	return /* @__PURE__ */ (0, u.jsxs)("div", {
		className: "xblock-cover-block separator-cover",
		"data-testid": "separator",
		"data-alignment": r,
		children: [/* @__PURE__ */ (0, u.jsx)("div", {
			className: "separator-cover-image-container",
			children: /* @__PURE__ */ (0, u.jsx)("img", {
				className: "separator-cover-image",
				src: e.media_url,
				alt: e.media_alt_text
			})
		}), /* @__PURE__ */ (0, u.jsx)(i, {
			className: "separator-cover-content-row",
			noGutters: !!r,
			children: /* @__PURE__ */ (0, u.jsx)(t, {
				xs: 12,
				md: 10,
				lg: 8,
				xl: 6,
				className: "separator-cover-content-column",
				children: /* @__PURE__ */ (0, u.jsxs)("div", {
					className: "separator-cover-text-content",
					children: [
						a(e.top_header) && /* @__PURE__ */ (0, u.jsx)("div", {
							className: "separator-cover-top-header",
							style: n.top_header,
							children: e.top_header
						}),
						a(e.main_header) && /* @__PURE__ */ (0, u.jsx)("h1", {
							className: "separator-cover-main-header",
							style: n.main_header,
							children: e.main_header
						}),
						a(e.subheader) && /* @__PURE__ */ (0, u.jsx)("h4", {
							className: "separator-cover-subheader",
							style: n.subheader,
							children: e.subheader
						}),
						a(e.description) && /* @__PURE__ */ (0, u.jsx)("p", {
							className: "separator-cover-description",
							style: n.description,
							children: e.description
						})
					]
				})
			})
		})]
	});
}, m = {
	[s.course]: d,
	[s.section]: f,
	[s.separator]: p
}, h = (e) => {
	let t = m[e.variant];
	return /* @__PURE__ */ (0, u.jsx)(t, { ...e });
}, g = ".xblock-cover-block{--pgn-size-border-radius-base:.375rem;--pgn-typography-font-size-base:1.125rem;--pgn-typography-font-size-h3-base:1.375rem;--pgn-typography-font-size-h4-base:1.125rem;--pgn-typography-font-size-h5-base:.875rem;--pgn-typography-font-size-h6-base:.75rem;--pgn-typography-font-size-display-1:3.75rem;--pgn-typography-font-size-display-mobile-1:3.25rem;--pgn-typography-font-weight-semi-bold:500;--pgn-typography-font-weight-bold:700;--pgn-typography-line-height-base:1.5556;--pgn-typography-line-height-lg:1.5;--pgn-typography-line-height-sm:1.5;--pgn-color-gray-700:#454545;--cover-section-height:460px;--cover-section-gap:32px;--cover-hero-height:550px;--cover-height-md:680px;--cover-height-lg:800px;--cover-heading-gap:16px;--cover-subheader-gap:24px;--cover-container-max-width:1280px;--cover-container-padding:32px;--cover-content-max-width:640px;--cover-grid-gap:32px;--pgn-size-card-border-radius-base:var(--pgn-size-border-radius-base);--pgn-typography-font-size-lg:calc(var(--pgn-typography-font-size-base) * 1.25);--pgn-color-secondary-base:var(--pgn-color-gray-700);--pgn-color-action-default-gray-700:var(--pgn-color-gray-700);--cover-heading-font-weight:var(--pgn-typography-font-weight-bold);--cover-heading-line-height:var(--pgn-typography-line-height-base);--cover-top-header-font-size:var(--pgn-typography-font-size-h4-base);--cover-course-top-header-font-size:var(--pgn-typography-font-size-h3-base);--cover-subheader-font-size:var(--pgn-typography-font-size-h5-base);--cover-description-font-size:var(--pgn-typography-font-size-base);--cover-description-line-height:var(--pgn-typography-line-height-sm);--cover-separator-top-header-font-size:var(--pgn-typography-font-size-h6-base);--cover-separator-top-header-font-weight:var(--pgn-typography-font-weight-semi-bold);--cover-separator-main-header-font-size:var(--pgn-typography-font-size-display-mobile-1);--cover-separator-subheader-font-size:var(--pgn-typography-font-size-h5-base);--cover-separator-description-font-size:var(--pgn-typography-font-size-base);--cover-separator-description-line-height:var(--pgn-typography-line-height-lg);--pgn-size-card-image-border-radius:var(--pgn-size-card-border-radius-base);--pgn-color-action-default-secondary-base:var(--pgn-color-secondary-base);--cover-accent-color:var(--pgn-color-secondary-base);--cover-image-border-radius:var(--pgn-size-card-image-border-radius)}.section-block-image,.separator-cover-image,.course-cover-image{object-fit:cover;width:100%;height:100%}.section-cover{--cover-height:var(--cover-section-height)}.separator-cover,.course-cover{--cover-height:var(--cover-hero-height)}.section-cover,.separator-cover,.course-cover{position:relative}.section-cover{max-width:var(--cover-container-max-width);padding:var(--cover-container-padding);margin:0 auto}.section-cover-layout{justify-content:center;align-items:center}.section-cover-image-column,.section-cover-text-column{padding-block:var(--cover-section-gap);justify-content:center;display:flex}.section-cover-text-column{align-items:center}.section-cover-text-content{width:100%;max-width:var(--cover-content-max-width)}@media (width>=992px){.section-cover--image-left .section-cover-image-column{order:1}.section-cover--image-left .section-cover-text-column{padding-left:var(--cover-grid-gap);order:2}.section-cover--image-right .section-cover-image-column{order:2}.section-cover--image-right .section-cover-text-column{padding-right:var(--cover-grid-gap);order:1}}.section-block-image{height:var(--cover-height);border-radius:var(--cover-image-border-radius,var(--pgn-size-card-image-border-radius,24px));max-height:80lvh;display:block}.separator-cover-image-container,.course-cover-image-container{z-index:0;position:absolute;inset:0;overflow:clip}.separator-cover,.course-cover{height:var(--cover-height);overflow:hidden}.course-cover-content-row,.separator-cover-content-row{z-index:1;height:100%;margin-inline:0;position:relative}.course-cover-content-column,.separator-cover-content-column{align-items:center;display:flex}.course-cover-content-column{padding-inline:var(--cover-container-padding)}.course-cover-text-container,.course-cover-text-content,.separator-cover-text-content{width:100%}.course-cover-text-content,.separator-cover-text-content{max-width:var(--cover-content-max-width)}@media (width>=992px){.course-cover-content-column{margin-left:var(--cover-grid-gap);padding-inline:var(--cover-section-gap);order:2}.course-cover-text-container{padding-left:var(--cover-section-gap)}.course-cover-text-content{margin-left:var(--cover-section-gap)}}.separator-cover-content-row{justify-content:center}.separator-cover-content-column{text-align:center;padding-inline:var(--cover-container-padding);justify-content:center}.separator-cover-text-content{margin-inline:auto}@media (width>=768px){.section-cover,.separator-cover,.course-cover{--cover-height:var(--cover-height-md)}}@media (width>=992px){.section-cover,.separator-cover,.course-cover{--cover-height:var(--cover-height-lg)}}.section-cover-top-header,.course-cover-top-header,.section-cover-subheader,.course-cover-subheader,.section-cover-main-header,.course-cover-main-header,.separator-cover-main-header,.separator-cover-description{font-weight:var(--cover-heading-font-weight)}.section-cover-top-header,.course-cover-top-header,.section-cover-subheader,.course-cover-subheader,.separator-cover-top-header{line-height:var(--cover-heading-line-height)}.section-cover-top-header,.course-cover-top-header,.section-cover-main-header,.course-cover-main-header,.section-cover-subheader,.course-cover-subheader,.section-cover-description,.course-cover-description,.separator-cover-top-header,.separator-cover-main-header,.separator-cover-subheader,.separator-cover-description{margin-top:0}.section-cover-top-header,.course-cover-top-header,.section-cover-main-header,.course-cover-main-header,.course-cover-subheader{margin-bottom:var(--cover-heading-gap)}.section-cover-subheader,.separator-cover-subheader{margin-bottom:var(--cover-subheader-gap)}.section-cover-description,.course-cover-description,.separator-cover-main-header,.separator-cover-description{margin-bottom:0}.section-cover-top-header{font-size:var(--cover-top-header-font-size);color:var(--cover-accent-color,var(--pgn-wgu-color-text-main-lake,var(--pgn-color-secondary-base)))}.course-cover-top-header{font-size:var(--cover-course-top-header-font-size,var(--pgn-typography-font-size-h3-base,1.875rem))}.course-cover-subheader{font-size:var(--cover-subheader-font-size,var(--pgn-typography-font-size-h5-base,1.25rem));letter-spacing:0}.section-cover-description,.course-cover-description{font-size:var(--cover-description-font-size,var(--pgn-typography-font-size-base,1rem));line-height:var(--cover-description-line-height,var(--pgn-typography-line-height-sm,1.25));letter-spacing:0}.separator-cover-top-header{font-size:var(--cover-separator-top-header-font-size,var(--pgn-typography-font-size-h6-base,1rem));font-weight:var(--cover-separator-top-header-font-weight,var(--pgn-typography-font-weight-semi-bold,600));margin-bottom:var(--cover-heading-gap)}.separator-cover-main-header{font-size:var(--cover-separator-main-header-font-size,var(--pgn-typography-font-size-display-mobile-1,3rem));text-align:inherit}.separator-cover-subheader{font-size:var(--cover-separator-subheader-font-size,var(--pgn-typography-font-size-h5-base,1.25rem));text-align:inherit;margin-top:var(--cover-subheader-gap)}.separator-cover-description{width:100%;max-width:var(--cover-content-max-width);font-size:var(--cover-separator-description-font-size,var(--pgn-typography-font-size-base,1rem));line-height:var(--cover-separator-description-line-height,var(--pgn-typography-line-height-lg,1.75));margin-inline:auto}@media (width>=768px){.separator-cover-top-header{font-size:var(--cover-separator-top-header-font-size-md,var(--pgn-typography-font-size-h5-base,1.25rem))}.separator-cover-main-header{font-size:var(--cover-separator-main-header-font-size-md,var(--pgn-typography-font-size-display-1,5rem))}.separator-cover-subheader{font-size:var(--cover-separator-subheader-font-size-md,var(--pgn-typography-font-size-h4-base,1.5rem))}.separator-cover-description{font-size:var(--cover-separator-description-font-size-md,var(--pgn-typography-font-size-lg,1.25rem))}}.separator-cover[data-alignment]{overflow-wrap:anywhere;height:auto}.separator-cover[data-alignment] .separator-cover-content-row{min-height:var(--cover-height);height:auto;padding:var(--cover-container-padding)}.separator-cover[data-alignment] .separator-cover-main-header+.separator-cover-description{margin-top:var(--cover-subheader-gap)}.separator-cover[data-alignment] .separator-cover-text-content>:last-child{margin-bottom:0}.separator-cover[data-alignment][data-alignment=top] .separator-cover-content-column{align-items:flex-start}.separator-cover[data-alignment][data-alignment=bottom] .separator-cover-content-column{align-items:flex-end}.separator-cover[data-alignment][data-alignment=left] .separator-cover-content-row{justify-content:flex-start}.separator-cover[data-alignment][data-alignment=right] .separator-cover-content-row{justify-content:flex-end}.separator-cover[data-alignment][data-alignment=left] .separator-cover-text-content{text-align:left;margin-left:0}.separator-cover[data-alignment][data-alignment=right] .separator-cover-text-content{text-align:right;margin-right:0}", _ = (e, t, n) => {
	a({
		runtime: t,
		element: e,
		config: n.config,
		styles: g
	})(/* @__PURE__ */ (0, u.jsx)(h, { ...n.data }));
};
export { _ as renderBlock };
