import classNames from "classnames";
import { useState } from "react";
import { useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";
import { useUserStore } from "~/stores/user";
import { INVENTORY_ITEMS } from "~/data/inventory";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";
import { useUiStrings } from "~/hooks/useSanityContent";
import Button from "~/components/Button";
import Text from "~/components/Text";
import styles from "./Form.module.scss";

type FormData = {
  signatory: string;
  missive: string;
};

const DEFAULT_FORM_DATA: FormData = {
  signatory: "",
  missive: "",
};

const SignetGameForm = () => {
  const { data: ui } = useUiStrings();
  const { backgroundColor, textColor } = useGetColorsFromTheme("contact");
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);
  const setToast = useAchievementStore((store) => store.setToast);
  const addItem = useInventoryStore((store) => store.addItem);
  const hasItem = useInventoryStore((store) => store.hasItem);
  const username = useUserStore((store) => store.username);
  const setSignetMessage = useUserStore((store) => store.setSignetMessage);

  const [formData, setFormData] = useState<FormData>(() => ({
    ...DEFAULT_FORM_DATA,
    signatory: username.replace(/-/g, " "),
  }));
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as keyof FormData;
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const storedMessage = `${formData.signatory ? `[${formData.signatory}]\n\n` : ""}${formData.missive}`;
    setSignetMessage(storedMessage.trim());
    setSubmitted(true);
    if (!hasAchievement("first_contact")) addAchievement("first_contact");
    if (hasAchievement("eryndor_visited") && !hasItem("signet")) {
      addItem("signet");
      const item = INVENTORY_ITEMS.signet;
      setToast({
        open: true,
        title: item.name,
        message: item.description,
      });
    }
    setIsSubmitting(false);
  };

  if (submitted) {
    return (
      <Text className={classNames(styles.p, styles.submitMessage)}>
        {ui?.formGameSuccessMessage ?? ""}
      </Text>
    );
  }
  return (
    <form
      className={classNames(styles.form, styles.formGame)}
      name="contact-game"
      onSubmit={handleSubmit}
    >
      <label
        className={styles.label}
        htmlFor="signatory"
      >
        {String(ui?.formGameLabelSignatory ?? "Name")}
      </label>
      <input
        className={styles.input}
        id="signatory"
        placeholder={String(ui?.formGamePlaceholderSignatory ?? "Your name")}
        type="text"
        name="signatory"
        onChange={handleChange}
        value={formData.signatory}
      />
      <label
        className={styles.label}
        htmlFor="missive"
      >
        {String(ui?.formGameLabelMissive ?? "Message")}
      </label>
      <textarea
        id="missive"
        placeholder={String(ui?.formGamePlaceholderMissive ?? "Your message")}
        className={styles.textarea}
        name="missive"
        onChange={handleChange}
        value={formData.missive}
      />
      <Button
        pageName="contact"
        type="submit"
        disabled={isSubmitting}
        style={{ backgroundColor, color: textColor }}
      >
        <span>{isSubmitting ? "Sending…" : (ui?.formGameButtonSubmit ?? "Send")}</span>
      </Button>
    </form>
  );
};

export default SignetGameForm;
