import { useEffect } from "react";
import { usePlayLocation } from "~/play/routing";
import { useAchievementStore } from "~/stores/achievements";
import { GAME_ROUTE_FOR_PAGE } from "~/constants/gameRoutes";
import { usePageMeta } from "~/hooks/usePageMeta";
import { useAbout } from "~/hooks/useSanityContent";
import PageContent from "~/content/PageContent";
import AboutContent from "~/content/portfolio/AboutContent";
import ScrollGameContent from "~/content/game/ScrollGameContent";
import Loader from "~/components/Loader";

const About = () => {
  const { pathname } = usePlayLocation();
  const showGameBody = pathname === GAME_ROUTE_FOR_PAGE.about;
  const metaData = usePageMeta("about");
  const { isLoading } = useAbout();

  const loadingAchievements = useAchievementStore((store) => store.loadingAchievements);
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);

  useEffect(() => {
    if (!loadingAchievements && !hasAchievement("about_face")) {
      addAchievement("about_face");
    }
  }, [loadingAchievements, addAchievement, hasAchievement]);

  return (
    <PageContent
      pageName="about"
      header={{
        meta: "①",
        title: metaData.title,
        subtitle: metaData.subtitle,
        icon: metaData.icon,
      }}
    >
      {isLoading ?
        <Loader />
      : showGameBody ?
        <ScrollGameContent />
      : <AboutContent />}
    </PageContent>
  );
};

export default About;
