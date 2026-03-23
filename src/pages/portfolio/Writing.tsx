import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import { useAchievementStore } from "~/stores/achievements";
import { GAME_ROUTE_FOR_PAGE } from "~/constants/gameRoutes";
import { usePageMeta } from "~/hooks/usePageMeta";
import { useArticleLinks, usePageContent } from "~/hooks/useSanityContent";
import PageContent from "~/content/PageContent";
import WritingContent from "~/content/portfolio/WritingContent";
import CodexGameContent from "~/content/game/CodexGameContent";
import Loader from "~/components/Loader";

const Writing = () => {
  const { pathname } = useLocation();
  const showGameBody = pathname === GAME_ROUTE_FOR_PAGE.writing;
  const metaData = usePageMeta("writing");
  const { isLoading: pageContentLoading } = usePageContent("writing");
  const { isLoading: articleLinksLoading } = useArticleLinks();

  const loadingAchievements = useAchievementStore((store) => store.loadingAchievements);
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);

  useEffect(() => {
    if (!loadingAchievements && !hasAchievement("writers_block")) {
      addAchievement("writers_block");
    }
  }, [loadingAchievements, addAchievement, hasAchievement]);

  const contentLoading = pageContentLoading || articleLinksLoading;

  return (
    <PageContent
      pageName="writing"
      header={{
        meta: "③",
        title: metaData.title,
        subtitle: metaData.subtitle,
        icon: metaData.icon,
      }}
    >
      {contentLoading ?
        <Loader />
      : showGameBody ?
        <CodexGameContent />
      : <WritingContent />}
    </PageContent>
  );
};

export default Writing;
