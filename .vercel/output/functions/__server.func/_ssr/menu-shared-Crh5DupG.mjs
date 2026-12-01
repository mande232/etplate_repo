import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { p as Icons, a4 as Circle } from "../_libs/lucide-react.mjs";
import { aw as stationIconName } from "./router-Dl6hUJaj.mjs";
function buildPaginationSteps(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  const pages = /* @__PURE__ */ new Set([1, totalPages]);
  if (currentPage <= 4) {
    for (let page = 2; page <= Math.min(5, totalPages - 1); page += 1) pages.add(page);
  } else if (currentPage >= totalPages - 3) {
    for (let page = Math.max(2, totalPages - 4); page <= totalPages - 1; page += 1) pages.add(page);
  } else {
    for (let page = currentPage - 1; page <= currentPage + 1; page += 1) pages.add(page);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.reduce((result, page) => {
    const last = result[result.length - 1];
    if (typeof last === "number" && page - last > 1) result.push("ellipsis");
    result.push(page);
    return result;
  }, []);
}
function StationIcon({ station, className }) {
  const Cmp = Icons[stationIconName(station)] ?? Circle;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Cmp, { className });
}
const MENU_TABS = [
  { id: "items", labelEn: "Items", labelAm: "እቃዎች" },
  { id: "categories", labelEn: "Categories", labelAm: "ምድቦች" },
  { id: "export", labelEn: "Export", labelAm: "ላክ" }
];
function downloadTextFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
export {
  MENU_TABS as M,
  StationIcon as S,
  buildPaginationSteps as b,
  downloadTextFile as d
};
