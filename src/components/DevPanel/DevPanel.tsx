import { useEffect, useRef, useState } from "react";
import cn from "classnames";
import Icon from "~/components/Icon";
import DevPanelForm from "~/components/DevPanel/DevPanelForm";
import styles from "./DevPanel.module.scss";

const DevPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ mouseX: 0, mouseY: 0, panelX: 0, panelY: 0 });

  const handleHeaderMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const currentPos = pos ?? { x: 16, y: window.innerHeight - 56 };
    dragRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      panelX: currentPos.x,
      panelY: currentPos.y,
    };
    setIsDragging(true);
    document.body.style.cursor = "grabbing";

    const handleMouseMove = (ev: MouseEvent) => {
      const dx = ev.clientX - dragRef.current.mouseX;
      const dy = ev.clientY - dragRef.current.mouseY;
      setPos({
        x: Math.max(0, Math.min(window.innerWidth - 40, dragRef.current.panelX + dx)),
        y: Math.max(0, Math.min(window.innerHeight - 40, dragRef.current.panelY + dy)),
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!import.meta.env.DEV) return null;

  const posStyle = pos ? { top: pos.y, left: pos.x, bottom: "auto" } : undefined;

  return (
    <div
      className={styles.devPanel}
      style={posStyle}
    >
      {isOpen && (
        <div className={styles.panel}>
          <div
            className={cn(styles.header, isDragging && styles.headerDragging)}
            onMouseDown={handleHeaderMouseDown}
          >
            Dev · state editor
          </div>
          <div className={styles.content}>
            <DevPanelForm />
          </div>
        </div>
      )}

      <button
        type="button"
        className={styles.toggleButton}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close debug panel" : "Open debug panel"}
        title="Debug panel · ⌘⇧D / Ctrl+Shift+D"
      >
        <Icon
          name="bug"
          size="small"
        />
        <span>DBG</span>
      </button>
    </div>
  );
};

export default DevPanel;
