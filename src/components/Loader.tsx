import { useUiStrings } from "~/hooks/useSanityContent";
import styles from "./Loader.module.scss";

const Loader = () => {
  const { data: ui } = useUiStrings();
  const text = ui?.loadingText ?? "";

  return (
    <div className={styles.loader}>
      <span className={styles.text}>{text}</span>
    </div>
  );
};

export default Loader;
