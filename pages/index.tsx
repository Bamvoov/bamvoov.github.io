import type { GetStaticProps, NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";

import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import { SAMPLE_PROJECTS } from "../data/projects";
import { getSortedPostsData, PostSummary } from "../lib/posts";

type HomeProps = {
  theme?: "light" | "dark";
  setTheme?: (t: "light" | "dark") => void;
  latestPost?: PostSummary | null;
};

const Home: NextPage<HomeProps> = ({ theme, setTheme, latestPost }) => {
  const router = useRouter();
  const basePath = router?.basePath || "";

  return (
    <>
      <Head>
        <title>Satvik Srivastava</title>
        <meta name="description" content="Satvik Srivastava - CS student, builder, security tinkerer" />
        <link rel="icon" href={`${basePath}/azumanga-daioh-osaka-helmet.gif`} />
      </Head>

      <div className="min-h-screen flex flex-col bg-bg-1 text-text-color">
        <Header theme={theme} setTheme={setTheme} />

        <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16">
          <Hero latestPost={latestPost} />
          <About />
          <Projects projects={SAMPLE_PROJECTS} />
          <Contact />
        </main>

        <footer className="border-t-2 border-border-strong bg-bg-2">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-pixel text-[10px] text-muted uppercase">
            <span>satvik srivastava</span>
            <span>toes reached // end of tape</span>
          </div>
        </footer>
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const posts = getSortedPostsData();
  return {
    props: {
      latestPost: posts[0] || null,
    },
  };
};

export default Home;
