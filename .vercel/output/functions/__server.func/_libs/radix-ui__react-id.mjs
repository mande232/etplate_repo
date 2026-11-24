import { r as reactExports, b as React } from "./react.mjs";
import { u as useLayoutEffect2, a as useLayoutEffect2$1, b as useLayoutEffect2$2, c as useLayoutEffect2$3 } from "./@radix-ui/react-use-layout-effect+[...].mjs";
var useReactId$3 = React[" useId ".trim().toString()] || (() => void 0);
var count$3 = 0;
function useId$3(deterministicId) {
  const [id, setId] = reactExports.useState(useReactId$3());
  useLayoutEffect2(() => {
    setId((reactId) => reactId ?? String(count$3++));
  }, [deterministicId]);
  return deterministicId || (id ? `radix-${id}` : "");
}
var useReactId$2 = React[" useId ".trim().toString()] || (() => void 0);
var count$2 = 0;
function useId$2(deterministicId) {
  const [id, setId] = reactExports.useState(useReactId$2());
  useLayoutEffect2$1(() => {
    setId((reactId) => reactId ?? String(count$2++));
  }, [deterministicId]);
  return deterministicId || (id ? `radix-${id}` : "");
}
var __defProp$1 = Object.defineProperty;
var __name$1 = (target, value) => __defProp$1(target, "name", { value, configurable: true });
var useReactId$1 = React[" useId ".trim().toString()] || (() => void 0);
var count$1 = 0;
function useId$1(deterministicId) {
  const [id, setId] = reactExports.useState(useReactId$1());
  useLayoutEffect2$2(() => {
    if (!deterministicId) setId((reactId) => reactId ?? String(count$1++));
  }, [deterministicId]);
  return deterministicId || (id ? `radix-${id}` : "");
}
__name$1(useId$1, "useId");
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var useReactId = React[" useId ".trim().toString()] || (() => void 0);
var count = 0;
function useId(deterministicId) {
  const [id, setId] = reactExports.useState(useReactId());
  useLayoutEffect2$3(() => {
    if (!deterministicId) setId((reactId) => reactId ?? String(count++));
  }, [deterministicId]);
  return deterministicId || (id ? `radix-${id}` : "");
}
__name(useId, "useId");
export {
  useId$2 as a,
  useId$1 as b,
  useId as c,
  useId$3 as u
};
