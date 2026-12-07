import { Fragment } from "react";
import { ACHIEVEMENTS } from "~/data/achievements";
import { themeConfig, unlockableThemeConfig } from "~/data/themeConfig";
import { AchievementType, useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";
import { useUiStrings } from "~/hooks/useSanityContent";
import { formatDate } from "~/helpers/formatDate";

import GameContentBody from "~/components/GameContentBody/GameContentBody";
import Card from "~/components/Card/Card";
import Text from "~/components/Text";

const CodexGameContent = () => {
  const achievements = useAchievementStore((store) => store.achievements);
  const achievementsLookup = useAchievementStore((store) => store.achievementsLookup);
  const hasItem = useInventoryStore((store) => store.hasItem);
  const { data: ui } = useUiStrings();
  const achievementsList = (achievementsLookup ?? ACHIEVEMENTS) as AchievementType[];
  const totalAchievements = achievementsList.length;

  return (
    <GameContentBody>
      <Card.Wrapper columns={3}>
        <Card
          pageName="the-codex"
          title={ui?.cardTitleThemes ?? ""}
          smallTitle
          centerTitle
        >
          <Text
            style={{
              textAlign: "center",
              fontWeight: 600,
              fontSize: "var(--font-large)",
            }}
          >
            {`${themeConfig.length + (hasItem("sword-gem") ? 1 : 0)}/${themeConfig.length + unlockableThemeConfig.length}`}
          </Text>
        </Card>
        <Card
          pageName="the-codex"
          title={ui?.cardTitleAchievements ?? "Achievements"}
          smallTitle
          centerTitle
        >
          <Text
            style={{
              textAlign: "center",
              fontWeight: 600,
              fontSize: "var(--font-large)",
            }}
          >{`${achievements.length}/${totalAchievements}`}</Text>
        </Card>
        <Card
          pageName="the-codex"
          title={ui?.cardTitleLore ?? ""}
          smallTitle
          centerTitle
        >
          <Text
            style={{
              textAlign: "center",
              fontWeight: 600,
              fontSize: "var(--font-large)",
            }}
          >
            {`2/${ui?.loreCountTotal ?? 4}`}
          </Text>
        </Card>
      </Card.Wrapper>
      <code className="code log">
        {achievements.map((achievement: AchievementType) => (
          <Fragment key={achievement.id}>
            {formatDate(achievement.collectedDate)}: {achievement.title}
            <br />
          </Fragment>
        ))}
      </code>
    </GameContentBody>
  );
};

export default CodexGameContent;
