import { usePlayLocation } from "~/play/routing";
import ThemeMenu from "./ThemeMenu";
import styles from "./Theme.module.scss";

const ThemePanel = () => {
  const { pathname } = usePlayLocation();

  return (
    <footer className={styles.themePanel}>
      <ThemeMenu showHeader={pathname === "/"} />
    </footer>
  );
};

export default ThemePanel;
