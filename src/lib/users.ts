import type { UserRole } from "./auth-context";

export const USER_ROLES: UserRole[] = [
  "Administrator",
  "Inventory Administrator",
  "Branch Manager",
  "Store Manager",
  "Supervisor",
  "Cashier",
  "Waiter",
  "Kitchen Staff",
  "Bar Staff",
  "Bartender",
  "Butcher Staff",
  "Butcher House Staff",
  "Coffee House Staff",
  "Department Manager",
  "Inventory Staff",
  "Storekeeper",
  "Reception",
  "Hotel Staff",
  "Procurement Officer",
  "Chef",
  "Event Coordinator",
  "Accountant",
  "Auditor",
];

export function makeAvatar(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase() || "??";
}
