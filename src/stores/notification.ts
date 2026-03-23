import { create } from "zustand";

export type NotificationType = "achievement" | "alert";

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  icon: string;
  status: "active" | "inactive";
};

const MAX_NOTIFICATIONS = 8;

type NotificationStateTypes = {
  notifications: NotificationItem[];
  addNotification: (payload: {
    type: NotificationType;
    title: string;
    message: string;
    icon: string;
    closeTime?: number;
  }) => void;
  markCurrentInactive: () => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
};

export const useNotificationStore = create<NotificationStateTypes>()((set) => ({
  notifications: [],
  addNotification: (payload) => {
    const item: NotificationItem = {
      id: crypto.randomUUID(),
      title: payload.title,
      message: payload.message ?? "",
      type: payload.type,
      icon: payload.icon,
      status: "inactive",
    };
    set((state) => {
      const hasActive = state.notifications.some((n) => n.status === "active");
      const next = [...state.notifications, item];
      const trimmed =
        next.length > MAX_NOTIFICATIONS ? next.slice(-MAX_NOTIFICATIONS) : next;
      const withStatus = hasActive
        ? trimmed
        : trimmed.map((n, i) =>
          i === trimmed.length - 1 ? { ...n, status: "active" as const } : n
        );
      return { notifications: withStatus };
    });
  },
  markCurrentInactive: () => {
    set((state) => {
      const activeIndex = state.notifications.findIndex(
        (n) => n.status === "active"
      );
      if (activeIndex === -1) return state;
      const next = state.notifications.map((n, i) =>
        i === activeIndex ? { ...n, status: "inactive" as const } : n
      );
      const nextActiveIndex = next.findIndex(
        (n, i) => i > activeIndex && n.status === "inactive"
      );
      const withNextActive =
        nextActiveIndex === -1
          ? next
          : next.map((n, i) =>
            i === nextActiveIndex ? { ...n, status: "active" as const } : n
          );
      return { notifications: withNextActive };
    });
  },
  removeNotification: (id) => {
    set((state) => {
      const idx = state.notifications.findIndex((n) => n.id === id);
      if (idx === -1) return state;
      const removed = state.notifications.filter((n) => n.id !== id);
      const hadActive = state.notifications[idx]?.status === "active";
      if (!hadActive) return { notifications: removed };
      const nextActiveIndex = removed.findIndex((n) => n.status === "active");
      if (nextActiveIndex !== -1) return { notifications: removed };
      const firstInactive = removed.findIndex((n) => n.status === "inactive");
      const withNextActive =
        firstInactive === -1
          ? removed
          : removed.map((n, i) =>
            i === firstInactive ? { ...n, status: "active" as const } : n
          );
      return { notifications: withNextActive };
    });
  },
  clearNotifications: () => set({ notifications: [] }),
}));
