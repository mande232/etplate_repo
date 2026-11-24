import { r as reactExports } from "./react.mjs";
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var DirectionContext$1 = reactExports.createContext(void 0);
function useDirection$1(localDir) {
  const globalDir = reactExports.useContext(DirectionContext$1);
  return localDir || globalDir || "ltr";
}
__name(useDirection$1, "useDirection");
var DirectionContext = reactExports.createContext(void 0);
function useDirection(localDir) {
  const globalDir = reactExports.useContext(DirectionContext);
  return localDir || globalDir || "ltr";
}
export {
  useDirection as a,
  useDirection$1 as u
};
