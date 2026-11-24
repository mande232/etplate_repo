import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a6 as useT, b as useLang, l as useStockManagementModule, i as useModuleRecords, cp as RECIPES, P as PageHeader, D as Stat, aA as selectText, G as Chip, L as formatETB } from "./router-Vb911OjB.mjs";
import "../_libs/sonner.mjs";
import { k as Plus, X } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-effect-event+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/react-day-picker.mjs";
import "../_libs/date-fns__tz.mjs";
import "../_libs/date-fns.mjs";
const CATEGORY_OPTIONS = ["Mains", "Starters", "Breakfast", "Drinks", "Desserts"];
function Recipes() {
  const t = useT();
  const lang = useLang();
  const stockModule = useStockManagementModule();
  const {
    records: recipes,
    setRecords: setRecipes
  } = useModuleRecords("recipes", RECIPES.map((r) => ({
    ...r
  })));
  const [selected, setSelected] = reactExports.useState(null);
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const avgMargin = recipes.length ? recipes.reduce((sum, recipe) => sum + (recipe.salePrice > 0 ? (recipe.salePrice - recipe.totalCost) / recipe.salePrice * 100 : 0), 0) / recipes.length : 0;
  const highCost = recipes.filter((recipe) => recipe.salePrice > 0 && recipe.totalCost / recipe.salePrice > 0.4);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { title: t("Recipes & Food Cost", "የአሰራር እና የምግብ ወጪ"), subtitle: t(`${recipes.length} recipes · avg margin ${avgMargin.toFixed(1)}%`, `${recipes.length} የአሰራር አዘገጃጀቶች · አማካይ ማርጅን ${avgMargin.toFixed(1)}%`), action: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowAdd(true), className: "h-10 px-4 rounded-lg bg-ember text-ember-foreground text-sm font-medium inline-flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
      t("Add recipe", "አዲስ አሰራር")
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Recipes", "አሰራሮች"), value: `${recipes.length}`, icon: "BookOpen" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Avg margin", "አማካይ ማርጅን"), value: `${avgMargin.toFixed(1)}%`, tone: "teff", icon: "TrendingUp" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("High food cost", "ከፍተኛ የምግብ ወጪ"), value: `${highCost.length}`, tone: "gold", icon: "AlertTriangle", hint: t(">40% cost ratio", ">40% የወጪ መጠን") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: t("Target food cost", "የወጪ መደበኛ ግብ"), value: "≤35%", icon: "Target" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid lg:grid-cols-2 gap-4", children: recipes.map((recipe) => {
      const margin = recipe.salePrice > 0 ? (recipe.salePrice - recipe.totalCost) / recipe.salePrice * 100 : 0;
      const costRatio = recipe.salePrice > 0 ? recipe.totalCost / recipe.salePrice * 100 : 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card !p-5 cursor-pointer hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5 transition-all rounded-2xl", onClick: () => setSelected(recipe), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: selectText(lang, recipe.name_en, recipe.name_am) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              recipe.category,
              " · ",
              t("yield", "ውጤት"),
              " ",
              recipe.yieldQty,
              " ",
              recipe.yieldUnit
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: margin >= 65 ? "teff" : margin >= 50 ? "gold" : "destructive", children: [
            margin.toFixed(0),
            "% ",
            t("margin", "ማርጅን")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 text-center mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Ingredients", "ንጥረ ነገሮች") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: recipe.ingredients.length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Cost", "ወጪ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold font-mono", children: formatETB(recipe.totalCost) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-surface-2 p-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Sale price", "የሽያጭ ዋጋ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold font-mono", children: formatETB(recipe.salePrice) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("Food cost ratio", "የምግብ ወጪ መጠን") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              costRatio.toFixed(1),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full bg-surface-2 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-full rounded-full transition-all ${costRatio > 40 ? "bg-destructive" : costRatio > 30 ? "bg-gold" : "bg-teff"}`, style: {
            width: `${Math.min(costRatio, 100)}%`
          } }) })
        ] })
      ] }, recipe.id);
    }) }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(RecipeEditor, { recipe: selected, stockItems: stockModule.items, onClose: () => setSelected(null), onSave: (recipe) => {
      setRecipes((prev) => prev.map((item) => item.id === recipe.id ? recipe : item));
      setSelected(null);
    }, onDelete: (id) => {
      setRecipes((prev) => prev.filter((item) => item.id !== id));
      setSelected(null);
    } }),
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(RecipeEditor, { stockItems: stockModule.items, onClose: () => setShowAdd(false), onSave: (recipe) => {
      setRecipes((prev) => [...prev, recipe]);
      setShowAdd(false);
    } })
  ] });
}
function RecipeEditor({
  recipe,
  stockItems,
  onClose,
  onSave,
  onDelete
}) {
  const t = useT();
  const blank = {
    id: `rec${Date.now()}`,
    name_en: "",
    name_am: "",
    category: "Mains",
    yieldQty: 1,
    yieldUnit: "portion",
    ingredients: [],
    totalCost: 0,
    salePrice: 0
  };
  const [r, setR] = reactExports.useState(recipe ? {
    ...recipe,
    ingredients: recipe.ingredients.map((ingredient) => ({
      ...ingredient
    }))
  } : blank);
  const totalCost = r.ingredients.reduce((sum, ingredient) => sum + ingredient.cost, 0);
  const margin = r.salePrice > 0 ? (r.salePrice - totalCost) / r.salePrice * 100 : 0;
  function addIngredient() {
    setR((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, {
        name: "",
        qty: 0,
        unit: "kg",
        cost: 0
      }]
    }));
  }
  function updateIng(idx, field, value) {
    setR((prev) => ({
      ...prev,
      ingredients: prev.ingredients.map((ingredient, i) => i === idx ? {
        ...ingredient,
        [field]: value
      } : ingredient)
    }));
  }
  function removeIng(idx) {
    setR((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== idx)
    }));
  }
  function submit() {
    if (!r.name_en) return;
    onSave({
      ...r,
      totalCost
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-card max-w-2xl w-full !p-6 max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: recipe ? t("Edit Recipe", "አሰራር አስተካክል") : t("New Recipe", "አዲስ አሰራር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "size-8 grid place-items-center rounded-lg hover:bg-surface-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Name (English)", "ስም (እንግሊዝኛ)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: r.name_en, onChange: (e) => setR({
          ...r,
          name_en: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Name (አማርኛ)", "ስም (አማርኛ)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: r.name_am, onChange: (e) => setR({
          ...r,
          name_am: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Category", "ምድብ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: r.category, onChange: (e) => setR({
          ...r,
          category: e.target.value
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none", children: CATEGORY_OPTIONS.map((category) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: category, children: category }, category)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Sale price (ETB)", "የሽያጭ ዋጋ (ብር)") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, value: r.salePrice, onChange: (e) => setR({
          ...r,
          salePrice: Number(e.target.value)
        }), className: "w-full mt-1 h-9 px-3 rounded-lg border border-border bg-card text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring/40" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: t("Bill of Materials", "የንጥረ-ነገሮች ዝርዝር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: addIngredient, className: "h-7 px-3 rounded-lg bg-ember/10 text-ember text-xs font-medium hover:bg-ember/20 transition-colors inline-flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3" }),
        t("Add ingredient", "ንጥረ ነገር ጨምር")
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-4", children: [
      r.ingredients.map((ingredient, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_80px_60px_80px_32px] gap-2 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: ingredient.name, onChange: (e) => updateIng(idx, "name", e.target.value), className: "h-8 px-2 rounded-lg border border-border bg-card text-xs focus:outline-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: t("Select…", "ይምረጡ…") }),
          stockItems.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s.name, children: s.name }, s.id))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, step: 0.01, value: ingredient.qty, onChange: (e) => updateIng(idx, "qty", Number(e.target.value)), placeholder: t("Qty", "መጠን"), className: "h-8 px-2 rounded-lg border border-border bg-card text-xs font-mono focus:outline-none text-center" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: ingredient.unit, onChange: (e) => updateIng(idx, "unit", e.target.value), placeholder: t("Unit", "ክፍል"), className: "h-8 px-2 rounded-lg border border-border bg-card text-xs focus:outline-none text-center" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 0, value: ingredient.cost, onChange: (e) => updateIng(idx, "cost", Number(e.target.value)), placeholder: t("Cost", "ወጪ"), className: "h-8 px-2 rounded-lg border border-border bg-card text-xs font-mono focus:outline-none text-center" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeIng(idx), className: "size-8 grid place-items-center rounded-lg hover:bg-destructive/10 hover:text-destructive transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" }) })
      ] }, idx)),
      r.ingredients.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground text-center py-4 border border-dashed border-border rounded-lg", children: t('No ingredients yet — click "Add ingredient"', 'አሁን ንጥረ ነገር የለም — "ንጥረ ነገር ጨምር" ይጫኑ') })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 mb-5 p-3 rounded-xl bg-surface-2 text-sm text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Total cost", "ጠቅላላ ወጪ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold font-mono", children: formatETB(totalCost) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Sale price", "የሽያጭ ዋጋ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold font-mono", children: formatETB(r.salePrice) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t("Margin", "ማርጅን") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `font-semibold ${margin >= 60 ? "text-teff" : margin >= 40 ? "text-gold-foreground" : "text-destructive"}`, children: [
          margin.toFixed(1),
          "%"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      recipe && onDelete && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onDelete(recipe.id), className: "h-10 px-4 rounded-lg border border-destructive/30 text-destructive text-sm hover:bg-destructive/5 transition-colors", children: t("Delete", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "flex-1 h-10 rounded-lg border border-border bg-card text-sm hover:bg-surface-2", children: t("Cancel", "ሰርዝ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, className: "flex-1 h-10 rounded-lg bg-ember text-ember-foreground text-sm font-semibold", children: t("Save recipe", "አሰራር አስቀምጥ") })
    ] })
  ] }) });
}
export {
  Recipes as component
};
