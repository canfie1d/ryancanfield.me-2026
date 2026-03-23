import { useState } from "react";
import { createPortal } from "react-dom";
import GameContentBody from "~/components/GameContentBody/GameContentBody";
import Button from "~/components/Button";
import Icon from "~/components/Icon";
import Modal from "~/components/Modal";
import Text from "~/components/Text";
import { usePageContent } from "~/hooks/useSanityContent";
import { useUserStore } from "~/stores/user";
import { generateFantasyUsername } from "~/helpers/generateFantasyUsername";
import styles from "./ScrollGameContent.module.scss";

const ScrollGameContent = () => {
  const { data: pageContent } = usePageContent("the-scroll");
  const introText = pageContent?.introText ?? "";
  const introTooltip = pageContent?.introTooltip ?? "";
  const paragraphs = introText.split("\n\n").filter(Boolean);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const tooltipParagraphs = introTooltip.split("\n\n").filter(Boolean);
  const username = useUserStore((store) => store.username);
  const setUsername = useUserStore((store) => store.setUsername);

  return (
    <GameContentBody>
      <div className={styles.nameBlock}>
        <span className={styles.nameLabel}>You are known as</span>
        <span className={styles.nameName}>{username.replace(/-/g, " ")}</span>
        <Button
          onClick={() => setUsername(generateFantasyUsername())}
          variant="transparent"
          ariaLabel="Change name"
        >
          <Icon
            color=""
            name="pencil"
            size="x-small"
          />
        </Button>
      </div>
      <div className={styles.wrapper}>
        {introTooltip && (
          <button
            type="button"
            className={styles.infoButton}
            title={introTooltip}
            aria-label="Game instructions"
            onClick={() => setInfoModalOpen(true)}
          >
            <Icon
              name="info"
              size="small"
            />
          </button>
        )}
        {paragraphs.map((paragraph: string, i: number) => (
          <Text
            key={i}
            className={styles.paragraph}
          >
            {paragraph}
          </Text>
        ))}
      </div>
      {typeof document !== "undefined" &&
        createPortal(
          <Modal
            show={infoModalOpen}
            onClose={() => setInfoModalOpen(false)}
            small
            parchment
          >
            <div className={styles.modalInstructions}>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setInfoModalOpen(false)}
                aria-label="Close"
              >
                <Icon
                  name="x"
                  size="small"
                />
              </button>
              {tooltipParagraphs.map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Modal>,
          document.body,
          "about-game-instructions-modal",
        )}
    </GameContentBody>
  );
};

export default ScrollGameContent;
