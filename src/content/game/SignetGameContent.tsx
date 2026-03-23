import GameContentBody from "~/components/GameContentBody/GameContentBody";
import ContactGameForm from "~/components/Form/SignetGameForm";
import Text from "~/components/Text";
import { usePageContent } from "~/hooks/useSanityContent";

const SignetGameContent = () => {
  const { data: pageContent } = usePageContent("contactGame");
  const introText = pageContent?.introText ?? "";

  return (
    <GameContentBody>
      <Text style={{ maxWidth: "45ch", textAlign: "center", margin: "auto" }}>{introText}</Text>
      <ContactGameForm />
    </GameContentBody>
  );
};

export default SignetGameContent;
