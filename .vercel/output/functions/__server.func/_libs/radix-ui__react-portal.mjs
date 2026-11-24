import { r as reactExports, j as jsxRuntimeExports } from "./react.mjs";
import { a as ReactDOM, r as reactDomExports } from "./react-dom.mjs";
import { f as Primitive, a as Primitive$1, c as Primitive$2 } from "./radix-ui__react-primitive.mjs";
import { u as useLayoutEffect2, a as useLayoutEffect2$1, b as useLayoutEffect2$2 } from "./@radix-ui/react-use-layout-effect+[...].mjs";
var PORTAL_NAME$1 = "Portal";
var Portal$2 = reactExports.forwardRef((props, forwardedRef) => {
  const { container: containerProp, ...portalProps } = props;
  const [mounted, setMounted] = reactExports.useState(false);
  useLayoutEffect2(() => setMounted(true), []);
  const container = containerProp || mounted && globalThis?.document?.body;
  return container ? ReactDOM.createPortal(/* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.div, { ...portalProps, ref: forwardedRef }), container) : null;
});
Portal$2.displayName = PORTAL_NAME$1;
var PORTAL_NAME = "Portal";
var Portal$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { container: containerProp, ...portalProps } = props;
  const [mounted, setMounted] = reactExports.useState(false);
  useLayoutEffect2$1(() => setMounted(true), []);
  const container = containerProp || mounted && globalThis?.document?.body;
  return container ? reactDomExports.createPortal(/* @__PURE__ */ jsxRuntimeExports.jsx(Primitive$1.div, { ...portalProps, ref: forwardedRef }), container) : null;
});
Portal$1.displayName = PORTAL_NAME;
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var Portal = /* @__PURE__ */ reactExports.forwardRef(
  /* @__PURE__ */ __name(function Portal2(props, forwardedRef) {
    const { container: containerProp, ...portalProps } = props;
    const [mounted, setMounted] = reactExports.useState(false);
    useLayoutEffect2$2(() => setMounted(true), []);
    const container = containerProp || mounted && globalThis?.document?.body;
    return container ? reactDomExports.createPortal(/* @__PURE__ */ jsxRuntimeExports.jsx(Primitive$2.div, { ...portalProps, ref: forwardedRef }), container) : null;
  }, "Portal")
);
export {
  Portal$2 as P,
  Portal$1 as a,
  Portal as b
};
