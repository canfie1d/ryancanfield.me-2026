import { useEffect, useRef } from "react";
import { useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { INVENTORY_ITEMS } from "~/data/inventory";
import { useIntersectionObserver } from "~/hooks/useIntersectionObserver";
import { useArticleLinks, usePageContent } from "~/hooks/useSanityContent";
import Card from "~/components/Card/Card";
import Tag from "~/components/Tag";
import Text from "~/components/Text";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";
import { urlFor, urlForOptimized } from "~/sanity/image";

const WritingContent = () => {
  const viewed = useRef<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useIntersectionObserver(ref?.current);
  const { textColor, backgroundColor } = useGetColorsFromTheme("writing");
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);
  const setToast = useAchievementStore((store) => store.setToast);
  const markArticleViewed = useContentDiscoveryStore((store) => store.markArticleViewed);
  const viewedArticleIds = useContentDiscoveryStore((store) => store.viewedArticleIds);
  const addItem = useInventoryStore((store) => store.addItem);
  const hasItem = useInventoryStore((store) => store.hasItem);

  const { data: articleLinks } = useArticleLinks();
  const { data: pageContent } = usePageContent("writing");

  useEffect(() => {
    if (!hasAchievement("writers_block") && inView && !viewed.current) {
      addAchievement("writers_block");
    }
  }, [inView, addAchievement, hasAchievement]);

  useEffect(() => {
    if (
      hasAchievement("writers_block") &&
      hasAchievement("eryndor_visited") &&
      viewedArticleIds.length >= 1 &&
      !hasItem("quill")
    ) {
      addItem("quill");
      const item = INVENTORY_ITEMS.quill;
      setToast({
        open: true,
        title: item.name,
        message: item.description,
      });
    }
  }, [hasAchievement, viewedArticleIds.length, hasItem, addItem, setToast]);

  const introText = pageContent?.introText ?? "";

  return (
    <div className="contentBody">
      <Text>{introText}</Text>
      <Card.Wrapper>
        {articleLinks?.map((article, i) => (
          <Card
            pageName="writing"
            key={`article-${i}`}
            type="article"
            title={article.title ?? ""}
            href={article.url}
            opensInNewPage
            onClick={() => {
              markArticleViewed(article.url ?? article.title ?? `article-${i}`);
              if (!hasAchievement("extra_medium")) {
                addAchievement("extra_medium");
              }
            }}
            footer={
              <div>
                <Tag
                  textColor={textColor}
                  backgroundColor={backgroundColor}
                >
                  {article.length}
                </Tag>
              </div>
            }
          >
            <img
              src={
                article.image ?
                  i === 0 ?
                    urlForOptimized(article.image)
                  : urlFor(article.image).width(500).quality(75).auto("format").url()
                : (article.imageUrl ?? "")
              }
              alt={article.title ?? ""}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
            />
            <Text size="small">{article.description}</Text>
          </Card>
        ))}
      </Card.Wrapper>
      <div ref={ref} />
    </div>
  );
};

export default WritingContent;
