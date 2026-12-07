import { useEffect } from "react";
import { usePlayLocation } from "~/play/routing";
import { useAchievementStore } from "~/stores/achievements";
import { GAME_ROUTE_FOR_PAGE } from "~/constants/gameRoutes";
import { usePageMeta } from "~/hooks/usePageMeta";
import { usePageContent } from "~/hooks/useSanityContent";
import PageContent from "~/content/PageContent";
import ContactContent from "~/content/portfolio/ContactContent";
import SignetGameContent from "~/content/game/SignetGameContent";
import Loader from "~/components/Loader";

const Contact = () => {
  const { pathname } = usePlayLocation();
  const showGameBody = pathname === GAME_ROUTE_FOR_PAGE.contact;
  const metaData = usePageMeta("contact");
  const { isLoading } = usePageContent("contact");

  const loadingAchievements = useAchievementStore((store) => store.loadingAchievements);
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);

  useEffect(() => {
    if (!loadingAchievements && !hasAchievement("reach_out")) {
      addAchievement("reach_out");
    }
  }, [loadingAchievements, addAchievement, hasAchievement]);

  return (
    <PageContent
      pageName="contact"
      header={{
        meta: "④",
        title: metaData.title,
        subtitle: metaData.subtitle,
        icon: metaData.icon,
      }}
    >
      {isLoading ?
        <Loader />
      : showGameBody ?
        <SignetGameContent />
      : <ContactContent />}
    </PageContent>
  );
};

export default Contact;
