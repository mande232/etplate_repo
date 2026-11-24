import { createContext, useContext } from "react";
import type { CentralStockLocation, StockLocation } from "./stock-management.ts";

export type UserRole =
  | "Administrator"
  | "Inventory Administrator"
  | "Branch Manager"
  | "Store Manager"
  | "Supervisor"
  | "Cashier"
  | "Waiter"
  | "Kitchen Staff"
  | "Bar Staff"
  | "Bartender"
  | "Butcher Staff"
  | "Butcher House Staff"
  | "Coffee House Staff"
  | "Department Manager"
  | "Inventory Staff"
  | "Storekeeper"
  | "Reception"
  | "Hotel Staff"
  | "Procurement Officer"
  | "Chef"
  | "Event Coordinator"
  | "Accountant"
  | "Auditor";

export interface AuthUser {
  id: string;
  email?: string;
  name: string;
  role: UserRole;
  branch: string;
  staffSalesAll?: boolean;
  assignedStore?: CentralStockLocation;
  assignedInventoryLocations?: StockLocation[];
  avatar: string; // initials
  password: string; // demo only — plain text
  /** Restaurant this account belongs to. */
  tenantSlug?: string;
  tenantName?: string;
  /** May manage every restaurant on the platform (Platform page). */
  platformAdmin?: boolean;
  /** Platform account (signs in at /admin): sees only the platform console. */
  platformOnly?: boolean;
}

export type AuthUserInput = {
  email?: string;
  name: string;
  role: UserRole;
  branch: string;
  staffSalesAll?: boolean;
  assignedStore?: CentralStockLocation;
  assignedInventoryLocations?: StockLocation[];
  password: string;
};

export type AuthUserMutationResult = { ok: true; user: AuthUser } | { ok: false; error: string };

/** Roles that can approve/post/reverse staff consumption and breakage. */
export const STAFF_CONSUMPTION_MANAGER_ROLES: UserRole[] = [
  "Administrator",
  "Branch Manager",
  "Supervisor",
  "Department Manager",
  "Store Manager",
  "Inventory Administrator",
];

/** Every signed-in role can open Staff Consumption and submit their own records. */
export function canAccessStaffConsumption(_role?: UserRole | string | null) {
  return true;
}

export function canManageStaffConsumption(role?: UserRole | string | null) {
  return Boolean(role && STAFF_CONSUMPTION_MANAGER_ROLES.includes(role as UserRole));
}

/** Roles that can approve (or directly post) an order return / void. Cashiers only request. */
export const ORDER_RETURN_APPROVER_ROLES: UserRole[] = [
  "Administrator",
  "Branch Manager",
  "Supervisor",
];

export function canApproveOrderReturns(role?: UserRole | string | null) {
  return Boolean(role && ORDER_RETURN_APPROVER_ROLES.includes(role as UserRole));
}

/** Roles that can approve void requests (same set as returns). */
export function canApproveOrderVoids(role?: UserRole | string | null) {
  return canApproveOrderReturns(role);
}

/** Cashiers may still accept waiter open-bill handoffs; returns/voids stay manager-only. */
export const WAITER_BILL_TRANSFER_APPROVER_ROLES: UserRole[] = [
  "Administrator",
  "Branch Manager",
  "Supervisor",
  "Cashier",
];

export function canApproveWaiterBillTransfers(role?: UserRole | string | null) {
  return Boolean(role && WAITER_BILL_TRANSFER_APPROVER_ROLES.includes(role as UserRole));
}

