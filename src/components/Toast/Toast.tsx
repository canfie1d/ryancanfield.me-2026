import { MouseEventHandler, ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import classNames from "classnames";
import styles from "./Toast.module.scss";

const Toast = ({
  open,
  children,
  onClose,
  closeTime,
  type,
}: {
  open: boolean;
  children: ReactNode;
  onClose: MouseEventHandler;
  closeTime?: number;
  type?: "achievement" | "alert";
}) => {
  const [hasFocus, setHasFocus] = useState(() =>
    typeof document !== "undefined" ? document.hasFocus() : false,
  );
  const closingTime = closeTime && closeTime < 2400 ? closeTime : 2400;
  // When tab is blurred, still advance the queue so it doesn't back up – use a short delay
  const dismissDelay = hasFocus ? closingTime : 400;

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
    if (open && dismissDelay) {
      const timeoutId = setTimeout(onClose, dismissDelay);
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [open, dismissDelay, onClose]);

  // Skip portal during SSR - document.body doesn't exist on the server
  if (typeof document === "undefined") {
    return null;
  }

  // Achievement toast: defer rendering until focus returns so animation plays when user sees it
  const shouldRender = open && (type !== "achievement" || hasFocus);

  return (
    <>
      {createPortal(
        shouldRender && (
          <div
            className={classNames(styles.toast, type && styles[`${type}Toast`])}
            style={{ animationDuration: `${closingTime}ms` }}
          >
            {children}
          </div>
        ),
        document.body,
        "toast",
      )}
    </>
  );
};

export default Toast;
