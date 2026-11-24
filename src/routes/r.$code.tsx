import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useState } from "react";
import { normalizeTenantSlug, setTenantSlug } from "@/lib/backend/http";

/**
 * Restaurant sign-in link, e.g. /r/addis-grill: remembers the restaurant code on
 * this device and opens the sign-in screen for it. Managers share this link (or
 * a QR of it) instead of reading the code out.
 */
export const Route = createFileRoute("/r/$code")({ component: RestaurantLink });

function RestaurantLink() {
  const { code } = Route.useParams();
  useState(() => {
    const slug = normalizeTenantSlug(code);
    if (slug && typeof window !== "undefined") setTenantSlug(slug);
    return slug;
  });
  return <Navigate to="/login" replace />;
}