/** Nav routes each role can access */
export const ROLE_NAV: Record<string, string[]> = {
  "Branch Manager": [
    "/app",
    "/app/notifications",
    "/app/pos",
    "/app/tables",
    "/app/orders",
    "/app/reservations",
    "/app/room",
    "/app/digital-menu",
    "/app/menu",
    "/app/recipes",
    "/app/stock-management",
    "/app/suppliers",
    "/app/customers",
    "/app/staff",
    "/app/staff-sales",
    "/app/staff-consumption",
    "/app/system-users",
    "/app/events",
    "/app/catering",
    "/app/payments",
    "/app/reports",
    "/app/printer-settings",
    "/app/settings",
  ],
  Administrator: [
    "/app",
    "/app/notifications",
    "/app/pos",
    "/app/tables",
    "/app/orders",
    "/app/reservations",
    "/app/room",
    "/app/digital-menu",
    "/app/menu",
    "/app/recipes",
    "/app/stock-management",
    "/app/suppliers",
    "/app/customers",
    "/app/staff",
    "/app/staff-sales",
    "/app/staff-consumption",
    "/app/system-users",
    "/app/events",
    "/app/catering",
    "/app/payments",
    "/app/reports",
    "/app/printer-settings",
    "/app/settings",
  ],
  "Inventory Administrator": [
    "/app",
    "/app/notifications",
    "/app/stock-management",
    "/app/suppliers",
    "/app/staff-consumption",
    "/app/reports",
    "/app/settings",
  ],
  "Store Manager": [
    "/app",
    "/app/notifications",
    "/app/stock-management",
    "/app/suppliers",
    "/app/staff-consumption",
    "/app/reports",
  ],
  "Department Manager": [
    "/app",
    "/app/notifications",
    "/app/stock-management",
    "/app/recipes",
    "/app/staff-sales",
    "/app/staff-consumption",
  ],
  Auditor: [
    "/app",
    "/app/notifications",
    "/app/stock-management",
    "/app/reports",
    "/app/payments",
    "/app/suppliers",
  ],
  Supervisor: [
    "/app",
    "/app/notifications",
    "/app/pos",
    "/app/tables",
    "/app/orders",
    "/app/reservations",
    "/app/room",
    "/app/digital-menu",
    "/app/menu",
    "/app/recipes",
    "/app/stock-management",
    "/app/suppliers",
    "/app/customers",
    "/app/staff",
    "/app/staff-sales",
    "/app/staff-consumption",
    "/app/system-users",
    "/app/events",
    "/app/catering",
    "/app/payments",
    "/app/reports",
    "/app/printer-settings",
    "/app/settings",
  ],
  Cashier: [
    "/app",
    "/app/notifications",
    "/app/pos",
    "/app/tables",
    "/app/orders",
    "/app/receipts",
    "/app/payments",
    "/app/staff-sales",
    "/app/printer-settings",
  ],
  Waiter: [
    "/app",
    "/app/notifications",
    "/app/pos",
    "/app/qr-scanner",
    "/app/tables",
    "/app/orders",
    "/app/staff-sales",
    "/app/reservations",
    "/app/digital-menu",
    "/app/printer-settings",
  ],
  "Kitchen Staff": ["/app", "/app/notifications",  "/app/stock-management", "/app/staff-sales"],
  Bartender: ["/app", "/app/notifications",  "/app/pos", "/app/orders", "/app/stock-management", "/app/staff-sales"],
  "Bar Staff": ["/app", "/app/notifications",  "/app/pos", "/app/orders", "/app/stock-management", "/app/staff-sales"],
  "Butcher House Staff": ["/app", "/app/notifications",  "/app/stock-management", "/app/staff-sales"],
  "Butcher Staff": ["/app", "/app/notifications",  "/app/stock-management", "/app/staff-sales"],
  "Coffee House Staff": ["/app", "/app/notifications",  "/app/stock-management", "/app/staff-sales"],
  Storekeeper: ["/app", "/app/notifications", "/app/stock-management", "/app/suppliers"],
  "Inventory Staff": ["/app", "/app/notifications", "/app/stock-management", "/app/suppliers"],
  "Procurement Officer": ["/app", "/app/notifications", "/app/suppliers", "/app/stock-management"],
  Reception: ["/app", "/app/notifications", "/app/reservations", "/app/customers", "/app/staff-sales"],
  "Hotel Staff": ["/app", "/app/notifications", "/app/reservations", "/app/room", "/app/customers", "/app/staff-sales"],
  Chef: ["/app", "/app/notifications",  "/app/recipes", "/app/stock-management", "/app/staff-sales"],
  "Event Coordinator": [
    "/app",
    "/app/notifications",
    "/app/events",
    "/app/catering",
    "/app/reservations",
  ],
  Accountant: ["/app", "/app/notifications", "/app/payments", "/app/reports", "/app/staff-sales", "/app/suppliers", "/app/stock-management"],
};

for (const routes of Object.values(ROLE_NAV)) {
  if (!routes.includes("/app/staff-consumption")) {
    routes.push("/app/staff-consumption");
  }
}

const KDS_NAV_ROLES: UserRole[] = [
  "Administrator",
  "Branch Manager",
  "Supervisor",
  "Cashier",
  "Kitchen Staff",
  "Chef",
  "Bartender",
  "Bar Staff",
  "Butcher House Staff",
  "Butcher Staff",
  "Coffee House Staff",
];
for (const role of KDS_NAV_ROLES) {
  const routes = ROLE_NAV[role];
  if (!routes.includes("/app/kds")) routes.push("/app/kds");
  if (!routes.includes("/app/kds-history")) routes.push("/app/kds-history");
}

const PURCHASE_NAV_ROLES: UserRole[] = [
  "Administrator",
  "Inventory Administrator",
  "Branch Manager",
  "Supervisor",
  "Store Manager",
  "Storekeeper",
  "Inventory Staff",
  "Procurement Officer",
  "Accountant",
  "Auditor",
];
for (const role of PURCHASE_NAV_ROLES) {
  const routes = ROLE_NAV[role];
  if (routes && !routes.includes("/app/purchases")) routes.push("/app/purchases");
}

export const AuthContext = createContext<{
  user: AuthUser | null;
  users: AuthUser[];
  authMode: "backend";
  loading: boolean;
  login: (user: AuthUser) => void;
  signInWithPassword: (email: string, password: string) => Promise<AuthUserMutationResult>;
  signInWithPasswordOnly: (password: string) => Promise<AuthUserMutationResult>;
  logout: () => void;
  addUser: (input: AuthUserInput) => Promise<AuthUserMutationResult>;
  updateUser: (id: string, input: AuthUserInput) => Promise<AuthUserMutationResult>;
  removeUser: (id: string) => Promise<{ ok: true } | { ok: false; error: string }>;
}>({
  user: null,
  users: [],
  authMode: "backend",
  loading: false,
  login: () => {},
  signInWithPassword: async () => ({ ok: false, error: "Not available" }),
  signInWithPasswordOnly: async () => ({ ok: false, error: "Not available" }),
  logout: () => {},
  addUser: async () => ({ ok: false, error: "Not available" }),
  updateUser: async () => ({ ok: false, error: "Not available" }),
  removeUser: async () => ({ ok: false, error: "Not available" }),
});

export const useAuth = () => useContext(AuthContext);
