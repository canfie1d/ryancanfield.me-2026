import { Suspense, useEffect } from "react";
import { Outlet } from "@tanstack/react-router";
import { PlayLink, usePlayLocation } from "~/play/routing";
import { motion, useReducedMotion } from "motion/react";
import {
  useCaseStudies,
  usePageContent,
  useProjects,
  useUiStrings,
} from "~/hooks/useSanityContent";
import { useAchievementStore } from "~/stores/achievements";
import { GAME_ROUTE_FOR_PAGE } from "~/constants/gameRoutes";
import { usePageMeta } from "~/hooks/usePageMeta";
import PageContent from "~/content/PageContent";
import WorkContent from "~/content/portfolio/WorkContent";
import GuildGameContent from "~/content/game/GuildGameContent";
import Icon from "~/components/Icon";
import Loader from "~/components/Loader";

const Work = () => {
  const { data: ui } = useUiStrings();
  const metaData = usePageMeta("work");
  const prefersReducedMotion = useReducedMotion();
  const { pathname } = usePlayLocation();
  const loadingAchievements = useAchievementStore((store) => store.loadingAchievements);
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);

  useEffect(() => {
    if (!loadingAchievements && !hasAchievement("all_work_no_play")) {
      addAchievement("all_work_no_play");
    }
  }, [loadingAchievements, addAchievement, hasAchievement]);

  const { isLoading: pageContentLoading } = usePageContent("work");
  const { isLoading: projectsLoading } = useProjects();
  const { data: caseStudies, isLoading: caseStudiesLoading } = useCaseStudies();

  const caseStudy = caseStudies?.find((caseStudy) => `/work/${caseStudy.id}` === pathname);
  const isCaseStudyView = pathname.startsWith("/work/") && pathname !== "/work";
  const showGameBody = pathname === GAME_ROUTE_FOR_PAGE.work && !caseStudy;
  const contentLoading =
    isCaseStudyView ? caseStudiesLoading : pageContentLoading || projectsLoading;

  return (
    <motion.div
      initial={!prefersReducedMotion ? { opacity: 0 } : {}}
      animate={!prefersReducedMotion ? { opacity: 1 } : {}}
      exit={!prefersReducedMotion ? { opacity: 0 } : {}}
      transition={{ ease: "easeOut", duration: 0.5 }}
      key={pathname}
      className="h-full"
    >
      <PageContent
        pageName="work"
        header={
          caseStudy ?
            {
              meta: (
                <PlayLink to="/work">
                  <Icon name="circle-x" />
                  <span className="visually-hidden">{ui?.ariaClose ?? ""}</span>
                </PlayLink>
              ),
              title: caseStudy.title ?? "",
              subtitle: caseStudy.subtitle ?? "",
            }
          : {
              meta: "②",
              title: metaData.title,
              subtitle: metaData.subtitle,
              icon: metaData.icon,
            }
        }
      >
        <Suspense
          fallback={<Loader />}
        >
          {contentLoading ?
            <Loader />
          : caseStudy ?
            <Outlet />
          : showGameBody ?
            <GuildGameContent />
          : <WorkContent />}
        </Suspense>
      </PageContent>
    </motion.div>
  );
};

export default Work;
