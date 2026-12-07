import { useEffect } from "react";
import { usePlayNavigate } from "~/play/routing";
import { INVENTORY_ITEMS } from "~/data/inventory";
import { useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";
import { useUserStore } from "~/stores/user";
import PageContent from "~/content/PageContent";
import SecretRouteGameContent from "~/content/game/SecretRouteGameContent";
import Loader from "~/components/Loader";
import { usePageMeta } from "~/hooks/usePageMeta";
import { useSecretRouteContent } from "~/hooks/useSanityContent";

type SecretRouteProps = {
  achievementId: "number_cruncher";
};

const SecretRoute = ({ achievementId }: SecretRouteProps) => {
  const metaData = usePageMeta("6374");
  const { isLoading } = useSecretRouteContent();
  const navigate = usePlayNavigate();
  const journeyAbandoned = useUserStore((s) => s.journeyAbandoned);
  const loadingAchievements = useAchievementStore((store) => store.loadingAchievements);
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);
  const setToast = useAchievementStore((store) => store.setToast);
  const addItem = useInventoryStore((store) => store.addItem);
  const hasItem = useInventoryStore((store) => store.hasItem);

  useEffect(() => {
    if (journeyAbandoned) navigate({ to: "/" });
  }, [journeyAbandoned, navigate]);

  useEffect(() => {
    if (!loadingAchievements && !hasAchievement(achievementId)) {
      addAchievement(achievementId);
    }
  }, [loadingAchievements, addAchievement, hasAchievement, achievementId]);

  useEffect(() => {
    if (journeyAbandoned) return;
    if (hasItem("wayfarers-compass")) return;
    addItem("wayfarers-compass");
    const item = INVENTORY_ITEMS["wayfarers-compass"];
    setToast({
      open: true,
      title: item.name,
      message: item.description,
    });
  }, [journeyAbandoned, addItem, hasItem, setToast]);

  return (
    <PageContent
      pageName="eryndor"
      header={{
        meta: "⑥③⑦④",
        title: metaData.title,
        subtitle: metaData.subtitle,
        icon: metaData.icon ?? "path",
      }}
    >
      {isLoading ?
        <Loader />
      : <SecretRouteGameContent />}
    </PageContent>
  );
};

export default SecretRoute;
