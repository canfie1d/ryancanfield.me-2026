import PageWrapper from "~/components/PageWrapper";
import PagePreview from "~/components/Preview/PagePreview";

const Home = () => {
  return (
    <>
      <PageWrapper
        pageName="about"
        isHome
      >
        <PagePreview pageName="about" />
      </PageWrapper>
      <PageWrapper
        pageName="work"
        isHome
      >
        <PagePreview pageName="work" />
      </PageWrapper>
      <PageWrapper
        pageName="writing"
        isHome
      >
        <PagePreview pageName="writing" />
      </PageWrapper>
      <PageWrapper
        pageName="contact"
        isHome
      >
        <PagePreview pageName="contact" />
      </PageWrapper>
    </>
  );
};

export default Home;
