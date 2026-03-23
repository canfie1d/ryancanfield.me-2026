import { useEffect, useRef, memo } from "react";

declare global {
  interface Window {
    wait: (ms: number) => Promise<void>;
    lore: () => string;
    yes: () => void;
    no: () => string;
  }
}

import { useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";
import { useUserStore } from "~/stores/user";
import { useAbout, useUiStrings } from "~/hooks/useSanityContent";
import { textFallOff } from "~/helpers/textFallOff";
import Tabs from "~/components/Tabs";
import PortableText from "~/components/PortableText";

type AboutData = {
  meBio?: unknown[] | null;
  siteBio?: unknown[] | null;
  metaText?: string | null;
  metaCodeHint?: string | null;
  resumeUrl?: string | null;
  tabLabelMe?: string | null;
  tabLabelSite?: string | null;
  lorePrompt?: string | null;
  loreYes?: string | null;
  loreNo?: string | null;
};

const DEFAULT_META_TEXT =
  "This site has layers—some obvious, some tucked away for the curious. There are a few Easter eggs for those who poke around. Rumors speak of a lush hidden land—if you know where to look.";
const DEFAULT_META_CODE_HINT = "type `cmd + option + j` if you want to know more";

const AboutContent = () => {
  const codeRef = useRef<HTMLDivElement>(null);

  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);
  const setToast = useAchievementStore((store) => store.setToast);
  const addItem = useInventoryStore((store) => store.addItem);
  const journeyAbandoned = useUserStore((s) => s.journeyAbandoned);

  const { data, isLoading } = useAbout();
  const { data: ui } = useUiStrings();
  const about = data as AboutData | undefined;

  useEffect(() => {
    const lore = {
      prompt: about?.lorePrompt ?? "",
      yes: about?.loreYes ?? "",
      no: about?.loreNo ?? "",
    };

    // Console functions for curious visitors.
    window.lore = () => {
      if (journeyAbandoned) {
        return "The path you chose has closed. Those who drink from the chalice never return.";
      }

      // First call: give achievement + note
      if (!hasAchievement("lore_discovered")) {
        addAchievement("lore_discovered");
        addItem("note");
      }

      window.yes = () => {
        if (!hasAchievement("the_journey_begins")) {
          addAchievement("the_journey_begins");
          setToast({
            open: true,
            title: "The Journey Begins",
            message: "Your path awaits.",
          });
        }
        return lore.yes;
      };
      window.no = () => lore.no;
      return lore.prompt;
    };

    window.wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  }, [hasAchievement, addAchievement, addItem, setToast, about, journeyAbandoned]);

  // the_journey_begins now comes only from yes() in the lore flow

  useEffect(() => {
    const id = setTimeout(() => {
      if (!hasAchievement("about_face")) {
        addAchievement("about_face");
      }
    }, 0);
    return () => clearTimeout(id);
  }, [addAchievement, hasAchievement]);

  // scroll (Rolled Scroll) is now unlocked via code form on the journey page, not here

  const options = [
    { id: "me", label: about?.tabLabelMe ?? "" },
    { id: "site", label: about?.tabLabelSite ?? "" },
  ];

  if (isLoading || !about) {
    return (
      <div className="contentBody">
        <p>{ui?.loadingText ?? ""}</p>
      </div>
    );
  }

  return (
    <div className="contentBody">
      <Tabs
        pageName="about"
        options={options}
        onTabChange={(tabId) => {
          if (tabId === "site") {
            console.log("...If you've come because you're curious, type lore()...");
          }
        }}
      >
        <div id="me">
          <PortableText
            value={about.meBio}
            resumeUrl={about.resumeUrl}
          />
        </div>
        <div id="site">
          <PortableText
            value={about.siteBio}
            resumeUrl={about.resumeUrl}
          />
          {!hasAchievement("the_journey_begins") && (
            <>
              <h2>{ui?.aboutSectionMeta ?? "lore"}</h2>
              <p>{textFallOff(about.metaText ?? DEFAULT_META_TEXT, 9)}</p>
              <div ref={codeRef}>
                <code className="inlineBlock">{about.metaCodeHint ?? DEFAULT_META_CODE_HINT}</code>
              </div>
            </>
          )}
        </div>
      </Tabs>
    </div>
  );
};

export default memo(AboutContent);
