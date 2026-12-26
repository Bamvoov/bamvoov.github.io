import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { GetStaticProps, GetStaticPaths } from "next";
import { marked } from "marked";
import Header from "../../components/Header";
import { getAllPostSlugs, getPostData, PostData } from "../../lib/posts";

type PostProps = {
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
  postData: PostData & { htmlContent: string };
};

export default function Post({ theme, setTheme, postData }: PostProps) {
  const router = useRouter();
  const basePath = router?.basePath || "";
  const pageTitle = `${postData.title} | Satvik Srivastava`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={postData.description || postData.title} />
        <link rel="icon" href={`${basePath}/azumanga-daioh-osaka-helmet.gif`} />
      </Head>

      <div className="min-h-screen flex flex-col bg-bg-1 text-text-color">
        <Header theme={theme} setTheme={setTheme} />

        <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16">
          <Link
            href="/blog"
            className="font-pixel text-[11px] text-muted uppercase tracking-wider hover:text-accent inline-block mb-8"
          >
            &lt;- back to writings
          </Link>

          <article>
            <header className="pb-6 mb-8 border-b-2 border-border-strong">
              <h1 className="font-pixel text-xl sm:text-2xl md:text-3xl text-text-color leading-snug">
                {postData.title}
              </h1>
              {postData.date && (
                <div className="mt-3 font-pixel text-[11px] text-muted uppercase">
                  {postData.date}
                </div>
              )}
            </header>

            {postData.htmlContent.trim().length > 0 && (
              <div
                className="prose prose-invert max-w-none font-mono text-sm sm:text-base text-text-color leading-relaxed
                  prose-headings:font-pixel prose-headings:text-text-color prose-headings:tracking-normal
                  prose-p:text-text-color
                  prose-li:text-text-color prose-li:marker:text-accent
                  prose-blockquote:text-text-color prose-blockquote:border-l-4 prose-blockquote:border-accent prose-blockquote:bg-bg-2 prose-blockquote:py-1 prose-blockquote:px-4
                  prose-a:text-accent prose-a:underline prose-a:decoration-2 prose-a:underline-offset-4 hover:prose-a:bg-accent hover:prose-a:text-accent-fg
                  prose-strong:text-text-color prose-strong:font-semibold
                  prose-code:text-accent prose-code:bg-bg-2 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-xs prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
                  prose-pre:bg-bg-2 prose-pre:text-text-color prose-pre:border-2 prose-pre:border-border-strong prose-pre:rounded-none
                  prose-img:border-2 prose-img:border-border-strong prose-img:bg-bg-2 prose-img:p-1.5 prose-img:my-6 prose-img:max-w-full
                  prose-table:border-2 prose-table:border-border-strong
                  prose-th:bg-bg-2 prose-th:font-pixel prose-th:text-xs prose-th:p-2 prose-th:border prose-th:border-border-strong
                  prose-td:p-2 prose-td:border prose-td:border-bg-3 prose-td:text-xs
                  prose-hr:border-border-strong"
                dangerouslySetInnerHTML={{ __html: postData.htmlContent }}
              />
            )}

            {postData.images && postData.images.length > 0 && (
              <section
                aria-label="Post images"
                className="mt-10 pt-8 border-t-2 border-border-strong"
              >
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="font-pixel text-xs uppercase tracking-wider text-accent whitespace-nowrap">
                    Images
                  </h2>
                  <span className="h-0.5 flex-1 bg-border-strong" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {postData.images.map((img, idx) => {
                    const resolvedSrc =
                      img.src.startsWith("http://") || img.src.startsWith("https://")
                        ? img.src
                        : `${basePath}${img.src}`;

                    return (
                      <figure
                        key={`${img.src}-${idx}`}
                        className="gb-panel-alt p-2 flex flex-col"
                      >
                        <img
                          src={resolvedSrc}
                          alt={img.caption || `${postData.title} image ${idx + 1}`}
                          className="w-full h-auto object-contain bg-bg-1 border border-border-strong"
                        />
                        {img.caption && (
                          <figcaption className="px-2 pt-2 font-mono text-xs text-muted">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              </section>
            )}
          </article>
        </main>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = getAllPostSlugs();
  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const postData = await getPostData(params?.slug as string);
  const htmlContent = await marked(postData.content);
  return {
    props: {
      postData: {
        ...postData,
        htmlContent,
      },
    },
  };
};
