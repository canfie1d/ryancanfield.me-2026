import { Children, ReactNode, useState } from "react";
import Button from "~/components/Button";
import styles from "./Tabs.module.scss";
import { PageNames } from "~/data/themeConfig";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";

const Tabs = ({
  options,
  pageName,
  children,
  onTabChange,
}: {
  options: { id: string; label: string }[];
  pageName: PageNames;
  children: ReactNode;
  onTabChange?: (tabId: string) => void;
}) => {
  const [activeTab, setActiveTab] = useState(options[0].id);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };
  const { textColor, backgroundColor } = useGetColorsFromTheme(pageName);
  if (!Array.isArray(children)) {
    throw new Error("Tabs component requires at least two children");
  }

  return (
    <div className={styles.tabs}>
      <div
        className={styles.tabsHeader}
        role="tablist"
      >
        {options.map((option) => (
          <Button
            key={option.id}
            variant={activeTab === option.id ? "secondary" : undefined}
            onClick={() => handleTabChange(option.id)}
            role="tab"
            ariaSelected={activeTab === option.id}
            style={
              activeTab === option.id ?
                {
                  cursor: "default",
                  color: backgroundColor,
                  backgroundColor: textColor,
                }
              : { backgroundColor: backgroundColor, color: textColor }
            }
          >
            {option.label}
          </Button>
        ))}
      </div>
      {Children.map(children, (child, i) => {
        return (
          child?.props.id === activeTab && (
            <div
              key={i}
              className={styles.tabsContent}
            >
              {children[i]}
            </div>
          )
        );
      })}
    </div>
  );
};

export default Tabs;
