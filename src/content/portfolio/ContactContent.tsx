import { usePageContent } from "~/hooks/useSanityContent";
import ContactForm from "~/components/Form/ContactForm";
import Text from "~/components/Text";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";

const ContactContent = () => {
  const { textColor } = useGetColorsFromTheme("contact");
  const { data: pageContent } = usePageContent("contact");

  const introText = pageContent?.introText ?? "";

  return (
    <div className="contentBody">
      <Text
        color={textColor}
        style={{
          maxWidth: "35ch",
          textAlign: "center",
          margin: "auto",
        }}
      >
        {introText}
      </Text>
      <ContactForm />
    </div>
  );
};

export default ContactContent;
