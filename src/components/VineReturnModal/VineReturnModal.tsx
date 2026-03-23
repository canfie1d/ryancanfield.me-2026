import { useEffect } from "react";
import { createPortal } from "react-dom";
import Modal from "~/components/Modal";
import Text from "~/components/Text";
import { useGameStore } from "~/stores/game";
import styles from "./VineReturnModal.module.scss";

const VINE_RETURN_MESSAGE =
  "How could the vines have grown back already... I feel as though I just left...";

const AUTO_DISMISS_MS = 3000;

const VineReturnModal = () => {
  const show = useGameStore((store) => store.showVineReturnModal);
  const setShowVineReturnModal = useGameStore((store) => store.setShowVineReturnModal);

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => setShowVineReturnModal(false), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [show, setShowVineReturnModal]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <Modal
      show={show}
      onClose={() => setShowVineReturnModal(false)}
      parchment
      small
    >
      <div className={styles.message}>
        <Text>{VINE_RETURN_MESSAGE}</Text>
      </div>
    </Modal>,
    document.body,
    "vine-return-modal",
  );
};

export default VineReturnModal;
