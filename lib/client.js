window.__ModuleLoader__.load({
	id: "dsh-token-usage-dsh220",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		// src/client/locales.ts
		/**
		* `tokenUsage` namespace dictionaries. The zh dictionary is the key-set
		* source of truth; `en` is checked complete against it at compile time.
		* @module dsh-token-usage/client/locales
		*/
		/** The dictionary namespace owned by this plugin. */
		const NS = "tokenUsage";
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"bar.context": "上下文",
			"bar.input": "输入",
			"bar.output": "输出",
			"bar.cacheHit": "命中率 {percent}%",
			"bar.throughput": "{tps} tok/s",
			"bar.ttft": "TTFT {duration}",
			"panel.title": "Token 用量明细",
			"panel.context": "上下文占用",
			"panel.contextUsed": "{used} / {window}",
			"panel.inputSplit": "输入构成",
			"panel.composition": "上下文构成",
			"panel.cacheRead": "缓存读取",
			"panel.cacheWrite": "缓存写入",
			"panel.uncached": "未命中输入",
			"panel.system": "系统提示",
			"panel.tools": "工具",
			"panel.messages": "对话",
			"panel.inputTotal": "输入总计",
			"panel.output": "输出",
			"panel.cacheHit": "缓存命中",
			"panel.throughput": "吞吐",
			"panel.ttft": "首字延迟",
			"panel.speed": "速度",
			"panel.session": "会话",
			"panel.turns": "{turns} 轮",
			"panel.steps": "{steps} 步",
			"panel.llmTime": "模型耗时 {duration}",
			"panel.toolTime": "工具耗时 {duration}",
			"aria.toggle": "展开或收起 Token 用量明细",
			"settings.title": "统计条外观",
			"settings.opacity": "背景不透明度",
			"settings.blur": "背景模糊度",
			"settings.reset": "恢复默认",
			"settings.hint": "右键统计条也能直接调（默认 {value}% 不透明）"
		};
		/** English dictionary, checked complete against the zh key set. */
		const en = {
			"bar.context": "context",
			"bar.input": "input",
			"bar.output": "output",
			"bar.cacheHit": "hit rate {percent}%",
			"bar.throughput": "{tps} tok/s",
			"bar.ttft": "TTFT {duration}",
			"panel.title": "Token usage",
			"panel.context": "Context",
			"panel.contextUsed": "{used} / {window}",
			"panel.inputSplit": "Input split",
			"panel.composition": "Context composition",
			"panel.cacheRead": "Cache read",
			"panel.cacheWrite": "Cache write",
			"panel.uncached": "Uncached input",
			"panel.system": "System",
			"panel.tools": "Tools",
			"panel.messages": "Messages",
			"panel.inputTotal": "Input total",
			"panel.output": "Output",
			"panel.cacheHit": "Cache hit",
			"panel.throughput": "Throughput",
			"panel.ttft": "First token",
			"panel.speed": "Speed",
			"panel.session": "Session",
			"panel.turns": "{turns} turns",
			"panel.steps": "{steps} steps",
			"panel.llmTime": "Model {duration}",
			"panel.toolTime": "Tools {duration}",
			"aria.toggle": "Toggle token usage details",
			"settings.title": "Statistics bar surface",
			"settings.opacity": "Background opacity",
			"settings.blur": "Background blur",
			"settings.reset": "Reset",
			"settings.hint": "Right-click the bar to tune it (default {value}% opacity)"
		};
		// src/client/surface-prefs.ts
		/** Defaults: a readable frosted surface. */
		const SURFACE_DEFAULTS = {
			opacity: .72,
			blur: 12
		};
		/** localStorage key owned by this plugin. */
		const STORAGE_KEY = "dsh-token-usage:surface";
		/** Latest published value (lazily read from storage). */
		let current$1;
		/** Listeners notified after every change. */
		const listeners$1 = /* @__PURE__ */ new Set();
		/** Coerce a parsed object into valid preferences. */
		function normalize(parsed) {
			return {
				opacity: typeof parsed.opacity === "number" && Number.isFinite(parsed.opacity) ? parsed.opacity : SURFACE_DEFAULTS.opacity,
				blur: typeof parsed.blur === "number" && Number.isFinite(parsed.blur) ? parsed.blur : SURFACE_DEFAULTS.blur
			};
		}
		/** Read the persisted preferences, falling back to the defaults. */
		function read() {
			try {
				const raw = localStorage.getItem(STORAGE_KEY);
				if (raw === null) return SURFACE_DEFAULTS;
				return normalize(JSON.parse(raw));
			} catch {
				return SURFACE_DEFAULTS;
			}
		}
		/** Publish preferences as CSS custom properties on the document root. */
		function applySurfacePrefs(prefs) {
			if (typeof document === "undefined") return;
			const root = document.documentElement;
			root.style.setProperty("--dsh-token-usage-opacity", String(prefs.opacity));
			root.style.setProperty("--dsh-token-usage-blur", `${prefs.blur}px`);
		}
		/** Current preferences (loads from storage on first use). */
		function getSurfacePrefs() {
			if (current$1 === void 0) {
				current$1 = read();
				applySurfacePrefs(current$1);
			}
			return current$1;
		}
		/** Merge a patch, persist, publish, and notify listeners. */
		function setSurfacePrefs(patch) {
			const next = normalize({
				...getSurfacePrefs(),
				...patch
			});
			current$1 = next;
			applySurfacePrefs(next);
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
			} catch {}
			for (const listener of listeners$1) listener(next);
			return next;
		}
		/** Restore the defaults. */
		function resetSurfacePrefs() {
			return setSurfacePrefs(SURFACE_DEFAULTS);
		}
		/** Subscribe to preference changes; returns the unsubscribe function. */
		function subscribeSurfacePrefs(listener) {
			listeners$1.add(listener);
			return () => {
				listeners$1.delete(listener);
			};
		}
		// src/client/SurfaceSettings.tsx
		/**
		* Settings row for the token-usage surface: opacity and blur of the chip bar
		* and its details panel. It shares the `surface-prefs` store with the bar's
		* right-click tuning popover, so both stay in sync and persist in `localStorage`.
		* @module dsh-token-usage/client/SurfaceSettings
		*/
		/** Shared label + control row layout. */
		const rowStyle = {
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			gap: "12px",
			fontSize: "13px",
			color: "var(--dsw-alias-label-secondary)"
		};
		/**
		* Render the surface controls.
		* @param props - framework props; only the locale seat is used.
		* @returns the settings row content.
		*/
		function SurfaceSettings({ t }) {
			const [prefs, setPrefs] = (0, react.useState)(getSurfacePrefs);
			(0, react.useEffect)(() => subscribeSurfacePrefs(setPrefs), []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "grid",
					gap: "8px",
					padding: "2px 0"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: rowStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: { color: "var(--dsw-alias-label-primary)" },
							children: t("settings.title")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								resetSurfacePrefs();
							},
							style: {
								border: "1px solid var(--dsw-alias-border-l1)",
								borderRadius: "6px",
								background: "none",
								color: "var(--dsw-alias-label-tertiary)",
								fontSize: "12px",
								padding: "1px 8px",
								cursor: "pointer"
							},
							children: t("settings.reset")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						style: rowStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("settings.opacity") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: "8px"
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "range",
								min: 5,
								max: 100,
								step: 5,
								value: Math.round(prefs.opacity * 100),
								onChange: (event) => {
									setSurfacePrefs({ opacity: Number(event.target.value) / 100 });
								},
								style: { width: "150px" }
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								style: {
									minWidth: "36px",
									textAlign: "right",
									fontVariantNumeric: "tabular-nums"
								},
								children: [Math.round(prefs.opacity * 100), "%"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						style: rowStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("settings.blur") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: "8px"
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 30,
								step: 1,
								value: prefs.blur,
								onChange: (event) => {
									setSurfacePrefs({ blur: Number(event.target.value) });
								},
								style: { width: "150px" }
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								style: {
									minWidth: "36px",
									textAlign: "right",
									fontVariantNumeric: "tabular-nums"
								},
								children: [prefs.blur, "px"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							fontSize: "11px",
							color: "var(--dsw-alias-label-tertiary)"
						},
						children: t("settings.hint", { value: Math.round(SURFACE_DEFAULTS.opacity * 100) })
					})
				]
			});
		}
		// src/client/derive.ts
		/** Zero totals, used until the host publishes the first `sessionStats` value. */
		const EMPTY_STATS = {
			turns: 0,
			steps: 0,
			llmMs: 0,
			toolMs: 0,
			ttftMs: 0,
			ttftSteps: 0,
			decodeMs: 0,
			decodeTokens: 0
		};
		/** Compact token count: 517 / 12.2K / 517K / 1.2M (one decimal under three digits). */
		function formatTokens(n) {
			const scaled = (v) => v >= 100 ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
			if (n < 1e3) return String(n);
			if (n < 1e6) return `${scaled(n / 1e3)}K`;
			return `${scaled(n / 1e6)}M`;
		}
		/** Compact duration: 45.2s under a minute, 2m42s from there on. */
		function formatDuration(ms) {
			const s = ms / 1e3;
			if (s < 60) return `${Math.round(s * 10) / 10}s`;
			const whole = Math.round(s);
			return `${Math.floor(whole / 60)}m${whole % 60}s`;
		}
		/** Compact decode throughput: one decimal under 10, integer from there on. */
		function formatTokensPerSecond(tps) {
			const clamped = Math.max(0, tps);
			return clamped >= 10 ? String(Math.round(clamped)) : String(Math.round(clamped * 10) / 10);
		}
		/** Sum the three disjoint prompt-side billing buckets. */
		function billedInputTokens(usage) {
			return usage.uncachedInputTokens + usage.cacheReadTokens + usage.cacheWriteTokens;
		}
		/** Cache-hit share of prompt-side input over the whole durable log. */
		function cacheHitPercent(usage) {
			const denominator = billedInputTokens(usage);
			return denominator === 0 ? null : Math.round(usage.cacheReadTokens / denominator * 100);
		}
		/**
		* Approximate context occupancy. The numerator is `projectedTokens` — the
		* provider sample carried forward over the surface's movement since — so
		* compaction shows immediately instead of waiting for the next request to
		* report usage; it falls back to the bare sample only for a log whose
		* projection predates that field.
		*/
		function contextOccupancy(pressure) {
			const usedTokens = pressure?.projectedTokens ?? pressure?.pressureTokens;
			if (usedTokens === void 0 || pressure?.contextWindow === void 0) return null;
			return {
				percent: Math.min(100, Math.round(usedTokens / pressure.contextWindow * 100)),
				usedTokens,
				contextWindow: pressure.contextWindow
			};
		}
		/** Decode throughput over usage-reporting steps; null when no sampled step exists. */
		function tokensPerSecondOf(stats) {
			return stats.decodeMs > 0 ? stats.decodeTokens / (stats.decodeMs / 1e3) : null;
		}
		/** Mean first-token latency over steps that recorded one; null when none did. */
		function ttftAverageOf(stats) {
			return stats.ttftSteps > 0 ? stats.ttftMs / stats.ttftSteps : null;
		}
		// src/client/overlay-anchor.ts
		/** Latest published state. */
		let current = {
			mode: null,
			rect: null
		};
		/** Listeners notified after every change. */
		const listeners = /* @__PURE__ */ new Set();
		/** Read the current anchor. */
		function getOverlayAnchor() {
			return current;
		}
		/** Publish an anchor (pass `mode: null` to close every popover). */
		function setOverlayAnchor(next) {
			current = next;
			for (const listener of listeners) listener(next);
		}
		/** Measure the bar and publish it for one open popover. */
		function anchorFromElement(mode, element) {
			if (element === null) {
				setOverlayAnchor({
					mode: null,
					rect: null
				});
				return;
			}
			const box = element.getBoundingClientRect();
			setOverlayAnchor({
				mode,
				rect: {
					left: box.left,
					top: box.top,
					width: box.width
				}
			});
		}
		/** Subscribe to anchor changes; returns the unsubscribe function. */
		function subscribeOverlayAnchor(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
		// src/client/presence.ts
		/**
		* Mount/unmount presence with an exit animation window. A popover that unmounts
		* the instant its boolean flips can only animate on the way in; this hook keeps
		* it mounted for `exitMs` so the closing keyframes can play.
		* @module dsh-token-usage/client/presence
		*/
		/**
		* Keep an element mounted across a short exit window.
		* @param visible - whether the element should be shown.
		* @param exitMs - exit animation duration; keep in sync with the CSS.
		* @returns mount/closing flags.
		*/
		function usePresence(visible, exitMs = 160) {
			const [mounted, setMounted] = (0, react.useState)(visible);
			const [closing, setClosing] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (visible) {
					setMounted(true);
					setClosing(false);
					return;
				}
				if (!mounted) return;
				setClosing(true);
				const timer = setTimeout(() => {
					setMounted(false);
					setClosing(false);
				}, exitMs);
				return () => {
					clearTimeout(timer);
				};
			}, [
				visible,
				mounted,
				exitMs
			]);
			return {
				mounted,
				closing
			};
		}
		// \0dsh-css:C:\Users\JCC_0211\Desktop\LM Galss\dsh-token-usage-dsh220\src\client\TokenUsageBar.module.css.mjs
		const css = ":root {\n  --dsu-opacity: var(--dsh-token-usage-opacity, .78);\n  --dsu-blur: var(--dsh-token-usage-blur, 14px);\n  --dsu-surface: var(--dsh-token-usage-surface, light-dark(#fcfcfe, #1c1e24));\n}\n\n.RgwzRa_root {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: var(--dsh-chat-content-width, 748px);\n  margin: 0 auto var(--dsh-token-usage-lift, 6px);\n  --dsu-opacity: var(--dsh-token-usage-opacity, .78);\n  --dsu-blur: var(--dsh-token-usage-blur, 14px);\n  --dsu-surface: var(--dsh-token-usage-surface, light-dark(#fcfcfe, #1c1e24));\n  position: relative;\n}\n\n.RgwzRa_bar {\n  box-sizing: border-box;\n  width: 100%;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  background: none;\n  border: none;\n  border-radius: 8px;\n  flex-wrap: wrap;\n  justify-content: center;\n  align-items: center;\n  gap: 4px 6px;\n  padding: 4px 0 0;\n  font-size: 12px;\n  line-height: 20px;\n  display: flex;\n}\n\n.RgwzRa_bar:hover .RgwzRa_chip {\n  background-color: color-mix(in srgb,\n    var(--dsw-alias-interactive-bg-hover) 55%,\n    color-mix(in srgb, var(--dsu-surface) calc(var(--dsu-opacity) * 100%), transparent));\n}\n\n.RgwzRa_bar:focus-visible {\n  outline: 2px solid var(--dsw-alias-brand-primary);\n  outline-offset: 1px;\n}\n\n.RgwzRa_chip {\n  box-sizing: border-box;\n  border: 1px solid var(--dsw-alias-border-l1);\n  background: var(--dsw-specific-sidebar-fill);\n  background-color: color-mix(in srgb, var(--dsu-surface) calc(var(--dsu-opacity) * 100%), transparent);\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n  border-radius: 999px;\n  align-items: center;\n  gap: 5px;\n  padding: 1px 8px;\n  transition: background-color .18s cubic-bezier(.4, 0, .2, 1), border-color .18s cubic-bezier(.4, 0, .2, 1), color .18s cubic-bezier(.4, 0, .2, 1);\n  display: inline-flex;\n  transform: translateZ(0);\n  backdrop-filter: blur(calc(var(--dsu-blur) * .5)) !important;\n}\n\n.RgwzRa_swatch {\n  background: var(--dsw-alias-label-tertiary);\n  border-radius: 2px;\n  flex: none;\n  width: 7px;\n  height: 7px;\n  display: inline-block;\n}\n\n.RgwzRa_swatchInput {\n  background: var(--dsw-static-blue-450);\n}\n\n.RgwzRa_swatchOutput {\n  background: var(--dsw-alias-state-success-primary);\n}\n\n.RgwzRa_swatchCache {\n  background: var(--dsw-static-amber-500);\n}\n\n.RgwzRa_label {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.RgwzRa_value {\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n}\n\n.RgwzRa_contextBar {\n  background: var(--dsw-alias-interactive-bg-hover);\n  vertical-align: middle;\n  border-radius: 999px;\n  flex: none;\n  width: 44px;\n  height: 4px;\n  display: inline-block;\n  overflow: hidden;\n}\n\n.RgwzRa_contextFill {\n  background: var(--dsw-alias-state-success-primary);\n  border-radius: 999px;\n  height: 100%;\n  display: block;\n}\n\n.RgwzRa_contextFill[data-tone=\"warn\"] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.RgwzRa_contextFill[data-tone=\"danger\"] {\n  background: var(--dsw-alias-state-error-primary);\n}\n\n.RgwzRa_panel {\n  z-index: 100;\n  box-sizing: border-box;\n  border: 1px solid var(--dsw-alias-border-inverted);\n  background: var(--dsw-specific-sidebar-fill);\n  background: color-mix(in srgb, var(--dsu-surface) calc(var(--dsu-opacity) * 100%), transparent);\n  width: min(380px, 100vw - 32px);\n  box-shadow: var(--dsw-shadow-lv3);\n  color: var(--dsw-alias-label-secondary);\n  text-align: left;\n  cursor: default;\n  border-radius: 12px;\n  font-size: 12px;\n  line-height: 20px;\n  position: absolute;\n  bottom: calc(100% + 8px);\n  left: 50%;\n  overflow: hidden;\n  transform: translateX(-50%);\n  backdrop-filter: blur(var(--dsu-blur)) !important;\n}\n\n.RgwzRa_panelScroll {\n  box-sizing: border-box;\n  overscroll-behavior: contain;\n  max-height: min(60vh, 480px);\n  padding: 12px;\n  overflow-y: auto;\n}\n\n.RgwzRa_fadeTop, .RgwzRa_fadeBottom {\n  pointer-events: none;\n  opacity: 0;\n  height: 22px;\n  transition: opacity .16s;\n  position: absolute;\n  left: 0;\n  right: 0;\n}\n\n.RgwzRa_fadeTop {\n  background: linear-gradient(to bottom, color-mix(in srgb, var(--dsu-surface) calc(var(--dsu-opacity) * 100%), transparent), transparent);\n  top: 0;\n}\n\n.RgwzRa_fadeBottom {\n  background: linear-gradient(to top, color-mix(in srgb, var(--dsu-surface) calc(var(--dsu-opacity) * 100%), transparent), transparent);\n  bottom: 0;\n}\n\n.RgwzRa_fadeTop[data-visible], .RgwzRa_fadeBottom[data-visible] {\n  opacity: 1;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .RgwzRa_fadeTop, .RgwzRa_fadeBottom {\n    transition: none;\n  }\n}\n\n.RgwzRa_panelTitle {\n  color: var(--dsw-alias-label-primary);\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 8px;\n  font-weight: 500;\n  display: flex;\n}\n\n.RgwzRa_panelPercent {\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.RgwzRa_section {\n  border-top: 1px solid var(--dsw-alias-border-l1);\n  margin-top: 8px;\n  padding-top: 8px;\n}\n\n.RgwzRa_section:first-of-type {\n  border-top: none;\n  margin-top: 0;\n  padding-top: 0;\n}\n\n.RgwzRa_sectionTitle {\n  color: var(--dsw-alias-label-tertiary);\n  margin-bottom: 4px;\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.RgwzRa_panelBar {\n  box-sizing: border-box;\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-radius: 999px;\n  height: 6px;\n  overflow: hidden;\n}\n\n.RgwzRa_panelBarFill {\n  background: var(--dsw-alias-state-success-primary);\n  border-radius: 999px;\n  height: 100%;\n  display: block;\n}\n\n.RgwzRa_panelBarFill[data-tone=\"warn\"] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.RgwzRa_panelBarFill[data-tone=\"danger\"] {\n  background: var(--dsw-alias-state-error-primary);\n}\n\n.RgwzRa_stack {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-radius: 999px;\n  gap: 1px;\n  height: 6px;\n  display: flex;\n  overflow: hidden;\n}\n\n.RgwzRa_stackSegment {\n  border-radius: 1px;\n  flex: none;\n  min-width: 2px;\n}\n\n.RgwzRa_stackCacheRead {\n  background: var(--dsw-static-blue-450);\n}\n\n.RgwzRa_stackCacheWrite {\n  background: var(--dsw-static-amber-500);\n}\n\n.RgwzRa_stackUncached, .RgwzRa_stackSystem {\n  background: var(--dsw-static-neutral-bluish-400);\n}\n\n.RgwzRa_stackTools {\n  background: #a78bfa;\n}\n\n.RgwzRa_stackMessages {\n  background: var(--dsw-static-blue-450);\n}\n\n.RgwzRa_row {\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 1px 0;\n  display: flex;\n}\n\n.RgwzRa_row dt {\n  color: var(--dsw-alias-label-secondary);\n  align-items: center;\n  gap: 6px;\n  display: inline-flex;\n}\n\n.RgwzRa_row dd {\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n  margin: 0;\n}\n\n.RgwzRa_legendDot {\n  vertical-align: baseline;\n  border-radius: 2px;\n  flex: none;\n  width: 8px;\n  height: 8px;\n  display: inline-block;\n}\n\n.RgwzRa_dotCacheRead {\n  background: var(--dsw-static-blue-450);\n}\n\n.RgwzRa_dotCacheWrite {\n  background: var(--dsw-static-amber-500);\n}\n\n.RgwzRa_dotUncached, .RgwzRa_dotSystem {\n  background: var(--dsw-static-neutral-bluish-400);\n}\n\n.RgwzRa_dotTools {\n  background: #a78bfa;\n}\n\n.RgwzRa_dotMessages {\n  background: var(--dsw-static-blue-450);\n}\n\n.RgwzRa_tune {\n  z-index: 120;\n  box-sizing: border-box;\n  border: 1px solid var(--dsw-alias-border-inverted);\n  background: var(--dsw-specific-sidebar-fill);\n  background: color-mix(in srgb, var(--dsu-surface) calc(var(--dsu-opacity) * 100%), transparent);\n  width: 230px;\n  box-shadow: var(--dsw-shadow-lv3);\n  color: var(--dsw-alias-label-secondary);\n  text-align: left;\n  cursor: default;\n  border-radius: 10px;\n  gap: 8px;\n  padding: 10px 12px;\n  font-size: 12px;\n  line-height: 18px;\n  display: grid;\n  position: absolute;\n  bottom: calc(100% + 8px);\n  left: 50%;\n  transform: translateX(-50%);\n  backdrop-filter: blur(var(--dsu-blur)) !important;\n}\n\n.RgwzRa_tuneHead {\n  color: var(--dsw-alias-label-primary);\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 8px;\n  display: flex;\n}\n\n.RgwzRa_tuneRow {\n  justify-content: space-between;\n  align-items: center;\n  gap: 10px;\n  display: flex;\n}\n\n.RgwzRa_tuneRow input[type=\"range\"] {\n  min-width: 0;\n  accent-color: var(--dsw-alias-brand-primary);\n  flex: 1;\n}\n\n.RgwzRa_tuneValue {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  min-width: 34px;\n  color: var(--dsw-alias-label-primary);\n}\n\n.RgwzRa_tuneReset {\n  border: 1px solid var(--dsw-alias-border-l1);\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n  background: none;\n  border-radius: 6px;\n  justify-self: start;\n  padding: 1px 8px;\n  font-size: 12px;\n}\n\n.RgwzRa_tuneReset:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .RgwzRa_chip {\n    transition: none;\n  }\n}\n\n.RgwzRa_panel[data-state=\"open\"], .RgwzRa_tune[data-state=\"open\"] {\n  animation: .18s cubic-bezier(.4, 0, .2, 1) both RgwzRa_dsu-pop-in;\n}\n\n.RgwzRa_panel[data-state=\"closing\"], .RgwzRa_tune[data-state=\"closing\"] {\n  pointer-events: none;\n  animation: .16s cubic-bezier(.4, 0, .2, 1) both RgwzRa_dsu-pop-out;\n}\n\n@keyframes RgwzRa_dsu-pop-in {\n  from {\n    opacity: 0;\n    transform: translateX(-50%) translateY(6px) scale(.985);\n  }\n\n  to {\n    opacity: 1;\n    transform: translateX(-50%) translateY(0) scale(1);\n  }\n}\n\n@keyframes RgwzRa_dsu-pop-out {\n  from {\n    opacity: 1;\n    transform: translateX(-50%) translateY(0) scale(1);\n  }\n\n  to {\n    opacity: 0;\n    transform: translateX(-50%) translateY(4px) scale(.99);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .RgwzRa_panel[data-state=\"open\"], .RgwzRa_panel[data-state=\"closing\"], .RgwzRa_tune[data-state=\"open\"], .RgwzRa_tune[data-state=\"closing\"] {\n    animation: none;\n  }\n}\n";
		const tagId = "dsh-token-usage-dsh220/TokenUsageBar.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-token-usage-dsh220";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var TokenUsageBar_module_css_default = {
			"dsu-pop-in": "RgwzRa_dsu-pop-in",
			"swatchOutput": "RgwzRa_swatchOutput",
			"row": "RgwzRa_row",
			"label": "RgwzRa_label",
			"dsu-pop-out": "RgwzRa_dsu-pop-out",
			"stackMessages": "RgwzRa_stackMessages",
			"dotUncached": "RgwzRa_dotUncached",
			"swatchCache": "RgwzRa_swatchCache",
			"panel": "RgwzRa_panel",
			"stack": "RgwzRa_stack",
			"swatch": "RgwzRa_swatch",
			"dotTools": "RgwzRa_dotTools",
			"tuneHead": "RgwzRa_tuneHead",
			"stackUncached": "RgwzRa_stackUncached",
			"panelScroll": "RgwzRa_panelScroll",
			"panelBarFill": "RgwzRa_panelBarFill",
			"bar": "RgwzRa_bar",
			"fadeTop": "RgwzRa_fadeTop",
			"section": "RgwzRa_section",
			"panelBar": "RgwzRa_panelBar",
			"tuneValue": "RgwzRa_tuneValue",
			"fadeBottom": "RgwzRa_fadeBottom",
			"sectionTitle": "RgwzRa_sectionTitle",
			"stackCacheRead": "RgwzRa_stackCacheRead",
			"tuneReset": "RgwzRa_tuneReset",
			"chip": "RgwzRa_chip",
			"stackCacheWrite": "RgwzRa_stackCacheWrite",
			"dotMessages": "RgwzRa_dotMessages",
			"tuneRow": "RgwzRa_tuneRow",
			"value": "RgwzRa_value",
			"panelPercent": "RgwzRa_panelPercent",
			"root": "RgwzRa_root",
			"contextBar": "RgwzRa_contextBar",
			"contextFill": "RgwzRa_contextFill",
			"legendDot": "RgwzRa_legendDot",
			"dotCacheRead": "RgwzRa_dotCacheRead",
			"dotCacheWrite": "RgwzRa_dotCacheWrite",
			"stackSegment": "RgwzRa_stackSegment",
			"stackSystem": "RgwzRa_stackSystem",
			"panelTitle": "RgwzRa_panelTitle",
			"stackTools": "RgwzRa_stackTools",
			"swatchInput": "RgwzRa_swatchInput",
			"dotSystem": "RgwzRa_dotSystem",
			"tune": "RgwzRa_tune"
		};
		// src/client/TokenUsageBar.tsx
		/**
		* The token-usage dock bar: a click-to-open details panel plus a compact
		* chip row under the composer card showing context occupancy, billed
		* input/output tokens, cache-hit share, decode throughput, and first-token
		* latency. Registered into `conversation.composer.dock`, shadowing the
		* shipped plain-text stats line (cell id "stats", priority -1).
		*
		* All figures ride the durable whole-log projections (`sessionStats`,
		* `tokenUsage`, `contextPressure`, `contextBreakdown`); the window fold
		* serves only as the no-projection fallback.
		* @module dsh-token-usage/client/TokenUsageBar
		*/
		/** Occupancy tone by percentage: ok / warn / danger. */
		function occupancyTone(percent) {
			if (percent < 50) return "ok";
			if (percent < 80) return "warn";
			return "danger";
		}
		/** Width percent for a stacked segment; clamps to keep every bucket visible. */
		function segmentWidth(part, total) {
			if (total <= 0) return "0%";
			return `${Math.max(2, Math.round(part / total * 100))}%`;
		}
		/**
		* Render the token-usage bar and its details panel.
		* @param props - framework props subset (see {@link TokenUsageBarProps}).
		* @returns the dock entry content, or null until any usage datum exists.
		*/
		function TokenUsageBar({ useProjection, t }) {
			const usage = useProjection("tokenUsage");
			const pressure = useProjection("contextPressure");
			const breakdown = useProjection("contextBreakdown");
			const projected = useProjection("sessionStats");
			const stats = (0, react.useMemo)(() => projected ?? EMPTY_STATS, [projected]);
			const occupancy = (0, react.useMemo)(() => contextOccupancy(pressure), [pressure]);
			const inputTotal = usage === void 0 ? 0 : billedInputTokens(usage);
			const hasUsage = usage !== void 0 && (inputTotal > 0 || usage.outputTokens > 0);
			const hasStats = stats.steps > 0;
			const tps = tokensPerSecondOf(stats);
			const ttft = ttftAverageOf(stats);
			const cacheHit = usage === void 0 ? null : cacheHitPercent(usage);
			const [open, setOpen] = (0, react.useState)(false);
			const panelPresence = usePresence(open);
			const [tuning, setTuning] = (0, react.useState)(false);
			const rootRef = (0, react.useRef)(null);
			const scrollRef = (0, react.useRef)(null);
			const [fadeTop, setFadeTop] = (0, react.useState)(false);
			const [fadeBottom, setFadeBottom] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (!tuning) return;
				const onPointerDown = (event) => {
					const target = event.target;
					const overlay = document.querySelector("[data-token-usage-overlay]");
					if (rootRef.current !== null && !rootRef.current.contains(target) && (overlay === null || !overlay.contains(target))) {
						setTuning(false);
						setOverlayAnchor({
							mode: null,
							rect: null
						});
					}
				};
				const onKeyDown = (event) => {
					if (event.key === "Escape") {
						setTuning(false);
						setOverlayAnchor({
							mode: null,
							rect: null
						});
					}
				};
				document.addEventListener("pointerdown", onPointerDown);
				document.addEventListener("keydown", onKeyDown);
				return () => {
					document.removeEventListener("pointerdown", onPointerDown);
					document.removeEventListener("keydown", onKeyDown);
				};
			}, [tuning]);
			(0, react.useLayoutEffect)(() => {
				const el = scrollRef.current;
				if (el === null) return;
				const update = () => {
					setFadeTop(el.scrollTop > 1);
					setFadeBottom(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
				};
				update();
				el.addEventListener("scroll", update, { passive: true });
				return () => {
					el.removeEventListener("scroll", update);
				};
			});
			(0, react.useEffect)(() => {
				if (!open) return;
				const onPointerDown = (event) => {
					if (rootRef.current !== null && !rootRef.current.contains(event.target)) setOpen(false);
				};
				const onKeyDown = (event) => {
					if (event.key === "Escape") setOpen(false);
				};
				document.addEventListener("pointerdown", onPointerDown);
				document.addEventListener("keydown", onKeyDown);
				return () => {
					document.removeEventListener("pointerdown", onPointerDown);
					document.removeEventListener("keydown", onKeyDown);
				};
			}, [open]);
			const chips = [];
			if (occupancy !== null) chips.push(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: TokenUsageBar_module_css_default.chip,
				title: `${t("panel.context")}: ${formatTokens(occupancy.usedTokens)} / ${formatTokens(occupancy.contextWindow)}`,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: TokenUsageBar_module_css_default.label,
						children: t("bar.context")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: TokenUsageBar_module_css_default.contextBar,
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: TokenUsageBar_module_css_default.contextFill,
							"data-tone": occupancyTone(occupancy.percent),
							style: { width: `${occupancy.percent}%` }
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: TokenUsageBar_module_css_default.value,
						children: [occupancy.percent, "%"]
					})
				]
			}, "context"));
			if (hasUsage && inputTotal > 0) {
				const parts = [];
				if (usage.cacheReadTokens > 0) parts.push(`${t("panel.cacheRead")} ${formatTokens(usage.cacheReadTokens)}`);
				if (usage.cacheWriteTokens > 0) parts.push(`${t("panel.cacheWrite")} ${formatTokens(usage.cacheWriteTokens)}`);
				if (usage.uncachedInputTokens > 0) parts.push(`${t("panel.uncached")} ${formatTokens(usage.uncachedInputTokens)}`);
				chips.push(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: TokenUsageBar_module_css_default.chip,
					title: parts.join(" · "),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: `${TokenUsageBar_module_css_default.swatch} ${TokenUsageBar_module_css_default.swatchInput}`,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: TokenUsageBar_module_css_default.label,
							children: t("bar.input")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: TokenUsageBar_module_css_default.value,
							children: formatTokens(inputTotal)
						})
					]
				}, "input"));
			}
			if (hasUsage && usage.outputTokens > 0) chips.push(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: TokenUsageBar_module_css_default.chip,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: `${TokenUsageBar_module_css_default.swatch} ${TokenUsageBar_module_css_default.swatchOutput}`,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: TokenUsageBar_module_css_default.label,
						children: t("bar.output")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: TokenUsageBar_module_css_default.value,
						children: formatTokens(usage.outputTokens)
					})
				]
			}, "output"));
			if (cacheHit !== null && usage !== void 0) chips.push(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: TokenUsageBar_module_css_default.chip,
				title: `${t("panel.cacheRead")}: ${formatTokens(usage.cacheReadTokens)}`,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: `${TokenUsageBar_module_css_default.swatch} ${TokenUsageBar_module_css_default.swatchCache}`,
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: TokenUsageBar_module_css_default.value,
					children: t("bar.cacheHit", { percent: cacheHit })
				})]
			}, "cache"));
			if (tps !== null) chips.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: TokenUsageBar_module_css_default.chip,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: TokenUsageBar_module_css_default.value,
					children: t("bar.throughput", { tps: formatTokensPerSecond(tps) })
				})
			}, "tps"));
			if (ttft !== null) chips.push(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: TokenUsageBar_module_css_default.chip,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: TokenUsageBar_module_css_default.value,
					children: t("bar.ttft", { duration: formatDuration(ttft) })
				})
			}, "ttft"));
			if (chips.length === 0) return null;
			const tone = occupancy === null ? "ok" : occupancyTone(occupancy.percent);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TokenUsageBar_module_css_default.root,
				ref: rootRef,
				onContextMenu: (event) => {
					event.preventDefault();
					anchorFromElement("tune", rootRef.current);
					setTuning(true);
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: TokenUsageBar_module_css_default.bar,
					"aria-expanded": open,
					"aria-label": t("aria.toggle"),
					onClick: () => {
						setOpen(!open);
					},
					children: chips
				}), panelPresence.mounted && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: TokenUsageBar_module_css_default.panel,
					"data-state": panelPresence.closing ? "closing" : "open",
					role: "region",
					"aria-label": t("panel.title"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: TokenUsageBar_module_css_default.panelScroll,
							ref: scrollRef,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: TokenUsageBar_module_css_default.panelTitle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("panel.title") }), occupancy !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: TokenUsageBar_module_css_default.panelPercent,
										children: [occupancy.percent, "%"]
									})]
								}),
								occupancy !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: TokenUsageBar_module_css_default.section,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: TokenUsageBar_module_css_default.sectionTitle,
											children: t("panel.context")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: TokenUsageBar_module_css_default.panelBar,
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: TokenUsageBar_module_css_default.panelBarFill,
												"data-tone": tone,
												style: { width: `${occupancy.percent}%` }
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dl", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: TokenUsageBar_module_css_default.row,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.contextUsed", {
												used: formatTokens(occupancy.usedTokens),
												window: formatTokens(occupancy.contextWindow)
											}) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [occupancy.percent, "%"] })]
										}) })
									]
								}),
								breakdown !== void 0 && breakdown.systemTokens + breakdown.toolsTokens + breakdown.messageTokens > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ContextBreakdownRows, {
									breakdown,
									t
								}),
								hasUsage && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: TokenUsageBar_module_css_default.section,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: TokenUsageBar_module_css_default.sectionTitle,
											children: t("panel.inputSplit")
										}),
										inputTotal > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: TokenUsageBar_module_css_default.stack,
											"aria-hidden": "true",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: `${TokenUsageBar_module_css_default.stackSegment} ${TokenUsageBar_module_css_default.stackCacheRead}`,
													style: { width: segmentWidth(usage.cacheReadTokens, inputTotal) }
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: `${TokenUsageBar_module_css_default.stackSegment} ${TokenUsageBar_module_css_default.stackCacheWrite}`,
													style: { width: segmentWidth(usage.cacheWriteTokens, inputTotal) }
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: `${TokenUsageBar_module_css_default.stackSegment} ${TokenUsageBar_module_css_default.stackUncached}`,
													style: { width: segmentWidth(usage.uncachedInputTokens, inputTotal) }
												})
											]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", { children: [
											usage.cacheReadTokens > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: TokenUsageBar_module_css_default.row,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: `${TokenUsageBar_module_css_default.legendDot} ${TokenUsageBar_module_css_default.dotCacheRead}`,
													"aria-hidden": "true"
												}), t("panel.cacheRead")] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatTokens(usage.cacheReadTokens) })]
											}),
											usage.cacheWriteTokens > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: TokenUsageBar_module_css_default.row,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: `${TokenUsageBar_module_css_default.legendDot} ${TokenUsageBar_module_css_default.dotCacheWrite}`,
													"aria-hidden": "true"
												}), t("panel.cacheWrite")] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatTokens(usage.cacheWriteTokens) })]
											}),
											usage.uncachedInputTokens > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: TokenUsageBar_module_css_default.row,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: `${TokenUsageBar_module_css_default.legendDot} ${TokenUsageBar_module_css_default.dotUncached}`,
													"aria-hidden": "true"
												}), t("panel.uncached")] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatTokens(usage.uncachedInputTokens) })]
											}),
											inputTotal > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: TokenUsageBar_module_css_default.row,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.inputTotal") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatTokens(inputTotal) })]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: TokenUsageBar_module_css_default.row,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.output") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatTokens(usage.outputTokens) })]
											}),
											cacheHit !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: TokenUsageBar_module_css_default.row,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.cacheHit") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", { children: [cacheHit, "%"] })]
											})
										] })
									]
								}),
								(tps !== null || ttft !== null) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: TokenUsageBar_module_css_default.section,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: TokenUsageBar_module_css_default.sectionTitle,
										children: t("panel.speed")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", { children: [tps !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: TokenUsageBar_module_css_default.row,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.throughput") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: t("bar.throughput", { tps: formatTokensPerSecond(tps) }) })]
									}), ttft !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: TokenUsageBar_module_css_default.row,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.ttft") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatDuration(ttft) })]
									})] })]
								}),
								hasStats && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: TokenUsageBar_module_css_default.section,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: TokenUsageBar_module_css_default.sectionTitle,
										children: t("panel.session")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: TokenUsageBar_module_css_default.row,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.turns", { turns: stats.turns }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: t("panel.steps", { steps: stats.steps }) })]
										}),
										stats.llmMs > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: TokenUsageBar_module_css_default.row,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.llmTime", { duration: formatDuration(stats.llmMs) }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {})]
										}),
										stats.toolMs > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: TokenUsageBar_module_css_default.row,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("panel.toolTime", { duration: formatDuration(stats.toolMs) }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {})]
										})
									] })]
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: TokenUsageBar_module_css_default.fadeTop,
							"data-visible": fadeTop || void 0,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: TokenUsageBar_module_css_default.fadeBottom,
							"data-visible": fadeBottom || void 0,
							"aria-hidden": "true"
						})
					]
				})]
			});
		}
		/**
		* Heuristic context-composition rows (system prompt / tools / messages).
		* The figures are the meter's fixed density estimates — approximations of
		* composition, never a total (see the token-meter projection docs).
		*/
		function ContextBreakdownRows({ breakdown, t }) {
			const total = breakdown.systemTokens + breakdown.toolsTokens + breakdown.messageTokens;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TokenUsageBar_module_css_default.section,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: TokenUsageBar_module_css_default.sectionTitle,
						children: t("panel.composition")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TokenUsageBar_module_css_default.stack,
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${TokenUsageBar_module_css_default.stackSegment} ${TokenUsageBar_module_css_default.stackSystem}`,
								style: { width: segmentWidth(breakdown.systemTokens, total) }
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${TokenUsageBar_module_css_default.stackSegment} ${TokenUsageBar_module_css_default.stackTools}`,
								style: { width: segmentWidth(breakdown.toolsTokens, total) }
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${TokenUsageBar_module_css_default.stackSegment} ${TokenUsageBar_module_css_default.stackMessages}`,
								style: { width: segmentWidth(breakdown.messageTokens, total) }
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: TokenUsageBar_module_css_default.row,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${TokenUsageBar_module_css_default.legendDot} ${TokenUsageBar_module_css_default.dotSystem}`,
								"aria-hidden": "true"
							}), t("panel.system")] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatTokens(breakdown.systemTokens) })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: TokenUsageBar_module_css_default.row,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${TokenUsageBar_module_css_default.legendDot} ${TokenUsageBar_module_css_default.dotTools}`,
								"aria-hidden": "true"
							}), t("panel.tools")] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatTokens(breakdown.toolsTokens) })]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: TokenUsageBar_module_css_default.row,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `${TokenUsageBar_module_css_default.legendDot} ${TokenUsageBar_module_css_default.dotMessages}`,
								"aria-hidden": "true"
							}), t("panel.messages")] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: formatTokens(breakdown.messageTokens) })]
						})
					] })
				]
			});
		}
		// src/client/TokenUsageTune.tsx
		/**
		* Right-click tuning popover, rendered in the frame-wide `shell.overlay` slot
		* so its backdrop blur sees the page content (a composer-subtree popover would
		* be neutralized by the theme's ancestor `backdrop-filter` backdrop root).
		* Enter and exit both ease, so the popover fades/scales in and out.
		* @module dsh-token-usage/client/TokenUsageTune
		*/
		/**
		* Render the tuning popover while the bar keeps the `tune` anchor (and through
		* its exit animation).
		* @param props - framework props; only the locale seat is used.
		* @returns the popover, or null while fully closed.
		*/
		function TokenUsageTune({ t }) {
			const [anchor, setAnchor] = (0, react.useState)(getOverlayAnchor);
			const [prefs, setPrefs] = (0, react.useState)(getSurfacePrefs);
			const [rect, setRect] = (0, react.useState)(anchor.rect);
			const presence = usePresence(anchor.mode === "tune");
			(0, react.useEffect)(() => subscribeOverlayAnchor(setAnchor), []);
			(0, react.useEffect)(() => subscribeSurfacePrefs(setPrefs), []);
			(0, react.useEffect)(() => {
				if (anchor.rect !== null) setRect(anchor.rect);
			}, [anchor.rect]);
			if (!presence.mounted || rect === null) return null;
			const style = {
				position: "fixed",
				left: rect.left + rect.width / 2,
				bottom: window.innerHeight - rect.top + 8
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TokenUsageBar_module_css_default.tune,
				"data-token-usage-overlay": true,
				"data-state": presence.closing ? "closing" : "open",
				style,
				role: "dialog",
				"aria-label": t("settings.title"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: TokenUsageBar_module_css_default.tuneHead,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("settings.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: TokenUsageBar_module_css_default.tuneValue,
							children: [
								Math.round(prefs.opacity * 100),
								"% · ",
								prefs.blur,
								"px"
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: TokenUsageBar_module_css_default.tuneRow,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("settings.opacity") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "range",
							min: 5,
							max: 100,
							step: 5,
							value: Math.round(prefs.opacity * 100),
							onChange: (event) => {
								setSurfacePrefs({ opacity: Number(event.target.value) / 100 });
							}
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: TokenUsageBar_module_css_default.tuneRow,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("settings.blur") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 30,
							step: 1,
							value: prefs.blur,
							onChange: (event) => {
								setSurfacePrefs({ blur: Number(event.target.value) });
							}
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: TokenUsageBar_module_css_default.tuneReset,
						onClick: () => {
							resetSurfacePrefs();
						},
						children: t("settings.reset")
					})
				]
			});
		}
		// src/client/index.ts
		/** Replacement for the shipped `usage` pill: keep the cell, drop the content. */
		function HiddenStatPill() {
			return null;
		}
		/** Required services: the slot registry and the copy. */
		const inject = ["slots", "locale"];
		/**
		* Hide the shipped composer ContextMeter ring. It is not a slot entry — the
		* conversation InputBar renders it directly next to the dock — so the only
		* way to retire it from a plugin is a stylesheet rule. Its root span is the
		* only element carrying an `--dsh-context-*` anchor name.
		*/
		const HIDE_BUILTIN_CONTEXT_METER = ["div[data-composer-dock] > span[style*=\"--dsh-context\"] { display: none !important; }"].join("\n");
		/**
		* Client plugin body: take over both shipped composer statistics cells, then
		* withdraw with the fiber.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			const locale = ctx.locale;
			const slots = ctx.slots;
			ctx.effect(() => locale.register(NS, {
				zh,
				en
			}), "dsh-token-usage: dictionaries");
			ctx.effect(() => {
				applySurfacePrefs(getSurfacePrefs());
				return () => {};
			}, "dsh-token-usage: surface preferences");
			ctx.effect(() => {
				if (typeof document === "undefined") return () => {};
				const tag = document.createElement("style");
				tag.dataset.plugin = "dsh-token-usage";
				tag.dataset.pluginCss = "dsh-token-usage/hide-builtin-context-meter";
				tag.textContent = HIDE_BUILTIN_CONTEXT_METER;
				document.head.appendChild(tag);
				return () => {
					tag.remove();
				};
			}, "dsh-token-usage: hide built-in context meter");
			slots.inject("conversation.composer.dock", function* () {
				yield slots.register({
					name: "conversation.composer.dock",
					id: "activity",
					order: 0,
					priority: -1,
					locale: NS
				}, TokenUsageBar);
				yield slots.register({
					name: "conversation.composer.dock",
					id: "usage",
					order: 1,
					priority: -1,
					locale: NS
				}, HiddenStatPill);
			});
			slots.inject("shell.overlay", function* () {
				yield slots.register({
					name: "shell.overlay",
					id: "token-usage-tune",
					locale: NS
				}, TokenUsageTune);
			});
			slots.inject("settings.general.item", function* () {
				yield slots.register({
					name: "settings.general.item",
					id: "token-usage-surface",
					order: 80,
					locale: NS
				}, SurfaceSettings);
			});
		}
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map