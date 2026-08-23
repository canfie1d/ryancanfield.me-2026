import classNames from "classnames";
import { MutableRefObject, useRef } from "react";
import { useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";
import { INVENTORY_ITEMS } from "~/data/inventory";
import { LORE_CODE_HINT } from "~/constants/lore";
import { useUiStrings } from "~/hooks/useSanityContent";
import Button from "~/components/Button";
import styles from "./Form.module.scss";

type InputType = MutableRefObject<HTMLInputElement>;

const CodeForm = ({ setLoreButtonActive }: { setLoreButtonActive: (arg: boolean) => void }) => {
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);
  const setToast = useAchievementStore((store) => store.setToast);
  const addItem = useInventoryStore((store) => store.addItem);
  const hasItem = useInventoryStore((store) => store.hasItem);
  const { data: ui } = useUiStrings();
  const clearLabel = ui?.formCodeButtonClear ?? "";
  const ariaCodeDigitTemplate = ui?.ariaCodeDigitTemplate ?? "";

  const inputs: InputType[] = [
    useRef<HTMLInputElement>(null!),
    useRef<HTMLInputElement>(null!),
    useRef<HTMLInputElement>(null!),
    useRef<HTMLInputElement>(null!),
  ];

  const handleOnChange = (index: number) => {
    const digit1 = inputs[0].current.value;
    const digit2 = inputs[1].current.value;
    const digit3 = inputs[2].current.value;
    const digit4 = inputs[3].current.value;

    const formatCode = (digit1: string, digit2: string, digit3: string, digit4: string) => {
      return parseInt(digit1 + digit2 + digit3 + digit4);
    };
    const code = formatCode(digit1, digit2, digit3, digit4);

    if (code.toString() === LORE_CODE_HINT) {
      if (!hasAchievement("reward_determination")) {
        addAchievement("reward_determination");
      }
      const addedScroll = !hasItem("scroll");
      if (addedScroll) addItem("scroll");
      if (addedScroll) {
        const item = INVENTORY_ITEMS.scroll;
        setToast({
          open: true,
          title: "Unlocked",
          message: `You received the ${item.name}.`,
        });
      }
      setLoreButtonActive(true);
    }

    // Auto-focus next field when a digit is entered
    if (inputs[index].current.value.length === 1 && index < 3) {
      inputs[index + 1].current.focus();
    }
  };

  const resetForm = () => {
    inputs[0].current.value = "";
    inputs[1].current.value = "";
    inputs[2].current.value = "";
    inputs[3].current.value = "";
  };

  const renderInputs = () => {
    return inputs.map((input, index) => (
      <input
        key={`code-input-${index}`}
        type="text"
        maxLength={1}
        ref={input}
        aria-label={ariaCodeDigitTemplate.replace("{n}", String(index + 1))}
        onChange={() => handleOnChange(index)}
        onKeyDown={(e) => {
          if ((!e.key.match("^[0-9]*$") && e.key !== "Tab") || e.key === "Backspace") {
            e.preventDefault();
          }
        }}
      />
    ));
  };

  return (
    <>
      <form className={classNames(styles.codeForm, styles.formGame)}>{renderInputs()}</form>
      <Button
        pageName="contact"
        type="reset"
        onClick={resetForm}
      >
        <span>{clearLabel}</span>
      </Button>
    </>
  );
};

export default CodeForm;
