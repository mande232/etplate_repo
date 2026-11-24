/**
 * Order event channel (POS ops bus).
 * Transport: the API's Socket.IO connection (relayed to the rest of the
 * restaurant), plus an in-memory bus for same-tab optimistic updates.
 */
import { formatSyncClock } from "@/lib/date-time";
import { toast } from "@/lib/toast";
import { loadSystemSettings } from "@/lib/system-settings";
import { isBackendConfigured } from "@/lib/backend/http";
import { emitOpsEvent, subscribeOpsEvents } from "@/lib/backend/realtime";

export type OrdersSocketEventType =
  | "order:created"
  | "order:updated"
  | "order:status"
  | "order:transferred"
  | "order:transfer-requested"
  | "order:transfer-rejected"
  | "order:merged"
  | "order:split"
  | "order:paid"
  | "order:closed"
  | "order:cancelled"
  | "order:return-requested"
  | "order:returned"
  | "ticket:accepted"
  | "ticket:preparing"
  | "ticket:ready"
  | "ticket:served"
  | "kitchen:reprint"
  | "kitchen:void"
  | "sync";

export interface OrdersSocketEvent {
  type: OrdersSocketEventType;
  orderId?: string;
  orderNo?: string;
  message: string;
  actor?: string;
  at: string;
  meta?: Record<string, unknown>;
}

type Listener = (event: OrdersSocketEvent) => void;

const listeners = new Set<Listener>();
const recent: OrdersSocketEvent[] = [];
const MAX_RECENT = 40;
let connectRefs = 0;
let sharedDisconnect: (() => void) | null = null;
let connecting: Promise<void> | null = null;

function pushRecent(event: OrdersSocketEvent) {
  recent.unshift(event);
  if (recent.length > MAX_RECENT) recent.length = MAX_RECENT;
}

export function getRecentOrdersSocketEvents() {
  return [...recent];
}

export function subscribeOrdersSocket(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyLocal(event: OrdersSocketEvent) {
  pushRecent(event);
  for (const listener of listeners) listener(event);
}

export function emitOrdersSocketEvent(
  event: Omit<OrdersSocketEvent, "at"> & { at?: string },
  options?: { toast?: boolean; broadcast?: boolean },
) {
  const full: OrdersSocketEvent = {
    ...event,
    at: event.at ?? formatSyncClock(new Date(), loadSystemSettings().calendar),
  };
  notifyLocal(full);

  if (options?.toast !== false) {
    toast.message(full.message, {
      description: [full.orderNo, full.actor, full.at].filter(Boolean).join(" · "),
    });
  }

  if (options?.broadcast === false) return;
  if (isBackendConfigured) emitOpsEvent(full as unknown as Record<string, unknown>);
}

async function startOrdersSocket() {
  if (!isBackendConfigured) {
    sharedDisconnect = () => undefined;
    return;
  }
  sharedDisconnect = subscribeOpsEvents((payload) => {
    const event = payload as unknown as OrdersSocketEvent;
    if (!event?.type || !event?.message) return;
    notifyLocal(event);
    if (event.type !== "order:return-requested") {
      toast.message(event.message, {
        description: [event.orderNo, event.actor, event.at].filter(Boolean).join(" · "),
      });
    }
  });
}

export async function connectOrdersSocket() {
  if (typeof window === "undefined") return () => undefined;

  connectRefs += 1;
  if (!sharedDisconnect && !connecting) {
    connecting = startOrdersSocket().finally(() => {
      connecting = null;
    });
  }
  if (connecting) await connecting;

  return () => {
    connectRefs = Math.max(0, connectRefs - 1);
    if (connectRefs === 0 && sharedDisconnect) {
      sharedDisconnect();
      sharedDisconnect = null;
    }
  };
}

export function ordersSocketTransportLabel() {
  return isBackendConfigured ? "Socket.IO" : "Local bus";
}
