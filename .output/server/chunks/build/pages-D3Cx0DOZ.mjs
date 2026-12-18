import { u as useSeoMeta$1, b as useHead$1, _ as _plugin_vue_export_helper_default, a as useAppConfig } from '../virtual/entry.mjs';
import { N as NuxtLink } from './nuxt-link-By4uHnr8.mjs';
import { a as _sfc_main$5, u as useComponentProps, b as useForwardProps, t as tv, P as Primitive, _ as _sfc_main$6, g as getSlotChildrenText, c as _sfc_main$1$1 } from './Button-D5UK4P4A.mjs';
import { a as useFetch } from './fetch-DUhcUvKg.mjs';
import { _ as _sfc_main$3 } from './Container-CLUPcRvH.mjs';
import { t as title_default } from './title-pte2Tibk.mjs';
import { u as useLocale } from './useLocale-Cji6XXXY.mjs';
import { u as useCall } from './useCall-hlJkbtsS.mjs';
import { u as usePrefix } from './usePrefix-wIR1GMpN.mjs';
import { _ as _sfc_main$4 } from './PricingPlan-g40oX2Te.mjs';
import { defineComponent, defineAsyncComponent, ref, withAsyncContext, mergeProps, withCtx, unref, createVNode, createTextVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, useId, computed, watch, renderSlot, useSlots, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderSlot, ssrRenderAttr } from 'vue/server-renderer';
import { reactivePick, pausableFilter, useMouseInElement } from '@vueuse/core';
import useEmblaCarousel from 'embla-carousel-vue';
import 'nostics';
import 'nostics/formatters/ansi';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '@iconify/utils';
import 'consola';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'vue-router';
import '@iconify/vue';
import 'tailwindcss/colors';
import 'unhead/utils';
import './components-DTuZdOqa.mjs';
import './asyncData-D2HMHIUX.mjs';
import '@iconify/utils/lib/css/icon';
import 'tailwind-variants';
import '@vue/shared';
import 'fnv1a-64';
import 'object-identity';
import './state-CjjX6iZP.mjs';
import './Badge-Cz_GlsYG.mjs';

