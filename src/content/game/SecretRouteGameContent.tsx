import GameContentBody from "~/components/GameContentBody/GameContentBody";
import Text from "~/components/Text";
import { useSecretRouteContent } from "~/hooks/useSanityContent";
import styles from "./SecretRouteGameContent.module.scss";

const SecretRouteGameContent = () => {
  const { data } = useSecretRouteContent();
  const paragraphs = [data?.bodyFirst, data?.bodySecond].filter((p): p is string =>
    Boolean(p?.trim()),
  );

  return (
    <GameContentBody>
      <div className={styles.body}>
        {paragraphs.map((paragraph, i) => (
          <Text
            key={i}
            size="large"
          >
            {paragraph}
          </Text>
        ))}
      </div>
    </GameContentBody>
  );
};

export default SecretRouteGameContent;
