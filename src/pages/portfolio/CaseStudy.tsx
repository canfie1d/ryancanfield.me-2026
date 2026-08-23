import { useEffect } from "react";
import { useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { useCaseStudies, useUiStrings } from "~/hooks/useSanityContent";
import { INVENTORY_ITEMS } from "~/data/inventory";
import Text from "~/components/Text";

const CaseStudy = ({ id }: { id: string }) => {
  const loadingAchievements = useAchievementStore((store) => store.loadingAchievements);
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const hasAllWorkNoPlay = useAchievementStore((store) => store.hasAchievement("all_work_no_play"));
  const addAchievement = useAchievementStore((store) => store.addAchievement);
  const markCaseStudyViewed = useContentDiscoveryStore((store) => store.markCaseStudyViewed);

  useEffect(() => {
    if (!loadingAchievements && !hasAchievement("so_studious")) {
      addAchievement("so_studious");
    }
  }, [loadingAchievements, addAchievement, hasAchievement]);

  useEffect(() => {
    markCaseStudyViewed(id);

    const { setToast } = useAchievementStore.getState();
    const { hasItem, addItem } = useInventoryStore.getState();

    const hasVisitedEryndor = useAchievementStore.getState().hasAchievement("eryndor_visited");
    if (!loadingAchievements && hasAllWorkNoPlay && hasVisitedEryndor && id && !hasItem("shovel")) {
      addItem("shovel");
      const item = INVENTORY_ITEMS.shovel;
      setToast({ open: true, title: item.name, message: item.description });
    }
  }, [id, markCaseStudyViewed, loadingAchievements, hasAllWorkNoPlay]);

  const { data: caseStudies } = useCaseStudies();
  const { data: ui } = useUiStrings();
  const study = caseStudies?.find((item) => item.id === id);

  if (!study) return null;

  return (
    <div className="contentBody">
      <h3>{ui?.caseStudyProblem ?? ""}</h3>
      {study.problem?.content?.map((paragraph: string, i: number) => (
        <Text key={`paragraph-${i}`}>{paragraph}</Text>
      ))}
      {study.problem?.images?.map((img, i) => (
        <img
          key={img._key ?? `problem-image-${i}`}
          src={img.src ?? ""}
          alt={img.caption ?? ""}
          loading="lazy"
        />
      ))}

      <h3>{ui?.caseStudySolution ?? ""}</h3>
      {study.solution?.content?.map((paragraph: string, i: number) => (
        <Text key={`paragraph-${i}`}>{paragraph}</Text>
      ))}
      {study.solution?.images?.map((img, i) => (
        <img
          key={img._key ?? `solution-image-${i}`}
          src={img.src ?? ""}
          alt={img.caption ?? ""}
          loading="lazy"
        />
      ))}

      <h3>{ui?.caseStudyResult ?? ""}</h3>
      {study.result?.content?.map((paragraph: string, i: number) => (
        <Text key={`paragraph-${i}`}>{paragraph}</Text>
      ))}
      {study.result?.images?.map((img, i) => (
        <img
          key={img._key ?? `result-image-${i}`}
          src={img.src ?? ""}
          alt={img.caption ?? ""}
          loading="lazy"
        />
      ))}
    </div>
  );
};

export default CaseStudy;
