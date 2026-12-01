import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { aR as cn } from "./router-Dl6hUJaj.mjs";
import { s as ChevronDown } from "../_libs/lucide-react.mjs";
function isElementOfType(child, type) {
  return reactExports.isValidElement(child) && child.type === type;
}
function SelectTrigger(_props) {
  return null;
}
SelectTrigger.displayName = "SelectTrigger";
function SelectValue(_props) {
  return null;
}
SelectValue.displayName = "SelectValue";
function SelectContent(_props) {
  return null;
}
SelectContent.displayName = "SelectContent";
function SelectItem(_props) {
  return null;
}
SelectItem.displayName = "SelectItem";
function SelectGroup({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
SelectGroup.displayName = "SelectGroup";
function collectItems(node, into) {
  reactExports.Children.forEach(node, (child) => {
    if (!reactExports.isValidElement(child)) return;
    if (child.type === SelectItem) {
      const props = child.props;
      into.push({
        value: String(props.value),
        label: props.children,
        disabled: props.disabled
      });
      return;
    }
    if (child.type === SelectGroup || child.type === SelectContent) {
      collectItems(child.props.children, into);
      return;
    }
    const nested = child.props?.children;
    if (nested) collectItems(nested, into);
  });
}
function findTriggerMeta(children) {
  let className;
  let placeholder;
  let id;
  reactExports.Children.forEach(children, (child) => {
    if (!isElementOfType(child, SelectTrigger) || !reactExports.isValidElement(child)) return;
    const props = child.props;
    className = props.className;
    id = props.id;
    reactExports.Children.forEach(props.children, (inner) => {
      if (!isElementOfType(inner, SelectValue) || !reactExports.isValidElement(inner)) return;
      placeholder = inner.props.placeholder;
    });
  });
  return { className, placeholder, id };
}
function Select({
  value,
  defaultValue,
  onValueChange,
  disabled,
  children,
  name
}) {
  const items = [];
  collectItems(children, items);
  const trigger = findTriggerMeta(children);
  const isControlled = value !== void 0;
  const [uncontrolled, setUncontrolled] = reactExports.useState(defaultValue ?? "");
  const current = isControlled ? value ?? "" : uncontrolled;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        id: trigger.id,
        name,
        disabled,
        value: current,
        onChange: (event) => {
          const next = event.target.value;
          if (!isControlled) setUncontrolled(next);
          onValueChange?.(next);
        },
        className: cn(
          "flex h-9 w-full appearance-none items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent py-2 pl-3 pr-9 text-sm shadow-sm ring-offset-background cursor-pointer focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          trigger.className
        ),
        children: [
          trigger.placeholder ? /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: current !== "", children: trigger.placeholder }) : null,
          items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: item.value, disabled: item.disabled, children: typeof item.label === "string" || typeof item.label === "number" ? item.label : item.value }, item.value))
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 opacity-50" })
  ] });
}
Select.displayName = "Select";
const Table = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-full overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { ref, className: cn("w-full caption-bottom text-sm", className), ...props }) })
);
Table.displayName = "Table";
const TableHeader = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { ref, className: cn("[&_tr]:border-b", className), ...props }));
TableHeader.displayName = "TableHeader";
const TableBody = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { ref, className: cn("[&_tr:last-child]:border-0", className), ...props }));
TableBody.displayName = "TableBody";
const TableFooter = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "tfoot",
  {
    ref,
    className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
    ...props
  }
));
TableFooter.displayName = "TableFooter";
const TableRow = reactExports.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      ref,
      className: cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      ),
      ...props
    }
  )
);
TableRow.displayName = "TableRow";
const TableHead = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "th",
  {
    ref,
    className: cn(
      "h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableHead.displayName = "TableHead";
const TableCell = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "td",
  {
    ref,
    className: cn(
      "p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    ),
    ...props
  }
));
TableCell.displayName = "TableCell";
const TableCaption = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { ref, className: cn("mt-4 text-sm text-muted-foreground", className), ...props }));
TableCaption.displayName = "TableCaption";
export {
  Select as S,
  Table as T,
  SelectTrigger as a,
  SelectValue as b,
  SelectContent as c,
  SelectItem as d,
  TableHeader as e,
  TableRow as f,
  TableHead as g,
  TableBody as h,
  TableCell as i
};
