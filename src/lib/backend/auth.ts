import type { AuthUser, AuthUserInput, UserRole } from "../auth-context";
import { assignmentFromProfileRow } from "./profile-assignment";
import { makeAvatar, USER_ROLES } from "../users";
import { api, type SessionUser } from "./http.ts";

function isUserRole(value: unknown): value is UserRole {
  return typeof value === "string" && USER_ROLES.includes(value as UserRole);
}

/** API staff profile → the app's AuthUser (same normalization as before). */
export function toAuthUser(user: SessionUser): AuthUser {
  const role = isUserRole(user.role) ? user.role : "Waiter";
  const assignment = assignmentFromProfileRow(
    {
      assigned_store: user.assignedStore,
      assigned_inventory_locations: user.assignedInventoryLocations,
    },
    {},
    role,
  );
  const name = user.name || user.email?.split("@")[0] || "Staff";
  return {
    id: user.id,
    email: user.email ?? undefined,
    name,
    role,
    branch: user.branch || "Bole",
    staffSalesAll: user.staffSalesAll,
    ...assignment,
    avatar: user.avatar || makeAvatar(name),
    password: "",
    tenantSlug: user.tenantSlug,
    tenantName: user.tenantName,
    platformAdmin: Boolean(user.platformAdmin),
    platformOnly: Boolean(user.platformOnly),
  };
}

export async function listStaff(): Promise<AuthUser[]> {
  const { staff } = await api<{ staff: SessionUser[] }>("/staff");
  return staff.map(toAuthUser);
}

const staffBody = (input: AuthUserInput) => ({
  email: input.email?.trim() || undefined,
  name: input.name,
  role: input.role,
  branch: input.branch,
  staffSalesAll: input.staffSalesAll ?? false,
  assignedStore: input.assignedStore,
  assignedInventoryLocations: input.assignedInventoryLocations,
  password: input.password,
});

export async function createStaff(input: AuthUserInput) {
  return toAuthUser(await api<SessionUser>("/staff", { method: "POST", body: staffBody(input) }));
}

export async function updateStaff(id: string, input: AuthUserInput) {
  return toAuthUser(
    await api<SessionUser>(`/staff/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: staffBody(input),
    }),
  );
}

export async function deactivateStaff(id: string) {
  await api<void>(`/staff/${encodeURIComponent(id)}`, { method: "DELETE" });
}
