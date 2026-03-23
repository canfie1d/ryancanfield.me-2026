import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import classNames from "classnames";
import { useNotificationStore } from "~/stores/notification";
import Icon from "~/components/Icon";
import Text from "~/components/Text";
import panelStyles from "./NotificationPanel.module.scss";
import notificationStyles from "./notification.module.scss";

const ACTIVE_DURATION_MS = 3000;

const CLOSE_TIME_MS: Record<string, number> = {
  achievement: ACTIVE_DURATION_MS,
  alert: ACTIVE_DURATION_MS,
};

type NotificationPanelProps = {
  embed?: boolean;
};

const NotificationPanel = ({ embed = false }: NotificationPanelProps) => {
  const notifications = useNotificationStore((s) => s.notifications);
  const markCurrentInactive = useNotificationStore((s) => s.markCurrentInactive);
  const removeNotification = useNotificationStore((s) => s.removeNotification);

  const [hasFocus, setHasFocus] = useState(() =>
    typeof document !== "undefined" ? document.hasFocus() : false,
  );
  const prefersReducedMotion = useReducedMotion();

  const activeNotification = notifications.find((n) => n.status === "active");
  const dismissDelay =
    activeNotification ?
      hasFocus ? (CLOSE_TIME_MS[activeNotification.type] ?? ACTIVE_DURATION_MS)
      : 400
    : 0;

  useEffect(() => {
    const handleFocus = () => setHasFocus(true);
    const handleBlur = () => setHasFocus(false);
    window.addEventListener("focus", handleFocus);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

  useEffect(() => {
    if (!activeNotification?.id || !dismissDelay) return;
    const timeoutId = setTimeout(markCurrentInactive, dismissDelay);
    return () => clearTimeout(timeoutId);
  }, [activeNotification?.id, dismissDelay, markCurrentInactive]);

  if (typeof document === "undefined") {
    return null;
  }

  if (notifications.length === 0) {
    return null;
  }

  const content = (
    <div
      className={panelStyles.panel}
      role="region"
      aria-label="Notifications"
      aria-live="polite"
    >
      {notifications.map((n) => (
        <NotificationItem
          key={n.id}
          notification={n}
          onRemove={removeNotification}
          prefersReducedMotion={Boolean(prefersReducedMotion)}
        />
      ))}
    </div>
  );

  if (embed) {
    return content;
  }

  return createPortal(content, document.body, "notification-panel");
};

type NotificationItemProps = {
  notification: {
    id: string;
    title: string;
    message: string;
    type: string;
    icon: string;
    status: "active" | "inactive";
  };
  onRemove: (id: string) => void;
  prefersReducedMotion: boolean;
};

const NotificationItem = ({
  notification,
  onRemove,
  prefersReducedMotion,
}: NotificationItemProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting && e.boundingClientRect.top < 0) {
            onRemove(notification.id);
          }
        }
      },
      { root: null, rootMargin: "0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [notification.id, onRemove]);

  const isActive = notification.status === "active";

  if (isActive) {
    return (
      <div
        ref={ref}
        data-notification-id={notification.id}
        className={classNames(
          notificationStyles.notification,
          notification.type === "alert" && notificationStyles.alertNotification,
        )}
      >
        <Icon name={notification.icon} />
        <div>
          {notification.title ?
            <h4>{notification.title}</h4>
          : null}
          <Text>{notification.message}</Text>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      data-notification-id={notification.id}
      className={notificationStyles.inactiveWrapper}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className={classNames(
              notificationStyles.hoverToast,
              notification.type === "alert" && notificationStyles.alertToast,
            )}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            <Icon name={notification.icon} />
            <div>
              {notification.title ?
                <h4>{notification.title}</h4>
              : null}
              <Text>{notification.message}</Text>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className={notificationStyles.inactiveIcon}>
        <Icon
          name={notification.icon}
          size="small"
        />
      </div>
    </div>
  );
};

export default NotificationPanel;
