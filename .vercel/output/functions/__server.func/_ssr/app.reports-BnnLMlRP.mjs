import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, c as useStore, p as useStockManagementModule, cV as useDailyPurchasesModule, R as ROLE_NAV, ae as useT, a as useLang, cQ as fetchReportHistory, P as PageHeader, aj as RealtimeBadge, Q as Chip, cO as Button, O as Card, aI as selectText, N as Stat, ah as resolveDateRange$1, aa as summarizeSalesWithPayments, ab as groupSalesByHour, ac as groupPaymentsByHour, cy as groupSalesByDate, cz as groupSalesByWeek, cA as groupExpensesByCategory, a2 as groupSalesByStation, cB as groupSalesByCategory, a0 as groupSalesByProduct, cC as buildPosIntegratedReports, L as isFinalOrderStatus, bh as displayPaymentStatus, cD as buildStockDashboardSummary, cF as DEFAULT_INVENTORY_SETTINGS, cE as buildStockValuationReport, cG as buildStockMovementSummary, cH as buildConsumptionReport, cI as buildExpiryAlerts, cJ as buildCountVarianceReport, cK as buildPurchaseOrderReceivingReport, cL as buildApprovalActivityReport, cR as exportRowsToCsv, cS as exportRowsToXlsx, cT as downloadXlsxBytes, cU as openInventoryPrintReport, cM as weekStartKeyFromDateKey, ag as loadSystemSettings, cN as STOCK_LOCATIONS, z as dateKey, a6 as filterSalesByDate, a7 as filterExpensesByDate, a9 as filterPaymentsByDate, X as formatETB, cP as orderReportDayKey, a$ as orderOutstandingAmount, aR as cn, aZ as parseOrderDayKey } from "./router-Dl6hUJaj.mjs";
import { D as Download, a$ as FileSpreadsheet, ao as Printer, o as Search, X, b0 as Construction, p as Icons, F as FileText, e as ClipboardList, k as Plus, J as ChevronLeft, G as ChevronRight, aB as SlidersHorizontal, b1 as Bookmark, b2 as ArrowUp, z as ArrowDown, b3 as ArrowUpDown } from "../_libs/lucide-react.mjs";
import { C as ChartContainer, a as ChartTooltip, b as ChartTooltipContent } from "./chart-CygYQlzI.mjs";
import { D as DateRangePicker } from "./date-range-picker-q2Gia-_z.mjs";
import { a as activeBranchNames, l as loadCachedBranches } from "./branches-DZjMfi2v.mjs";
import { R as Root2, L as List, T as Trigger, C as Content } from "../_libs/radix-ui__react-tabs.mjs";
import "../_libs/sonner.mjs";
import { B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, a as Bar } from "../_libs/recharts.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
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
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-use-is-hydrated+[...].mjs";
import "../_libs/lodash.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const REPORT_CATEGORIES = [
  { id: "executive", titleEn: "Executive", titleAm: "አስፈፃሚ", icon: "LayoutDashboard" },
  { id: "sales", titleEn: "Sales", titleAm: "ሽያጭ", icon: "TrendingUp" },
  { id: "orders", titleEn: "Orders", titleAm: "ትዕዛዞች", icon: "ClipboardList" },
  { id: "payments", titleEn: "Payments", titleAm: "ክፍያዎች", icon: "Wallet" },
  { id: "inventory", titleEn: "Inventory", titleAm: "ክምችት", icon: "Warehouse" },
  { id: "purchasing", titleEn: "Purchasing", titleAm: "ግዢ", icon: "Truck" },
  { id: "kitchen", titleEn: "Kitchen & Stations", titleAm: "ኩሽና እና ጣቢያዎች", icon: "ChefHat" },
  { id: "tables", titleEn: "Tables & Reservations", titleAm: "ጠረጴዛዎች", icon: "LayoutGrid" },
  { id: "staff", titleEn: "Staff", titleAm: "ሰራተኞች", icon: "IdCard" },
  { id: "customers", titleEn: "Customers", titleAm: "ደንበኞች", icon: "Users" },
  { id: "financial", titleEn: "Financial", titleAm: "ፋይናንስ", icon: "BadgeDollarSign" },
  { id: "branches", titleEn: "Branches", titleAm: "ቅርንጫፎች", icon: "Building2" },
  { id: "audit", titleEn: "Audit", titleAm: "ኦዲት", icon: "ShieldCheck" }
];
const salesFilters = ["dateRange", "branch", "station", "category", "cashier", "waiter", "area"];
const orderFilters = ["dateRange", "orderStatus", "paymentStatus", "area", "table", "waiter", "cashier", "station"];
const paymentFilters = ["dateRange", "paymentMethod", "paymentStatus", "cashier", "waiter"];
const inventoryFilters = ["dateRange", "inventoryLocation", "department", "category"];
const REPORT_DEFS = [
  // Executive — enabled
  {
    id: "business-summary",
    category: "executive",
    titleEn: "Business Summary",
    titleAm: "የንግድ ማጠቃለያ",
    descriptionEn: "Revenue, profit, orders, and payments overview",
    descriptionAm: "ገቢ፣ ትርፍ፣ ትዕዛዞች እና ክፍያዎች",
    filters: ["dateRange", "branch"],
    enabled: true
  },
  {
    id: "daily-ops-summary",
    category: "executive",
    titleEn: "Daily Operations Summary",
    titleAm: "የዕለት ክወና ማጠቃለያ",
    descriptionEn: "Today's sales, pending payments, and stock alerts",
    descriptionAm: "የዛሬ ሽያጭ፣ በመጠባበቅ ያሉ ክፍያዎች",
    filters: ["dateRange", "branch"],
    enabled: true
  },
  {
    id: "revenue-profitability",
    category: "executive",
    titleEn: "Revenue and Profitability",
    titleAm: "ገቢ እና ትርፋማነት",
    descriptionEn: "Gross/net sales and margin trends",
    descriptionAm: "ጠቅላላ/ተጣራ ሽያጭ እና ህዳግ",
    filters: ["dateRange"],
    enabled: true
  },
  {
    id: "branch-comparison",
    category: "executive",
    titleEn: "Branch Comparison",
    titleAm: "የቅርንጫፍ ንጽጽር",
    descriptionEn: "Compare branch performance",
    descriptionAm: "የቅርንጫፍ አፈጻጸም ንጽጽር",
    filters: ["dateRange"],
    enabled: false
  },
  {
    id: "management-kpi",
    category: "executive",
    titleEn: "Management KPI Report",
    titleAm: "የአስተዳደር KPI",
    descriptionEn: "Key management indicators",
    descriptionAm: "ቁልፍ የአስተዳደር አመልካቾች",
    filters: ["dateRange"],
    enabled: false
  },
  // Sales — enabled core set
  {
    id: "daily-sales",
    category: "sales",
    titleEn: "Daily Sales",
    titleAm: "የዕለት ሽያጭ",
    descriptionEn: "Sold, paid, unpaid, orders and items for the day",
    descriptionAm: "የዕለቱ ሽያጭ፣ ክፍያ፣ ቀሪ፣ ትዕዛዞች እና እቃዎች",
    filters: salesFilters,
    enabled: true
  },
  {
    id: "weekly-sales",
    category: "sales",
    titleEn: "Weekly Sales",
    titleAm: "ሳምንታዊ ሽያጭ",
    descriptionEn: "Sold, paid, unpaid, orders and items for the week",
    descriptionAm: "የሳምንቱ ሽያጭ፣ ክፍያ፣ ቀሪ፣ ትዕዛዞች እና እቃዎች",
    filters: salesFilters,
    enabled: true
  },
  {
    id: "monthly-sales",
    category: "sales",
    titleEn: "Monthly Sales",
    titleAm: "ወርሃዊ ሽያጭ",
    descriptionEn: "Sold, paid, unpaid, orders and items for the month",
    descriptionAm: "የወሩ ሽያጭ፣ ክፍያ፣ ቀሪ፣ ትዕዛዞች እና እቃዎች",
    filters: salesFilters,
    enabled: true
  },
  {
    id: "sales-by-hour",
    category: "sales",
    titleEn: "Sales by Hour",
    titleAm: "በሰዓት ሽያጭ",
    descriptionEn: "Hourly revenue distribution",
    descriptionAm: "በሰዓት የገቢ ስርጭት",
    filters: ["dateRange", "station", "area"],
    enabled: true
  },
  {
    id: "sales-by-station",
    category: "sales",
    titleEn: "Sales by Station",
    titleAm: "በጣቢያ ሽያጭ",
    descriptionEn: "Revenue by production station",
    descriptionAm: "በምርት ጣቢያ ገቢ",
    filters: salesFilters,
    enabled: true
  },
  {
    id: "sales-by-category",
    category: "sales",
    titleEn: "Sales by Category",
    titleAm: "በምድብ ሽያጭ",
    descriptionEn: "Revenue by menu category",
    descriptionAm: "በሜኑ ምድብ ገቢ",
    filters: salesFilters,
    enabled: true
  },
  {
    id: "sales-by-item",
    category: "sales",
    titleEn: "Sales by Menu Item",
    titleAm: "በምናሌ እቃ ሽያጭ",
    descriptionEn: "Product performance ranking",
    descriptionAm: "የምርት አፈጻጸም ደረጃ",
    filters: salesFilters,
    enabled: true
  },
  {
    id: "sales-by-waiter",
    category: "sales",
    titleEn: "Sales by Waiter",
    titleAm: "በአስተናጋጅ ሽያጭ",
    descriptionEn: "Waiter revenue contribution",
    descriptionAm: "የአስተናጋጅ የገቢ አስተዋጽኦ",
    filters: ["dateRange", "waiter", "area"],
    enabled: true
  },
  {
    id: "sales-by-cashier",
    category: "sales",
    titleEn: "Sales by Cashier",
    titleAm: "በካሸር ሽያጭ",
    descriptionEn: "Cashier collection totals",
    descriptionAm: "የካሸር የክፍያ ድምር",
    filters: ["dateRange", "cashier"],
    enabled: true
  },
  {
    id: "sales-by-branch",
    category: "sales",
    titleEn: "Sales by Branch",
    titleAm: "በቅርንጫፍ ሽያጭ",
    descriptionEn: "Branch sales comparison",
    descriptionAm: "የቅርንጫፍ ሽያጭ ንጽጽር",
    filters: ["dateRange", "branch"],
    enabled: false
  },
  {
    id: "sales-by-area",
    category: "sales",
    titleEn: "Sales by Area",
    titleAm: "በክፍል ሽያጭ",
    descriptionEn: "Sales by seating area",
    descriptionAm: "በመቀመጫ ክፍል ሽያጭ",
    filters: salesFilters,
    enabled: true
  },
  {
    id: "sales-by-table",
    category: "sales",
    titleEn: "Sales by Table",
    titleAm: "በጠረጴዛ ሽያጭ",
    descriptionEn: "Sales by table",
    descriptionAm: "በጠረጴዛ ሽያጭ",
    filters: salesFilters,
    enabled: false
  },
  {
    id: "sales-by-order-type",
    category: "sales",
    titleEn: "Sales by Order Type",
    titleAm: "በትዕዛዝ አይነት ሽያጭ",
    descriptionEn: "Dine-in, QR, room, etc.",
    descriptionAm: "በትዕዛዝ ምንጭ ሽያጭ",
    filters: salesFilters,
    enabled: false
  },
  // Orders
  {
    id: "orders-by-status",
    category: "orders",
    titleEn: "Orders by Status",
    titleAm: "በሁኔታ ትዕዛዞች",
    descriptionEn: "Open, closed, unpaid and outstanding orders",
    descriptionAm: "ክፍት፣ የተዘጉ፣ ያልተከፈሉ እና ቀሪ ትዕዛዞች",
    filters: orderFilters,
    enabled: true,
    deepLink: "/app/orders"
  },
  {
    id: "active-orders",
    category: "orders",
    titleEn: "Active Orders",
    titleAm: "ንቁ ትዕዛዞች",
    descriptionEn: "Open floor orders",
    descriptionAm: "ክፍት የወለል ትዕዛዞች",
    filters: orderFilters,
    enabled: true,
    deepLink: "/app/orders"
  },
  {
    id: "closed-orders",
    category: "orders",
    titleEn: "Closed Orders",
    titleAm: "የተዘጉ ትዕዛዞች",
    descriptionEn: "Settled closed orders",
    descriptionAm: "የተጠናቀቁ ትዕዛዞች",
    filters: orderFilters,
    enabled: true,
    deepLink: "/app/orders"
  },
  {
    id: "cancelled-orders",
    category: "orders",
    titleEn: "Cancelled Orders",
    titleAm: "የተሰረዙ ትዕዛዞች",
    descriptionEn: "Voids and cancellations",
    descriptionAm: "ስረዛዎች",
    filters: orderFilters,
    enabled: true,
    deepLink: "/app/orders"
  },
  {
    id: "returned-orders",
    category: "orders",
    titleEn: "Returned Orders",
    titleAm: "የተመለሱ ትዕዛዞች",
    descriptionEn: "Returned / refunded orders",
    descriptionAm: "የተመለሱ ትዕዛዞች",
    filters: orderFilters,
    enabled: true,
    deepLink: "/app/orders"
  },
  {
    id: "refunded-orders",
    category: "orders",
    titleEn: "Refunded Orders",
    titleAm: "ተመላሽ የተደረጉ",
    descriptionEn: "Orders with refunded payment status",
    descriptionAm: "ተመላሽ ክፍያ ያላቸው",
    filters: orderFilters,
    enabled: false
  },
  {
    id: "delayed-orders",
    category: "orders",
    titleEn: "Delayed Orders",
    titleAm: "የዘገዩ ትዕዛዞች",
    descriptionEn: "Orders past prep target",
    descriptionAm: "ከዝግጅት ጊዜ ያለፉ",
    filters: orderFilters,
    enabled: false
  },
  {
    id: "avg-prep-time",
    category: "orders",
    titleEn: "Average Preparation Time",
    titleAm: "አማካኝ የዝግጅት ጊዜ",
    descriptionEn: "Station prep averages",
    descriptionAm: "የጣቢያ ዝግጅት አማካኝ",
    filters: ["dateRange", "station"],
    enabled: false
  },
  {
    id: "avg-service-time",
    category: "orders",
    titleEn: "Average Service Time",
    titleAm: "አማካኝ የአገልግሎት ጊዜ",
    descriptionEn: "Order open to close time",
    descriptionAm: "ከመክፈት እስከ መዝጋት",
    filters: ["dateRange"],
    enabled: false
  },
  {
    id: "order-timeline",
    category: "orders",
    titleEn: "Order Timeline Report",
    titleAm: "የትዕዛዝ የጊዜ መስመር",
    descriptionEn: "Lifecycle events across orders",
    descriptionAm: "የትዕዛዝ ክስተቶች",
    filters: orderFilters,
    enabled: false
  },
  // Payments
  {
    id: "payment-summary",
    category: "payments",
    titleEn: "Payment Summary",
    titleAm: "የክፍያ ማጠቃለያ",
    descriptionEn: "Collected, pending, void totals",
    descriptionAm: "የተሰበሰበ፣ በመጠባበቅ፣ የተሰረዘ",
    filters: paymentFilters,
    enabled: true,
    deepLink: "/app/payments"
  },
  {
    id: "payment-method-breakdown",
    category: "payments",
    titleEn: "Payment Method Breakdown",
    titleAm: "በክፍያ ዘዴ",
    descriptionEn: "Cash, Telebirr, Card, and more",
    descriptionAm: "ጥሬ፣ ቴሌብር፣ ካርድ",
    filters: paymentFilters,
    enabled: true,
    deepLink: "/app/payments"
  },
  {
    id: "payment-transactions",
    category: "payments",
    titleEn: "Payment Transactions",
    titleAm: "የክፍያ ግብይቶች",
    descriptionEn: "Ledger transaction detail",
    descriptionAm: "የመዝገብ ግብይት ዝርዝር",
    filters: paymentFilters,
    enabled: true,
    deepLink: "/app/payments"
  },
  {
    id: "unpaid-orders",
    category: "payments",
    titleEn: "Unpaid Orders",
    titleAm: "ያልተከፈሉ ትዕዛዞች",
    descriptionEn: "Receipts awaiting payment",
    descriptionAm: "ክፍያ የሚጠብቁ ደረሰኞች",
    filters: paymentFilters,
    enabled: true,
    deepLink: "/app/payments"
  },
  {
    id: "partial-payments",
    category: "payments",
    titleEn: "Partially Paid Orders",
    titleAm: "በከፊል የተከፈሉ",
    descriptionEn: "Outstanding balances",
    descriptionAm: "ቀሪ ሂሳብ",
    filters: paymentFilters,
    enabled: true,
    deepLink: "/app/payments"
  },
  {
    id: "refunds-report",
    category: "payments",
    titleEn: "Refunds",
    titleAm: "ተመላሾች",
    descriptionEn: "Returned and refunded activity",
    descriptionAm: "ተመላሽ እንቅስቃሴ",
    filters: paymentFilters,
    enabled: true,
    deepLink: "/app/payments"
  },
  {
    id: "voids-report",
    category: "payments",
    titleEn: "Voids",
    titleAm: "ስረዛዎች",
    descriptionEn: "Voided payments and orders",
    descriptionAm: "የተሰረዙ ክፍያዎች",
    filters: paymentFilters,
    enabled: true,
    deepLink: "/app/payments"
  },
  {
    id: "failed-payments",
    category: "payments",
    titleEn: "Failed Payments",
    titleAm: "ያልተሳኩ ክፍያዎች",
    descriptionEn: "Failed payment attempts",
    descriptionAm: "ያልተሳኩ ሙከራዎች",
    filters: paymentFilters,
    enabled: false
  },
  {
    id: "cash-reconciliation",
    category: "payments",
    titleEn: "Cash Reconciliation",
    titleAm: "የጥሬ ገንዘብ ማስተካከያ",
    descriptionEn: "Shift cash expected vs counted",
    descriptionAm: "የተጠበቀ እና የተቆጠረ ጥሬ",
    filters: ["dateRange", "shift", "cashier"],
    enabled: true,
    deepLink: "/app/payments"
  },
  {
    id: "shift-settlement-report",
    category: "payments",
    titleEn: "Shift Settlement",
    titleAm: "የሽፍት ማጠቃለያ",
    descriptionEn: "Shift close pack summary",
    descriptionAm: "የሽፍት መዝጋት ማጠቃለያ",
    filters: ["dateRange", "shift", "cashier"],
    enabled: true,
    deepLink: "/app/payments"
  },
  // Inventory — enabled via stock helpers
  {
    id: "stock-balance",
    category: "inventory",
    titleEn: "Stock Balance by Location",
    titleAm: "በቦታ የክምችት ቀሪ",
    descriptionEn: "Balances across stores and departments",
    descriptionAm: "በማከማቻ እና ክፍሎች ቀሪ",
    filters: inventoryFilters,
    enabled: true,
    deepLink: "/app/stock-management"
  },
  {
    id: "inventory-valuation",
    category: "inventory",
    titleEn: "Inventory Valuation",
    titleAm: "የክምችት ዋጋ",
    descriptionEn: "Stock value by item and location",
    descriptionAm: "በእቃ እና ቦታ ዋጋ",
    filters: inventoryFilters,
    enabled: true,
    deepLink: "/app/stock-management"
  },
  {
    id: "stock-ledger",
    category: "inventory",
    titleEn: "Stock Ledger",
    titleAm: "የክምችት መዝገብ",
    descriptionEn: "Item movement ledger",
    descriptionAm: "የእቃ እንቅስቃሴ መዝገብ",
    filters: inventoryFilters,
    enabled: true,
    deepLink: "/app/stock-management"
  },
  {
    id: "item-movement",
    category: "inventory",
    titleEn: "Item Movement",
    titleAm: "የእቃ እንቅስቃሴ",
    descriptionEn: "Movement summary by type",
    descriptionAm: "በአይነት እንቅስቃሴ",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "store-1-stock",
    category: "inventory",
    titleEn: "Store 1 Stock",
    titleAm: "Store 1 ክምችት",
    descriptionEn: "Store 1 balances",
    descriptionAm: "Store 1 ቀሪ",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "store-2-stock",
    category: "inventory",
    titleEn: "Store 2 Stock",
    titleAm: "Store 2 ክምችት",
    descriptionEn: "Store 2 balances",
    descriptionAm: "Store 2 ቀሪ",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "department-stock",
    category: "inventory",
    titleEn: "Department Stock",
    titleAm: "የክፍል ክምችት",
    descriptionEn: "Kitchen, bars, butcher, coffee",
    descriptionAm: "ኩሽና፣ ባር፣ ስጋ፣ ቡና",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "low-stock",
    category: "inventory",
    titleEn: "Low Stock",
    titleAm: "ዝቅተኛ ክምችት",
    descriptionEn: "Below reorder level",
    descriptionAm: "ከዳግም ትዕዛዝ በታች",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "out-of-stock",
    category: "inventory",
    titleEn: "Out of Stock",
    titleAm: "ክምችት ያለቀ",
    descriptionEn: "Zero available quantity",
    descriptionAm: "ዜሮ የሚገኝ መጠን",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "negative-stock",
    category: "inventory",
    titleEn: "Negative Stock Exceptions",
    titleAm: "አሉታዊ ክምችት",
    descriptionEn: "Negative balance exceptions",
    descriptionAm: "አሉታዊ ቀሪ ልዩነቶች",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "expiry",
    category: "inventory",
    titleEn: "Expiry",
    titleAm: "ማብቂያ",
    descriptionEn: "Lots nearing expiry",
    descriptionAm: "ለማብቃት የቀረቡ",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "wastage",
    category: "inventory",
    titleEn: "Wastage",
    titleAm: "ብክነት",
    descriptionEn: "Wastage movements",
    descriptionAm: "የብክነት እንቅስቃሴ",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "damage",
    category: "inventory",
    titleEn: "Damage",
    titleAm: "ጉዳት",
    descriptionEn: "Damage write-offs",
    descriptionAm: "የጉዳት መሰረዝ",
    filters: inventoryFilters,
    enabled: false
  },
  {
    id: "count-variance",
    category: "inventory",
    titleEn: "Physical Count Variance",
    titleAm: "የቁጥር ልዩነት",
    descriptionEn: "Count session variances",
    descriptionAm: "የቁጥር ክፍለ ጊዜ ልዩነት",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "stock-requests",
    category: "inventory",
    titleEn: "Stock Requests",
    titleAm: "የክምችት ጥያቄዎች",
    descriptionEn: "Department restock requests",
    descriptionAm: "የክፍል የክምችት ጥያቄዎች",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "stock-transfers",
    category: "inventory",
    titleEn: "Stock Transfers",
    titleAm: "ዝውውሮች",
    descriptionEn: "Inter-location transfers",
    descriptionAm: "በቦታዎች መካከል ዝውውር",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "goods-receiving",
    category: "inventory",
    titleEn: "Goods Receiving",
    titleAm: "ዕቃ መቀበል",
    descriptionEn: "GRN activity",
    descriptionAm: "የመቀበያ እንቅስቃሴ",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "department-consumption",
    category: "inventory",
    titleEn: "Department Consumption",
    titleAm: "የክፍል ፍጆታ",
    descriptionEn: "Consumption by department",
    descriptionAm: "በክፍል ፍጆታ",
    filters: inventoryFilters,
    enabled: true
  },
  {
    id: "recipe-consumption",
    category: "inventory",
    titleEn: "Recipe Consumption",
    titleAm: "የአሰራር ፍጆታ",
    descriptionEn: "Recipe-driven deductions",
    descriptionAm: "በአሰራር ቅነሳ",
    filters: inventoryFilters,
    enabled: false
  },
  // Purchasing — mostly coming soon except PO receiving
  {
    id: "purchase-requisitions",
    category: "purchasing",
    titleEn: "Purchase Requisitions",
    titleAm: "የግዢ ጥያቄዎች",
    descriptionEn: "PR documents",
    descriptionAm: "የግዢ ጥያቄ ሰነዶች",
    filters: ["dateRange", "supplier"],
    enabled: false
  },
  {
    id: "purchase-orders",
    category: "purchasing",
    titleEn: "Purchase Orders",
    titleAm: "የግዢ ትዕዛዞች",
    descriptionEn: "PO status and totals",
    descriptionAm: "የግዢ ትዕዛዝ ሁኔታ",
    filters: ["dateRange", "supplier"],
    enabled: true
  },
  {
    id: "purchase-receiving",
    category: "purchasing",
    titleEn: "Goods Receiving",
    titleAm: "ዕቃ መቀበል",
    descriptionEn: "PO receiving report",
    descriptionAm: "የግዢ መቀበያ ሪፖርት",
    filters: ["dateRange", "supplier"],
    enabled: true
  },
  {
    id: "purchase-cost",
    category: "purchasing",
    titleEn: "Purchase Cost",
    titleAm: "የግዢ ወጪ",
    descriptionEn: "Purchase expense totals",
    descriptionAm: "የግዢ ወጪ ድምር",
    filters: ["dateRange"],
    enabled: true
  },
  {
    id: "daily-store-purchases",
    category: "purchasing",
    titleEn: "Daily Store Purchases",
    titleAm: "ዕለታዊ የስቶር ግዢ",
    descriptionEn: "Storekeeper daily purchases by category and payment",
    descriptionAm: "የስቶርኪፐር ዕለታዊ ግዢ",
    filters: ["dateRange", "category", "paymentMethod"],
    enabled: true,
    deepLink: "/app/stock-management"
  },
  {
    id: "supplier-purchases",
    category: "purchasing",
    titleEn: "Supplier Purchases",
    titleAm: "በአቅራቢ ግዢ",
    descriptionEn: "Spend by supplier",
    descriptionAm: "በአቅራቢ ወጪ",
    filters: ["dateRange", "supplier"],
    enabled: false
  },
  {
    id: "supplier-performance",
    category: "purchasing",
    titleEn: "Supplier Performance",
    titleAm: "የአቅራቢ አፈጻጸም",
    descriptionEn: "Delivery and variance",
    descriptionAm: "አቅርቦት እና ልዩነት",
    filters: ["dateRange", "supplier"],
    enabled: false
  },
  {
    id: "purchase-variance",
    category: "purchasing",
    titleEn: "Purchase Variance",
    titleAm: "የግዢ ልዩነት",
    descriptionEn: "Ordered vs received",
    descriptionAm: "የታዘዘ እና የተቀበለ",
    filters: ["dateRange"],
    enabled: false
  },
  // Kitchen
  {
    id: "station-performance",
    category: "kitchen",
    titleEn: "Station Performance",
    titleAm: "የጣቢያ አፈጻጸም",
    descriptionEn: "Sales and tickets by station",
    descriptionAm: "በጣቢያ ሽያጭ እና ቲኬት",
    filters: ["dateRange", "station"],
    enabled: true,
    deepLink: "/app/kds"
  },
  {
    id: "ticket-prep-time",
    category: "kitchen",
    titleEn: "Ticket Preparation Time",
    titleAm: "የቲኬት ዝግጅት ጊዜ",
    descriptionEn: "Prep duration metrics",
    descriptionAm: "የዝግጅት ጊዜ መለኪያ",
    filters: ["dateRange", "station"],
    enabled: false
  },
  {
    id: "delayed-tickets",
    category: "kitchen",
    titleEn: "Delayed Tickets",
    titleAm: "የዘገዩ ቲኬቶች",
    descriptionEn: "Tickets past target",
    descriptionAm: "ከዒላማ ያለፉ ቲኬቶች",
    filters: ["dateRange", "station"],
    enabled: false
  },
  {
    id: "items-prepared",
    category: "kitchen",
    titleEn: "Items Prepared",
    titleAm: "የተዘጋጁ እቃዎች",
    descriptionEn: "Prepared item counts",
    descriptionAm: "የተዘጋጁ ብዛት",
    filters: ["dateRange", "station"],
    enabled: false
  },
  {
    id: "station-sales",
    category: "kitchen",
    titleEn: "Station Sales",
    titleAm: "የጣቢያ ሽያጭ",
    descriptionEn: "Station revenue",
    descriptionAm: "የጣቢያ ገቢ",
    filters: ["dateRange", "station"],
    enabled: true
  },
  {
    id: "station-queue",
    category: "kitchen",
    titleEn: "Station Queue Performance",
    titleAm: "የጣቢያ ወረፋ",
    descriptionEn: "Queue depth and throughput",
    descriptionAm: "የወረፋ ጥልቀት",
    filters: ["dateRange", "station"],
    enabled: false
  },
  {
    id: "cancel-by-station",
    category: "kitchen",
    titleEn: "Cancellation by Station",
    titleAm: "በጣቢያ ስረዛ",
    descriptionEn: "Cancels attributed to stations",
    descriptionAm: "ለጣቢያ የተመደቡ ስረዛዎች",
    filters: ["dateRange", "station"],
    enabled: false
  },
  {
    id: "wastage-by-station",
    category: "kitchen",
    titleEn: "Wastage by Station",
    titleAm: "በጣቢያ ብክነት",
    descriptionEn: "Wastage by department/station",
    descriptionAm: "በጣቢያ ብክነት",
    filters: ["dateRange", "station"],
    enabled: true
  },
  // Tables — coming soon mostly
  ...[
    ["table-occupancy", "Table Occupancy", "የጠረጴዛ ስራ ላይ"],
    ["table-turnover", "Table Turnover", "የጠረጴዛ ዝውውር"],
    ["sales-by-table-report", "Sales by Table", "በጠረጴዛ ሽያጭ"],
    ["sales-by-area-report", "Sales by Area", "በክፍል ሽያጭ"],
    ["avg-dining-duration", "Average Dining Duration", "አማካኝ የመመገብ ጊዜ"],
    ["reservations-report", "Reservations", "ቦታ ማስያዝ"],
    ["no-shows", "No-Shows", "ያልመጡ"],
    ["peak-occupancy", "Peak Occupancy Hours", "ከፍተኛ ስራ ሰዓት"]
  ].map(([id, titleEn, titleAm]) => ({
    id,
    category: "tables",
    titleEn,
    titleAm,
    descriptionEn: titleEn,
    descriptionAm: titleAm,
    filters: ["dateRange", "area", "table"],
    enabled: id === "sales-by-area-report",
    deepLink: "/app/tables"
  })),
  // Staff
  {
    id: "staff-sales",
    category: "staff",
    titleEn: "Staff Sales",
    titleAm: "የሰራተኛ ሽያጭ",
    descriptionEn: "Combined staff sales",
    descriptionAm: "የተቀናጀ የሰራተኛ ሽያጭ",
    filters: ["dateRange", "waiter", "cashier"],
    enabled: true,
    deepLink: "/app/staff-sales"
  },
  {
    id: "waiter-performance",
    category: "staff",
    titleEn: "Waiter Performance",
    titleAm: "የአስተናጋጅ አፈጻጸም",
    descriptionEn: "Orders and revenue by waiter",
    descriptionAm: "በአስተናጋጅ ትዕዛዝ እና ገቢ",
    filters: ["dateRange", "waiter"],
    enabled: true
  },
  {
    id: "cashier-performance",
    category: "staff",
    titleEn: "Cashier Performance",
    titleAm: "የካሸር አፈጻጸም",
    descriptionEn: "Collections by cashier",
    descriptionAm: "በካሸር የተሰበሰበ",
    filters: ["dateRange", "cashier"],
    enabled: true
  },
  ...[
    ["orders-handled", "Orders Handled", "የተያዙ ትዕዛዞች"],
    ["avg-service-staff", "Average Service Time", "አማካኝ አገልግሎት"],
    ["discounts-by-staff", "Discounts by Staff", "በሰራተኛ ቅናሽ"],
    ["voids-by-staff", "Voids by Staff", "በሰራተኛ ስረዛ"],
    ["refunds-by-staff", "Refunds by Staff", "በሰራተኛ ተመላሽ"],
    ["shift-performance", "Shift Performance", "የሽፍት አፈጻጸም"]
  ].map(([id, titleEn, titleAm]) => ({
    id,
    category: "staff",
    titleEn,
    titleAm,
    descriptionEn: titleEn,
    descriptionAm: titleAm,
    filters: ["dateRange"],
    enabled: false
  })),
  // Customers — mostly soon
  ...[
    ["customer-sales", "Customer Sales", "የደንበኛ ሽያጭ"],
    ["customer-visits", "Customer Visit Frequency", "የጉብኝት ድግግሞሽ"],
    ["customer-order-history", "Customer Order History", "የደንበኛ ትዕዛዝ ታሪክ"],
    ["loyalty-activity", "Loyalty Activity", "የታማኝነት እንቅስቃሴ"],
    ["top-customers", "Top Customers", "ከፍተኛ ደንበኞች"],
    ["credit-customers", "Credit Customers", "ክሬዲት ደንበኞች"],
    ["outstanding-balance", "Outstanding Customer Balance", "ቀሪ የደንበኛ ሂሳብ"]
  ].map(([id, titleEn, titleAm]) => ({
    id,
    category: "customers",
    titleEn,
    titleAm,
    descriptionEn: titleEn,
    descriptionAm: titleAm,
    filters: ["dateRange", "customer"],
    enabled: false,
    deepLink: "/app/customers"
  })),
  // Financial
  {
    id: "revenue-report",
    category: "financial",
    titleEn: "Revenue",
    titleAm: "ገቢ",
    descriptionEn: "Revenue summary",
    descriptionAm: "የገቢ ማጠቃለያ",
    filters: ["dateRange"],
    enabled: true
  },
  {
    id: "expenses-report",
    category: "financial",
    titleEn: "Expenses",
    titleAm: "ወጪዎች",
    descriptionEn: "Expense breakdown",
    descriptionAm: "የወጪ ክፍፍል",
    filters: ["dateRange"],
    enabled: true
  },
  {
    id: "gross-profit",
    category: "financial",
    titleEn: "Gross Profit",
    titleAm: "ጠቅላላ ትርፍ",
    descriptionEn: "Gross profit and margin",
    descriptionAm: "ጠቅላላ ትርፍ እና ህዳግ",
    filters: ["dateRange"],
    enabled: true
  },
  {
    id: "net-profit",
    category: "financial",
    titleEn: "Net Profit",
    titleAm: "ተጣራ ትርፍ",
    descriptionEn: "Net after operating expenses",
    descriptionAm: "ከስራ ወጪ በኋላ",
    filters: ["dateRange"],
    enabled: true
  },
  {
    id: "cogs",
    category: "financial",
    titleEn: "Cost of Goods Sold",
    titleAm: "የተሸጡ ዕቃዎች ወጪ",
    descriptionEn: "Product cost totals",
    descriptionAm: "የምርት ወጪ ድምር",
    filters: ["dateRange"],
    enabled: true
  },
  {
    id: "profit-loss",
    category: "financial",
    titleEn: "Profit and Loss",
    titleAm: "ትርፍ እና ኪሳራ",
    descriptionEn: "P&L style summary",
    descriptionAm: "የP&L ማጠቃለያ",
    filters: ["dateRange"],
    enabled: true
  },
  ...[
    ["vat-report", "VAT", "ተጨማሪ እሴት ታክስ"],
    ["service-charge", "Service Charge", "የአገልግሎት ክፍያ"],
    ["discounts-report", "Discounts", "ቅናሾች"],
    ["refunds-financial", "Refunds", "ተመላሾች"],
    ["cash-flow", "Cash Flow Summary", "የገንዘብ ፍሰት"]
  ].map(([id, titleEn, titleAm]) => ({
    id,
    category: "financial",
    titleEn,
    titleAm,
    descriptionEn: titleEn,
    descriptionAm: titleAm,
    filters: ["dateRange"],
    enabled: false
  })),
  // Branches
  ...[
    ["branch-revenue", "Branch Revenue", "የቅርንጫፍ ገቢ"],
    ["branch-orders", "Branch Orders", "የቅርንጫፍ ትዕዛዞች"],
    ["branch-profit", "Branch Profit", "የቅርንጫፍ ትርፍ"],
    ["branch-inventory", "Branch Inventory", "የቅርንጫፍ ክምችት"],
    ["branch-payments", "Branch Payments", "የቅርንጫፍ ክፍያዎች"],
    ["branch-staff", "Branch Staff Performance", "የቅርንጫፍ ሰራተኛ"],
    ["branch-compare", "Branch Comparison", "የቅርንጫፍ ንጽጽር"]
  ].map(([id, titleEn, titleAm]) => ({
    id,
    category: "branches",
    titleEn,
    titleAm,
    descriptionEn: titleEn,
    descriptionAm: titleAm,
    filters: ["dateRange", "branch"],
    enabled: false
  })),
  // Audit
  {
    id: "approval-history",
    category: "audit",
    titleEn: "Approval History",
    titleAm: "የማጽደቅ ታሪክ",
    descriptionEn: "Inventory approval activity",
    descriptionAm: "የክምችት ማጽደቅ እንቅስቃሴ",
    filters: ["dateRange"],
    enabled: true
  },
  {
    id: "voids-refunds-audit",
    category: "audit",
    titleEn: "Voids and Refunds",
    titleAm: "ስረዛ እና ተመላሽ",
    descriptionEn: "Void/return audit trail",
    descriptionAm: "የስረዛ/ተመላሽ ኦዲት",
    filters: ["dateRange"],
    enabled: true
  },
  ...[
    ["user-activity", "User Activity", "የተጠቃሚ እንቅስቃሴ"],
    ["login-history", "Login History", "የመግቢያ ታሪክ"],
    ["order-changes", "Order Changes", "የትዕዛዝ ለውጦች"],
    ["payment-changes", "Payment Changes", "የክፍያ ለውጦች"],
    ["inventory-adjustments", "Inventory Adjustments", "የክምችት ማስተካከያ"],
    ["stock-transfers-audit", "Stock Transfers", "ዝውውሮች"],
    ["role-permission-changes", "Role and Permission Changes", "የሚና ለውጦች"]
  ].map(([id, titleEn, titleAm]) => ({
    id,
    category: "audit",
    titleEn,
    titleAm,
    descriptionEn: titleEn,
    descriptionAm: titleAm,
    filters: ["dateRange"],
    enabled: false
  }))
];
function reportsForCategory(category) {
  return REPORT_DEFS.filter((report) => report.category === category);
}
function findReport(id) {
  return REPORT_DEFS.find((report) => report.id === id) ?? REPORT_DEFS[0];
}
function defaultReportForCategory(category) {
  const enabled = REPORT_DEFS.find((report) => report.category === category && report.enabled);
  return enabled ?? REPORT_DEFS.find((report) => report.category === category) ?? REPORT_DEFS[0];
}
const QUICK_REPORT_IDS = [
  "daily-sales",
  "weekly-sales",
  "monthly-sales",
  "sales-by-item",
  "business-summary",
  "payment-summary",
  "stock-balance",
  "voids-refunds-audit"
];
function quickReports() {
  return QUICK_REPORT_IDS.map((id) => findReport(id)).filter((report) => report.enabled);
}
function searchReports(query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return REPORT_DEFS.filter((report) => {
    const haystack = [
      report.id,
      report.titleEn,
      report.titleAm,
      report.descriptionEn,
      report.descriptionAm,
      report.category
    ].join(" ").toLowerCase();
    return haystack.includes(needle);
  });
}
function findCategory(id) {
  return REPORT_CATEGORIES.find((entry) => entry.id === id) ?? REPORT_CATEGORIES[0];
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function toDateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}
function resolveDateRange(preset, fromDate, toDate, today = /* @__PURE__ */ new Date()) {
  const resolved = resolveDateRange$1(preset, fromDate, toDate, today, 1);
  return { fromDate: resolved.fromDate, toDate: resolved.toDate };
}
function defaultReportFilters() {
  const today = dateKey();
  return {
    preset: "this_month",
    fromDate: `${today.slice(0, 8)}01`,
    toDate: today,
    branch: "All",
    shift: "All",
    cashier: "All",
    waiter: "All",
    department: "All",
    station: "All",
    area: "All",
    table: "All",
    category: "All",
    paymentMethod: "All",
    paymentStatus: "All",
    orderStatus: "All",
    inventoryLocation: "All",
    search: ""
  };
}
function defaultFiltersForReport(reportId) {
  const base = defaultReportFilters();
  if (reportId === "daily-sales" || reportId === "daily-ops-summary") {
    const range = resolveDateRange("today", base.fromDate, base.toDate);
    return { ...base, preset: "today", ...range };
  }
  if (reportId === "orders-by-status" || reportId === "active-orders") {
    const range = resolveDateRange("today", base.fromDate, base.toDate);
    return { ...base, preset: "today", ...range };
  }
  if (reportId === "weekly-sales") {
    const range = resolveDateRange("this_week", base.fromDate, base.toDate);
    return { ...base, preset: "this_week", ...range };
  }
  if (reportId === "monthly-sales") {
    const range = resolveDateRange("this_month", base.fromDate, base.toDate);
    return { ...base, preset: "this_month", ...range };
  }
  return base;
}
function receiptCountByKey(records, keyFor) {
  const counts = /* @__PURE__ */ new Map();
  for (const record of records) {
    const key = keyFor(record);
    const receipts = counts.get(key) ?? /* @__PURE__ */ new Set();
    receipts.add(record.receiptNumber);
    counts.set(key, receipts);
  }
  return counts;
}
function formatWeekRange(weekStart) {
  const end = toDateKey(addDays(/* @__PURE__ */ new Date(`${weekStart}T12:00:00`), 6));
  return `${weekStart.slice(5)} – ${end.slice(5)}`;
}
function productSalesTableRows(sales, filters) {
  return applySearch(
    groupSalesByProduct(sales).map((row, index) => ({
      id: `p-${index}`,
      product: row.productName,
      category: row.category,
      station: row.station,
      qty: row.qty,
      revenue: Number(row.revenue.toFixed(2)),
      profit: Number(row.profit.toFixed(2))
    })),
    filters.search
  );
}
const PRODUCT_SALES_COLUMNS = [
  { key: "product", labelEn: "Product", labelAm: "ምርት" },
  { key: "category", labelEn: "Category", labelAm: "ምድብ" },
  { key: "station", labelEn: "Station", labelAm: "ጣቢያ" },
  { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
  { key: "revenue", labelEn: "Revenue", labelAm: "ገቢ", align: "right" },
  { key: "profit", labelEn: "Profit", labelAm: "ትርፍ", align: "right" }
];
function eachDateKey(fromDate, toDate) {
  const keys = [];
  const cursor = /* @__PURE__ */ new Date(`${fromDate}T12:00:00`);
  const end = /* @__PURE__ */ new Date(`${toDate}T12:00:00`);
  while (cursor <= end) {
    keys.push(toDateKey(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return keys;
}
function inDateRange(date, fromDate, toDate) {
  return date >= fromDate && date <= toDate;
}
function filterSales(records, filters, fromDate, toDate) {
  return records.filter((row) => {
    if (!inDateRange(row.date, fromDate, toDate)) return false;
    if (filters.station !== "All" && row.station !== filters.station) return false;
    if (filters.category !== "All" && row.category !== filters.category) return false;
    if (filters.cashier !== "All" && row.cashier !== filters.cashier) return false;
    if (filters.waiter !== "All" && row.waiter !== filters.waiter) return false;
    if (filters.area !== "All" && row.area !== filters.area) return false;
    if (filters.table !== "All" && row.tableNumber !== filters.table) return false;
    return true;
  });
}
function filterPayments(payments, filters, fromDate, toDate) {
  return payments.filter((payment) => {
    const raw = payment.paymentReceivedAt ?? payment.time ?? "";
    raw.match(/^(\d{4}-\d{2}-\d{2})/)?.[1] ?? (raw.includes("/") ? null : raw.slice(0, 10));
    if (filters.paymentMethod !== "All" && payment.method !== filters.paymentMethod) return false;
    if (filters.paymentStatus !== "All") {
      const mapped = filters.paymentStatus === "Settled" ? payment.status === "Settled" : filters.paymentStatus === "Pending" ? payment.status === "Pending" : filters.paymentStatus === "Void" ? payment.status === "Void" : true;
      if (!mapped) return false;
    }
    if (filters.cashier !== "All") {
      const cashier = payment.receivedByCashier || payment.closedByCashier || payment.cashier;
      if (cashier !== filters.cashier) return false;
    }
    if (filters.waiter !== "All" && (payment.collectedByWaiter || "") !== filters.waiter) return false;
    return true;
  });
}
function paymentsInRange(payments, fromDate, toDate) {
  const days = eachDateKey(fromDate, toDate);
  const set = /* @__PURE__ */ new Set();
  const out = [];
  for (const day of days) {
    for (const payment of filterPaymentsByDate(payments, day)) {
      if (!set.has(payment.id)) {
        set.add(payment.id);
        out.push(payment);
      }
    }
  }
  return out;
}
function expensesInRange(expenses, fromDate, toDate) {
  const days = eachDateKey(fromDate, toDate);
  return days.flatMap((day) => filterExpensesByDate(expenses, day));
}
function salesInRange(sales, fromDate, toDate) {
  const days = eachDateKey(fromDate, toDate);
  return days.flatMap((day) => filterSalesByDate(sales, day));
}
function moneyKpi(id, labelEn, labelAm, amount, tone, hintEn, hintAm) {
  return {
    id,
    labelEn,
    labelAm,
    value: formatPlain(amount),
    tone,
    hintEn,
    hintAm
  };
}
function formatPlain(amount) {
  return `ETB ${amount.toLocaleString(void 0, { maximumFractionDigits: 2 })}`;
}
function countKpi(id, labelEn, labelAm, count, tone) {
  return { id, labelEn, labelAm, value: String(count), tone };
}
function summaryKpis(summary) {
  const aov = summary.receipts > 0 ? summary.revenue / summary.receipts : 0;
  return [
    moneyKpi("gross", "Gross Sales", "ጠቅላላ ሽያጭ", summary.revenue, "ember"),
    moneyKpi("net", "Net Profit", "ተጣራ ትርፍ", summary.profit, "teff"),
    countKpi("orders", "Orders / Receipts", "ትዕዛዞች / ደረሰኞች", summary.receipts, "gold"),
    countKpi("qty", "Products Sold", "የተሸጡ እቃዎች", Math.round(summary.qty)),
    moneyKpi("aov", "Average Order Value", "አማካኝ የትዕዛዝ ዋጋ", aov),
    moneyKpi("cogs", "Product Cost", "የምርት ወጪ", summary.productExpense),
    moneyKpi("opex", "Operating Expense", "የስራ ወጪ", summary.operatingExpense),
    moneyKpi("expense", "Total Expense", "ጠቅላላ ወጪ", summary.totalExpense, "destructive")
  ];
}
function comingSoon(reportId) {
  return {
    kpis: [],
    chartTitleEn: "Coming soon",
    chartTitleAm: "በቅርብ ይመጣል",
    chart: [],
    columns: [],
    rows: [],
    enabled: false,
    emptyMessageEn: `Report "${reportId}" is listed in the catalog and will be wired in a later phase.`,
    emptyMessageAm: `ሪፖርት "${reportId}" በካታሎግ ውስጥ አለ እና በሚቀጥለው ደረጃ ይገናኛል።`
  };
}
function applySearch(rows, search) {
  const q = search.trim().toLowerCase();
  if (!q) return rows;
  return rows.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(q)));
}
function runReportQuery(input) {
  const { fromDate, toDate } = resolveDateRange(input.filters.preset, input.filters.fromDate, input.filters.toDate);
  const filters = { ...input.filters };
  const sales = filterSales(salesInRange(input.salesRecords, fromDate, toDate), filters, fromDate, toDate);
  const expenses = expensesInRange(input.expenseRecords, fromDate, toDate);
  const payments = filterPayments(paymentsInRange(input.payments, fromDate, toDate), filters);
  const summary = summarizeSalesWithPayments(sales, expenses, payments);
  const id = input.reportId;
  if (id === "daily-sales") {
    const hourly = sales.length > 0 ? groupSalesByHour(sales) : groupPaymentsByHour(payments);
    return {
      enabled: true,
      kpis: summaryKpis(summary),
      chartTitleEn: "Sales by hour",
      chartTitleAm: "በሰዓት ሽያጭ",
      chart: hourly.map((row) => ({ label: row.h, value: row.sales })),
      columns: PRODUCT_SALES_COLUMNS,
      rows: productSalesTableRows(sales, filters),
      emptyMessageEn: "No sales for this day.",
      emptyMessageAm: "ለዚህ ቀን ሽያጭ የለም።"
    };
  }
  if (id === "weekly-sales") {
    const byDay = groupSalesByDate(sales);
    const receiptsByDay = receiptCountByKey(sales, (record) => record.date);
    return {
      enabled: true,
      kpis: summaryKpis(summary),
      chartTitleEn: "Daily sales this week",
      chartTitleAm: "የሳምንቱ ዕለታዊ ሽያጭ",
      chart: byDay.map((row) => ({
        label: row.key.slice(5),
        value: row.revenue,
        secondary: row.profit
      })),
      columns: [
        { key: "date", labelEn: "Date", labelAm: "ቀን" },
        { key: "receipts", labelEn: "Receipts", labelAm: "ደረሰኞች", align: "right" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "revenue", labelEn: "Revenue", labelAm: "ገቢ", align: "right" },
        { key: "profit", labelEn: "Profit", labelAm: "ትርፍ", align: "right" }
      ],
      rows: applySearch(
        byDay.map((row) => ({
          id: row.key,
          date: row.key,
          receipts: receiptsByDay.get(row.key)?.size ?? 0,
          qty: Math.round(row.qty),
          revenue: Number(row.revenue.toFixed(2)),
          profit: Number(row.profit.toFixed(2))
        })),
        filters.search
      ),
      emptyMessageEn: "No sales for this week.",
      emptyMessageAm: "ለዚህ ሳምንት ሽያጭ የለም።"
    };
  }
  if (id === "monthly-sales") {
    const byDay = groupSalesByDate(sales);
    const byWeek = groupSalesByWeek(sales);
    const receiptsByWeek = receiptCountByKey(sales, (record) => weekStartKeyFromDateKey(record.date));
    return {
      enabled: true,
      kpis: summaryKpis(summary),
      chartTitleEn: "Daily sales this month",
      chartTitleAm: "የወሩ ዕለታዊ ሽያጭ",
      chart: byDay.map((row) => ({
        label: row.key.slice(8),
        value: row.revenue,
        secondary: row.profit
      })),
      columns: [
        { key: "week", labelEn: "Week", labelAm: "ሳምንት" },
        { key: "receipts", labelEn: "Receipts", labelAm: "ደረሰኞች", align: "right" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "revenue", labelEn: "Revenue", labelAm: "ገቢ", align: "right" },
        { key: "profit", labelEn: "Profit", labelAm: "ትርፍ", align: "right" }
      ],
      rows: applySearch(
        byWeek.map((row) => ({
          id: row.key,
          week: formatWeekRange(row.key),
          receipts: receiptsByWeek.get(row.key)?.size ?? 0,
          qty: Math.round(row.qty),
          revenue: Number(row.revenue.toFixed(2)),
          profit: Number(row.profit.toFixed(2))
        })),
        filters.search
      ),
      emptyMessageEn: "No sales for this month.",
      emptyMessageAm: "ለዚህ ወር ሽያጭ የለም።"
    };
  }
  if (id === "business-summary" || id === "daily-ops-summary" || id === "revenue-profitability" || id === "revenue-report" || id === "gross-profit" || id === "net-profit" || id === "cogs" || id === "profit-loss") {
    const byDate = sales.length > 0 ? groupSalesByDate(sales) : [];
    const chart = byDate.map((row) => ({ label: row.key.slice(5), value: row.revenue, secondary: row.profit }));
    return {
      enabled: true,
      kpis: summaryKpis(summary),
      chartTitleEn: "Revenue by day",
      chartTitleAm: "በቀን ገቢ",
      chart,
      columns: PRODUCT_SALES_COLUMNS,
      rows: productSalesTableRows(sales, filters),
      emptyMessageEn: "No sales in this range.",
      emptyMessageAm: "በዚህ ክልል ሽያጭ የለም።"
    };
  }
  if (id === "expenses-report" || id === "purchase-cost") {
    const scopedExpenses = id === "purchase-cost" ? expenses.filter((row) => row.category.toLowerCase().includes("purchase")) : expenses;
    const rows = groupExpensesByCategory(scopedExpenses);
    return {
      enabled: true,
      kpis: [
        moneyKpi("total", "Total Expense", "ጠቅላላ ወጪ", scopedExpenses.reduce((s, r) => s + r.amount, 0), "destructive"),
        countKpi("lines", "Expense Lines", "የወጪ መስመሮች", scopedExpenses.length),
        countKpi("categories", "Categories", "ምድቦች", rows.length, "gold")
      ],
      chartTitleEn: "Expense by category",
      chartTitleAm: "በምድብ ወጪ",
      chart: rows.map((row) => ({ label: row.category, value: row.amount })),
      columns: [
        { key: "category", labelEn: "Category", labelAm: "ምድብ" },
        { key: "count", labelEn: "Count", labelAm: "ብዛት", align: "right" },
        { key: "amount", labelEn: "Amount", labelAm: "መጠን", align: "right" }
      ],
      rows: applySearch(
        rows.map((row) => ({
          id: row.category,
          category: row.category,
          count: row.count,
          amount: Number(row.amount.toFixed(2))
        })),
        filters.search
      ),
      emptyMessageEn: "No expenses in this range.",
      emptyMessageAm: "በዚህ ክልል ወጪ የለም።"
    };
  }
  if (id === "sales-by-hour") {
    const hourly = sales.length > 0 ? groupSalesByHour(sales) : groupPaymentsByHour(payments);
    return {
      enabled: true,
      kpis: summaryKpis(summary).slice(0, 4),
      chartTitleEn: "Sales by hour",
      chartTitleAm: "በሰዓት ሽያጭ",
      chart: hourly.map((row) => ({ label: row.h, value: row.sales })),
      columns: [
        { key: "hour", labelEn: "Hour", labelAm: "ሰዓት" },
        { key: "sales", labelEn: "Sales", labelAm: "ሽያጭ", align: "right" }
      ],
      rows: applySearch(
        hourly.map((row) => ({ id: row.h, hour: row.h, sales: Number(row.sales.toFixed(2)) })),
        filters.search
      ),
      emptyMessageEn: "No hourly sales data.",
      emptyMessageAm: "የሰዓት ሽያጭ የለም።"
    };
  }
  if (id === "sales-by-station" || id === "station-sales" || id === "station-performance") {
    const rows = groupSalesByStation(sales);
    return {
      enabled: true,
      kpis: summaryKpis(summary).slice(0, 4),
      chartTitleEn: "Sales by station",
      chartTitleAm: "በጣቢያ ሽያጭ",
      chart: rows.map((row) => ({ label: row.key, value: row.revenue })),
      columns: [
        { key: "station", labelEn: "Station", labelAm: "ጣቢያ" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "revenue", labelEn: "Revenue", labelAm: "ገቢ", align: "right" },
        { key: "profit", labelEn: "Profit", labelAm: "ትርፍ", align: "right" }
      ],
      rows: applySearch(
        rows.map((row) => ({
          id: row.key,
          station: row.key,
          qty: row.qty,
          revenue: Number(row.revenue.toFixed(2)),
          profit: Number(row.profit.toFixed(2)),
          href: "/app/pos"
        })),
        filters.search
      ),
      emptyMessageEn: "No station sales.",
      emptyMessageAm: "የጣቢያ ሽያጭ የለም።"
    };
  }
  if (id === "sales-by-category") {
    const rows = groupSalesByCategory(sales);
    return {
      enabled: true,
      kpis: summaryKpis(summary).slice(0, 4),
      chartTitleEn: "Sales by category",
      chartTitleAm: "በምድብ ሽያጭ",
      chart: rows.map((row) => ({ label: row.key, value: row.revenue })),
      columns: [
        { key: "category", labelEn: "Category", labelAm: "ምድብ" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "revenue", labelEn: "Revenue", labelAm: "ገቢ", align: "right" }
      ],
      rows: applySearch(
        rows.map((row) => ({
          id: row.key,
          category: row.key,
          qty: row.qty,
          revenue: Number(row.revenue.toFixed(2))
        })),
        filters.search
      ),
      emptyMessageEn: "No category sales.",
      emptyMessageAm: "የምድብ ሽያጭ የለም።"
    };
  }
  if (id === "sales-by-item") {
    const rows = groupSalesByProduct(sales);
    return {
      enabled: true,
      kpis: summaryKpis(summary).slice(0, 4),
      chartTitleEn: "Top items",
      chartTitleAm: "ከፍተኛ እቃዎች",
      chart: rows.slice(0, 8).map((row) => ({ label: row.productName.slice(0, 16), value: row.revenue })),
      columns: [
        { key: "product", labelEn: "Item", labelAm: "እቃ" },
        { key: "station", labelEn: "Station", labelAm: "ጣቢያ" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "revenue", labelEn: "Revenue", labelAm: "ገቢ", align: "right" },
        { key: "margin", labelEn: "Margin %", labelAm: "ህዳግ %", align: "right" }
      ],
      rows: applySearch(
        rows.map((row, index) => ({
          id: `item-${index}`,
          product: row.productName,
          station: row.station,
          qty: row.qty,
          revenue: Number(row.revenue.toFixed(2)),
          margin: Number((row.margin * 100).toFixed(1))
        })),
        filters.search
      ),
      emptyMessageEn: "No item sales.",
      emptyMessageAm: "የእቃ ሽያጭ የለም።"
    };
  }
  if (id === "sales-by-area" || id === "sales-by-area-report") {
    const map = /* @__PURE__ */ new Map();
    sales.forEach((row) => {
      const key = row.area || "Unassigned";
      const current = map.get(key) ?? { key, qty: 0, revenue: 0 };
      current.qty += row.qty;
      current.revenue += row.revenue;
      map.set(key, current);
    });
    const rows = Array.from(map.values()).sort((a, b) => b.revenue - a.revenue);
    return {
      enabled: true,
      kpis: summaryKpis(summary).slice(0, 4),
      chartTitleEn: "Sales by area",
      chartTitleAm: "በክፍል ሽያጭ",
      chart: rows.map((row) => ({ label: row.key, value: row.revenue })),
      columns: [
        { key: "area", labelEn: "Area", labelAm: "ክፍል" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "revenue", labelEn: "Revenue", labelAm: "ገቢ", align: "right" }
      ],
      rows: applySearch(
        rows.map((row) => ({ id: row.key, area: row.key, qty: row.qty, revenue: Number(row.revenue.toFixed(2)) })),
        filters.search
      ),
      emptyMessageEn: "No area sales.",
      emptyMessageAm: "የክፍል ሽያጭ የለም።"
    };
  }
  if (id === "sales-by-waiter" || id === "waiter-performance" || id === "staff-sales") {
    const integrated = buildPosIntegratedReports({
      orders: input.orders,
      ledger: input.ledger,
      posReservations: input.posReservations,
      fromDate,
      toDate
    });
    const rows = integrated.salesByWaiter;
    return {
      enabled: true,
      kpis: [
        moneyKpi("sales", "Waiter Sales", "የአስተናጋጅ ሽያጭ", rows.reduce((s, r) => s + r.sales, 0), "ember"),
        countKpi("waiters", "Waiters", "አስተናጋጆች", rows.length, "teff"),
        countKpi("orders", "Orders", "ትዕዛዞች", rows.reduce((s, r) => s + r.orders, 0))
      ],
      chartTitleEn: "Waiter ranking",
      chartTitleAm: "የአስተናጋጅ ደረጃ",
      chart: rows.slice(0, 8).map((row) => ({ label: row.key, value: row.sales })),
      columns: [
        { key: "waiter", labelEn: "Waiter", labelAm: "አስተናጋጅ" },
        { key: "orders", labelEn: "Orders", labelAm: "ትዕዛዞች", align: "right" },
        { key: "sales", labelEn: "Sales", labelAm: "ሽያጭ", align: "right" }
      ],
      rows: applySearch(
        rows.map((row) => ({
          id: row.key,
          waiter: row.key,
          orders: row.orders,
          sales: Number(row.sales.toFixed(2)),
          href: "/app/staff-sales"
        })),
        filters.search
      ),
      emptyMessageEn: "No waiter sales.",
      emptyMessageAm: "የአስተናጋጅ ሽያጭ የለም።"
    };
  }
  if (id === "sales-by-cashier" || id === "cashier-performance") {
    const integrated = buildPosIntegratedReports({
      orders: input.orders,
      ledger: input.ledger,
      posReservations: input.posReservations,
      fromDate,
      toDate
    });
    const rows = integrated.salesByCashier;
    return {
      enabled: true,
      kpis: [
        moneyKpi("sales", "Cashier Sales", "የካሸር ሽያጭ", rows.reduce((s, r) => s + r.sales, 0), "ember"),
        countKpi("cashiers", "Cashiers", "ካሸሮች", rows.length)
      ],
      chartTitleEn: "Cashier ranking",
      chartTitleAm: "የካሸር ደረጃ",
      chart: rows.slice(0, 8).map((row) => ({ label: row.key, value: row.sales })),
      columns: [
        { key: "cashier", labelEn: "Cashier", labelAm: "ካሸር" },
        { key: "orders", labelEn: "Orders", labelAm: "ትዕዛዞች", align: "right" },
        { key: "sales", labelEn: "Sales", labelAm: "ሽያጭ", align: "right" }
      ],
      rows: applySearch(
        rows.map((row) => ({
          id: row.key,
          cashier: row.key,
          orders: row.orders,
          sales: Number(row.sales.toFixed(2))
        })),
        filters.search
      ),
      emptyMessageEn: "No cashier sales.",
      emptyMessageAm: "የካሸር ሽያጭ የለም።"
    };
  }
  if (id === "orders-by-status" || id === "active-orders" || id === "closed-orders" || id === "cancelled-orders" || id === "returned-orders") {
    let scoped = input.orders;
    if (id === "active-orders") scoped = scoped.filter((order) => !isFinalOrderStatus(order.status));
    if (id === "closed-orders") scoped = scoped.filter((order) => order.status === "CLOSED");
    if (id === "cancelled-orders") scoped = scoped.filter((order) => order.status === "CANCELLED");
    if (id === "returned-orders") scoped = scoped.filter((order) => order.status === "RETURNED");
    if (filters.orderStatus !== "All") scoped = scoped.filter((order) => order.status === filters.orderStatus);
    if (filters.waiter !== "All") scoped = scoped.filter((order) => order.waiter === filters.waiter);
    if (filters.area !== "All") scoped = scoped.filter((order) => order.area === filters.area);
    if (filters.station !== "All") {
      scoped = scoped.filter(
        (order) => order.items.some((item) => (item.station || "Unassigned") === filters.station)
      );
    }
    const byStatus = /* @__PURE__ */ new Map();
    scoped.forEach((order) => byStatus.set(order.status, (byStatus.get(order.status) ?? 0) + 1));
    const statusRows = Array.from(byStatus.entries()).map(([status, count]) => ({ status, count }));
    return {
      enabled: true,
      kpis: [
        countKpi("total", "Orders", "ትዕዛዞች", scoped.length, "ember"),
        countKpi("active", "Active", "ንቁ", scoped.filter((o) => !isFinalOrderStatus(o.status)).length, "gold"),
        countKpi("closed", "Closed", "የተዘጉ", scoped.filter((o) => o.status === "CLOSED").length, "teff"),
        moneyKpi("value", "Order Value", "የትዕዛዝ ዋጋ", scoped.reduce((s, o) => s + o.total, 0))
      ],
      chartTitleEn: "Orders by status",
      chartTitleAm: "በሁኔታ ትዕዛዞች",
      chart: statusRows.map((row) => ({ label: row.status, value: row.count })),
      columns: [
        { key: "orderNo", labelEn: "Order", labelAm: "ትዕዛዝ" },
        { key: "status", labelEn: "Status", labelAm: "ሁኔታ" },
        { key: "payment", labelEn: "Payment", labelAm: "ክፍያ" },
        { key: "table", labelEn: "Table", labelAm: "ጠረጴዛ" },
        { key: "waiter", labelEn: "Waiter", labelAm: "አስተናጋጅ" },
        { key: "station", labelEn: "Station", labelAm: "ጣቢያ" },
        { key: "total", labelEn: "Total", labelAm: "ድምር", align: "right" }
      ],
      rows: applySearch(
        scoped.map((order) => ({
          id: order.id,
          orderNo: order.orderNo,
          status: order.status,
          payment: displayPaymentStatus(order),
          table: `${order.area} ${order.tableNumber}`,
          waiter: order.waiter,
          station: [...new Set(order.items.map((item) => item.station || "Unassigned"))].join(", "),
          total: Number(order.total.toFixed(2)),
          href: "/app/orders"
        })),
        filters.search
      ),
      emptyMessageEn: "No orders match this report.",
      emptyMessageAm: "ከዚህ ሪፖርት ጋር የሚዛመድ ትዕዛዝ የለም።"
    };
  }
  if (id === "payment-summary" || id === "payment-method-breakdown" || id === "payment-transactions") {
    const settled = payments.filter((p) => p.status === "Settled");
    const pending = payments.filter((p) => p.status === "Pending");
    const voided = payments.filter((p) => p.status === "Void");
    const methodMap = /* @__PURE__ */ new Map();
    settled.forEach((payment) => {
      const current = methodMap.get(payment.method) ?? { amount: 0, count: 0 };
      current.amount += payment.amount;
      current.count += 1;
      methodMap.set(payment.method, current);
    });
    const methods = Array.from(methodMap.entries()).map(([method, data]) => ({ method, ...data }));
    const list = id === "payment-transactions" ? payments : settled;
    return {
      enabled: true,
      kpis: [
        moneyKpi("collected", "Total Collected", "ጠቅላላ የተሰበሰበ", settled.reduce((s, p) => s + p.amount, 0), "teff"),
        countKpi("tx", "Transactions", "ግብይቶች", payments.length),
        moneyKpi("pending", "Pending Amount", "በመጠባበቅ", pending.reduce((s, p) => s + p.amount, 0), "gold"),
        moneyKpi("voided", "Voided Amount", "የተሰረዘ", voided.reduce((s, p) => s + p.amount, 0), "destructive")
      ],
      chartTitleEn: "Payment methods",
      chartTitleAm: "የክፍያ ዘዴዎች",
      chart: methods.map((row) => ({ label: row.method, value: row.amount })),
      columns: [
        { key: "ref", labelEn: "Ref", labelAm: "ማጣቀሻ" },
        { key: "method", labelEn: "Method", labelAm: "ዘዴ" },
        { key: "status", labelEn: "Status", labelAm: "ሁኔታ" },
        { key: "table", labelEn: "Table", labelAm: "ጠረጴዛ" },
        { key: "cashier", labelEn: "Cashier", labelAm: "ካሸር" },
        { key: "amount", labelEn: "Amount", labelAm: "መጠን", align: "right" }
      ],
      rows: applySearch(
        list.map((payment) => ({
          id: payment.id,
          ref: payment.receiptNumber ?? payment.ref,
          method: payment.method,
          status: payment.status,
          table: payment.table,
          cashier: payment.receivedByCashier || payment.cashier,
          amount: Number(payment.amount.toFixed(2)),
          href: "/app/payments"
        })),
        filters.search
      ),
      emptyMessageEn: "No payments in this range.",
      emptyMessageAm: "በዚህ ክልል ክፍያ የለም።"
    };
  }
  if (id === "unpaid-orders" || id === "partial-payments") {
    const waiting = input.orders.filter((order) => {
      if (!order.receipt) return false;
      const status = displayPaymentStatus(order);
      if (id === "partial-payments") return status === "Partially Paid";
      return status === "Unpaid" || status === "Partially Paid";
    });
    return {
      enabled: true,
      kpis: [
        countKpi("count", "Pending receipts", "በመጠባበቅ ደረሰኞች", waiting.length, "gold"),
        moneyKpi("due", "Outstanding", "ቀሪ", waiting.reduce((s, o) => s + (o.receipt?.grandTotal ?? o.total), 0), "ember")
      ],
      chartTitleEn: "Outstanding by area",
      chartTitleAm: "በክፍል ቀሪ",
      chart: Object.entries(
        waiting.reduce((acc, order) => {
          acc[order.area] = (acc[order.area] ?? 0) + (order.receipt?.grandTotal ?? order.total);
          return acc;
        }, {})
      ).map(([label, value]) => ({ label, value })),
      columns: [
        { key: "orderNo", labelEn: "Order", labelAm: "ትዕዛዝ" },
        { key: "table", labelEn: "Table", labelAm: "ጠረጴዛ" },
        { key: "status", labelEn: "Payment", labelAm: "ክፍያ" },
        { key: "total", labelEn: "Total", labelAm: "ድምር", align: "right" }
      ],
      rows: applySearch(
        waiting.map((order) => ({
          id: order.id,
          orderNo: order.orderNo,
          table: `${order.area} ${order.tableNumber}`,
          status: displayPaymentStatus(order),
          total: Number((order.receipt?.grandTotal ?? order.total).toFixed(2)),
          href: "/app/pos"
        })),
        filters.search
      ),
      emptyMessageEn: "No pending payments.",
      emptyMessageAm: "በመጠባበቅ ያለ ክፍያ የለም።"
    };
  }
  if (id === "refunds-report" || id === "voids-report" || id === "voids-refunds-audit") {
    const refunds = input.orders.filter((order) => order.status === "RETURNED" || order.returnedAt);
    const voids = input.orders.filter((order) => order.status === "CANCELLED" || order.voidRequestedAt);
    const rows = id === "refunds-report" ? refunds : id === "voids-report" ? voids : [...refunds, ...voids];
    return {
      enabled: true,
      kpis: [
        countKpi("refunds", "Returns", "ተመላሾች", refunds.length, "gold"),
        countKpi("voids", "Voids", "ስረዛዎች", voids.length, "destructive"),
        moneyKpi("value", "Affected value", "ተጽዕኖ ዋጋ", rows.reduce((s, o) => s + o.total, 0))
      ],
      chartTitleEn: "Exceptions",
      chartTitleAm: "ልዩነቶች",
      chart: [
        { label: "Returns", value: refunds.length },
        { label: "Voids", value: voids.length }
      ],
      columns: [
        { key: "orderNo", labelEn: "Order", labelAm: "ትዕዛዝ" },
        { key: "status", labelEn: "Status", labelAm: "ሁኔታ" },
        { key: "waiter", labelEn: "Waiter", labelAm: "አስተናጋጅ" },
        { key: "total", labelEn: "Total", labelAm: "ድምር", align: "right" }
      ],
      rows: applySearch(
        rows.map((order) => ({
          id: order.id,
          orderNo: order.orderNo,
          status: order.status,
          waiter: order.waiter,
          total: Number(order.total.toFixed(2)),
          href: "/app/orders"
        })),
        filters.search
      ),
      emptyMessageEn: "No voids or returns.",
      emptyMessageAm: "ስረዛ ወይም ተመላሽ የለም።"
    };
  }
  if (id === "cash-reconciliation" || id === "shift-settlement-report") {
    const sessions = input.posShiftSessions;
    const open = sessions.filter((s) => s.status === "Open");
    const closed = sessions.filter((s) => s.status === "Closed");
    return {
      enabled: true,
      kpis: [
        countKpi("open", "Open shifts", "ክፍት ሽፍቶች", open.length, open.length ? "gold" : "teff"),
        countKpi("closed", "Closed shifts", "የተዘጉ ሽፍቶች", closed.length),
        moneyKpi(
          "pack",
          "Last close sales",
          "የመጨረሻ መዝጋት ሽያጭ",
          closed.at(-1)?.closePack?.salesTotal ?? 0,
          "ember"
        )
      ],
      chartTitleEn: "Shift sessions",
      chartTitleAm: "የሽፍት ክፍለ ጊዜዎች",
      chart: [
        { label: "Open", value: open.length },
        { label: "Closed", value: closed.length }
      ],
      columns: [
        { key: "id", labelEn: "Session", labelAm: "ክፍለ ጊዜ" },
        { key: "status", labelEn: "Status", labelAm: "ሁኔታ" },
        { key: "openedBy", labelEn: "Opened by", labelAm: "የከፈተ" },
        { key: "sales", labelEn: "Sales", labelAm: "ሽያጭ", align: "right" }
      ],
      rows: applySearch(
        sessions.map((session) => ({
          id: session.id,
          status: session.status,
          openedBy: session.openedBy,
          sales: Number((session.closePack?.salesTotal ?? 0).toFixed(2)),
          href: "/app/payments"
        })),
        filters.search
      ),
      emptyMessageEn: "No shift sessions yet. Open a shift from Payments.",
      emptyMessageAm: "እስካሁን ሽፍት የለም። ከክፍያዎች ሽፍት ይክፈቱ።"
    };
  }
  const settings = input.inventorySettings ?? DEFAULT_INVENTORY_SETTINGS;
  const policies = input.locationPolicies ?? [];
  const dashboard = buildStockDashboardSummary(
    input.stockItems,
    input.ledger,
    input.requests,
    input.transfers,
    input.counts,
    policies,
    settings,
    input.lots
  );
  const valuation = buildStockValuationReport(
    input.stockItems,
    input.ledger,
    input.lots,
    settings,
    input.transfers,
    policies
  );
  if (id === "stock-balance" || id === "inventory-valuation" || id === "department-stock" || id === "store-1-stock" || id === "store-2-stock") {
    let rows = valuation;
    if (id === "store-1-stock") rows = rows.filter((row) => String(row.location) === "Store 1");
    if (id === "store-2-stock") rows = rows.filter((row) => String(row.location) === "Store 2");
    if (id === "department-stock") {
      rows = rows.filter((row) => !String(row.location).startsWith("Store"));
    }
    if (filters.inventoryLocation !== "All") {
      rows = rows.filter((row) => String(row.location) === filters.inventoryLocation);
    }
    return {
      enabled: true,
      kpis: [
        moneyKpi("value", "Inventory Value", "የክምችት ዋጋ", dashboard.totalInventoryValue, "ember"),
        countKpi("low", "Low Stock", "ዝቅተኛ", dashboard.lowStockItems.length, "gold"),
        countKpi("out", "Out of Stock", "ያለቀ", dashboard.negativeStockItems.filter((i) => i.quantity <= 0).length, "destructive"),
        countKpi("skus", "SKU rows", "የSKU መስመሮች", rows.length)
      ],
      chartTitleEn: "Value by location",
      chartTitleAm: "በቦታ ዋጋ",
      chart: Object.entries(
        rows.reduce((acc, row) => {
          const key = String(row.location);
          acc[key] = (acc[key] ?? 0) + row.inventoryValue;
          return acc;
        }, {})
      ).map(([label, value]) => ({ label, value })),
      columns: [
        { key: "item", labelEn: "Item", labelAm: "እቃ" },
        { key: "location", labelEn: "Location", labelAm: "ቦታ" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "value", labelEn: "Value", labelAm: "ዋጋ", align: "right" }
      ],
      rows: applySearch(
        rows.map((row, index) => ({
          id: `${row.itemId}-${row.location}-${index}`,
          item: row.itemName,
          location: String(row.location),
          qty: row.quantity,
          value: Number(row.inventoryValue.toFixed(2)),
          href: "/app/stock-management"
        })),
        filters.search
      ),
      emptyMessageEn: "No stock balances.",
      emptyMessageAm: "የክምችት ቀሪ የለም።"
    };
  }
  if (id === "low-stock" || id === "out-of-stock" || id === "negative-stock") {
    const rows = id === "low-stock" ? dashboard.lowStockItems : id === "negative-stock" ? dashboard.negativeStockItems : dashboard.lowStockItems.filter((row) => row.quantity <= 0);
    return {
      enabled: true,
      kpis: [
        countKpi("count", "Items", "እቃዎች", rows.length, "destructive"),
        moneyKpi("value", "Inventory Value", "የክምችት ዋጋ", dashboard.totalInventoryValue)
      ],
      chartTitleEn: "Alert items",
      chartTitleAm: "ማስጠንቀቂያ እቃዎች",
      chart: rows.slice(0, 8).map((row) => ({ label: row.itemName.slice(0, 14), value: Math.max(row.quantity, 0) })),
      columns: [
        { key: "item", labelEn: "Item", labelAm: "እቃ" },
        { key: "location", labelEn: "Location", labelAm: "ቦታ" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "reorder", labelEn: "Reorder", labelAm: "ዳግም ትዕዛዝ", align: "right" }
      ],
      rows: applySearch(
        rows.map((row, index) => ({
          id: `${row.itemId}-${index}`,
          item: row.itemName,
          location: String(row.location),
          qty: row.quantity,
          reorder: row.reorderLevel,
          href: "/app/stock-management"
        })),
        filters.search
      ),
      emptyMessageEn: "No stock alerts.",
      emptyMessageAm: "የክምችት ማስጠንቀቂያ የለም።"
    };
  }
  if (id === "stock-ledger" || id === "item-movement" || id === "wastage" || id === "wastage-by-station" || id === "department-consumption") {
    const movement = buildStockMovementSummary(input.ledger, fromDate, toDate);
    const consumption = buildConsumptionReport(input.ledger, fromDate, toDate);
    const ledgerRows = id === "wastage" || id === "wastage-by-station" ? input.ledger.filter((entry) => entry.type.toLowerCase().includes("waste") || entry.type.toLowerCase().includes("wastage")) : input.ledger.filter((entry) => inDateRange(entry.date, fromDate, toDate));
    return {
      enabled: true,
      kpis: [
        countKpi("moves", "Movements", "እንቅስቃሴዎች", movement.length),
        countKpi("consume", "Consumption lines", "የፍጆታ መስመሮች", consumption.length, "ember"),
        moneyKpi("cost", "Ledger cost", "የመዝገብ ወጪ", ledgerRows.reduce((s, r) => s + (r.totalCost ?? 0), 0))
      ],
      chartTitleEn: "Movement by type",
      chartTitleAm: "በአይነት እንቅስቃሴ",
      chart: movement.slice(0, 8).map((row) => ({ label: row.type, value: Number(row.quantity) })),
      columns: [
        { key: "date", labelEn: "Date", labelAm: "ቀን" },
        { key: "type", labelEn: "Type", labelAm: "አይነት" },
        { key: "item", labelEn: "Item", labelAm: "እቃ" },
        { key: "location", labelEn: "Location", labelAm: "ቦታ" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" }
      ],
      rows: applySearch(
        ledgerRows.slice(0, 500).map((entry) => ({
          id: entry.id,
          date: entry.date,
          type: entry.type,
          item: entry.itemName,
          location: String(entry.location),
          qty: entry.quantity,
          href: "/app/stock-management"
        })),
        filters.search
      ),
      emptyMessageEn: "No stock movements.",
      emptyMessageAm: "የክምችት እንቅስቃሴ የለም።"
    };
  }
  if (id === "expiry") {
    const alerts = buildExpiryAlerts(input.lots);
    return {
      enabled: true,
      kpis: [countKpi("lots", "Expiring lots", "ለማብቃት የቀረቡ", alerts.length, "gold")],
      chartTitleEn: "Expiring lots",
      chartTitleAm: "ማብቂያ",
      chart: alerts.slice(0, 8).map((row) => ({ label: String(row.itemName ?? "Lot").slice(0, 14), value: 1 })),
      columns: [
        { key: "item", labelEn: "Item", labelAm: "እቃ" },
        { key: "lot", labelEn: "Lot", labelAm: "ሎት" },
        { key: "expiry", labelEn: "Expiry", labelAm: "ማብቂያ" }
      ],
      rows: applySearch(
        alerts.map((row, index) => ({
          id: `lot-${index}`,
          item: String(row.itemName ?? ""),
          lot: String(row.lotNumber ?? row.id ?? ""),
          expiry: String(row.expiryDate ?? "")
        })),
        filters.search
      ),
      emptyMessageEn: "No expiry alerts.",
      emptyMessageAm: "የማብቂያ ማስጠንቀቂያ የለም።"
    };
  }
  if (id === "count-variance") {
    const rows = buildCountVarianceReport(input.counts);
    return {
      enabled: true,
      kpis: [countKpi("rows", "Variance rows", "የልዩነት መስመሮች", rows.length)],
      chartTitleEn: "Count variance",
      chartTitleAm: "የቁጥር ልዩነት",
      chart: rows.slice(0, 8).map((row) => ({ label: String(row.itemName ?? "Item").slice(0, 14), value: Number(row.variance ?? 0) })),
      columns: [
        { key: "item", labelEn: "Item", labelAm: "እቃ" },
        { key: "variance", labelEn: "Variance", labelAm: "ልዩነት", align: "right" }
      ],
      rows: applySearch(
        rows.map((row, index) => ({
          id: `var-${index}`,
          item: String(row.itemName ?? ""),
          variance: Number(row.variance ?? 0)
        })),
        filters.search
      ),
      emptyMessageEn: "No count variances.",
      emptyMessageAm: "የቁጥር ልዩነት የለም።"
    };
  }
  if (id === "stock-requests") {
    return {
      enabled: true,
      kpis: [countKpi("req", "Requests", "ጥያቄዎች", input.requests.length, "gold")],
      chartTitleEn: "Requests",
      chartTitleAm: "ጥያቄዎች",
      chart: [{ label: "Requests", value: input.requests.length }],
      columns: [
        { key: "number", labelEn: "Request", labelAm: "ጥያቄ" },
        { key: "status", labelEn: "Status", labelAm: "ሁኔታ" },
        { key: "department", labelEn: "Department", labelAm: "ክፍል" }
      ],
      rows: applySearch(
        input.requests.map((row) => ({
          id: row.id,
          number: row.requestNumber,
          status: row.status,
          department: String(row.requestingDepartment),
          href: "/app/stock-management"
        })),
        filters.search
      ),
      emptyMessageEn: "No stock requests.",
      emptyMessageAm: "የክምችት ጥያቄ የለም።"
    };
  }
  if (id === "stock-transfers") {
    return {
      enabled: true,
      kpis: [countKpi("tr", "Transfers", "ዝውውሮች", input.transfers.length)],
      chartTitleEn: "Transfers",
      chartTitleAm: "ዝውውሮች",
      chart: [{ label: "Transfers", value: input.transfers.length }],
      columns: [
        { key: "number", labelEn: "Transfer", labelAm: "ዝውውር" },
        { key: "status", labelEn: "Status", labelAm: "ሁኔታ" },
        { key: "from", labelEn: "From", labelAm: "ከ" },
        { key: "to", labelEn: "To", labelAm: "ወደ" }
      ],
      rows: applySearch(
        input.transfers.map((row) => ({
          id: row.id,
          number: row.transferNumber,
          status: row.status,
          from: String(row.sourceLocation),
          to: String(row.destinationLocation),
          href: "/app/stock-management"
        })),
        filters.search
      ),
      emptyMessageEn: "No transfers.",
      emptyMessageAm: "ዝውውር የለም።"
    };
  }
  if (id === "daily-store-purchases") {
    const daily = (input.dailyPurchases ?? []).filter((row) => {
      if (row.purchaseDate < fromDate || row.purchaseDate > toDate) return false;
      if (row.status === "Rejected") return false;
      if (filters.paymentMethod && filters.paymentMethod !== "ALL" && row.paymentMethod !== filters.paymentMethod) return false;
      return true;
    });
    const rows = daily.flatMap(
      (doc) => doc.lines.filter((line) => !filters.category || filters.category === "ALL" || line.category === filters.category).map((line) => ({
        id: `${doc.id}-${line.id}`,
        date: doc.purchaseDate,
        document: doc.documentNumber,
        item: line.itemName,
        category: line.category,
        qty: line.quantity,
        total: Number(line.totalAmount.toFixed(2)),
        by: doc.purchasedBy,
        payment: doc.paymentMethod,
        status: doc.status
      }))
    );
    const total = daily.reduce((sum, row) => sum + row.subtotal, 0);
    return {
      enabled: true,
      kpis: [
        moneyKpi("total", "Purchase total", "ጠቅላላ ግዢ", total, "ember"),
        countKpi("docs", "Purchases", "ግዢዎች", daily.length),
        countKpi("lines", "Items", "እቃዎች", rows.length, "gold")
      ],
      chartTitleEn: "Purchases by day",
      chartTitleAm: "በቀን ግዢ",
      chart: daily.map((row) => ({ label: row.purchaseDate.slice(5), value: row.subtotal })),
      columns: [
        { key: "date", labelEn: "Date", labelAm: "ቀን" },
        { key: "document", labelEn: "Document", labelAm: "ሰነድ" },
        { key: "item", labelEn: "Item", labelAm: "እቃ" },
        { key: "category", labelEn: "Category", labelAm: "ምድብ" },
        { key: "qty", labelEn: "Qty", labelAm: "ብዛት", align: "right" },
        { key: "total", labelEn: "Total", labelAm: "ጠቅላላ", align: "right" },
        { key: "by", labelEn: "Purchased by", labelAm: "ገዢ" },
        { key: "payment", labelEn: "Payment", labelAm: "ክፍያ" },
        { key: "status", labelEn: "Status", labelAm: "ሁኔታ" }
      ],
      rows: applySearch(rows, filters.search),
      emptyMessageEn: "No daily store purchases in this range.",
      emptyMessageAm: "No daily store purchases in this range."
    };
  }
  if (id === "goods-receiving" || id === "purchase-receiving" || id === "purchase-orders") {
    const receiving = buildPurchaseOrderReceivingReport(input.purchaseOrders, input.goodsReceiving);
    return {
      enabled: true,
      kpis: [
        countKpi("po", "Purchase orders", "የግዢ ትዕዛዞች", input.purchaseOrders.length),
        countKpi("grn", "Goods receipts", "መቀበያዎች", input.goodsReceiving.length, "teff")
      ],
      chartTitleEn: "Purchasing activity",
      chartTitleAm: "የግዢ እንቅስቃሴ",
      chart: [
        { label: "POs", value: input.purchaseOrders.length },
        { label: "GRNs", value: input.goodsReceiving.length }
      ],
      columns: [
        { key: "document", labelEn: "Document", labelAm: "ሰነድ" },
        { key: "status", labelEn: "Status", labelAm: "ሁኔታ" },
        { key: "supplier", labelEn: "Supplier", labelAm: "አቅራቢ" }
      ],
      rows: applySearch(
        (receiving.length ? receiving : input.purchaseOrders.map((po) => ({
          purchaseOrderNumber: po.purchaseOrderNumber,
          status: po.status,
          supplier: po.supplier
        }))).map((row, index) => ({
          id: `po-${index}`,
          document: String("purchaseOrderNumber" in row ? row.purchaseOrderNumber : row.documentNumber ?? ""),
          status: String(row.status ?? ""),
          supplier: String("supplier" in row ? row.supplier : ""),
          href: "/app/suppliers"
        })),
        filters.search
      ),
      emptyMessageEn: "No purchasing documents.",
      emptyMessageAm: "የግዢ ሰነድ የለም።"
    };
  }
  if (id === "approval-history") {
    const rows = buildApprovalActivityReport(input.documentsForApproval);
    return {
      enabled: true,
      kpis: [countKpi("events", "Approval events", "የማጽደቅ ክስተቶች", rows.length)],
      chartTitleEn: "Approvals",
      chartTitleAm: "ማጽደቆች",
      chart: [{ label: "Events", value: rows.length }],
      columns: [
        { key: "document", labelEn: "Document", labelAm: "ሰነድ" },
        { key: "action", labelEn: "Action", labelAm: "እርምጃ" },
        { key: "by", labelEn: "By", labelAm: "በ" },
        { key: "at", labelEn: "At", labelAm: "ጊዜ" }
      ],
      rows: applySearch(
        rows.map((row, index) => ({
          id: `ap-${index}`,
          document: String(row.documentNumber ?? ""),
          action: String(row.action ?? ""),
          by: String(row.actedBy ?? ""),
          at: String(row.actedAt ?? "")
        })),
        filters.search
      ),
      emptyMessageEn: "No approval history.",
      emptyMessageAm: "የማጽደቅ ታሪክ የለም።"
    };
  }
  return comingSoon(id);
}
const PRESET_STORAGE_KEY = "ethioplate.report-filter-presets";
function loadPresets() {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PRESET_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function savePreset(name, filters) {
  const presets = loadPresets();
  presets[name] = filters;
  window.localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(presets));
}
function ReportFiltersPanel({
  filterKeys,
  filters,
  onApply,
  cashiers = [],
  waiters = [],
  stations = [],
  categories = [],
  areas = [],
  paymentMethods = []
}) {
  const t = useT();
  const [draft, setDraft] = reactExports.useState(filters);
  const [presetName, setPresetName] = reactExports.useState("");
  reactExports.useEffect(() => {
    setDraft(filters);
  }, [filters]);
  const show = reactExports.useMemo(() => new Set(filterKeys), [filterKeys]);
  const branchOptions = reactExports.useMemo(() => activeBranchNames(loadCachedBranches()), []);
  function update(key, value) {
    setDraft((current) => ({ ...current, [key]: value }));
  }
  function apply() {
    const next = { ...draft, ...resolveDateRange(draft.preset, draft.fromDate, draft.toDate) };
    setDraft(next);
    onApply(next);
  }
  function reset() {
    const next = defaultReportFilters();
    setDraft(next);
    onApply(next);
  }
  function saveCurrentPreset() {
    const name = presetName.trim();
    if (!name) return;
    savePreset(name, draft);
    setPresetName("");
  }
  function applyDateRange(next) {
    const range = resolveDateRange(next.preset, next.fromDate, next.toDate);
    const updated = {
      ...draft,
      preset: next.preset,
      fromDate: range.fromDate,
      toDate: range.toDate
    };
    setDraft(updated);
    onApply(updated);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-3 sm:!p-4 border-border/80", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end gap-3", children: [
    show.has("dateRange") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[200px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground block mb-1", children: t("Date range", "የቀን ክልል") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DateRangePicker,
        {
          compact: true,
          preferences: loadSystemSettings().calendar,
          value: {
            mode: draft.preset === "custom" ? "calendar" : "quick",
            preset: draft.preset,
            fromDate: draft.fromDate,
            toDate: draft.toDate
          },
          onChange: applyDateRange
        }
      )
    ] }),
    show.has("branch") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Branch", "ቅርንጫፍ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.branch,
          onChange: (event) => update("branch", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All branches", "ሁሉም ቅርንጫፎች") }),
            branchOptions.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ]
        }
      )
    ] }),
    show.has("shift") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Shift", "ሽፍት") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          value: draft.shift,
          onChange: (event) => update("shift", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All shifts", "ሁሉም ሽፍቶች") })
        }
      )
    ] }),
    show.has("cashier") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Cashier", "ካሸር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.cashier,
          onChange: (event) => update("cashier", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm min-w-[120px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
            cashiers.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ]
        }
      )
    ] }),
    show.has("waiter") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Waiter", "አስተናጋጅ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.waiter,
          onChange: (event) => update("waiter", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm min-w-[120px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
            waiters.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ]
        }
      )
    ] }),
    show.has("station") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Station", "ጣቢያ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.station,
          onChange: (event) => update("station", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm min-w-[120px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
            stations.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ]
        }
      )
    ] }),
    show.has("category") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Category", "ምድብ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.category,
          onChange: (event) => update("category", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm min-w-[120px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
            categories.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ]
        }
      )
    ] }),
    show.has("area") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Area", "ክፍል") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.area,
          onChange: (event) => update("area", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm min-w-[120px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
            areas.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ]
        }
      )
    ] }),
    show.has("paymentMethod") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Payment method", "የክፍያ ዘዴ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.paymentMethod,
          onChange: (event) => update("paymentMethod", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm min-w-[120px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
            paymentMethods.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
          ]
        }
      )
    ] }),
    show.has("paymentStatus") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Payment status", "የክፍያ ሁኔታ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.paymentStatus,
          onChange: (event) => update("paymentStatus", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Settled", children: t("Settled", "ተጠናቋል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Pending", children: t("Pending", "በመጠባበቅ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Void", children: t("Void", "የተሰረዘ") })
          ]
        }
      )
    ] }),
    show.has("orderStatus") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Order status", "የትዕዛዝ ሁኔታ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.orderStatus,
          onChange: (event) => update("orderStatus", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All", "ሁሉም") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "CLOSED", children: t("Closed", "የተዘገ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "CANCELLED", children: t("Cancelled", "ተሰርዟል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "RETURNED", children: t("Returned", "ተመለሰ") })
          ]
        }
      )
    ] }),
    show.has("inventoryLocation") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Location", "ቦታ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: draft.inventoryLocation,
          onChange: (event) => update("inventoryLocation", event.target.value),
          className: "mt-1 h-9 rounded-lg border border-border bg-card px-3 text-sm min-w-[140px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: t("All locations", "ሁሉም ቦታዎች") }),
            STOCK_LOCATIONS.map((location) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: location, children: location }, location))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[160px] flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: t("Search table", "جدول ፈልግ") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          value: draft.search,
          onChange: (event) => update("search", event.target.value),
          onKeyDown: (event) => {
            if (event.key === "Enter") apply();
          },
          placeholder: t("Search rows…", "መስመሮችን ፈልግ…"),
          className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 text-sm"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 pb-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", size: "sm", onClick: apply, children: t("Apply", "ተግብር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", size: "sm", variant: "outline", onClick: reset, children: t("Reset", "እንደገና") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: presetName,
            onChange: (event) => setPresetName(event.target.value),
            placeholder: t("Preset name", "የቅድመ-ቅንብር ስም"),
            className: "h-9 w-28 rounded-lg border border-border bg-card px-2 text-xs"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", onClick: saveCurrentPreset, className: "gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "size-3.5" }),
          t("Save", "አስቀምጥ")
        ] })
      ] })
    ] })
  ] }) });
}
const Tabs = Root2;
const TabsList = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  List,
  {
    ref,
    className: cn(
      "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
      className
    ),
    ...props
  }
));
TabsList.displayName = List.displayName;
const TabsTrigger = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Trigger,
  {
    ref,
    className: cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow",
      className
    ),
    ...props
  }
));
TabsTrigger.displayName = Trigger.displayName;
const TabsContent = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content,
  {
    ref,
    className: cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    ),
    ...props
  }
));
TabsContent.displayName = Content.displayName;
function orderTotal$1(order) {
  return Math.max(0, order.receipt?.grandTotal ?? order.total ?? 0);
}
function orderPaidAmount$1(order) {
  const status = displayPaymentStatus(order);
  const total = orderTotal$1(order);
  if (status === "Paid") return total;
  if (status === "Partially Paid") return Math.max(0, Math.min(total, order.payment?.amountReceived ?? 0));
  return 0;
}
function orderStatusLabel(order) {
  const status = displayPaymentStatus(order);
  if (status === "Paid") return "Paid";
  if (status === "Partially Paid") return "Partial";
  return "Unpaid";
}
function formatClockLabel$1(value) {
  if (!value?.trim()) return "—";
  const iso = value.includes("T") ? new Date(value) : null;
  if (iso && !Number.isNaN(iso.getTime())) {
    return iso.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
  }
  const match = value.match(/(\d{1,2}:\d{2}\s*[AP]M)/i) ?? value.match(/(\d{1,2}:\d{2})/);
  return match?.[1] ?? value;
}
function matchesOrderFilters(order, filters) {
  if (filters.waiter !== "All") {
    const waiter = order.waiter || order.orderedByWaiter || "";
    if (waiter !== filters.waiter) return false;
  }
  if (filters.cashier !== "All") {
    const cashier = order.payment?.receivedByCashier || order.enteredByCashier || order.receiptGeneratedBy || order.receipt?.generatedBy || "";
    if (cashier !== filters.cashier) return false;
  }
  if (filters.area !== "All" && order.area !== filters.area) return false;
  if (filters.table !== "All" && order.tableNumber !== filters.table) return false;
  if (filters.station !== "All" && !order.items.some((item) => item.station === filters.station)) return false;
  if (filters.category !== "All") ;
  return true;
}
function matchesSalesFilters(row, filters) {
  if (filters.station !== "All" && row.station !== filters.station) return false;
  if (filters.category !== "All" && row.category !== filters.category) return false;
  if (filters.cashier !== "All" && row.cashier !== filters.cashier) return false;
  if (filters.waiter !== "All" && row.waiter !== filters.waiter) return false;
  if (filters.area !== "All" && row.area !== filters.area) return false;
  if (filters.table !== "All" && row.tableNumber !== filters.table) return false;
  return true;
}
function linesAsSalesRows(order) {
  const day = orderReportDayKey(order) ?? "";
  return order.items.map((line, index) => {
    const unitPrice = line.unitPrice ?? 0;
    const revenue = unitPrice * line.qty;
    return {
      id: `open-${order.id}-${index}`,
      date: day,
      month: day.slice(0, 7),
      time: order.receiptGeneratedAt ?? order.receipt?.generatedAt ?? order.createdAtIso ?? "",
      orderId: order.id,
      orderNo: order.orderNo,
      receiptNumber: order.receipt?.receiptNumber ?? order.orderNo,
      productId: line.menuItemId,
      productName: line.name,
      category: "Uncategorized",
      station: line.station,
      qty: line.qty,
      unitPrice,
      unitCost: 0,
      revenue,
      expense: 0,
      profit: revenue,
      area: order.area,
      tableNumber: order.tableNumber,
      waiter: order.waiter,
      cashier: order.enteredByCashier || order.receiptGeneratedBy || "",
      paymentMethod: order.payment?.method ?? "Cash"
    };
  });
}
function buildPeriodSalesReport(input) {
  const { fromDate, toDate, filters } = input;
  const singleDay = fromDate === toDate;
  const ordersById = new Map(input.orders.map((order) => [order.id, order]));
  const periodOrders = input.orders.filter((order) => {
    if (order.status === "CANCELLED") return false;
    const day = orderReportDayKey(order);
    if (!day || day < fromDate || day > toDate) return false;
    const hasReceipt = Boolean(order.receipt);
    const hasSales = input.salesRecords.some((row) => row.orderId === order.id);
    const isPaid = displayPaymentStatus(order) === "Paid";
    if (!hasReceipt && !hasSales && !isPaid) return false;
    return matchesOrderFilters(order, filters);
  });
  const periodOrderIds = new Set(periodOrders.map((order) => order.id));
  const periodSales = input.salesRecords.filter((row) => {
    if (!matchesSalesFilters(row, filters)) return false;
    if (row.orderId && periodOrderIds.has(row.orderId)) return true;
    if (row.orderId && ordersById.has(row.orderId)) return false;
    return row.date >= fromDate && row.date <= toDate;
  });
  let totalSales = 0;
  let paid = 0;
  let unpaid = 0;
  const paymentStatus = {
    paidOrders: { count: 0, amount: 0 },
    unpaidOrders: { count: 0, amount: 0 },
    partialOrders: { count: 0, amount: 0 }
  };
  const orderRows = periodOrders.map((order) => {
    const total = orderTotal$1(order);
    const paidAmount = orderPaidAmount$1(order);
    const balance = orderOutstandingAmount(order);
    const status = orderStatusLabel(order);
    totalSales += total;
    paid += paidAmount;
    unpaid += balance;
    if (status === "Paid") {
      paymentStatus.paidOrders.count += 1;
      paymentStatus.paidOrders.amount += paidAmount;
    } else if (status === "Partial") {
      paymentStatus.partialOrders.count += 1;
      paymentStatus.partialOrders.amount += balance;
    } else {
      paymentStatus.unpaidOrders.count += 1;
      paymentStatus.unpaidOrders.amount += balance;
    }
    return {
      id: order.id,
      orderNo: order.orderNo,
      time: formatClockLabel$1(
        order.paymentReceivedAt ?? order.payment?.paymentReceivedAt ?? order.receiptGeneratedAt ?? order.receipt?.generatedAt ?? order.createdAtIso
      ),
      table: `${order.area} ${order.tableNumber}`,
      waiter: order.waiter || order.orderedByWaiter || "—",
      cashier: order.payment?.receivedByCashier || order.enteredByCashier || order.receiptGeneratedBy || "—",
      total,
      paid: paidAmount,
      balance,
      status,
      href: `/app/orders?orderId=${encodeURIComponent(order.id)}`
    };
  });
  const coveredOrderIds = new Set(periodOrders.map((order) => order.id));
  const orphanSales = periodSales.filter((row) => !row.orderId || !coveredOrderIds.has(row.orderId));
  if (orphanSales.length > 0) {
    const orphanRevenue = orphanSales.reduce((sum, row) => sum + row.revenue, 0);
    totalSales += orphanRevenue;
    paid += orphanRevenue;
  }
  const orderIdsWithSales = new Set(periodSales.map((row) => row.orderId).filter(Boolean));
  const openItemSales = periodOrders.filter((order) => !orderIdsWithSales.has(order.id)).flatMap((order) => linesAsSalesRows(order)).filter((row) => matchesSalesFilters(row, filters));
  const itemSource = [...periodSales, ...openItemSales];
  const grouped = groupSalesByProduct(itemSource);
  const items = grouped.map((row, index) => ({
    id: `item-${index}`,
    product: row.productName,
    category: row.category,
    station: row.station,
    qty: row.qty,
    sales: Number(row.revenue.toFixed(2))
  })).sort((a, b) => b.qty - a.qty || b.sales - a.sales || a.product.localeCompare(b.product));
  const itemsSoldQty = items.reduce((sum, row) => sum + row.qty, 0);
  const trend = singleDay ? groupSalesByHour(itemSource.length > 0 ? itemSource : periodSales).map((row) => ({
    label: row.h,
    value: row.sales
  })) : groupSalesByDate(itemSource.length > 0 ? itemSource : periodSales).map((row) => ({
    label: row.key.slice(5),
    value: row.revenue
  }));
  orderRows.sort((a, b) => b.time.localeCompare(a.time) || b.orderNo.localeCompare(a.orderNo));
  return {
    date: fromDate,
    fromDate,
    toDate,
    totalSales: Number(totalSales.toFixed(2)),
    paid: Number(paid.toFixed(2)),
    unpaid: Number(unpaid.toFixed(2)),
    orderCount: periodOrders.length + (orphanSales.length > 0 ? new Set(orphanSales.map((r) => r.receiptNumber)).size : 0),
    itemsSoldQty: Number(itemsSoldQty.toFixed(3)),
    items,
    paymentStatus,
    trend,
    hourly: trend,
    orders: orderRows,
    isEmpty: periodOrders.length === 0 && periodSales.length === 0
  };
}
function shiftDateKey$1(date, days) {
  const next = /* @__PURE__ */ new Date(`${date}T12:00:00`);
  next.setDate(next.getDate() + days);
  const y = next.getFullYear();
  const m = String(next.getMonth() + 1).padStart(2, "0");
  const d = String(next.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function monthStartKey(date) {
  return `${date.slice(0, 7)}-01`;
}
function monthEndKey(date) {
  const next = /* @__PURE__ */ new Date(`${date.slice(0, 7)}-01T12:00:00`);
  next.setMonth(next.getMonth() + 1);
  next.setDate(0);
  const y = next.getFullYear();
  const m = String(next.getMonth() + 1).padStart(2, "0");
  const d = String(next.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function shiftMonthKey(date, months) {
  const next = /* @__PURE__ */ new Date(`${monthStartKey(date)}T12:00:00`);
  next.setMonth(next.getMonth() + months);
  const y = next.getFullYear();
  const m = String(next.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}-01`;
}
function formatDisplayDate$1(dateKey2, lang) {
  const date = /* @__PURE__ */ new Date(`${dateKey2}T12:00:00`);
  if (Number.isNaN(date.getTime())) return dateKey2;
  return date.toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function formatShortDate(dateKey2, lang) {
  const date = /* @__PURE__ */ new Date(`${dateKey2}T12:00:00`);
  if (Number.isNaN(date.getTime())) return dateKey2;
  return date.toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {
    month: "short",
    day: "numeric"
  });
}
function formatMonthLabel(dateKey2, lang) {
  const date = /* @__PURE__ */ new Date(`${monthStartKey(dateKey2)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return dateKey2.slice(0, 7);
  return date.toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {
    month: "long",
    year: "numeric"
  });
}
function periodCopy(period, t) {
  if (period === "week") {
    return {
      title: t("Weekly Sales", "የሳምንት ሽያጭ"),
      subtitle: t("Sales activity for the selected week", "ለተመረጠው ሳምንት የሽያጭ እንቅስቃሴ"),
      chartTitle: t("Sales by Day", "በቀን ሽያጭ"),
      chartEmpty: t("No daily sales yet.", "ዕለታዊ ሽያጭ ገና የለም።"),
      jumpLabel: t("This week", "ይህ ሳምንት"),
      prevAria: t("Previous week", "ቀዳሚ ሳምንት"),
      nextAria: t("Next week", "ቀጣይ ሳምንት")
    };
  }
  if (period === "month") {
    return {
      title: t("Monthly Sales", "የወር ሽያጭ"),
      subtitle: t("Sales activity for the selected month", "ለተመረጠው ወር የሽያጭ እንቅስቃሴ"),
      chartTitle: t("Sales by Day", "በቀን ሽያጭ"),
      chartEmpty: t("No daily sales yet.", "ዕለታዊ ሽያጭ ገና የለም።"),
      jumpLabel: t("This month", "ይህ ወር"),
      prevAria: t("Previous month", "ቀዳሚ ወር"),
      nextAria: t("Next month", "ቀጣይ ወር")
    };
  }
  return {
    title: t("Daily Sales", "የዕለት ሽያጭ"),
    subtitle: t("Sales activity for the selected day", "ለተመረጠው ቀን የሽያጭ እንቅስቃሴ"),
    chartTitle: t("Sales by Hour", "በሰዓት ሽያጭ"),
    chartEmpty: t("No hourly sales yet.", "የሰዓት ሽያጭ ገና የለም።"),
    jumpLabel: t("Today", "ዛሬ"),
    prevAria: t("Previous day", "ቀዳሚ ቀን"),
    nextAria: t("Next day", "ቀጣይ ቀን")
  };
}
function money$1(amount) {
  return formatETB(amount);
}
function KpiCard({
  label,
  value,
  tone,
  prominent
}) {
  const toneClass = tone === "ember" ? "border-ember/30 bg-ember/5" : tone === "teff" ? "border-teff/30 bg-teff/5" : tone === "gold" ? "border-gold/40 bg-gold/10" : "border-border bg-card";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl border p-4 ${toneClass} ${prominent ? "shadow-sm" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `mt-1 font-display font-semibold tabular-nums tracking-normal ${prominent ? "text-base sm:text-lg" : "text-sm sm:text-base"}`,
            children: value
          }
        )
      ]
    }
  );
}
function DailySalesReportView({
  period = "day",
  filters,
  onFiltersChange,
  orders,
  salesRecords,
  cashiers,
  waiters,
  stations,
  categories,
  areas,
  onExportCsv,
  onExportXlsx,
  onPrint,
  loading = false
}) {
  const t = useT();
  const lang = useLang();
  const copy = periodCopy(period, t);
  const [filtersOpen, setFiltersOpen] = reactExports.useState(false);
  const [draft, setDraft] = reactExports.useState(filters);
  const [tab, setTab] = reactExports.useState("items");
  const [itemSearch, setItemSearch] = reactExports.useState("");
  const [sortKey, setSortKey] = reactExports.useState("qty");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  reactExports.useEffect(() => {
    setDraft(filters);
  }, [filters]);
  const today = resolveDateRange("today", "", "").fromDate;
  const thisWeek = resolveDateRange("this_week", "", "");
  const thisMonth = resolveDateRange("this_month", "", "");
  const fromDate = period === "day" ? filters.fromDate || filters.toDate || today : period === "week" ? weekStartKeyFromDateKey(filters.fromDate || today) : monthStartKey(filters.fromDate || today);
  const toDate = period === "day" ? fromDate : period === "week" ? fromDate === thisWeek.fromDate ? today : shiftDateKey$1(fromDate, 6) : fromDate === thisMonth.fromDate ? today : monthEndKey(fromDate);
  const isCurrentPeriod = period === "day" ? fromDate === today : period === "week" ? fromDate === thisWeek.fromDate : fromDate === thisMonth.fromDate;
  const canGoNext = period === "day" ? fromDate < today : period === "week" ? fromDate < thisWeek.fromDate : fromDate < thisMonth.fromDate;
  const branchOptions = reactExports.useMemo(() => activeBranchNames(loadCachedBranches()), []);
  const data = reactExports.useMemo(
    () => buildPeriodSalesReport({
      fromDate,
      toDate,
      orders,
      salesRecords,
      filters: { ...filters, fromDate, toDate }
    }),
    [filters, fromDate, orders, salesRecords, toDate]
  );
  function setPeriodRange(nextFrom, nextTo, preset) {
    const next = {
      ...filters,
      preset: preset ?? "custom",
      fromDate: nextFrom,
      toDate: nextTo
    };
    setDraft(next);
    onFiltersChange(next);
  }
  function goPrev() {
    if (period === "day") {
      const day = shiftDateKey$1(fromDate, -1);
      setPeriodRange(day, day, day === today ? "today" : "custom");
      return;
    }
    if (period === "week") {
      const start2 = shiftDateKey$1(fromDate, -7);
      setPeriodRange(start2, shiftDateKey$1(start2, 6), start2 === thisWeek.fromDate ? "this_week" : "custom");
      return;
    }
    const start = shiftMonthKey(fromDate, -1);
    setPeriodRange(start, monthEndKey(start), start === thisMonth.fromDate ? "this_month" : "custom");
  }
  function goNext() {
    if (!canGoNext) return;
    if (period === "day") {
      const day = shiftDateKey$1(fromDate, 1);
      setPeriodRange(day, day, day === today ? "today" : "custom");
      return;
    }
    if (period === "week") {
      const start2 = shiftDateKey$1(fromDate, 7);
      setPeriodRange(start2, shiftDateKey$1(start2, 6), start2 === thisWeek.fromDate ? "this_week" : "custom");
      return;
    }
    const start = shiftMonthKey(fromDate, 1);
    setPeriodRange(start, monthEndKey(start), start === thisMonth.fromDate ? "this_month" : "custom");
  }
  function jumpToCurrent() {
    if (period === "day") {
      setPeriodRange(today, today, "today");
      return;
    }
    if (period === "week") {
      setPeriodRange(thisWeek.fromDate, thisWeek.toDate, "this_week");
      return;
    }
    setPeriodRange(thisMonth.fromDate, thisMonth.toDate, "this_month");
  }
  function setCustomDay(day) {
    if (period === "day") {
      setPeriodRange(day, day, day === today ? "today" : "custom");
      return;
    }
    if (period === "week") {
      const start2 = weekStartKeyFromDateKey(day);
      setPeriodRange(start2, shiftDateKey$1(start2, 6), start2 === thisWeek.fromDate ? "this_week" : "custom");
      return;
    }
    const start = monthStartKey(day);
    setPeriodRange(start, monthEndKey(start), start === thisMonth.fromDate ? "this_month" : "custom");
  }
  function applyFilters() {
    const next = {
      ...draft,
      preset: "custom",
      fromDate,
      toDate
    };
    setDraft(next);
    onFiltersChange(next);
    setFiltersOpen(false);
  }
  function resetFilters() {
    const base = defaultReportFilters();
    const next = {
      ...base,
      preset: period === "day" ? "today" : period === "week" ? "this_week" : "this_month",
      fromDate,
      toDate
    };
    setDraft(next);
    onFiltersChange(next);
  }
  function toggleSort(key) {
    if (sortKey === key) {
      setSortDir((dir) => dir === "asc" ? "desc" : "asc");
      return;
    }
    setSortKey(key);
    setSortDir(key === "product" ? "asc" : "desc");
  }
  const filteredItems = reactExports.useMemo(() => {
    const q = itemSearch.trim().toLowerCase();
    let rows = data.items;
    if (q) {
      rows = rows.filter(
        (row) => row.product.toLowerCase().includes(q) || row.category.toLowerCase().includes(q) || row.station.toLowerCase().includes(q)
      );
    }
    const sorted = [...rows].sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      if (sortKey === "product") return a.product.localeCompare(b.product) * dir;
      if (sortKey === "qty") return (a.qty - b.qty) * dir;
      return (a.sales - b.sales) * dir;
    });
    return sorted;
  }, [data.items, itemSearch, sortDir, sortKey]);
  const itemsFooterQty = filteredItems.reduce((sum, row) => sum + row.qty, 0);
  const itemsFooterSales = filteredItems.reduce((sum, row) => sum + row.sales, 0);
  const periodLabel = period === "day" ? formatDisplayDate$1(fromDate, lang) : period === "week" ? `${formatShortDate(fromDate, lang)} – ${formatShortDate(toDate, lang)}` : formatMonthLabel(fromDate, lang);
  const emptyMessage = period === "week" ? t(`No sales recorded for this week.`, `ለዚህ ሳምንት ሽያጭ አልተመዘገበም።`) : period === "month" ? t(`No sales recorded for ${formatMonthLabel(fromDate, lang)}.`, `ለ ${formatMonthLabel(fromDate, lang)} ሽያጭ አልተመዘገበም።`) : t(
    `No sales recorded for ${formatDisplayDate$1(fromDate, lang)}.`,
    `ለ ${formatDisplayDate$1(fromDate, lang)} ሽያጭ አልተመዘገበም።`
  );
  const headerProps = {
    copy,
    periodLabel,
    isCurrentPeriod,
    canGoNext,
    filtersOpen,
    setFiltersOpen,
    goPrev,
    goNext,
    jumpToCurrent,
    setCustomDay,
    fromDate,
    today,
    onExportCsv,
    onExportXlsx,
    onPrint,
    t
  };
  if (data.isEmpty) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PeriodSalesHeader, { ...headerProps }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterDrawer,
        {
          open: filtersOpen,
          draft,
          setDraft,
          branchOptions,
          cashiers,
          waiters,
          stations,
          categories,
          areas,
          onApply: applyFilters,
          onReset: resetFilters,
          t
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-10 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "mx-auto mb-3 size-10 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: emptyMessage }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-2 max-w-md text-sm text-muted-foreground", children: t(
          "Once orders are created, their sales will appear here automatically.",
          "ትዕዛዞች ሲፈጠሩ ሽያጮቻቸው እዚህ በራስ-ሰር ይታያሉ።"
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/app/pos",
            className: "mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-ember px-5 text-sm font-semibold text-ember-foreground",
            children: t("Go to POS", "ወደ POS ሂድ")
          }
        )
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PeriodSalesHeader, { ...headerProps }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterDrawer,
      {
        open: filtersOpen,
        draft,
        setDraft,
        branchOptions,
        cashiers,
        waiters,
        stations,
        categories,
        areas,
        onApply: applyFilters,
        onReset: resetFilters,
        t
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        KpiCard,
        {
          label: t("Total Sales", "ጠቅላላ ሽያጭ"),
          value: loading ? "—" : money$1(data.totalSales),
          tone: "ember",
          prominent: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KpiCard, { label: t("Paid", "የተከፈለ"), value: loading ? "—" : money$1(data.paid), tone: "teff", prominent: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KpiCard, { label: t("Unpaid", "ያልተከፈለ"), value: loading ? "—" : money$1(data.unpaid), tone: "gold", prominent: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KpiCard, { label: t("Orders", "ትዕዛዞች"), value: loading ? "—" : String(data.orderCount) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        KpiCard,
        {
          label: t("Items Sold", "የተሸጡ እቃዎች"),
          value: loading ? "—" : String(Math.round(data.itemsSoldQty))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: tab, onValueChange: setTab, className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "h-10 w-full justify-start gap-1 bg-surface-2 p-1 sm:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "summary", className: "px-4", children: t("Summary", "ማጠቃለያ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "items", className: "px-4", children: t("Items Sold", "የተሸጡ እቃዎች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "orders", className: "px-4", children: t("Orders", "ትዕዛዞች") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "summary", className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold", children: t("Sales", "ሽያጭ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "mt-3 space-y-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: t("Gross Sales", "ጠቅላላ ሽያጭ"), value: money$1(data.totalSales) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: t("Paid", "የተከፈለ"), value: money$1(data.paid) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: t("Outstanding", "ቀሪ"), value: money$1(data.unpaid) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { label: t("Orders", "ትዕዛዞች"), value: String(data.orderCount) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SummaryRow,
                {
                  label: t("Items Sold", "የተሸጡ እቃዎች"),
                  value: String(Math.round(data.itemsSoldQty))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold", children: t("Payment Status", "የክፍያ ሁኔታ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PaymentStatusRow,
                {
                  label: t("Paid Orders", "የተከፈሉ ትዕዛዞች"),
                  count: data.paymentStatus.paidOrders.count,
                  amount: money$1(data.paymentStatus.paidOrders.amount)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PaymentStatusRow,
                {
                  label: t("Unpaid Orders", "ያልተከፈሉ ትዕዛዞች"),
                  count: data.paymentStatus.unpaidOrders.count,
                  amount: money$1(data.paymentStatus.unpaidOrders.amount)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PaymentStatusRow,
                {
                  label: t("Partial Orders", "በከፊል የተከፈሉ"),
                  count: data.paymentStatus.partialOrders.count,
                  amount: `${money$1(data.paymentStatus.partialOrders.amount)} ${t("outstanding", "ቀሪ")}`
                }
              )
            ] }) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 font-display text-sm font-semibold", children: copy.chartTitle }),
          data.trend.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartContainer,
            {
              className: "h-40 w-full",
              config: {
                value: {
                  label: t("Sales", "ሽያጭ"),
                  color: "var(--ember)"
                }
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: data.trend, margin: { left: 0, right: 8, top: 4, bottom: 0 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { vertical: false, strokeDasharray: "3 3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "label", tickLine: false, axisLine: false, tickMargin: 6, tick: { fontSize: 11 } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tickLine: false, axisLine: false, width: 48, tick: { fontSize: 10 } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChartTooltip, { cursor: false, content: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartTooltipContent, { indicator: "dot" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "value", fill: "var(--color-value)", radius: [3, 3, 0, 0] })
              ] })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "py-6 text-center text-sm text-muted-foreground", children: copy.chartEmpty })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "items", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-2 border-b border-border p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-w-[200px] flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: itemSearch,
              onChange: (event) => setItemSearch(event.target.value),
              placeholder: t("Search products...", "ምርቶችን ፈልግ..."),
              className: "h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[640px] text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SortableTh,
              {
                label: t("Product", "ምርት"),
                active: sortKey === "product",
                dir: sortDir,
                onClick: () => toggleSort("product")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Category", "ምድብ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Station", "ጣቢያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SortableTh,
              {
                label: t("Qty Sold", "የተሸጠ ብዛት"),
                active: sortKey === "qty",
                dir: sortDir,
                align: "right",
                onClick: () => toggleSort("qty")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SortableTh,
              {
                label: t("Sales", "ሽያጭ"),
                active: sortKey === "sales",
                dir: sortDir,
                align: "right",
                onClick: () => toggleSort("sales")
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filteredItems.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsx(ItemRow, { row }, row.id)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-2/50 px-4 py-3 text-sm font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t("Total Items Sold", "ጠቅላላ የተሸጡ እቃዎች"),
            ": ",
            Math.round(itemsFooterQty)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            t("Total Sales", "ጠቅላላ ሽያጭ"),
            ": ",
            money$1(itemsFooterSales)
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "orders", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[880px] text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Order", "ትዕዛዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Time", "ሰዓት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Table", "ጠረጴዛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Cashier", "ካሸር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Total", "ድምር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Paid", "የተከፈለ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Balance", "ቀሪ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Status", "ሁኔታ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: data.orders.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderRow, { row, t }, row.id)) })
      ] }) }) }) })
    ] })
  ] });
}
function PeriodSalesHeader({
  copy,
  periodLabel,
  isCurrentPeriod,
  canGoNext,
  filtersOpen,
  setFiltersOpen,
  goPrev,
  goNext,
  jumpToCurrent,
  setCustomDay,
  fromDate,
  today,
  onExportCsv,
  onExportXlsx,
  onPrint,
  t
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold sm:text-2xl", children: copy.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: copy.subtitle })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: goPrev,
            className: "grid size-9 place-items-center rounded-lg hover:bg-surface-2",
            "aria-label": copy.prevAria,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[180px] px-2 text-center text-sm font-semibold", children: [
          isCurrentPeriod ? copy.jumpLabel : null,
          isCurrentPeriod ? " — " : null,
          periodLabel
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: goNext,
            disabled: !canGoNext,
            className: "grid size-9 place-items-center rounded-lg hover:bg-surface-2 disabled:opacity-40",
            "aria-label": copy.nextAria,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          variant: isCurrentPeriod ? "default" : "outline",
          onClick: jumpToCurrent,
          children: copy.jumpLabel
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Custom", "ብጁ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "date",
            value: fromDate,
            max: today,
            onChange: (event) => {
              if (event.target.value) setCustomDay(event.target.value);
            },
            className: "bg-transparent text-sm focus:outline-none"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          size: "sm",
          variant: "outline",
          className: "gap-1.5",
          onClick: () => setFiltersOpen(!filtersOpen),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "size-4" }),
            t("Filters", "ማጣሪያዎች")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", className: "gap-1.5", onClick: onExportCsv, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-4" }),
          t("Export", "ላክ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", className: "gap-1.5", onClick: onExportXlsx, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "size-4" }),
          "XLSX"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", className: "gap-1.5", onClick: onPrint, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
          t("Print", "አትም")
        ] })
      ] })
    ] })
  ] });
}
function FilterDrawer({
  open,
  draft,
  setDraft,
  branchOptions,
  cashiers,
  waiters,
  stations,
  categories,
  areas,
  onApply,
  onReset,
  t
}) {
  if (!open) return null;
  function update(key, value) {
    setDraft({ ...draft, [key]: value });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterSelect$1,
        {
          label: t("Branch", "ቅርንጫፍ"),
          value: draft.branch,
          onChange: (value) => update("branch", value),
          options: branchOptions,
          allLabel: t("All branches", "ሁሉም ቅርንጫፎች")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterSelect$1,
        {
          label: t("Cashier", "ካሸር"),
          value: draft.cashier,
          onChange: (value) => update("cashier", value),
          options: cashiers,
          allLabel: t("All", "ሁሉም")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterSelect$1,
        {
          label: t("Waiter", "አስተናጋጅ"),
          value: draft.waiter,
          onChange: (value) => update("waiter", value),
          options: waiters,
          allLabel: t("All", "ሁሉም")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterSelect$1,
        {
          label: t("Station", "ጣቢያ"),
          value: draft.station,
          onChange: (value) => update("station", value),
          options: stations,
          allLabel: t("All", "ሁሉም")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterSelect$1,
        {
          label: t("Category", "ምድብ"),
          value: draft.category,
          onChange: (value) => update("category", value),
          options: categories,
          allLabel: t("All", "ሁሉም")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterSelect$1,
        {
          label: t("Area", "ክፍል"),
          value: draft.area,
          onChange: (value) => update("area", value),
          options: areas,
          allLabel: t("All", "ሁሉም")
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", onClick: onApply, children: t("Apply", "ተግብር") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onReset, children: t("Reset", "እንደነበር መልስ") })
    ] })
  ] });
}
function FilterSelect$1({
  label,
  value,
  onChange,
  options,
  allLabel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        value,
        onChange: (event) => onChange(event.target.value),
        className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 text-sm",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: allLabel }),
          options.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
        ]
      }
    )
  ] });
}
function SummaryRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-border/60 py-1.5 last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-mono font-semibold", children: value })
  ] });
}
function PaymentStatusRow({
  label,
  count,
  amount
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60 last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-3", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-3 text-right font-mono", children: count }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 text-right font-mono font-semibold", children: amount })
  ] });
}
function SortableTh({
  label,
  active,
  dir,
  align = "left",
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: `px-4 py-3 ${align === "right" ? "text-right" : "text-left"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      className: `inline-flex items-center gap-1 font-semibold uppercase tracking-wide ${active ? "text-foreground" : "text-muted-foreground"}`,
      children: [
        label,
        active ? dir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "size-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "size-3.5 opacity-50" })
      ]
    }
  ) });
}
function ItemRow({ row }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-surface-2/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: row.product }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: row.category }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: row.station }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: row.qty }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money$1(row.sales) })
  ] });
}
function OrderRow({
  row,
  t
}) {
  const statusLabel = row.status === "Paid" ? t("Paid", "ተከፍሏል") : row.status === "Partial" ? t("Partial", "በከፊል") : t("Unpaid", "አልተከፈለም");
  const statusClass = row.status === "Paid" ? "text-teff" : row.status === "Partial" ? "text-gold-foreground" : "text-ember";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-surface-2/60", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/app/orders", className: "font-mono font-semibold text-ember hover:underline", children: row.orderNo }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.time }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.table }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.waiter }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.cashier }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money$1(row.total) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money$1(row.paid) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money$1(row.balance) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: `px-4 py-2.5 font-semibold ${statusClass}`, children: statusLabel })
  ] });
}
function operationalLifecycle(order) {
  const status = order.status;
  if (status === "CANCELLED") return "Cancelled";
  if (status === "RETURNED") return "Returned";
  if (status === "CLOSED") return "Closed";
  if (status === "RECEIPT_GENERATED" || status === "PAYMENT_PENDING") {
    return "Receipt Generated";
  }
  return "Open";
}
function operationalPaymentLabel(order) {
  const status = displayPaymentStatus(order);
  if (status === "Paid") return "Paid";
  if (status === "Partially Paid") return "Partial";
  if (status === "Refunded") return "Voided";
  return "Unpaid";
}
function orderTotal(order) {
  return Math.max(0, order.receipt?.grandTotal ?? order.total ?? 0);
}
function orderPaidAmount(order) {
  const payment = operationalPaymentLabel(order);
  const total = orderTotal(order);
  if (payment === "Paid") return total;
  if (payment === "Partial") return Math.max(0, Math.min(total, order.payment?.amountReceived ?? 0));
  return 0;
}
function orderInDateRange(order, fromDate, toDate) {
  const day = parseOrderDayKey(order);
  if (!day) return false;
  return day >= fromDate && day <= toDate;
}
function shiftDateKey(date, days) {
  const base = /* @__PURE__ */ new Date(`${date}T12:00:00`);
  if (Number.isNaN(base.getTime())) return date;
  base.setDate(base.getDate() + days);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, "0");
  const d = String(base.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function shiftOrdersReportDate(fromDate, toDate, deltaDays) {
  return {
    fromDate: shiftDateKey(fromDate, deltaDays),
    toDate: shiftDateKey(toDate, deltaDays)
  };
}
function formatClockLabel(value) {
  if (!value?.trim()) return "—";
  if (value.includes("T")) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
    }
  }
  const match = value.match(/(\d{1,2}:\d{2}\s*[AP]M)/i) ?? value.match(/(\d{1,2}:\d{2})/);
  return match?.[1] ?? value;
}
function sortRank(row) {
  const openUnpaid = row.lifecycle === "Open" && row.payment === "Unpaid" ? 0 : 99;
  const openPartial = row.lifecycle === "Open" && row.payment === "Partial" ? 1 : 99;
  const receipt = row.lifecycle === "Receipt Generated" ? 2 : 99;
  const closed = row.lifecycle === "Closed" ? 3 : 99;
  const cancelled = row.lifecycle === "Cancelled" || row.lifecycle === "Returned" ? 4 : 99;
  return Math.min(openUnpaid, openPartial, receipt, closed, cancelled);
}
function isOperationalRow(row) {
  return row.lifecycle !== "Cancelled" && row.lifecycle !== "Returned" && row.payment !== "Voided";
}
function resolveReportRange(filters) {
  if (filters.preset === "custom" && filters.fromDate && filters.toDate) {
    return {
      fromDate: filters.fromDate,
      toDate: filters.toDate < filters.fromDate ? filters.fromDate : filters.toDate
    };
  }
  const resolved = resolveDateRange$1(filters.preset, filters.fromDate, filters.toDate);
  return { fromDate: resolved.fromDate, toDate: resolved.toDate };
}
function categoryLookup(salesRecords = []) {
  const byProduct = /* @__PURE__ */ new Map();
  const byProductStation = /* @__PURE__ */ new Map();
  for (const row of salesRecords) {
    const name = row.productName?.trim();
    const category = row.category?.trim();
    if (!name || !category) continue;
    byProduct.set(name.toLowerCase(), category);
    byProductStation.set(`${name.toLowerCase()}|${row.station}`, category);
  }
  return { byProduct, byProductStation };
}
function buildOrdersByStatusReport(input) {
  const { filters } = input;
  const { fromDate, toDate } = resolveReportRange(filters);
  const lifecycleFilter = input.lifecycleFilter ?? "All";
  const paymentFilter = input.paymentFilter ?? "All";
  const waiterFilter = input.waiterFilter ?? "All";
  const stationFilter = input.stationFilter ?? "All";
  const search = (input.search ?? filters.search ?? "").trim().toLowerCase();
  const seen = /* @__PURE__ */ new Set();
  const scoped = input.orders.filter((order) => {
    if (seen.has(order.id)) return false;
    seen.add(order.id);
    if (order.status === "PENDING_CASHIER") return false;
    if (!orderInDateRange(order, fromDate, toDate)) return false;
    if (filters.waiter !== "All") {
      const waiter = order.waiter || order.orderedByWaiter || "";
      if (waiter !== filters.waiter) return false;
    }
    if (filters.cashier !== "All") {
      const cashier = order.payment?.receivedByCashier || order.enteredByCashier || order.receiptGeneratedBy || "";
      if (cashier !== filters.cashier) return false;
    }
    if (filters.area !== "All" && order.area !== filters.area) return false;
    if (filters.table !== "All" && order.tableNumber !== filters.table) return false;
    if (filters.station !== "All") {
      const hasStation = order.items.some((item) => (item.station || "Unassigned") === filters.station);
      if (!hasStation) return false;
    }
    return true;
  });
  const rows = scoped.map((order) => {
    const total = orderTotal(order);
    const paid = orderPaidAmount(order);
    const payment = operationalPaymentLabel(order);
    const balance = payment === "Paid" || payment === "Voided" ? 0 : Math.max(0, total - paid);
    const timeRaw = order.createdAtIso ?? order.receiptGeneratedAt ?? order.sentAt ?? order.paymentReceivedAt ?? "";
    return {
      id: order.id,
      orderNo: order.orderNo,
      time: formatClockLabel(timeRaw),
      timeSort: timeRaw,
      table: `${order.area} ${order.tableNumber}`,
      waiter: order.waiter || order.orderedByWaiter || "—",
      cashier: order.payment?.receivedByCashier || order.enteredByCashier || order.receiptGeneratedBy || "—",
      itemCount: order.items.reduce((sum, item) => sum + item.qty, 0),
      total,
      paid,
      balance,
      payment,
      lifecycle: operationalLifecycle(order),
      items: order.items.map((item) => ({
        name: item.name,
        qty: item.qty,
        amount: (item.unitPrice ?? 0) * item.qty,
        station: item.station || "Unassigned"
      })),
      stations: [...new Set(order.items.map((item) => item.station || "Unassigned"))]
    };
  });
  const lifecycleCounts = {
    All: rows.length,
    Open: 0,
    "Receipt Generated": 0,
    Closed: 0,
    Cancelled: 0,
    Returned: 0
  };
  const paymentCounts = {
    All: rows.length,
    Paid: 0,
    Unpaid: 0,
    Partial: 0,
    Voided: 0
  };
  for (const row of rows) {
    lifecycleCounts[row.lifecycle] += 1;
    paymentCounts[row.payment] += 1;
  }
  let visible = rows;
  if (lifecycleFilter !== "All") {
    visible = visible.filter((row) => row.lifecycle === lifecycleFilter);
  }
  if (paymentFilter !== "All") {
    visible = visible.filter((row) => row.payment === paymentFilter);
  }
  if (waiterFilter !== "All") {
    visible = visible.filter((row) => row.waiter === waiterFilter);
  }
  if (stationFilter !== "All") {
    visible = visible.filter((row) => row.stations.includes(stationFilter));
  }
  if (search) {
    visible = visible.filter(
      (row) => row.orderNo.toLowerCase().includes(search) || row.table.toLowerCase().includes(search) || row.waiter.toLowerCase().includes(search) || row.cashier.toLowerCase().includes(search) || row.stations.some((station) => station.toLowerCase().includes(search))
    );
  }
  visible = [...visible].sort((a, b) => {
    const rank = sortRank(a) - sortRank(b);
    if (rank !== 0) return rank;
    return b.timeSort.localeCompare(a.timeSort) || b.orderNo.localeCompare(a.orderNo);
  });
  const valueRows = rows.filter(isOperationalRow);
  const byWaiterMap = /* @__PURE__ */ new Map();
  for (const row of valueRows) {
    const waiter = row.waiter || "Unassigned";
    const current = byWaiterMap.get(waiter) ?? {
      waiter,
      openOrders: 0,
      totalOrders: 0,
      sales: 0,
      paid: 0,
      outstanding: 0
    };
    current.totalOrders += 1;
    current.sales += row.total;
    current.paid += row.paid;
    current.outstanding += row.balance;
    if (row.lifecycle === "Open" || row.lifecycle === "Receipt Generated") {
      current.openOrders += 1;
    }
    byWaiterMap.set(waiter, current);
  }
  const byWaiter = [...byWaiterMap.values()].sort(
    (a, b) => b.outstanding - a.outstanding || b.openOrders - a.openOrders || a.waiter.localeCompare(b.waiter)
  );
  const byStationMap = /* @__PURE__ */ new Map();
  for (const row of valueRows) {
    const isOpen = row.lifecycle === "Open" || row.lifecycle === "Receipt Generated";
    for (const item of row.items) {
      const station = item.station || "Unassigned";
      const current = byStationMap.get(station) ?? {
        station,
        openOrders: 0,
        totalOrders: 0,
        itemCount: 0,
        sales: 0,
        orderIds: /* @__PURE__ */ new Set()
      };
      if (!current.orderIds.has(row.id)) {
        current.orderIds.add(row.id);
        current.totalOrders += 1;
        if (isOpen) current.openOrders += 1;
      }
      current.itemCount += item.qty;
      current.sales += item.amount;
      byStationMap.set(station, current);
    }
  }
  const byStation = [...byStationMap.values()].map(({ orderIds: _orderIds, ...row }) => ({
    ...row,
    sales: Number(row.sales.toFixed(2))
  })).sort((a, b) => b.sales - a.sales || b.totalOrders - a.totalOrders || a.station.localeCompare(b.station));
  const categories = categoryLookup(input.salesRecords);
  const itemMap = /* @__PURE__ */ new Map();
  const itemSource = stationFilter === "All" ? valueRows : valueRows.filter((row) => row.stations.includes(stationFilter));
  for (const row of itemSource) {
    for (const item of row.items) {
      if (stationFilter !== "All" && item.station !== stationFilter) continue;
      const category = categories.byProductStation.get(`${item.name.toLowerCase()}|${item.station}`) ?? categories.byProduct.get(item.name.toLowerCase()) ?? "Uncategorized";
      if (filters.category !== "All" && category !== filters.category) continue;
      const key = `${item.name.toLowerCase()}|${category}|${item.station}`;
      const current = itemMap.get(key) ?? {
        id: key,
        product: item.name,
        category,
        station: item.station,
        qty: 0,
        sales: 0
      };
      current.qty += item.qty;
      current.sales += item.amount;
      itemMap.set(key, current);
    }
  }
  const items = [...itemMap.values()].map((row) => ({ ...row, sales: Number(row.sales.toFixed(2)) })).sort((a, b) => b.qty - a.qty || b.sales - a.sales || a.product.localeCompare(b.product));
  const itemsSoldQty = items.reduce((sum, row) => sum + row.qty, 0);
  const itemsSales = items.reduce((sum, row) => sum + row.sales, 0);
  const openCount = valueRows.filter((row) => row.lifecycle === "Open" || row.lifecycle === "Receipt Generated").length;
  const closedCount = valueRows.filter((row) => row.lifecycle === "Closed").length;
  const outstanding = valueRows.reduce((sum, row) => sum + row.balance, 0);
  const totalValue = valueRows.reduce((sum, row) => sum + row.total, 0);
  return {
    fromDate,
    toDate,
    // Match Total Value population — cancelled/returned do not inflate the headline count.
    totalOrders: valueRows.length,
    openCount,
    closedCount,
    totalValue: Number(totalValue.toFixed(2)),
    outstanding: Number(outstanding.toFixed(2)),
    lifecycleCounts,
    paymentCounts,
    orders: visible,
    byWaiter,
    byStation,
    items,
    itemsSoldQty: Number(itemsSoldQty.toFixed(3)),
    itemsSales: Number(itemsSales.toFixed(2)),
    isEmpty: rows.length === 0
  };
}
const LIFECYCLE_TABS = [
  "All",
  "Open",
  "Receipt Generated",
  "Closed",
  "Cancelled",
  "Returned"
];
const PAYMENT_TABS = ["All", "Paid", "Unpaid", "Partial"];
const DATE_PRESETS = [
  { id: "today", en: "Today", am: "ዛሬ" },
  { id: "yesterday", en: "Yesterday", am: "ትናንት" },
  { id: "this_week", en: "This Week", am: "ይህ ሳምንት" },
  { id: "this_month", en: "This Month", am: "ይህ ወር" },
  { id: "custom", en: "Custom", am: "ብጁ" }
];
function money(amount) {
  return formatETB(amount);
}
function formatDisplayDate(dateKey2, lang) {
  const date = /* @__PURE__ */ new Date(`${dateKey2}T12:00:00`);
  if (Number.isNaN(date.getTime())) return dateKey2;
  return date.toLocaleDateString(lang === "am" ? "am-ET" : "en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function lifecycleLabel(value, t) {
  if (value === "All") return t("All", "ሁሉም");
  if (value === "Open") return t("Open", "ክፍት");
  if (value === "Receipt Generated") return t("Receipt Generated", "ደረሰኝ ተፈጥሯል");
  if (value === "Closed") return t("Closed", "ተዘግቷል");
  if (value === "Cancelled") return t("Cancelled", "ተሰርዟል");
  return t("Returned", "ተመልሷል");
}
function paymentLabel(value, t) {
  if (value === "All") return t("All", "ሁሉም");
  if (value === "Paid") return t("Paid", "ተከፍሏል");
  if (value === "Unpaid") return t("Unpaid", "አልተከፈለም");
  if (value === "Partial") return t("Partial", "በከፊል");
  return t("Voided", "ተሰርዟል");
}
function Kpi({
  label,
  value,
  tone
}) {
  const toneClass = tone === "ember" ? "border-ember/30 bg-ember/5" : tone === "teff" ? "border-teff/30 bg-teff/5" : tone === "gold" ? "border-gold/40 bg-gold/10" : "border-border bg-card";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-xl border p-3 sm:p-4 ${toneClass}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-base font-semibold tabular-nums sm:text-lg", children: value })
  ] });
}
function OrdersByStatusReportView({
  filters,
  onFiltersChange,
  orders,
  cashiers,
  waiters,
  stations,
  categories,
  areas,
  salesRecords,
  onExportCsv,
  onExportXlsx,
  onPrint,
  loading = false
}) {
  const t = useT();
  const lang = useLang();
  const [draft, setDraft] = reactExports.useState(filters);
  const [filtersOpen, setFiltersOpen] = reactExports.useState(false);
  const [lifecycleTab, setLifecycleTab] = reactExports.useState("All");
  const [paymentTab, setPaymentTab] = reactExports.useState("All");
  const [waiterFocus, setWaiterFocus] = reactExports.useState("All");
  const [stationFocus, setStationFocus] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [view, setView] = reactExports.useState("orders");
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const [page, setPage] = reactExports.useState(1);
  const pageSize = 20;
  reactExports.useEffect(() => {
    setDraft(filters);
  }, [filters]);
  const data = reactExports.useMemo(
    () => buildOrdersByStatusReport({
      orders,
      filters,
      lifecycleFilter: lifecycleTab,
      paymentFilter: paymentTab,
      waiterFilter: waiterFocus,
      stationFilter: stationFocus,
      search,
      salesRecords
    }),
    [orders, filters, lifecycleTab, paymentTab, waiterFocus, stationFocus, search, salesRecords]
  );
  const selected = reactExports.useMemo(
    () => data.orders.find((row) => row.id === selectedId) ?? null,
    [data.orders, selectedId]
  );
  const pageCount = Math.max(1, Math.ceil(data.orders.length / pageSize));
  const activePage = Math.min(page, pageCount);
  const pageRows = data.orders.slice((activePage - 1) * pageSize, activePage * pageSize);
  reactExports.useEffect(() => {
    setPage(1);
  }, [lifecycleTab, paymentTab, waiterFocus, stationFocus, search, filters.fromDate, filters.toDate]);
  function applyPreset(preset) {
    const range = resolveDateRange(preset, draft.fromDate, draft.toDate);
    const next = { ...filters, preset, ...range };
    setDraft(next);
    onFiltersChange(next);
    if (preset === "custom") setFiltersOpen(true);
  }
  function applyDayShift(deltaDays) {
    const baseFrom = data.fromDate;
    const baseTo = data.toDate;
    const shifted = shiftOrdersReportDate(baseFrom, baseTo, deltaDays);
    const next = { ...filters, preset: "custom", ...shifted };
    setDraft(next);
    onFiltersChange(next);
  }
  function applyCustomDates(fromDate, toDate) {
    const range = resolveDateRange("custom", fromDate, toDate);
    const next = { ...draft, preset: "custom", ...range };
    setDraft(next);
    onFiltersChange(next);
  }
  function applyFilters() {
    const range = resolveDateRange(draft.preset, draft.fromDate, draft.toDate);
    const next = { ...draft, ...range };
    setDraft(next);
    onFiltersChange(next);
    setFiltersOpen(false);
  }
  function resetFilters() {
    const today = resolveDateRange("today", "", "");
    const next = {
      ...defaultReportFilters(),
      preset: "today",
      ...today
    };
    setDraft(next);
    onFiltersChange(next);
    setLifecycleTab("All");
    setPaymentTab("All");
    setWaiterFocus("All");
    setStationFocus("All");
    setSearch("");
  }
  const dateHeadline = data.fromDate === data.toDate ? formatDisplayDate(data.fromDate, lang) : `${data.fromDate} → ${data.toDate}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold sm:text-2xl", children: t("Orders", "ትዕዛዞች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: t("View and manage restaurant orders", "የሬስቶራንት ትዕዛዞችን ይመልከቱ እና ያስተዳድሩ") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/app/pos",
            className: "inline-flex h-9 items-center gap-1.5 rounded-lg bg-ember px-3 text-sm font-semibold text-ember-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-4" }),
              t("New POS Order", "አዲስ የ POS ትዕዛዝ")
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", className: "gap-1.5", onClick: onExportCsv, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-4" }),
          t("Export", "ላክ")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", className: "gap-1.5", onClick: onExportXlsx, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "size-4" }),
          "XLSX"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", className: "gap-1.5", onClick: onPrint, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
          t("Print", "አትም")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      DATE_PRESETS.map((preset) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => applyPreset(preset.id),
          className: `h-9 rounded-lg px-3 text-xs font-semibold transition-colors ${filters.preset === preset.id ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`,
          children: t(preset.en, preset.am)
        },
        preset.id
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => applyDayShift(-1),
            className: "grid size-9 place-items-center rounded-lg border border-border bg-card hover:bg-surface-2",
            "aria-label": t("Previous day", "ቀዳሚ ቀን"),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[12rem] px-2 text-center text-sm font-semibold text-muted-foreground", children: [
          filters.preset === "today" ? `${t("Today", "ዛሬ")} — ` : null,
          dateHeadline
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => applyDayShift(1),
            className: "grid size-9 place-items-center rounded-lg border border-border bg-card hover:bg-surface-2",
            "aria-label": t("Next day", "Next day"),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { label: t("Total Orders", "ጠቅላላ ትዕዛዞች"), value: loading ? "—" : String(data.totalOrders), tone: "ember" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { label: t("Open", "ክፍት"), value: loading ? "—" : String(data.openCount), tone: "gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { label: t("Closed", "ተዘግቷል"), value: loading ? "—" : String(data.closedCount), tone: "teff" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { label: t("Total Value", "ጠቅላላ ዋጋ"), value: loading ? "—" : money(data.totalValue) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kpi, { label: t("Outstanding", "ቀሪ"), value: loading ? "—" : money(data.outstanding), tone: "gold" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: LIFECYCLE_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setLifecycleTab(tab),
        className: `h-9 rounded-lg px-3 text-xs font-semibold transition-colors ${lifecycleTab === tab ? "bg-ember text-ember-foreground" : "border border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`,
        children: [
          lifecycleLabel(tab, t),
          " ",
          data.lifecycleCounts[tab]
        ]
      },
      tab
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: t("Payment", "ክፍያ") }),
      PAYMENT_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setPaymentTab(tab),
          className: `h-8 rounded-full px-3 text-xs font-semibold transition-colors ${paymentTab === tab ? "bg-foreground text-background" : "border border-border bg-card text-muted-foreground hover:bg-surface-2"}`,
          children: [
            paymentLabel(tab, t),
            tab === "All" ? "" : ` ${data.paymentCounts[tab]}`
          ]
        },
        tab
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-w-[220px] flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: search,
            onChange: (event) => setSearch(event.target.value),
            placeholder: t("Search order, table, waiter, station...", "ትዕዛዝ፣ ጠረጴዛ፣ አስተናጋጅ፣ ጣቢያ ፈልግ..."),
            className: "h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          size: "sm",
          variant: "outline",
          className: "gap-1.5",
          onClick: () => setFiltersOpen((open) => !open),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "size-4" }),
            t("Filters", "ማጣሪያዎች")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex rounded-lg border border-border bg-card p-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setView("orders"),
            className: `h-8 rounded-md px-3 text-xs font-semibold ${view === "orders" ? "bg-foreground text-background" : "text-muted-foreground"}`,
            children: t("Orders", "ትዕዛዞች")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setView("waiters"),
            className: `h-8 rounded-md px-3 text-xs font-semibold ${view === "waiters" ? "bg-foreground text-background" : "text-muted-foreground"}`,
            children: t("By Waiter", "በአስተናጋጅ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setView("stations"),
            className: `h-8 rounded-md px-3 text-xs font-semibold ${view === "stations" ? "bg-foreground text-background" : "text-muted-foreground"}`,
            children: t("By Station", "በጣቢያ")
          }
        )
      ] }),
      waiterFocus !== "All" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setWaiterFocus("All"),
          className: "inline-flex h-8 items-center gap-1 rounded-full border border-ember/30 bg-ember/10 px-3 text-xs font-semibold text-ember",
          children: [
            waiterFocus,
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" })
          ]
        }
      ) : null,
      stationFocus !== "All" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setStationFocus("All"),
          className: "inline-flex h-8 items-center gap-1 rounded-full border border-ember/30 bg-ember/10 px-3 text-xs font-semibold text-ember",
          children: [
            stationFocus,
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" })
          ]
        }
      ) : null
    ] }),
    filtersOpen ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("From", "ከ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "date",
              value: draft.fromDate,
              onChange: (event) => {
                const fromDate = event.target.value;
                const toDate = !draft.toDate || draft.fromDate === draft.toDate ? fromDate : draft.toDate;
                applyCustomDates(fromDate, toDate);
              },
              className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 text-sm"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("To", "እስከ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "date",
              value: draft.toDate,
              min: draft.fromDate || void 0,
              onChange: (event) => {
                const toDate = event.target.value;
                applyCustomDates(draft.fromDate || toDate, toDate);
              },
              className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 text-sm"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterSelect,
          {
            label: t("Cashier", "ካሸር"),
            value: draft.cashier,
            onChange: (value) => setDraft({ ...draft, cashier: value }),
            options: cashiers,
            allLabel: t("All Cashiers", "ሁሉም ካሸሮች")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterSelect,
          {
            label: t("Waiter", "አስተናጋጅ"),
            value: draft.waiter,
            onChange: (value) => setDraft({ ...draft, waiter: value }),
            options: waiters,
            allLabel: t("All Waiters", "ሁሉም አስተናጋጆች")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterSelect,
          {
            label: t("Station", "ጣቢያ"),
            value: draft.station,
            onChange: (value) => setDraft({ ...draft, station: value }),
            options: stations,
            allLabel: t("All Stations", "ሁሉም ጣቢያዎች")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterSelect,
          {
            label: t("Category", "ምድብ"),
            value: draft.category,
            onChange: (value) => setDraft({ ...draft, category: value }),
            options: categories,
            allLabel: t("All Categories", "ሁሉም ምድቦች")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterSelect,
          {
            label: t("Area", "ክፍል"),
            value: draft.area,
            onChange: (value) => setDraft({ ...draft, area: value }),
            options: areas,
            allLabel: t("All Areas", "ሁሉም ክፍሎች")
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", onClick: applyFilters, children: t("Apply", "ተግብር") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: resetFilters, children: t("Reset", "እንደነበር መልስ") })
      ] })
    ] }) : null,
    data.isEmpty ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "mx-auto mb-3 size-10 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: t("No orders for this period.", "ለዚህ ጊዜ ትዕዛዝ የለም።") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: t("Create an order in POS to see it here.", "ትዕዛዝ ለማየት ከ POS ይፍጠሩ።") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/app/pos",
          className: "mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-ember px-5 text-sm font-semibold text-ember-foreground",
          children: t("Go to POS", "ወደ POS ሂድ")
        }
      )
    ] }) : view === "stations" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[640px] text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Product", "ምርት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Category", "ምድብ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Station", "ጣቢያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Qty Sold", "የተሸጠ ብዛት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Sales", "ሽያጭ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: data.items.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "cursor-pointer border-t border-border hover:bg-surface-2/60",
            onClick: () => setStationFocus(row.station),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: row.product }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: row.category }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: row.station }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: row.qty }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money(row.sales) })
            ]
          },
          row.id
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-2/50 px-4 py-3 text-sm font-semibold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          t("Total Items Sold", "ጠቅላላ የተሸጡ እቃዎች"),
          ": ",
          Math.round(data.itemsSoldQty)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          t("Total Sales", "ጠቅላላ ሽያጭ"),
          ": ",
          money(data.itemsSales)
        ] })
      ] })
    ] }) : view === "waiters" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[720px] text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Waiter", "አስተናጋጅ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Open Orders", "ክፍት ትዕዛዞች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Total Orders", "ጠቅላላ ትዕዛዞች") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Sales", "ሽያጭ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Paid", "የተከፈለ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Outstanding", "ቀሪ") })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: data.byWaiter.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "cursor-pointer border-t border-border hover:bg-surface-2/60",
          onClick: () => {
            setWaiterFocus(row.waiter);
            setView("orders");
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-semibold", children: row.waiter }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: row.openOrders }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: row.totalOrders }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money(row.sales) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money(row.paid) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono font-semibold text-ember", children: money(row.outstanding) })
          ]
        },
        row.waiter
      )) })
    ] }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[1080px] text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Order", "ትዕዛዝ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Time", "ሰዓት") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Table", "ጠረጴዛ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Waiter", "አስተናጋጅ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Station", "ጣቢያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Items", "እቃዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Total", "ድምር") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Paid", "የተከፈለ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: t("Balance", "ቀሪ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Payment", "ክፍያ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: t("Status", "ሁኔታ") })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pageRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "cursor-pointer border-t border-border hover:bg-surface-2/60",
            onClick: () => setSelectedId(row.id),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono font-semibold text-ember", children: row.orderNo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.time }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.table }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.waiter }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: row.stations.join(", ") || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: Math.round(row.itemCount) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money(row.total) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono", children: money(row.paid) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right font-mono font-semibold", children: money(row.balance) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentBadge, { value: row.payment, t }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LifecycleBadge, { value: row.lifecycle, t }) })
            ]
          },
          row.id
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-3 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          t("Showing", "እያሳየ"),
          " ",
          (activePage - 1) * pageSize + (pageRows.length ? 1 : 0),
          "–",
          (activePage - 1) * pageSize + pageRows.length,
          " ",
          t("of", "ከ"),
          " ",
          data.orders.length
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              disabled: activePage <= 1,
              onClick: () => setPage((value) => Math.max(1, value - 1)),
              children: t("Prev", "ቀዳሚ")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            activePage,
            "/",
            pageCount
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              disabled: activePage >= pageCount,
              onClick: () => setPage((value) => Math.min(pageCount, value + 1)),
              children: t("Next", "ቀጣይ")
            }
          )
        ] })
      ] })
    ] }),
    selected ? /* @__PURE__ */ jsxRuntimeExports.jsx(OrderDetailDrawer, { order: selected, onClose: () => setSelectedId(null), t }) : null
  ] });
}
function FilterSelect({
  label,
  value,
  onChange,
  options,
  allLabel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        value,
        onChange: (event) => onChange(event.target.value),
        className: "mt-1 h-9 w-full rounded-lg border border-border bg-card px-3 text-sm",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: allLabel }),
          options.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: name, children: name }, name))
        ]
      }
    )
  ] });
}
function PaymentBadge({
  value,
  t
}) {
  const tone = value === "Paid" ? "text-teff" : value === "Partial" ? "text-gold-foreground" : value === "Voided" ? "text-destructive" : "text-ember";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold ${tone}`, children: paymentLabel(value, t) });
}
function LifecycleBadge({
  value,
  t
}) {
  const tone = value === "Open" ? "text-ember" : value === "Receipt Generated" ? "text-gold-foreground" : value === "Closed" ? "text-teff" : "text-muted-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold ${tone}`, children: lifecycleLabel(value, t) });
}
function OrderDetailDrawer({
  order,
  onClose,
  t
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 flex justify-end bg-foreground/40 backdrop-blur-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "flex-1 cursor-default", "aria-label": t("Close", "ዝጋ"), onClick: onClose }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 border-b border-border p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-lg font-semibold", children: order.orderNo }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-sm text-muted-foreground", children: [
            order.table,
            " · ",
            order.time
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onClose,
            className: "grid size-8 place-items-center rounded-lg hover:bg-surface-2",
            "aria-label": t("Close", "ዝጋ"),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-4 overflow-y-auto p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: t("Table", "ጠረጴዛ"), value: order.table }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: t("Waiter", "አስተናጋጅ"), value: order.waiter }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: t("Station", "ጣቢያ"), value: order.stations.join(", ") || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: t("Opened", "የተከፈተ"), value: order.time }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { label: t("Cashier", "ካሸር"), value: order.cashier })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 text-sm font-semibold", children: t("Items", "እቃዎች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 text-sm", children: order.items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              item.name,
              " × ",
              item.qty,
              item.station ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 text-xs text-muted-foreground", children: [
                "(",
                item.station,
                ")"
              ] }) : null
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: money(item.amount) })
          ] }, `${item.name}-${index}`)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 border-t border-border pt-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Subtotal", "ንዑስ ድምር") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: money(order.total) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Paid", "የተከፈለ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: money(order.paid) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Balance", "ቀሪ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-ember", children: money(order.balance) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Payment", "ክፍያ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentBadge, { value: order.payment, t })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("Order", "ትዕዛዝ") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LifecycleBadge, { value: order.lifecycle, t })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 border-t border-border p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/app/pos",
            search: { orderId: order.id, mode: "add" },
            className: "inline-flex h-10 items-center justify-center rounded-lg border border-border text-sm font-semibold hover:bg-surface-2",
            children: t("Add Items", "እቃ ጨምር")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/app/orders",
            className: "inline-flex h-10 items-center justify-center rounded-lg border border-border text-sm font-semibold hover:bg-surface-2",
            children: t("Print Receipt", "ደረሰኝ አትም")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/app/payments",
            className: "inline-flex h-10 items-center justify-center rounded-lg bg-ember text-sm font-semibold text-ember-foreground",
            children: t("Record Payment", "ክፍያ መዝግብ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/app/orders",
            className: "inline-flex h-10 items-center justify-center rounded-lg border border-border text-sm font-semibold hover:bg-surface-2",
            children: t("Transfer", "አስተላልፍ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/app/orders",
            className: "inline-flex h-10 items-center justify-center rounded-lg border border-border text-sm font-semibold hover:bg-surface-2",
            children: t("Close Order", "ትዕዛዝ ዝጋ")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/app/orders",
            className: "inline-flex h-10 items-center justify-center rounded-lg border border-border text-sm font-semibold text-destructive hover:bg-surface-2",
            children: t("Cancel", "ሰርዝ")
          }
        )
      ] })
    ] })
  ] });
}
function Info({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 font-semibold", children: value })
  ] });
}
const PAGE_SIZE = 15;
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
function usePagedRows(rows, pageSize) {
  const [page, setPage] = reactExports.useState(1);
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const activePage = Math.min(page, pageCount);
  const start = (activePage - 1) * pageSize;
  const pageRows = rows.slice(start, start + pageSize);
  reactExports.useEffect(() => {
    setPage((current) => Math.min(current, pageCount));
  }, [pageCount, rows.length]);
  return { page: activePage, pageCount, pageRows, setPage, from: rows.length ? start + 1 : 0, to: start + pageRows.length };
}
function ReportShell({
  queryInput,
  initialCategory = "executive",
  initialReportId,
  lastSyncAt,
  realtimeStatus
}) {
  const t = useT();
  const lang = useLang();
  const { user } = useAuth();
  const [category, setCategory] = reactExports.useState(initialCategory);
  const initialReport = initialReportId ?? defaultReportForCategory(initialCategory).id;
  const [reportId, setReportId] = reactExports.useState(initialReport);
  const [filters, setFilters] = reactExports.useState(() => defaultFiltersForReport(initialReport));
  const [generatedAt, setGeneratedAt] = reactExports.useState(() => (/* @__PURE__ */ new Date()).toLocaleString());
  const [kpiFilter, setKpiFilter] = reactExports.useState(null);
  const [reportSearch, setReportSearch] = reactExports.useState("");
  const [showDisabled, setShowDisabled] = reactExports.useState(false);
  const report = reactExports.useMemo(() => findReport(reportId), [reportId]);
  const activeCategory = reactExports.useMemo(() => findCategory(category), [category]);
  const categoryReports = reactExports.useMemo(() => {
    const list = reportsForCategory(category);
    return showDisabled ? list : list.filter((entry) => entry.enabled || entry.id === reportId);
  }, [category, reportId, showDisabled]);
  const categoryEnabledCount = reactExports.useMemo(
    () => reportsForCategory(category).filter((entry) => entry.enabled).length,
    [category]
  );
  const shortcuts = reactExports.useMemo(() => quickReports(), []);
  const searchHits = reactExports.useMemo(() => searchReports(reportSearch), [reportSearch]);
  const searching = reportSearch.trim().length > 0;
  const dateRange = resolveDateRange(filters.preset, filters.fromDate, filters.toDate);
  const historyRequestKey = `${dateRange.fromDate}:${dateRange.toDate}`;
  const [rangeHistory, setRangeHistory] = reactExports.useState(null);
  const [historyLoadedKey, setHistoryLoadedKey] = reactExports.useState(null);
  const [historyStatus, setHistoryStatus] = reactExports.useState("idle");
  reactExports.useEffect(() => {
    let cancelled = false;
    setHistoryStatus("loading");
    void fetchReportHistory(dateRange.fromDate, dateRange.toDate).then((history) => {
      if (cancelled) return;
      setRangeHistory(history);
      setHistoryLoadedKey(historyRequestKey);
      setHistoryStatus("ready");
    }).catch(() => {
      if (cancelled) return;
      setHistoryStatus("error");
    });
    return () => {
      cancelled = true;
    };
  }, [dateRange.fromDate, dateRange.toDate, historyRequestKey]);
  const emptyHistory = reactExports.useMemo(
    () => ({
      salesRecords: [],
      expenseRecords: [],
      payments: [],
      orders: []
    }),
    []
  );
  const historyMatches = historyLoadedKey === historyRequestKey && rangeHistory != null;
  const reportInput = reactExports.useMemo(() => {
    const history = historyMatches ? rangeHistory : emptyHistory;
    return {
      ...queryInput,
      salesRecords: history.salesRecords,
      expenseRecords: history.expenseRecords,
      payments: history.payments,
      orders: history.orders
    };
  }, [emptyHistory, historyMatches, queryInput, rangeHistory]);
  const filterOptions = reactExports.useMemo(() => {
    const cashiers = /* @__PURE__ */ new Set();
    const waiters = /* @__PURE__ */ new Set();
    const stations = /* @__PURE__ */ new Set();
    const categories = /* @__PURE__ */ new Set();
    const areas = /* @__PURE__ */ new Set();
    const paymentMethods = /* @__PURE__ */ new Set();
    for (const row of reportInput.salesRecords) {
      if (row.cashier) cashiers.add(row.cashier);
      if (row.waiter) waiters.add(row.waiter);
      if (row.station) stations.add(row.station);
      if (row.category) categories.add(row.category);
      if (row.area) areas.add(row.area);
    }
    for (const payment of reportInput.payments) {
      if (payment.method) paymentMethods.add(payment.method);
      const cashier = payment.receivedByCashier || payment.closedByCashier || payment.cashier;
      if (cashier) cashiers.add(cashier);
      if (payment.collectedByWaiter) waiters.add(payment.collectedByWaiter);
    }
    for (const order of reportInput.orders) {
      if (order.waiter) waiters.add(order.waiter);
      if (order.area) areas.add(order.area);
      if (order.enteredByCashier) cashiers.add(order.enteredByCashier);
      for (const item of order.items) {
        if (item.station) stations.add(item.station);
      }
    }
    return {
      cashiers: [...cashiers].sort(),
      waiters: [...waiters].sort(),
      stations: [...stations].sort(),
      categories: [...categories].sort(),
      areas: [...areas].sort(),
      paymentMethods: [...paymentMethods].sort()
    };
  }, [reportInput.orders, reportInput.payments, reportInput.salesRecords]);
  const result = reactExports.useMemo(() => {
    const scopedFilters = kpiFilter ? { ...filters, search: kpiFilter } : filters;
    return runReportQuery({
      ...reportInput,
      reportId,
      filters: scopedFilters
    });
  }, [filters, kpiFilter, reportInput, reportId]);
  const { page, pageCount, pageRows, setPage, from, to } = usePagedRows(result.rows, PAGE_SIZE);
  reactExports.useEffect(() => {
    setGeneratedAt((/* @__PURE__ */ new Date()).toLocaleString());
  }, [filters, reportId, historyLoadedKey]);
  function selectCategory(next) {
    setCategory(next);
    setReportSearch("");
    const nextReport = defaultReportForCategory(next);
    setReportId(nextReport.id);
    setFilters(defaultFiltersForReport(nextReport.id));
    setKpiFilter(null);
  }
  function selectReport(next) {
    setCategory(next.category);
    setReportId(next.id);
    setFilters(defaultFiltersForReport(next.id));
    setKpiFilter(null);
    setReportSearch("");
  }
  function buildExportRows() {
    if (reportId === "daily-sales" || reportId === "weekly-sales" || reportId === "monthly-sales") {
      const period = reportId === "weekly-sales" ? "week" : reportId === "monthly-sales" ? "month" : "day";
      const sales = buildPeriodSalesReport({
        fromDate: dateRange.fromDate,
        toDate: dateRange.toDate,
        orders: reportInput.orders,
        salesRecords: reportInput.salesRecords,
        filters
      });
      const reportTitle = period === "week" ? selectText(lang, "Weekly Sales", "የሳምንት ሽያጭ") : period === "month" ? selectText(lang, "Monthly Sales", "የወር ሽያጭ") : selectText(lang, "Daily Sales", "የዕለት ሽያጭ");
      const meta2 = [
        [selectText(lang, "Report", "ሪፖርት"), reportTitle],
        [selectText(lang, "Generated", "ተፈጥሯል"), generatedAt],
        [selectText(lang, "User", "ተጠቃሚ"), user?.name ?? "—"],
        [
          selectText(lang, "Date range", "የቀን ክልል"),
          period === "day" ? dateRange.fromDate : `${dateRange.fromDate} → ${dateRange.toDate}`
        ],
        [selectText(lang, "Branch", "ቅርንጫፍ"), filters.branch],
        [],
        [selectText(lang, "Total Sales", "ጠቅላላ ሽያጭ"), formatETB(sales.totalSales)],
        [selectText(lang, "Paid", "የተከፈለ"), formatETB(sales.paid)],
        [selectText(lang, "Unpaid", "ያልተከፈለ"), formatETB(sales.unpaid)],
        [selectText(lang, "Orders", "ትዕዛዞች"), String(sales.orderCount)],
        [selectText(lang, "Items Sold", "የተሸጡ እቃዎች"), String(Math.round(sales.itemsSoldQty))],
        []
      ];
      const headers2 = [
        selectText(lang, "Product", "ምርት"),
        selectText(lang, "Category", "ምድብ"),
        selectText(lang, "Station", "ጣቢያ"),
        selectText(lang, "Qty Sold", "ብዛት"),
        selectText(lang, "Sales", "ሽያጭ")
      ];
      const rows2 = sales.items.map((row) => [
        row.product,
        row.category,
        row.station,
        String(row.qty),
        String(row.sales)
      ]);
      return { meta: meta2, headers: headers2, rows: rows2 };
    }
    if (reportId === "orders-by-status") {
      const data = buildOrdersByStatusReport({
        orders: reportInput.orders,
        filters,
        salesRecords: reportInput.salesRecords
      });
      const meta2 = [
        [selectText(lang, "Report", "ሪፖርት"), selectText(lang, "Orders", "ትዕዛዞች")],
        [selectText(lang, "Generated", "ተፈጥሯል"), generatedAt],
        [selectText(lang, "User", "ተጠቃሚ"), user?.name ?? "—"],
        [selectText(lang, "Date range", "የቀን ክልል"), `${dateRange.fromDate} → ${dateRange.toDate}`],
        [],
        [selectText(lang, "Total Orders", "ጠቅላላ ትዕዛዞች"), String(data.totalOrders)],
        [selectText(lang, "Open", "ክፍት"), String(data.openCount)],
        [selectText(lang, "Closed", "ተዘግቷል"), String(data.closedCount)],
        [selectText(lang, "Total Value", "ጠቅላላ ዋጋ"), formatETB(data.totalValue)],
        [selectText(lang, "Outstanding", "ቀሪ"), formatETB(data.outstanding)],
        [selectText(lang, "Total Items Sold", "ጠቅላላ የተሸጡ እቃዎች"), String(Math.round(data.itemsSoldQty))],
        [selectText(lang, "Item Sales", "የእቃ ሽያጭ"), formatETB(data.itemsSales)],
        []
      ];
      const headers2 = [
        selectText(lang, "Order", "ትዕዛዝ"),
        selectText(lang, "Time", "ሰዓት"),
        selectText(lang, "Table", "ጠረጴዛ"),
        selectText(lang, "Waiter", "አስተናጋጅ"),
        selectText(lang, "Station", "ጣቢያ"),
        selectText(lang, "Items", "እቃዎች"),
        selectText(lang, "Total", "ድምር"),
        selectText(lang, "Paid", "የተከፈለ"),
        selectText(lang, "Balance", "ቀሪ"),
        selectText(lang, "Payment", "ክፍያ"),
        selectText(lang, "Status", "ሁኔታ")
      ];
      const rows2 = data.orders.map((row) => [
        row.orderNo,
        row.time,
        row.table,
        row.waiter,
        row.stations.join(", "),
        String(Math.round(row.itemCount)),
        String(row.total),
        String(row.paid),
        String(row.balance),
        row.payment,
        row.lifecycle
      ]);
      return { meta: meta2, headers: headers2, rows: rows2 };
    }
    const meta = [
      [selectText(lang, "Report", "ሪፖርት"), selectText(lang, report.titleEn, report.titleAm)],
      [selectText(lang, "Generated", "ተፈጥሯል"), generatedAt],
      [selectText(lang, "User", "ተጠቃሚ"), user?.name ?? "—"],
      [selectText(lang, "Date range", "የቀን ክልል"), `${dateRange.fromDate} → ${dateRange.toDate}`],
      [selectText(lang, "Branch", "ቅርንጫፍ"), filters.branch],
      []
    ];
    const headers = result.columns.map((column) => selectText(lang, column.labelEn, column.labelAm));
    const rows = result.rows.map(
      (row) => result.columns.map((column) => {
        const value = row[column.key];
        return value == null ? "" : String(value);
      })
    );
    return { meta, headers, rows };
  }
  function exportCsv() {
    const { meta, headers, rows } = buildExportRows();
    const csv = exportRowsToCsv(
      headers,
      rows.map((row) => row)
    );
    const metaText = meta.map((line) => line.join(",")).join("\n");
    downloadTextFile(`${report.id}-${dateRange.fromDate}.csv`, `${metaText}
${csv}`, "text/csv;charset=utf-8");
  }
  async function exportXlsx() {
    const { meta, headers, rows } = buildExportRows();
    [...meta.map((line) => line.map(String)), headers, ...rows];
    const bytes = await exportRowsToXlsx(report.titleEn.slice(0, 31), headers, rows);
    downloadXlsxBytes(`${report.id}-${dateRange.fromDate}.xlsx`, bytes);
  }
  function printReport() {
    const { headers, rows } = buildExportRows();
    openInventoryPrintReport(
      selectText(lang, report.titleEn, report.titleAm),
      headers,
      rows.map((row) => row)
    );
  }
  const IconForCategory = (iconName) => Icons[iconName] ?? FileText;
  const reportPickerList = searching ? showDisabled ? searchHits : searchHits.filter((entry) => entry.enabled || entry.id === reportId) : categoryReports;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: t("Reports & Analytics", "ሪፖርቶች እና ትንታኔ"),
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RealtimeBadge, { status: realtimeStatus, lastSyncAt }),
          historyStatus === "loading" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Loading ledger…", "መዝገብ በመጫን ላይ…") }) : null,
          historyStatus === "error" && !historyMatches ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "destructive", children: t("Could not load this date range", "ይህን የቀን ክልል መጫን አልተቻለም") }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Chip, { tone: "muted", children: [
            t("Generated", "ተፈጥሯል"),
            ": ",
            generatedAt
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", onClick: exportCsv, className: "gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "size-4" }),
            "CSV"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", onClick: () => void exportXlsx(), className: "gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileSpreadsheet, { className: "size-4" }),
            "XLSX"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", size: "sm", variant: "outline", onClick: printReport, className: "gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "size-4" }),
            t("Print", "አትም")
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: reportSearch,
            onChange: (e) => setReportSearch(e.target.value),
            className: "h-11 w-full rounded-xl border border-border bg-card pl-10 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40",
            placeholder: t(
              "Search reports (daily sales, stock, payments…)",
              "ሪፖርቶችን ፈልግ (የዕለት ሽያጭ፣ ክምችት፣ ክፍያ…)"
            )
          }
        ),
        reportSearch ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setReportSearch(""),
            className: "absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:bg-surface-2",
            "aria-label": t("Clear search", "ፍለጋ አጽዳ"),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-3.5" })
          }
        ) : null
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex gap-1.5 overflow-x-auto pb-0.5", children: shortcuts.map((entry) => {
        const selected = entry.id === reportId;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => selectReport(entry),
            className: `h-9 shrink-0 rounded-lg px-3 text-xs font-semibold transition-colors ${selected ? "bg-ember text-ember-foreground" : "border border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`,
            children: selectText(lang, entry.titleEn, entry.titleAm)
          },
          entry.id
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "min-w-0 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1.5 px-2 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: t("Categories", "ምድቦች") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-[min(42vh,320px)] space-y-0.5 overflow-y-auto overscroll-contain lg:max-h-none", children: REPORT_CATEGORIES.map((entry) => {
            const Icon = IconForCategory(entry.icon);
            const selected = !searching && category === entry.id;
            const enabledCount = reportsForCategory(entry.id).filter((row) => row.enabled).length;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => selectCategory(entry.id),
                className: `flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${selected ? "bg-foreground text-background" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 flex-1 truncate", children: selectText(lang, entry.titleEn, entry.titleAm) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `rounded-md px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${selected ? "bg-background/15 text-background" : "bg-surface-2 text-muted-foreground"}`,
                      children: enabledCount
                    }
                  )
                ]
              },
              entry.id
            );
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1.5 flex items-center justify-between gap-2 px-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: searching ? t("Search results", "የፍለጋ ውጤቶች") : selectText(lang, activeCategory.titleEn, activeCategory.titleAm) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowDisabled((value) => !value),
                className: "text-[10px] font-semibold text-muted-foreground hover:text-foreground",
                children: showDisabled ? t("Ready only", "ዝግጁ ብቻ") : t("Show all", "ሁሉን አሳይ")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-[min(48vh,420px)] space-y-1 overflow-y-auto overscroll-contain pr-0.5", children: [
            reportPickerList.map((entry) => {
              const selected = entry.id === reportId;
              const categoryTitle = findCategory(entry.category);
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  disabled: !entry.enabled && entry.id !== reportId,
                  onClick: () => selectReport(entry),
                  className: `w-full rounded-lg border px-2.5 py-2 text-left transition-colors ${selected ? "border-ember/40 bg-ember/10" : entry.enabled ? "border-transparent hover:border-border hover:bg-surface-2" : "border-dashed border-border opacity-60"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "truncate text-sm font-semibold", children: selectText(lang, entry.titleEn, entry.titleAm) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 line-clamp-2 text-[11px] text-muted-foreground", children: searching ? selectText(lang, categoryTitle.titleEn, categoryTitle.titleAm) : selectText(lang, entry.descriptionEn, entry.descriptionAm) })
                    ] }),
                    !entry.enabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Soon", "በቅርብ") }) : null
                  ] })
                },
                entry.id
              );
            }),
            reportPickerList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-6 text-center text-xs text-muted-foreground", children: searching ? t("No reports match that search.", "ከዚያ ፍለጋ ጋር የሚዛመድ ሪፖርት የለም።") : t("No ready reports in this category.", "በዚህ ምድብ ዝግጁ ሪፖርት የለም።") }) : null
          ] }),
          !searching ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 px-2 pb-1 text-[10px] text-muted-foreground", children: t(
            `${categoryEnabledCount} ready in this category`,
            `በዚህ ምድብ ${categoryEnabledCount} ዝግጁ`
          ) }) : null
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-4", children: [
        reportId === "daily-sales" || reportId === "weekly-sales" || reportId === "monthly-sales" || reportId === "orders-by-status" ? null : /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "!p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] font-medium text-muted-foreground", children: [
              selectText(lang, activeCategory.titleEn, activeCategory.titleAm),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-1.5 text-border", children: "/" }),
              selectText(lang, report.titleEn, report.titleAm)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-0.5 font-display text-lg font-semibold", children: selectText(lang, report.titleEn, report.titleAm) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: selectText(lang, report.descriptionEn, report.descriptionAm) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
              dateRange.fromDate,
              " → ",
              dateRange.toDate,
              filters.branch !== "All" ? ` · ${filters.branch}` : ""
            ] })
          ] }),
          !report.enabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { tone: "gold", children: t("Coming soon", "በቅርብ ይመጣል") }) : null
        ] }) }),
        reportId === "daily-sales" || reportId === "weekly-sales" || reportId === "monthly-sales" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          DailySalesReportView,
          {
            period: reportId === "weekly-sales" ? "week" : reportId === "monthly-sales" ? "month" : "day",
            filters,
            onFiltersChange: (next) => {
              setFilters(next);
              setKpiFilter(null);
            },
            orders: reportInput.orders,
            salesRecords: reportInput.salesRecords,
            cashiers: filterOptions.cashiers,
            waiters: filterOptions.waiters,
            stations: filterOptions.stations,
            categories: filterOptions.categories,
            areas: filterOptions.areas,
            onExportCsv: exportCsv,
            onExportXlsx: () => void exportXlsx(),
            onPrint: printReport,
            loading: !historyMatches
          }
        ) : reportId === "orders-by-status" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          OrdersByStatusReportView,
          {
            filters,
            onFiltersChange: (next) => {
              setFilters(next);
              setKpiFilter(null);
            },
            orders: reportInput.orders,
            cashiers: filterOptions.cashiers,
            waiters: filterOptions.waiters,
            stations: filterOptions.stations,
            categories: filterOptions.categories,
            areas: filterOptions.areas,
            salesRecords: reportInput.salesRecords,
            onExportCsv: exportCsv,
            onExportXlsx: () => void exportXlsx(),
            onPrint: printReport,
            loading: !historyMatches
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportFiltersPanel,
            {
              filterKeys: report.filters,
              filters,
              onApply: (next) => {
                setFilters(next);
                setKpiFilter(null);
              },
              ...filterOptions
            }
          ),
          !result.enabled ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-10 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Construction, { className: "mx-auto mb-3 size-10 text-gold-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-base font-semibold", children: t("This report is coming soon", "ይህ ሪፖርት በቅርብ ይመጣል") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: t("Pick another report from the list on the left.", "ከግራ ዝርዝር ሌላ ሪፖርት ይምረጡ።") })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            result.kpis.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4", children: result.kpis.map((kpi) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setKpiFilter((current) => current === kpi.id ? null : kpi.labelEn),
                className: "text-left",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Stat,
                  {
                    label: selectText(lang, kpi.labelEn, kpi.labelAm),
                    value: !historyMatches ? "—" : kpi.value,
                    tone: kpi.tone
                  }
                )
              },
              kpi.id
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 font-display text-sm font-semibold", children: selectText(lang, result.chartTitleEn, result.chartTitleAm) }),
              result.chart.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChartContainer,
                {
                  className: "h-56 w-full",
                  config: {
                    value: {
                      label: selectText(lang, result.chartTitleEn, result.chartTitleAm),
                      color: "var(--ember)"
                    }
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: result.chart, margin: { left: 0, right: 8, top: 8, bottom: 8 }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { vertical: false, strokeDasharray: "3 3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      XAxis,
                      {
                        dataKey: "label",
                        tickLine: false,
                        axisLine: false,
                        tickMargin: 8,
                        interval: 0,
                        angle: -20,
                        textAnchor: "end",
                        height: 50
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tickLine: false, axisLine: false, tickMargin: 8, width: 56, tick: { fontSize: 11 } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ChartTooltip,
                      {
                        cursor: false,
                        content: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartTooltipContent, { indicator: "dot" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "value", fill: "var(--color-value)", radius: [4, 4, 0, 0] })
                  ] })
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-10 text-center text-sm text-muted-foreground", children: selectText(lang, result.emptyMessageEn, result.emptyMessageAm) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "!p-0 overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[640px] text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-surface-2 text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: result.columns.map((column) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: `px-4 py-3 ${column.align === "right" ? "text-right" : "text-left"}`,
                    children: selectText(lang, column.labelEn, column.labelAm)
                  },
                  column.key
                )) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pageRows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-t border-border hover:bg-surface-2/60", children: result.columns.map((column, index) => {
                  const value = row[column.key];
                  const cell = /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: `px-4 py-2.5 ${column.align === "right" ? "text-right font-mono" : "text-left"}`,
                      children: value
                    },
                    column.key
                  );
                  if (index === 0 && row.href) {
                    return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: row.href, className: "font-medium text-ember hover:underline", children: value }) }, column.key);
                  }
                  return cell;
                }) }, row.id)) })
              ] }) }),
              result.rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-10 text-center text-sm text-muted-foreground", children: selectText(lang, result.emptyMessageEn, result.emptyMessageAm) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t(`Showing ${from}-${to} of ${result.rows.length}`, `Showing ${from}-${to} of ${result.rows.length}`) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", size: "sm", variant: "outline", disabled: page <= 1, onClick: () => setPage((p) => Math.max(1, p - 1)), children: t("Previous", "Previous") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t(`Page ${page} of ${pageCount}`, `Page ${page} of ${pageCount}`) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", size: "sm", variant: "outline", disabled: page >= pageCount, onClick: () => setPage((p) => Math.min(pageCount, p + 1)), children: t("Next", "Next") })
                ] })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function ReportsRoute() {
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const store = useStore();
  const stock = useStockManagementModule();
  const dailyPurchases = useDailyPurchasesModule();
  const canAccessReports = Boolean(user && (ROLE_NAV[user.role] ?? []).includes("/app/reports"));
  reactExports.useEffect(() => {
    if (!user) return;
    if (!canAccessReports) {
      void navigate({
        to: "/app"
      });
    }
  }, [canAccessReports, navigate, user]);
  const documentsForApproval = reactExports.useMemo(() => [...stock.purchaseOrders, ...stock.purchaseRequisitions, ...stock.goodsReceivingVouchers, ...stock.storeIssueVouchers, ...stock.storeTransferVouchers, ...stock.stockAdjustmentVouchers, ...stock.counts.map((count) => ({
    id: count.id,
    documentType: "Physical Count",
    documentNumber: count.countSessionNumber,
    approvalHistory: count.approvalHistory
  }))].map((doc) => ({
    documentType: "documentType" in doc ? String(doc.documentType) : "Inventory",
    documentNumber: "documentNumber" in doc ? doc.documentNumber : "countSessionNumber" in doc ? doc.countSessionNumber : doc.id,
    approvalHistory: doc.approvalHistory ?? []
  })), [stock.counts, stock.goodsReceivingVouchers, stock.purchaseOrders, stock.purchaseRequisitions, stock.stockAdjustmentVouchers, stock.storeIssueVouchers, stock.storeTransferVouchers]);
  if (!canAccessReports) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ReportShell, { realtimeStatus: store.realtimeStatus, queryInput: {
    salesRecords: store.salesRecords,
    expenseRecords: store.expenseRecords,
    payments: store.payments,
    orders: store.orders,
    stockItems: stock.items,
    ledger: stock.ledger,
    lots: stock.lots,
    counts: stock.counts,
    purchaseOrders: stock.purchaseOrders,
    goodsReceiving: stock.goodsReceivingVouchers,
    dailyPurchases: dailyPurchases.purchases,
    requests: stock.requests,
    transfers: stock.transfers,
    locationPolicies: stock.locationPolicies,
    inventorySettings: stock.settings,
    posReservations: stock.posReservations,
    posShiftSessions: stock.posShiftSessions,
    documentsForApproval
  } });
}
export {
  ReportsRoute as component
};