//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fui%2Fcarousel.ts
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fui_2Fcarousel_default = {
	"slots": {
		"root": "relative focus:outline-none",
		"viewport": "overflow-hidden",
		"container": "flex items-start",
		"item": "min-w-0 shrink-0 basis-full",
		"controls": "",
		"arrows": "",
		"prev": "absolute rounded-full",
		"next": "absolute rounded-full",
		"dots": "absolute inset-x-0 -bottom-7 flex flex-wrap items-center justify-center gap-3",
		"dot": ["cursor-pointer size-3 bg-accented rounded-full outline-inverted/25 focus-visible:outline-3", "transition"]
	},
	"variants": {
		"orientation": {
			"vertical": {
				"container": "flex-col -mt-4",
				"item": "pt-4",
				"prev": "top-4 sm:-top-12 left-1/2 -translate-x-1/2 rotate-90 rtl:-rotate-90",
				"next": "bottom-4 sm:-bottom-12 left-1/2 -translate-x-1/2 rotate-90 rtl:-rotate-90"
			},
			"horizontal": {
				"container": "flex-row -ms-4",
				"item": "ps-4",
				"prev": "start-4 sm:-start-12 top-1/2 -translate-y-1/2",
				"next": "end-4 sm:-end-12 top-1/2 -translate-y-1/2"
			}
		},
		"active": { "true": { "dot": "data-[state=active]:bg-inverted" } }
	}
};
//#endregion
//#region node_modules/@nuxt/ui/dist/runtime/components/Carousel.vue
var _sfc_main$2 = {
	__name: "UCarousel",
	__ssrInlineRender: true,
	props: {
		as: {
			type: null,
			required: false
		},
		prev: {
			type: Object,
			required: false
		},
		prevIcon: {
			type: null,
			required: false
		},
		next: {
			type: Object,
			required: false
		},
		nextIcon: {
			type: null,
			required: false
		},
		arrows: {
			type: Boolean,
			required: false,
			default: false
		},
		dots: {
			type: Boolean,
			required: false,
			default: false
		},
		orientation: {
			type: null,
			required: false,
			default: "horizontal"
		},
		items: {
			type: Array,
			required: false
		},
		autoplay: {
			type: [Boolean, Object],
			required: false,
			default: false
		},
		autoScroll: {
			type: [Boolean, Object],
			required: false,
			default: false
		},
		autoHeight: {
			type: [Boolean, Object],
			required: false,
			default: false
		},
		classNames: {
			type: [Boolean, Object],
			required: false,
			default: false
		},
		fade: {
			type: [Boolean, Object],
			required: false,
			default: false
		},
		wheelGestures: {
			type: [Boolean, Object],
			required: false,
			default: false
		},
		class: {
			type: null,
			required: false
		},
		ui: {
			type: Object,
			required: false
		},
		align: {
			type: [String, Function],
			required: false,
			default: "center"
		},
		containScroll: {
			type: [Boolean, String],
			required: false,
			default: "trimSnaps"
		},
		slidesToScroll: {
			type: [String, Number],
			required: false,
			default: 1
		},
		dragFree: {
			type: Boolean,
			required: false,
			default: false
		},
		dragThreshold: {
			type: Number,
			required: false,
			default: 10
		},
		inViewThreshold: {
			type: null,
			required: false,
			default: 0
		},
		loop: {
			type: Boolean,
			required: false,
			default: false
		},
		skipSnaps: {
			type: Boolean,
			required: false,
			default: false
		},
		duration: {
			type: Number,
			required: false,
			default: 25
		},
		startIndex: {
			type: Number,
			required: false,
			default: 0
		},
		watchDrag: {
			type: [Boolean, Function],
			required: false,
			default: true
		},
		watchResize: {
			type: [Boolean, Function],
			required: false,
			default: true
		},
		watchSlides: {
			type: [Boolean, Function],
			required: false,
			default: true
		},
		watchFocus: {
			type: [Boolean, Function],
			required: false,
			default: true
		},
		active: {
			type: Boolean,
			required: false,
			default: true
		},
		breakpoints: {
			type: Object,
			required: false,
			default: () => ({})
		}
	},
	emits: ["select"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = useComponentProps("carousel", __props);
		const { dir, t } = useLocale();
		const appConfig = useAppConfig();
		const rootProps = useForwardProps(reactivePick(props, "active", "align", "breakpoints", "containScroll", "dragFree", "dragThreshold", "duration", "inViewThreshold", "loop", "skipSnaps", "slidesToScroll", "startIndex", "watchDrag", "watchResize", "watchSlides", "watchFocus"));
		const prevIcon = computed(() => props.prevIcon || (dir.value === "rtl" ? appConfig.ui.icons.arrowRight : appConfig.ui.icons.arrowLeft));
		const nextIcon = computed(() => props.nextIcon || (dir.value === "rtl" ? appConfig.ui.icons.arrowLeft : appConfig.ui.icons.arrowRight));
		const stopAutoplayOnInteraction = computed(() => {
			if (typeof props.autoplay === "boolean") return true;
			return props.autoplay?.stopOnInteraction ?? true;
		});
		const stopAutoScrollOnInteraction = computed(() => {
			if (typeof props.autoScroll === "boolean") return true;
			return props.autoScroll?.stopOnInteraction ?? true;
		});
		const ui = computed(() => tv({
			extend: virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fui_2Fcarousel_default,
			...appConfig.ui?.carousel || {}
		})({ orientation: props.orientation }));
		const options = computed(() => ({
			...props.fade ? {
				align: "center",
				containScroll: false
			} : {},
			...rootProps.value,
			axis: props.orientation === "horizontal" ? "x" : "y",
			direction: dir.value === "rtl" ? "rtl" : "ltr"
		}));
		const plugins = ref([]);
		async function loadPlugins() {
			const emblaPlugins = [];
			if (props.autoplay) {
				const AutoplayPlugin = await import('embla-carousel-autoplay').then((r) => r.default);
				emblaPlugins.push(AutoplayPlugin(typeof props.autoplay === "boolean" ? {} : props.autoplay));
			}
			if (props.autoScroll) {
				const AutoScrollPlugin = await import('embla-carousel-auto-scroll').then((r) => r.default);
				emblaPlugins.push(AutoScrollPlugin(typeof props.autoScroll === "boolean" ? {} : props.autoScroll));
			}
			if (props.autoHeight) {
				const AutoHeightPlugin = await import('embla-carousel-auto-height').then((r) => r.default);
				emblaPlugins.push(AutoHeightPlugin(typeof props.autoHeight === "boolean" ? {} : props.autoHeight));
			}
			if (props.classNames) {
				const ClassNamesPlugin = await import('embla-carousel-class-names').then((r) => r.default);
				emblaPlugins.push(ClassNamesPlugin(typeof props.classNames === "boolean" ? {} : props.classNames));
			}
			if (props.fade) {
				const FadePlugin = await import('embla-carousel-fade').then((r) => r.default);
				emblaPlugins.push(FadePlugin(typeof props.fade === "boolean" ? {} : props.fade));
			}
			if (props.wheelGestures) {
				const { WheelGesturesPlugin } = await import('../_/embla-carousel-wheel-gestures.esm.mjs');
				emblaPlugins.push(WheelGesturesPlugin(typeof props.wheelGestures === "boolean" ? {} : props.wheelGestures));
			}
			plugins.value = emblaPlugins;
		}
		watch(() => [
			props.autoplay,
			props.autoScroll,
			props.autoHeight,
			props.classNames,
			props.fade,
			props.wheelGestures
		], loadPlugins, { immediate: true });
		const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins);
		watch(options, () => {
			emblaApi.value?.reInit(options.value, plugins.value);
		}, { flush: "post" });
		function stopOnInteraction() {
			if (stopAutoplayOnInteraction.value) emblaApi.value?.plugins().autoplay?.stop();
			if (stopAutoScrollOnInteraction.value) emblaApi.value?.plugins().autoScroll?.stop();
		}
		function scrollPrev() {
			emblaApi.value?.scrollPrev();
			stopOnInteraction();
		}
		function scrollNext() {
			emblaApi.value?.scrollNext();
			stopOnInteraction();
		}
		function scrollTo(index) {
			emblaApi.value?.scrollTo(index);
		}
		function onKeyDown(event) {
			let prevKey;
			let nextKey;
			if (props.orientation === "horizontal") {
				prevKey = dir.value === "ltr" ? "ArrowLeft" : "ArrowRight";
				nextKey = dir.value === "ltr" ? "ArrowRight" : "ArrowLeft";
			} else {
				prevKey = "ArrowUp";
				nextKey = "ArrowDown";
			}
			if (event.key === prevKey) {
				event.preventDefault();
				scrollPrev();
				return;
			}
			if (event.key === nextKey) {
				event.preventDefault();
				scrollNext();
			}
		}
		const canScrollNext = ref(false);
		const canScrollPrev = ref(false);
		const selectedIndex = ref(0);
		const scrollSnaps = ref([]);
		function isCarouselItem(item) {
			return typeof item === "object" && item !== null;
		}
		__expose({
			emblaRef,
			emblaApi
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Primitive), mergeProps({
				as: unref(props).as,
				role: "region",
				"aria-roledescription": "carousel",
				"data-orientation": unref(props).orientation,
				tabindex: "0",
				"data-slot": "root",
				class: ui.value.root({ class: [unref(props).ui?.root, unref(props).class] }),
				onKeydown: onKeyDown
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div data-slot="viewport" class="${ssrRenderClass(ui.value.viewport({ class: unref(props).ui?.viewport }))}"${_scopeId}><div data-slot="container" class="${ssrRenderClass(ui.value.container({ class: unref(props).ui?.container }))}"${_scopeId}><!--[-->`);
						ssrRenderList(unref(props).items, (item, index) => {
							_push(`<div${ssrRenderAttrs(mergeProps({ key: index }, { ref_for: true }, unref(props).dots ? { role: "tabpanel" } : {
								"role": "group",
								"aria-roledescription": "slide"
							}, {
								"data-slot": "item",
								class: ui.value.item({ class: [
									unref(props).ui?.item,
									isCarouselItem(item) && item.ui?.item,
									isCarouselItem(item) && item.class
								] })
							}))}${_scopeId}>`);
							ssrRenderSlot(_ctx.$slots, "default", {
								item,
								index
							}, null, _push, _parent, _scopeId);
							_push(`</div>`);
						});
						_push(`<!--]--></div></div>`);
						if (unref(props).arrows || unref(props).dots) {
							_push(`<div data-slot="controls" class="${ssrRenderClass(ui.value.controls({ class: unref(props).ui?.controls }))}"${_scopeId}>`);
							if (unref(props).arrows) {
								_push(`<div data-slot="arrows" class="${ssrRenderClass(ui.value.arrows({ class: unref(props).ui?.arrows }))}"${_scopeId}>`);
								_push(ssrRenderComponent(_sfc_main$6, mergeProps({
									disabled: !canScrollPrev.value,
									icon: prevIcon.value,
									color: "neutral",
									variant: "outline",
									"aria-label": unref(t)("carousel.prev")
								}, typeof unref(props).prev === "object" ? unref(props).prev : void 0, {
									"data-slot": "prev",
									class: ui.value.prev({ class: unref(props).ui?.prev }),
									onClick: scrollPrev
								}), null, _parent, _scopeId));
								_push(ssrRenderComponent(_sfc_main$6, mergeProps({
									disabled: !canScrollNext.value,
									icon: nextIcon.value,
									color: "neutral",
									variant: "outline",
									"aria-label": unref(t)("carousel.next")
								}, typeof unref(props).next === "object" ? unref(props).next : void 0, {
									"data-slot": "next",
									class: ui.value.next({ class: unref(props).ui?.next }),
									onClick: scrollNext
								}), null, _parent, _scopeId));
								_push(`</div>`);
							} else _push(`<!---->`);
							if (unref(props).dots) {
								_push(`<div role="tablist"${ssrRenderAttr("aria-label", unref(t)("carousel.dots"))} data-slot="dots" class="${ssrRenderClass(ui.value.dots({ class: unref(props).ui?.dots }))}"${_scopeId}><!--[-->`);
								ssrRenderList(scrollSnaps.value, (_, index) => {
									_push(`<button type="button" role="tab"${ssrRenderAttr("aria-label", unref(t)("carousel.goto", { slide: index + 1 }))}${ssrRenderAttr("aria-selected", selectedIndex.value === index)} data-slot="dot" class="${ssrRenderClass(ui.value.dot({
										class: unref(props).ui?.dot,
										active: selectedIndex.value === index
									}))}"${ssrRenderAttr("data-state", selectedIndex.value === index ? "active" : void 0)}${_scopeId}></button>`);
								});
								_push(`<!--]--></div>`);
							} else _push(`<!---->`);
							_push(`</div>`);
						} else _push(`<!---->`);
					} else return [createVNode("div", {
						ref_key: "emblaRef",
						ref: emblaRef,
						"data-slot": "viewport",
						class: ui.value.viewport({ class: unref(props).ui?.viewport })
					}, [createVNode("div", {
						"data-slot": "container",
						class: ui.value.container({ class: unref(props).ui?.container })
					}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(props).items, (item, index) => {
						return openBlock(), createBlock("div", mergeProps({ key: index }, { ref_for: true }, unref(props).dots ? { role: "tabpanel" } : {
							"role": "group",
							"aria-roledescription": "slide"
						}, {
							"data-slot": "item",
							class: ui.value.item({ class: [
								unref(props).ui?.item,
								isCarouselItem(item) && item.ui?.item,
								isCarouselItem(item) && item.class
							] })
						}), [renderSlot(_ctx.$slots, "default", {
							item,
							index
						})], 16);
					}), 128))], 2)], 2), unref(props).arrows || unref(props).dots ? (openBlock(), createBlock("div", {
						key: 0,
						"data-slot": "controls",
						class: ui.value.controls({ class: unref(props).ui?.controls })
					}, [unref(props).arrows ? (openBlock(), createBlock("div", {
						key: 0,
						"data-slot": "arrows",
						class: ui.value.arrows({ class: unref(props).ui?.arrows })
					}, [createVNode(_sfc_main$6, mergeProps({
						disabled: !canScrollPrev.value,
						icon: prevIcon.value,
						color: "neutral",
						variant: "outline",
						"aria-label": unref(t)("carousel.prev")
					}, typeof unref(props).prev === "object" ? unref(props).prev : void 0, {
						"data-slot": "prev",
						class: ui.value.prev({ class: unref(props).ui?.prev }),
						onClick: scrollPrev
					}), null, 16, [
						"disabled",
						"icon",
						"aria-label",
						"class"
					]), createVNode(_sfc_main$6, mergeProps({
						disabled: !canScrollNext.value,
						icon: nextIcon.value,
						color: "neutral",
						variant: "outline",
						"aria-label": unref(t)("carousel.next")
					}, typeof unref(props).next === "object" ? unref(props).next : void 0, {
						"data-slot": "next",
						class: ui.value.next({ class: unref(props).ui?.next }),
						onClick: scrollNext
					}), null, 16, [
						"disabled",
						"icon",
						"aria-label",
						"class"
					])], 2)) : createCommentVNode("", true), unref(props).dots ? (openBlock(), createBlock("div", {
						key: 1,
						role: "tablist",
						"aria-label": unref(t)("carousel.dots"),
						"data-slot": "dots",
						class: ui.value.dots({ class: unref(props).ui?.dots })
					}, [(openBlock(true), createBlock(Fragment, null, renderList(scrollSnaps.value, (_, index) => {
						return openBlock(), createBlock("button", {
							key: index,
							type: "button",
							role: "tab",
							"aria-label": unref(t)("carousel.goto", { slide: index + 1 }),
							"aria-selected": selectedIndex.value === index,
							"data-slot": "dot",
							class: ui.value.dot({
								class: unref(props).ui?.dot,
								active: selectedIndex.value === index
							}),
							"data-state": selectedIndex.value === index ? "active" : void 0,
							onClick: ($event) => scrollTo(index)
						}, null, 10, [
							"aria-label",
							"aria-selected",
							"data-state",
							"onClick"
						]);
					}), 128))], 10, ["aria-label"])) : createCommentVNode("", true)], 2)) : createCommentVNode("", true)];
				}),
				_: 3
			}, _parent));
		};
	}
};
var _sfc_setup$7 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/@nuxt/ui/dist/runtime/components/Carousel.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
//#endregion
//#region app/components/cities.vue?vue&type=script&setup=true&lang.ts
var cities_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "cities",
	__ssrInlineRender: true,
	setup(__props) {
		const cities = ref();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({
				ref_key: "cities",
				ref: cities,
				class: "inline-block w-[5em] shrink-0 whitespace-nowrap"
			}, _attrs))}>Кумертау</span>`);
		};
	}
});
//#endregion
//#region app/components/cities.vue
var _sfc_setup$6 = cities_vue_vue_type_script_setup_true_lang_default.setup;
cities_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/cities.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var cities_default = Object.assign(cities_vue_vue_type_script_setup_true_lang_default, { __name: "Cities" });
//#endregion
//#region app/components/section/welcome.vue?vue&type=script&setup=true&lang.ts
var welcome_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "welcome",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const directions = ref([]);
		[__temp, __restore] = withAsyncContext(() => useFetch("/api/direction/all", {
			key: "directions",
			method: "GET"
		}, "$3M2AynSjUx").then(({ data }) => {
			if (data.value) directions.value = data.value.sort((a, b) => a.name.localeCompare(b.name));
		})), await __temp, __restore();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_UContainer = _sfc_main$3;
			const _component_NuxtLink = NuxtLink;
			const _component_UIcon = _sfc_main$5;
			const _component_UPricingPlan = _sfc_main$4;
			const _component_UCarousel = _sfc_main$2;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "welcome-section w-full mx-auto mb-10" }, _attrs))} data-v-4d31f085>`);
			_push(ssrRenderComponent(_component_UContainer, { class: "min-h-[calc(100vh-100px)] flex flex-col justify-start gap-5 pt-10" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<h1 class="font-medium text-[clamp(1.8rem,2.5vw,3rem)] text-white text-center w-full" data-v-4d31f085${_scopeId}> Такси межгород <br class="sm:hidden" data-v-4d31f085${_scopeId}>Уфа - `);
						_push(ssrRenderComponent(cities_default, null, null, _parent, _scopeId));
						_push(` - Уфа </h1>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							class: "lg:hidden button-gradient w-60 h-15 mx-auto my-5 flex items-center justify-center gap-3",
							icon: "i-lucide-phone-call",
							onClick: ($event) => ("useCall" in _ctx ? _ctx.useCall : unref(useCall))().toCall("+79177666833")
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(_component_UIcon, {
										name: "i-lucide-phone-call",
										size: "18"
									}, null, _parent, _scopeId));
									_push(` Вызвать `);
								} else return [createVNode(_component_UIcon, {
									name: "i-lucide-phone-call",
									size: "18"
								}), createTextVNode(" Вызвать ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="cities-list w-full flex lg:flex-row not-lg:flex-col justify-center items-center gap-10" data-v-4d31f085${_scopeId}><!--[-->`);
						ssrRenderList(unref(directions), (direction) => {
							_push(ssrRenderComponent(_component_UPricingPlan, {
								orientation: "vertical",
								class: "not-lg:hidden p-10 bg-linear-to-r from-gray-600/30 to-gray-700/30 backdrop-blur-[5px] min-w-80",
								title: direction.name,
								description: "До места указанного заказчиком *",
								price: `от ${direction.price} руб.`,
								features: [
									`${direction.distance} км - всего ${(direction.price / direction.distance).toFixed(0)} руб. за км`,
									`Доставим за ${direction.time}`,
									"Билеты, отчётные документы, qr-коды",
									"Передача документации и посылок"
								],
								ui: {
									root: "ring-0 item-direction",
									title: "text-primary title",
									description: "text-white",
									price: "text-primary",
									featureTitle: "text-white",
									button: "button-gradient"
								},
								button: {
									label: "Подробнее",
									to: `/directions/${direction.slug}`,
									trailingIcon: "i-lucide-arrow-right"
								}
							}, null, _parent, _scopeId));
						});
						_push(`<!--]-->`);
						_push(ssrRenderComponent(_component_UCarousel, {
							dots: "",
							items: unref(directions),
							class: "lg:hidden w-full p-5 mb-10",
							autoplay: { delay: 3e3 },
							loop: ""
						}, {
							default: withCtx(({ item }, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_UPricingPlan, {
									orientation: "horizontal",
									class: "p-10 bg-linear-to-r from-gray-600/30 to-gray-700/30 backdrop-blur-[5px] w-full min-h-60",
									title: item.name,
									features: [`${item.distance} км - всего ${(item.price / item.distance).toFixed(0)} руб. за км`, `Доставим за ${item.time}`],
									price: `от ${item.price} руб.`,
									ui: {
										root: "ring-0 item-direction flex not-sm:flex-col sm:flex-row justify-around items-center gap-5",
										title: "text-primary title",
										description: "text-white",
										price: "text-primary",
										featureTitle: "text-white",
										button: "button-gradient"
									},
									button: {
										label: "Подробнее",
										to: `/directions/${item.slug}`,
										trailingIcon: "i-lucide-arrow-right"
									}
								}, null, _parent, _scopeId));
								else return [createVNode(_component_UPricingPlan, {
									orientation: "horizontal",
									class: "p-10 bg-linear-to-r from-gray-600/30 to-gray-700/30 backdrop-blur-[5px] w-full min-h-60",
									title: item.name,
									features: [`${item.distance} км - всего ${(item.price / item.distance).toFixed(0)} руб. за км`, `Доставим за ${item.time}`],
									price: `от ${item.price} руб.`,
									ui: {
										root: "ring-0 item-direction flex not-sm:flex-col sm:flex-row justify-around items-center gap-5",
										title: "text-primary title",
										description: "text-white",
										price: "text-primary",
										featureTitle: "text-white",
										button: "button-gradient"
									},
									button: {
										label: "Подробнее",
										to: `/directions/${item.slug}`,
										trailingIcon: "i-lucide-arrow-right"
									}
								}, null, 8, [
									"title",
									"features",
									"price",
									"button"
								])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div><div class="flex flex-col md:flex-row justify-between items-center gap-2 py-2 px-3 rounded-lg bg-linear-to-r from-gray-600/30 to-gray-700/30 backdrop-blur-[5px] mx-5" data-v-4d31f085${_scopeId}><p class="text-sm text-white" data-v-4d31f085${_scopeId}>* требуется дополнительная оплата</p>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							class: "text-primary underline flex flex-row justify-center items-center gap-2",
							to: "/directions"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(_component_UIcon, { name: "i-lucide-split" }, null, _parent, _scopeId));
									_push(` Основные направления`);
								} else return [createVNode(_component_UIcon, { name: "i-lucide-split" }), createTextVNode(" Основные направления")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div><div class="not-sm:hidden text-[clamp(1rem,3vw,2rem)] pt-10 mx-auto text-white text-center w-2/3" data-v-4d31f085${_scopeId}><h2 class="mb-3" data-v-4d31f085${_scopeId}>Такси из Кумертау, Мелеуза, Салавата до Уфы</h2><p class="text-sm mx-auto text-gray-400 text-center" data-v-4d31f085${_scopeId}>Мы организуем комфортные и надёжные междугородние поездки</p><p class="text-sm mx-auto text-gray-400 text-center" data-v-4d31f085${_scopeId}>Маршруты работают в обоих направлениях.</p></div>`);
					} else return [
						createVNode("h1", { class: "font-medium text-[clamp(1.8rem,2.5vw,3rem)] text-white text-center w-full" }, [
							createTextVNode(" Такси межгород "),
							createVNode("br", { class: "sm:hidden" }),
							createTextVNode("Уфа - "),
							createVNode(cities_default),
							createTextVNode(" - Уфа ")
						]),
						createVNode(_component_NuxtLink, {
							class: "lg:hidden button-gradient w-60 h-15 mx-auto my-5 flex items-center justify-center gap-3",
							icon: "i-lucide-phone-call",
							onClick: ($event) => ("useCall" in _ctx ? _ctx.useCall : unref(useCall))().toCall("+79177666833")
						}, {
							default: withCtx(() => [createVNode(_component_UIcon, {
								name: "i-lucide-phone-call",
								size: "18"
							}), createTextVNode(" Вызвать ")]),
							_: 1
						}, 8, ["onClick"]),
						createVNode("div", { class: "cities-list w-full flex lg:flex-row not-lg:flex-col justify-center items-center gap-10" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(directions), (direction) => {
							return openBlock(), createBlock(_component_UPricingPlan, {
								orientation: "vertical",
								class: "not-lg:hidden p-10 bg-linear-to-r from-gray-600/30 to-gray-700/30 backdrop-blur-[5px] min-w-80",
								title: direction.name,
								description: "До места указанного заказчиком *",
								price: `от ${direction.price} руб.`,
								features: [
									`${direction.distance} км - всего ${(direction.price / direction.distance).toFixed(0)} руб. за км`,
									`Доставим за ${direction.time}`,
									"Билеты, отчётные документы, qr-коды",
									"Передача документации и посылок"
								],
								ui: {
									root: "ring-0 item-direction",
									title: "text-primary title",
									description: "text-white",
									price: "text-primary",
									featureTitle: "text-white",
									button: "button-gradient"
								},
								button: {
									label: "Подробнее",
									to: `/directions/${direction.slug}`,
									trailingIcon: "i-lucide-arrow-right"
								}
							}, null, 8, [
								"title",
								"price",
								"features",
								"button"
							]);
						}), 256)), createVNode(_component_UCarousel, {
							dots: "",
							items: unref(directions),
							class: "lg:hidden w-full p-5 mb-10",
							autoplay: { delay: 3e3 },
							loop: ""
						}, {
							default: withCtx(({ item }) => [createVNode(_component_UPricingPlan, {
								orientation: "horizontal",
								class: "p-10 bg-linear-to-r from-gray-600/30 to-gray-700/30 backdrop-blur-[5px] w-full min-h-60",
								title: item.name,
								features: [`${item.distance} км - всего ${(item.price / item.distance).toFixed(0)} руб. за км`, `Доставим за ${item.time}`],
								price: `от ${item.price} руб.`,
								ui: {
									root: "ring-0 item-direction flex not-sm:flex-col sm:flex-row justify-around items-center gap-5",
									title: "text-primary title",
									description: "text-white",
									price: "text-primary",
									featureTitle: "text-white",
									button: "button-gradient"
								},
								button: {
									label: "Подробнее",
									to: `/directions/${item.slug}`,
									trailingIcon: "i-lucide-arrow-right"
								}
							}, null, 8, [
								"title",
								"features",
								"price",
								"button"
							])]),
							_: 1
						}, 8, ["items"])]),
						createVNode("div", { class: "flex flex-col md:flex-row justify-between items-center gap-2 py-2 px-3 rounded-lg bg-linear-to-r from-gray-600/30 to-gray-700/30 backdrop-blur-[5px] mx-5" }, [createVNode("p", { class: "text-sm text-white" }, "* требуется дополнительная оплата"), createVNode(_component_NuxtLink, {
							class: "text-primary underline flex flex-row justify-center items-center gap-2",
							to: "/directions"
						}, {
							default: withCtx(() => [createVNode(_component_UIcon, { name: "i-lucide-split" }), createTextVNode(" Основные направления")]),
							_: 1
						})]),
						createVNode("div", { class: "not-sm:hidden text-[clamp(1rem,3vw,2rem)] pt-10 mx-auto text-white text-center w-2/3" }, [
							createVNode("h2", { class: "mb-3" }, "Такси из Кумертау, Мелеуза, Салавата до Уфы"),
							createVNode("p", { class: "text-sm mx-auto text-gray-400 text-center" }, "Мы организуем комфортные и надёжные междугородние поездки"),
							createVNode("p", { class: "text-sm mx-auto text-gray-400 text-center" }, "Маршруты работают в обоих направлениях.")
						])
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/section/welcome.vue
var _sfc_setup$5 = welcome_vue_vue_type_script_setup_true_lang_default.setup;
welcome_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/section/welcome.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var welcome_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(welcome_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4d31f085"]]), { __name: "SectionWelcome" });
//#endregion
//#region app/components/section/advantages.vue?vue&type=script&setup=true&lang.ts
var advantages_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "advantages",
	__ssrInlineRender: true,
	setup(__props) {
		const advantages = [
			{
				icon: "i-lucide-user-check",
				message: [{
					color: "#FFCC00",
					text: "Высокий стаж"
				}, {
					color: "#FFFFFF",
					text: "водителей"
				}],
				description: "стаж наших водителей от 7 - 10 лет опыта"
			},
			{
				icon: "i-lucide-clock",
				message: [{
					color: "#FFFFFF",
					text: "скорость и"
				}, {
					color: "#FFCC00",
					text: "доступность"
				}],
				description: "работаем круглосуточно"
			},
			{
				icon: "i-lucide-shield-check",
				message: [{
					color: "#FFFFFF",
					text: "Безопасность и"
				}, {
					color: "#FFCC00",
					text: "гарантия"
				}],
				description: "предоставляем отчетные документы"
			},
			{
				icon: "i-lucide-truck",
				message: [{
					color: "#FFFFFF",
					text: "Перевозка и"
				}, {
					color: "#FFCC00",
					text: "доставка"
				}],
				description: "осуществляем перевозки и доставки посылок",
				lost: true
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_UContainer = _sfc_main$3;
			const _component_SectionTitle = title_default;
			const _component_UIcon = _sfc_main$5;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "section-advantages w-full mx-auto h-auto pt-5 pb-10 border-t border-t-gray-900/70 border-b border-b-primary/70" }, _attrs))} data-v-9677c5bf>`);
			_push(ssrRenderComponent(_component_UContainer, { class: "flex flex-col justify-start items-center gap-5" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_SectionTitle, { title: "Наши преимущества" }, null, _parent, _scopeId));
						_push(`<div class="lg:w-[70%] flex flex-col justify-center items-center gap-5" data-v-9677c5bf${_scopeId}><!--[-->`);
						ssrRenderList(advantages, (item, index) => {
							_push(`<!--[--><div class="item animation-box flex flex-row not-sm:justify-start sm:justify-center items-center gap-5 w-full" data-v-9677c5bf${_scopeId}>`);
							_push(ssrRenderComponent(_component_UIcon, {
								class: "text-white min-w-9 min-h-9 text-[4cqw]",
								name: item.icon
							}, null, _parent, _scopeId));
							_push(`<div data-v-9677c5bf${_scopeId}><div class="flex flex-row justify-start items-center gap-2 text-white" data-v-9677c5bf${_scopeId}><!--[-->`);
							ssrRenderList(item.message, (i) => {
								_push(`<span class="${ssrRenderClass(`uppercase sm:text-[16px] md:text-[24px] lg:text-[40px] text-[${i.color}]`)}" data-v-9677c5bf${_scopeId}>${ssrInterpolate(i.text)}</span>`);
							});
							_push(`<!--]--></div><div class="text-white sm:text-[10px] md:text-[14px] lg:text-[20px] text-left uppercase" data-v-9677c5bf${_scopeId}>${ssrInterpolate(item.description)}</div></div></div>`);
							if (!item.lost) _push(ssrRenderComponent(_component_UIcon, {
								class: "text-white text-[20px]",
								name: "i-lucide-arrow-down"
							}, null, _parent, _scopeId));
							else _push(`<!---->`);
							_push(`<!--]-->`);
						});
						_push(`<!--]--></div>`);
					} else return [createVNode(_component_SectionTitle, { title: "Наши преимущества" }), createVNode("div", { class: "lg:w-[70%] flex flex-col justify-center items-center gap-5" }, [(openBlock(true), createBlock(Fragment, null, renderList(advantages, (item, index) => {
						return openBlock(), createBlock(Fragment, { key: index }, [createVNode("div", { class: "item animation-box flex flex-row not-sm:justify-start sm:justify-center items-center gap-5 w-full" }, [createVNode(_component_UIcon, {
							class: "text-white min-w-9 min-h-9 text-[4cqw]",
							name: item.icon
						}, null, 8, ["name"]), createVNode("div", null, [createVNode("div", { class: "flex flex-row justify-start items-center gap-2 text-white" }, [(openBlock(true), createBlock(Fragment, null, renderList(item.message, (i) => {
							return openBlock(), createBlock("span", { class: `uppercase sm:text-[16px] md:text-[24px] lg:text-[40px] text-[${i.color}]` }, toDisplayString(i.text), 3);
						}), 256))]), createVNode("div", { class: "text-white sm:text-[10px] md:text-[14px] lg:text-[20px] text-left uppercase" }, toDisplayString(item.description), 1)])]), !item.lost ? (openBlock(), createBlock(_component_UIcon, {
							key: 0,
							class: "text-white text-[20px]",
							name: "i-lucide-arrow-down"
						})) : createCommentVNode("", true)], 64);
					}), 128))])];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/section/advantages.vue
var _sfc_setup$4 = advantages_vue_vue_type_script_setup_true_lang_default.setup;
advantages_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/section/advantages.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var advantages_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(advantages_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9677c5bf"]]), { __name: "SectionAdvantages" });
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fui%2Fpage-list.ts
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fui_2Fpage_list_default = {
	"base": "relative flex flex-col",
	"variants": { "divide": { "true": "*:not-last:after:absolute *:not-last:after:inset-x-1 *:not-last:after:bottom-0 *:not-last:after:bg-border *:not-last:after:h-px" } }
};
//#endregion
//#region node_modules/@nuxt/ui/dist/runtime/components/PageList.vue
var _sfc_main$1 = {
	__name: "UPageList",
	__ssrInlineRender: true,
	props: {
		as: {
			type: null,
			required: false
		},
		divide: {
			type: Boolean,
			required: false,
			default: false
		},
		class: {
			type: null,
			required: false
		},
		ui: {
			type: Object,
			required: false
		}
	},
	setup(__props) {
		const props = useComponentProps("pageList", __props);
		const appConfig = useAppConfig();
		const ui = computed(() => tv({
			extend: virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fui_2Fpage_list_default,
			...appConfig.ui?.pageList || {}
		}));
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Primitive), mergeProps({
				as: unref(props).as,
				role: "list",
				class: ui.value({
					class: [unref(props).ui?.base, unref(props).class],
					divide: unref(props).divide
				})
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
};
var _sfc_setup$3 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/@nuxt/ui/dist/runtime/components/PageList.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fui%2Fpage-card.ts
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fui_2Fpage_card_default = {
	"slots": {
		"root": "relative flex rounded-lg",
		"spotlight": "absolute inset-0 rounded-[inherit] pointer-events-none bg-default/90",
		"container": "relative flex flex-col flex-1 lg:grid gap-x-8 gap-y-4 p-4 sm:p-6",
		"wrapper": "flex flex-col flex-1 items-start",
		"header": "mb-4",
		"body": "flex-1",
		"footer": "pt-4 mt-auto",
		"leading": "inline-flex items-center mb-2.5",
		"leadingIcon": "size-5 shrink-0 text-primary",
		"title": "text-base text-pretty font-semibold text-highlighted",
		"description": "text-[15px] text-pretty"
	},
	"variants": {
		"orientation": {
			"horizontal": { "container": "lg:grid-cols-2 lg:items-center" },
			"vertical": { "container": "" }
		},
		"reverse": { "true": { "wrapper": "order-last" } },
		"variant": {
			"solid": {
				"root": "bg-inverted text-inverted",
				"title": "text-inverted",
				"description": "text-dimmed"
			},
			"outline": {
				"root": "bg-default ring ring-default",
				"description": "text-muted"
			},
			"soft": {
				"root": "bg-elevated/50",
				"description": "text-toned"
			},
			"subtle": {
				"root": "bg-elevated/50 ring ring-default",
				"description": "text-toned"
			},
			"ghost": { "description": "text-muted" },
			"naked": {
				"container": "p-0 sm:p-0",
				"description": "text-muted"
			}
		},
		"to": { "true": { "root": ["outline-primary/25 has-[>a:focus-visible]:outline-3", "transition"] } },
		"title": { "true": { "description": "mt-1" } },
		"highlight": { "true": { "root": "ring-2" } },
		"highlightColor": {
			"primary": "",
			"secondary": "",
			"success": "",
			"info": "",
			"warning": "",
			"error": "",
			"neutral": ""
		},
		"spotlight": { "true": { "root": "[--spotlight-size:400px] before:absolute before:-inset-px before:pointer-events-none before:rounded-[inherit] before:bg-[radial-gradient(var(--spotlight-size)_var(--spotlight-size)_at_calc(var(--spotlight-x,0px))_calc(var(--spotlight-y,0px)),var(--spotlight-color),transparent_70%)]" } },
		"spotlightColor": {
			"primary": "",
			"secondary": "",
			"success": "",
			"info": "",
			"warning": "",
			"error": "",
			"neutral": ""
		}
	},
	"compoundVariants": [
		{
			"variant": "solid",
			"to": true,
			"class": { "root": "hover:bg-inverted/90" }
		},
		{
			"variant": "outline",
			"to": true,
			"class": { "root": "hover:bg-elevated/50" }
		},
		{
			"variant": "soft",
			"to": true,
			"class": { "root": "hover:bg-elevated" }
		},
		{
			"variant": "subtle",
			"to": true,
			"class": { "root": "hover:bg-elevated" }
		},
		{
			"variant": "subtle",
			"to": true,
			"highlight": false,
			"class": { "root": "hover:ring-accented" }
		},
		{
			"variant": ["outline", "subtle"],
			"to": true,
			"highlight": false,
			"class": { "root": "has-[>a:focus-visible]:ring-primary" }
		},
		{
			"variant": "ghost",
			"to": true,
			"class": { "root": "hover:bg-elevated/50" }
		},
		{
			"highlightColor": "primary",
			"highlight": true,
			"class": { "root": "ring-primary" }
		},
		{
			"highlightColor": "secondary",
			"highlight": true,
			"class": { "root": "ring-secondary" }
		},
		{
			"highlightColor": "success",
			"highlight": true,
			"class": { "root": "ring-success" }
		},
		{
			"highlightColor": "info",
			"highlight": true,
			"class": { "root": "ring-info" }
		},
		{
			"highlightColor": "warning",
			"highlight": true,
			"class": { "root": "ring-warning" }
		},
		{
			"highlightColor": "error",
			"highlight": true,
			"class": { "root": "ring-error" }
		},
		{
			"highlightColor": "neutral",
			"highlight": true,
			"class": { "root": "ring-inverted" }
		},
		{
			"spotlightColor": "primary",
			"spotlight": true,
			"class": { "root": "[--spotlight-color:var(--ui-primary)]" }
		},
		{
			"spotlightColor": "secondary",
			"spotlight": true,
			"class": { "root": "[--spotlight-color:var(--ui-secondary)]" }
		},
		{
			"spotlightColor": "success",
			"spotlight": true,
			"class": { "root": "[--spotlight-color:var(--ui-success)]" }
		},
		{
			"spotlightColor": "info",
			"spotlight": true,
			"class": { "root": "[--spotlight-color:var(--ui-info)]" }
		},
		{
			"spotlightColor": "warning",
			"spotlight": true,
			"class": { "root": "[--spotlight-color:var(--ui-warning)]" }
		},
		{
			"spotlightColor": "error",
			"spotlight": true,
			"class": { "root": "[--spotlight-color:var(--ui-error)]" }
		},
		{
			"spotlightColor": "neutral",
			"spotlight": true,
			"class": { "root": "[--spotlight-color:var(--ui-bg-inverted)]" }
		}
	],
	"defaultVariants": {
		"variant": "outline",
		"highlightColor": "primary",
		"spotlightColor": "primary"
	}
};
//#endregion
//#region node_modules/@nuxt/ui/dist/runtime/components/PageCard.vue
var _sfc_main = /*@__PURE__*/ Object.assign({ inheritAttrs: false }, {
	__name: "UPageCard",
	__ssrInlineRender: true,
	props: {
		as: {
			type: null,
			required: false
		},
		icon: {
			type: null,
			required: false
		},
		title: {
			type: String,
			required: false
		},
		description: {
			type: String,
			required: false
		},
		orientation: {
			type: null,
			required: false,
			default: "vertical"
		},
		reverse: {
			type: Boolean,
			required: false
		},
		highlight: {
			type: Boolean,
			required: false
		},
		highlightColor: {
			type: null,
			required: false
		},
		spotlight: {
			type: Boolean,
			required: false
		},
		spotlightColor: {
			type: null,
			required: false
		},
		variant: {
			type: null,
			required: false
		},
		to: {
			type: null,
			required: false
		},
		target: {
			type: [
				String,
				Object,
				null
			],
			required: false
		},
		onClick: {
			type: Function,
			required: false
		},
		class: {
			type: null,
			required: false
		},
		ui: {
			type: Object,
			required: false
		}
	},
	setup(__props) {
		const _props = __props;
		const slots = useSlots();
		const props = useComponentProps("pageCard", _props);
		const cardRef = ref();
		const motionControl = pausableFilter();
		const appConfig = useAppConfig();
		const { elementX, elementY } = useMouseInElement(cardRef, { eventFilter: motionControl.eventFilter });
		const prefix = usePrefix();
		const spotlight = computed(() => props.spotlight && (elementX.value !== 0 || elementY.value !== 0));
		watch(() => props.spotlight, (value) => {
			if (value) motionControl.resume();
			else motionControl.pause();
		}, { immediate: true });
		const ui = computed(() => tv({
			extend: virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fui_2Fpage_card_default,
			...appConfig.ui?.pageCard || {}
		})({
			orientation: props.orientation,
			reverse: props.reverse,
			variant: props.variant,
			to: !!props.to || !!props.onClick,
			title: !!props.title || !!slots.title,
			highlight: props.highlight,
			highlightColor: props.highlightColor,
			spotlight: spotlight.value,
			spotlightColor: props.spotlightColor
		}));
		const ariaLabel = computed(() => {
			return (slots.title && getSlotChildrenText(slots.title()) || props.title || "Card link").trim();
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Primitive), mergeProps({
				ref_key: "cardRef",
				ref: cardRef,
				as: unref(props).as
			}, !unref(props).to ? _ctx.$attrs : {}, {
				"data-orientation": unref(props).orientation,
				"data-slot": _ctx.$attrs["data-slot"] ?? "root",
				class: ui.value.root({ class: [unref(props).ui?.root, unref(props).class] }),
				style: spotlight.value && {
					"--spotlight-x": `${unref(elementX)}px`,
					"--spotlight-y": `${unref(elementY)}px`
				},
				onClick: unref(props).onClick
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(props).spotlight) _push(`<div data-slot="spotlight" class="${ssrRenderClass(ui.value.spotlight({ class: unref(props).ui?.spotlight }))}"${_scopeId}></div>`);
						else _push(`<!---->`);
						_push(`<div data-slot="container" class="${ssrRenderClass(ui.value.container({ class: unref(props).ui?.container }))}"${_scopeId}>`);
						if (!!slots.header || unref(props).icon || !!slots.leading || !!slots.body || unref(props).title || !!slots.title || unref(props).description || !!slots.description || !!slots.footer) {
							_push(`<div data-slot="wrapper" class="${ssrRenderClass(ui.value.wrapper({ class: unref(props).ui?.wrapper }))}"${_scopeId}>`);
							if (!!slots.header) {
								_push(`<div data-slot="header" class="${ssrRenderClass(ui.value.header({ class: unref(props).ui?.header }))}"${_scopeId}>`);
								ssrRenderSlot(_ctx.$slots, "header", {}, null, _push, _parent, _scopeId);
								_push(`</div>`);
							} else _push(`<!---->`);
							if (unref(props).icon || !!slots.leading) {
								_push(`<div data-slot="leading" class="${ssrRenderClass(ui.value.leading({ class: unref(props).ui?.leading }))}"${_scopeId}>`);
								ssrRenderSlot(_ctx.$slots, "leading", { ui: ui.value }, () => {
									if (unref(props).icon) _push(ssrRenderComponent(_sfc_main$5, {
										name: unref(props).icon,
										"data-slot": "leadingIcon",
										class: ui.value.leadingIcon({ class: unref(props).ui?.leadingIcon })
									}, null, _parent, _scopeId));
									else _push(`<!---->`);
								}, _push, _parent, _scopeId);
								_push(`</div>`);
							} else _push(`<!---->`);
							if (!!slots.body || unref(props).title || !!slots.title || unref(props).description || !!slots.description) {
								_push(`<div data-slot="body" class="${ssrRenderClass(ui.value.body({ class: unref(props).ui?.body }))}"${_scopeId}>`);
								ssrRenderSlot(_ctx.$slots, "body", {}, () => {
									if (unref(props).title || !!slots.title) {
										_push(`<div data-slot="title" class="${ssrRenderClass(ui.value.title({ class: unref(props).ui?.title }))}"${_scopeId}>`);
										ssrRenderSlot(_ctx.$slots, "title", {}, () => {
											_push(`${ssrInterpolate(unref(props).title)}`);
										}, _push, _parent, _scopeId);
										_push(`</div>`);
									} else _push(`<!---->`);
									if (unref(props).description || !!slots.description) {
										_push(`<div data-slot="description" class="${ssrRenderClass(ui.value.description({ class: unref(props).ui?.description }))}"${_scopeId}>`);
										ssrRenderSlot(_ctx.$slots, "description", {}, () => {
											_push(`${ssrInterpolate(unref(props).description)}`);
										}, _push, _parent, _scopeId);
										_push(`</div>`);
									} else _push(`<!---->`);
								}, _push, _parent, _scopeId);
								_push(`</div>`);
							} else _push(`<!---->`);
							if (!!slots.footer) {
								_push(`<div data-slot="footer" class="${ssrRenderClass(ui.value.footer({ class: unref(props).ui?.footer }))}"${_scopeId}>`);
								ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push, _parent, _scopeId);
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(`</div>`);
						} else _push(`<!---->`);
						ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
						_push(`</div>`);
						if (unref(props).to) _push(ssrRenderComponent(_sfc_main$1$1, mergeProps({ "aria-label": ariaLabel.value }, {
							"to": unref(props).to,
							"target": unref(props).target,
							..._ctx.$attrs,
							"data-slot": void 0
						}, {
							class: unref(prefix)("focus:outline-none peer"),
							raw: ""
						}), {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<span class="${ssrRenderClass(unref(prefix)("absolute inset-0"))}" aria-hidden="true"${_scopeId}></span>`);
								else return [createVNode("span", {
									class: unref(prefix)("absolute inset-0"),
									"aria-hidden": "true"
								}, null, 2)];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
					} else return [
						unref(props).spotlight ? (openBlock(), createBlock("div", {
							key: 0,
							"data-slot": "spotlight",
							class: ui.value.spotlight({ class: unref(props).ui?.spotlight })
						}, null, 2)) : createCommentVNode("", true),
						createVNode("div", {
							"data-slot": "container",
							class: ui.value.container({ class: unref(props).ui?.container })
						}, [!!slots.header || unref(props).icon || !!slots.leading || !!slots.body || unref(props).title || !!slots.title || unref(props).description || !!slots.description || !!slots.footer ? (openBlock(), createBlock("div", {
							key: 0,
							"data-slot": "wrapper",
							class: ui.value.wrapper({ class: unref(props).ui?.wrapper })
						}, [
							!!slots.header ? (openBlock(), createBlock("div", {
								key: 0,
								"data-slot": "header",
								class: ui.value.header({ class: unref(props).ui?.header })
							}, [renderSlot(_ctx.$slots, "header")], 2)) : createCommentVNode("", true),
							unref(props).icon || !!slots.leading ? (openBlock(), createBlock("div", {
								key: 1,
								"data-slot": "leading",
								class: ui.value.leading({ class: unref(props).ui?.leading })
							}, [renderSlot(_ctx.$slots, "leading", { ui: ui.value }, () => [unref(props).icon ? (openBlock(), createBlock(_sfc_main$5, {
								key: 0,
								name: unref(props).icon,
								"data-slot": "leadingIcon",
								class: ui.value.leadingIcon({ class: unref(props).ui?.leadingIcon })
							}, null, 8, ["name", "class"])) : createCommentVNode("", true)])], 2)) : createCommentVNode("", true),
							!!slots.body || unref(props).title || !!slots.title || unref(props).description || !!slots.description ? (openBlock(), createBlock("div", {
								key: 2,
								"data-slot": "body",
								class: ui.value.body({ class: unref(props).ui?.body })
							}, [renderSlot(_ctx.$slots, "body", {}, () => [unref(props).title || !!slots.title ? (openBlock(), createBlock("div", {
								key: 0,
								"data-slot": "title",
								class: ui.value.title({ class: unref(props).ui?.title })
							}, [renderSlot(_ctx.$slots, "title", {}, () => [createTextVNode(toDisplayString(unref(props).title), 1)])], 2)) : createCommentVNode("", true), unref(props).description || !!slots.description ? (openBlock(), createBlock("div", {
								key: 1,
								"data-slot": "description",
								class: ui.value.description({ class: unref(props).ui?.description })
							}, [renderSlot(_ctx.$slots, "description", {}, () => [createTextVNode(toDisplayString(unref(props).description), 1)])], 2)) : createCommentVNode("", true)])], 2)) : createCommentVNode("", true),
							!!slots.footer ? (openBlock(), createBlock("div", {
								key: 3,
								"data-slot": "footer",
								class: ui.value.footer({ class: unref(props).ui?.footer })
							}, [renderSlot(_ctx.$slots, "footer")], 2)) : createCommentVNode("", true)
						], 2)) : createCommentVNode("", true), renderSlot(_ctx.$slots, "default")], 2),
						unref(props).to ? (openBlock(), createBlock(_sfc_main$1$1, mergeProps({
							key: 1,
							"aria-label": ariaLabel.value
						}, {
							"to": unref(props).to,
							"target": unref(props).target,
							..._ctx.$attrs,
							"data-slot": void 0
						}, {
							class: unref(prefix)("focus:outline-none peer"),
							raw: ""
						}), {
							default: withCtx(() => [createVNode("span", {
								class: unref(prefix)("absolute inset-0"),
								"aria-hidden": "true"
							}, null, 2)]),
							_: 1
						}, 16, ["aria-label", "class"])) : createCommentVNode("", true)
					];
				}),
				_: 3
			}, _parent));
		};
	}
});
var _sfc_setup$2 = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/@nuxt/ui/dist/runtime/components/PageCard.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
//#endregion
//#region app/components/section/questions.vue?vue&type=script&setup=true&lang.ts
var questions_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "questions",
	__ssrInlineRender: true,
	setup(__props) {
		const items = [
			{
				label: "Забираете ли Вы пассажиров из поселков и деревень?",
				content: "Да, конечно. Мы так же работаем по таким населенным пунктам как Ермолаево, Алексеевка, Бальза, Бахмут, Шабагиш, Старая и Новая Отрада и другие пункты Куюргазинского района."
			},
			{
				label: "В какое время работает диспетчер?",
				content: "Диспетчер принимает заявки круглосуточно. И предоставляет полную и актуальную информацию."
			},
			{
				label: "Какие конечные пункты поездок?",
				content: "Мы довозим до вокзалов, центров, больниц, а так же до конкретных адресов в крупных городах Республики Башкортостан."
			},
			{
				label: "Как оплачивается багаж?",
				content: "Первая сумка - бесплатно. За остальные взимается плата которую всегда можно узнать у диспетчера."
			},
			{
				label: "Перевозите ли Вы посылки?",
				content: "Да, мы перевозим посылки до определенных габаритов которые можно уточнить у диспетчера."
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_UContainer = _sfc_main$3;
			const _component_SectionTitle = title_default;
			const _component_UPageList = _sfc_main$1;
			const _component_UPageCard = _sfc_main;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "section-questions w-full mx-auto h-auto pt-5 pb-10" }, _attrs))} data-v-28f06034>`);
			_push(ssrRenderComponent(_component_UContainer, { class: "flex flex-col justify-center items-center gap-5" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_SectionTitle, { title: "Популярные вопросы" }, null, _parent, _scopeId));
						_push(`<div class="w-full animation-box flex flex-col justify-start items-center pt-10 gap-10" data-v-28f06034${_scopeId}>`);
						_push(ssrRenderComponent(_component_UPageList, { class: "questions" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(items, (item, index) => {
										_push(ssrRenderComponent(_component_UPageCard, {
											key: ("useId" in _ctx ? _ctx.useId : unref(useId))(),
											variant: "ghost",
											class: ["rounded-none", { "border-b border-b-gray-200": index !== items.length - 1 }]
										}, {
											body: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`<h3 class="text-xl mb-5" data-v-28f06034${_scopeId}>${ssrInterpolate(item.label)}</h3><p class="text-sm" data-v-28f06034${_scopeId}>${ssrInterpolate(item.content)}</p>`);
												else return [createVNode("h3", { class: "text-xl mb-5" }, toDisplayString(item.label), 1), createVNode("p", { class: "text-sm" }, toDisplayString(item.content), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [(openBlock(), createBlock(Fragment, null, renderList(items, (item, index) => {
									return createVNode(_component_UPageCard, {
										key: ("useId" in _ctx ? _ctx.useId : unref(useId))(),
										variant: "ghost",
										class: ["rounded-none", { "border-b border-b-gray-200": index !== items.length - 1 }]
									}, {
										body: withCtx(() => [createVNode("h3", { class: "text-xl mb-5" }, toDisplayString(item.label), 1), createVNode("p", { class: "text-sm" }, toDisplayString(item.content), 1)]),
										_: 2
									}, 1032, ["class"]);
								}), 64))];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode(_component_SectionTitle, { title: "Популярные вопросы" }), createVNode("div", { class: "w-full animation-box flex flex-col justify-start items-center pt-10 gap-10" }, [createVNode(_component_UPageList, { class: "questions" }, {
						default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(items, (item, index) => {
							return createVNode(_component_UPageCard, {
								key: ("useId" in _ctx ? _ctx.useId : unref(useId))(),
								variant: "ghost",
								class: ["rounded-none", { "border-b border-b-gray-200": index !== items.length - 1 }]
							}, {
								body: withCtx(() => [createVNode("h3", { class: "text-xl mb-5" }, toDisplayString(item.label), 1), createVNode("p", { class: "text-sm" }, toDisplayString(item.content), 1)]),
								_: 2
							}, 1032, ["class"]);
						}), 64))]),
						_: 1
					})])];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/section/questions.vue
var _sfc_setup$1 = questions_vue_vue_type_script_setup_true_lang_default.setup;
questions_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/section/questions.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var questions_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(questions_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-28f06034"]]), { __name: "SectionQuestions" });
//#endregion
//#region app/pages/index.vue?vue&type=script&setup=true&lang.ts
var __nuxt_component_3_lazy = defineAsyncComponent(() => import('./order-DKklrKJS.mjs').then((c) => c.default || c));
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta$1({
			title: "Заказать такси из Кумертау - Уфа, Мелеуз - Уфа, Салават - Уфа. А так же из Уфы в Кумертау, Мелеуз и Салават",
			description: "Такси Кумертау - Уфа, Мелеуз - Уфа, Салават - Уфа | Такси Express - быстро, комфортно и надежно. Закажите такси онлайн и наслаждайтесь поездкой!",
			ogTitle: "Заказать такси из Кумертау - Уфа, Мелеуз - Уфа, Салават - Уфа. А так же из Уфы в Кумертау, Мелеуз и Салават",
			ogDescription: "Такси Кумертау - Уфа, Мелеуз - Уфа, Салават - Уфа | Такси Express - быстро, комфортно и надежно. Закажите такси онлайн и наслаждайтесь поездкой!",
			ogImage: "https://taxi-express.su/images/preview.png",
			ogUrl: "https://taxi-express.su",
			ogType: "website",
			ogLocale: "ru_RU",
			twitterCard: "summary_large_image"
		});
		useHead$1({ script: [{
			type: "application/ld+json",
			innerHTML: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "LocalBusiness",
				name: "Такси Экспресс",
				url: "https://taxi-express.su",
				telephone: "+7-917-766-68-33",
				address: {
					"@type": "PostalAddress",
					addressLocality: "Кумертау",
					addressCountry: "RU"
				},
				openingHours: "Mo-Su 00:00-24:00",
				priceRange: "₽"
			})
		}] });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_SectionWelcome = welcome_default;
			const _component_SectionAdvantages = advantages_default;
			const _component_SectionQuestions = questions_default;
			const _component_LazySectionOrder = __nuxt_component_3_lazy;
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_SectionWelcome, null, null, _parent));
			_push(ssrRenderComponent(_component_SectionAdvantages, null, null, _parent));
			_push(ssrRenderComponent(_component_SectionQuestions, null, null, _parent));
			_push(ssrRenderComponent(_component_LazySectionOrder, null, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
//#endregion
//#region app/pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = index_vue_vue_type_script_setup_true_lang_default;

export { pages_default as default };
