import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { GetStaticProps } from "next";
import Header from "../../components/Header";
import { PixelCursor } from "../../components/PixelSprites";
import { getSortedPostsData, PostSummary } from "../../lib/posts";

type BlogProps = {
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
  allPostsData: PostSummary[];
};

export default function Blog({ theme, setTheme, allPostsData }: BlogProps) {
  const router = useRouter();
  const basePath = router?.basePath || "";

  return (
    <>
      <Head>
        <title>Blog | Satvik Srivastava</title>
        <meta name="description" content="My thoughts and writeups" />
        <link rel="icon" href={`${basePath}/azumanga-daioh-osaka-helmet.gif`} />
      </Head>

      <div className="min-h-screen flex flex-col bg-bg-1 text-text-color">
        <Header theme={theme} setTheme={setTheme} />

        <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16">
          <div className="mb-10">
            <Link
              href="/"
              className="font-pixel text-[11px] text-muted uppercase tracking-wider hover:text-accent inline-block mb-6"
            >
              &lt;- back home
            </Link>
            <h1 className="font-display text-2xl sm:text-3xl text-text-color">
              Writings
            </h1>
            <p className="mt-3 font-mono text-xs sm:text-sm text-muted">
              security rabbit holes, random notes, and things i broke.
            </p>
          </div>

          <div className="space-y-4">
            {allPostsData.map(({ slug, date, title, description, imageCount }) => (
              <Link
                href={`/blog/${slug}`}
                key={slug}
                className="group gb-panel block p-5 hover:bg-bg-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
                  <div className="flex items-center gap-2">
                    <PixelCursor className="w-2 h-2.5 text-accent hidden group-hover:inline-block shrink-0" />
                    <h2 className="font-pixel text-sm sm:text-base text-text-color group-hover:text-accent">
                      {title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {imageCount && imageCount > 0 ? (
                      <span className="font-pixel text-[10px] text-accent uppercase">
                        [{imageCount} img{imageCount > 1 ? "s" : ""}]
                      </span>
                    ) : null}
                    {date && (
                      <time className="font-pixel text-[10px] text-muted uppercase">
                        {date}
                      </time>
                    )}
                  </div>
                </div>
                {description && (
                  <p className="mt-2.5 font-mono text-xs sm:text-sm text-muted leading-relaxed">
                    {description}
                  </p>
                )}
              </Link>
            ))}

            {allPostsData.length === 0 && (
              <div className="gb-panel p-6 font-mono text-sm text-muted">
                nothing posted yet.
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
};
