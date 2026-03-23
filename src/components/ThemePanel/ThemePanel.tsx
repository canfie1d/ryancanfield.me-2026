import { useLocation } from "@tanstack/react-router";
import ThemeMenu from "./ThemeMenu";
import styles from "./Theme.module.scss";

const ThemePanel = () => {
  const { pathname } = useLocation();

  return (
    <footer className={styles.themePanel}>
      <ThemeMenu showHeader={pathname === "/"} />
    </footer>
  );
};

export default ThemePanel;
