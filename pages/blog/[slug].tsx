import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { GetStaticProps, GetStaticPaths } from "next";
import { Marked } from "marked";
import Header from "../../components/Header";
import {
  getAllPostSlugs,
  getPostData,
  normalizeImagePath,
  PostData,
} from "../../lib/posts";

type PostProps = {
  postData: PostData & { htmlContent: string };
};

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getBuildBasePath(): string {
  const isGithubActions = process.env.GITHUB_ACTIONS || false;
  if (
    isGithubActions &&
    process.env.GITHUB_REPOSITORY &&
    !process.env.GITHUB_REPOSITORY.endsWith(".github.io")
  ) {
    return `/${process.env.GITHUB_REPOSITORY.split("/")[1]}`;
  }
  return "";
}

export default function Post({ postData }: PostProps) {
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
        <Header />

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
                  prose-img:border-2 prose-img:border-border-strong prose-img:bg-bg-2 prose-img:p-1.5 prose-img:my-0 prose-img:max-w-full
                  prose-table:border-2 prose-table:border-border-strong
                  prose-th:bg-bg-2 prose-th:font-pixel prose-th:text-xs prose-th:p-2 prose-th:border prose-th:border-border-strong
                  prose-td:p-2 prose-td:border prose-td:border-bg-3 prose-td:text-xs
                  prose-hr:border-border-strong"
                dangerouslySetInnerHTML={{ __html: postData.htmlContent }}
              />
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
  const slug = params?.slug as string;
  const postData = await getPostData(slug);
  const buildBasePath = getBuildBasePath();

  const parser = new Marked({
    renderer: {
      image({ href, title, text }) {
        const normalized = normalizeImagePath(slug, href || "");
        const resolved =
          normalized.startsWith("http://") || normalized.startsWith("https://")
            ? normalized
            : `${buildBasePath}${normalized}`;
        const altText = (text || "").trim();
        const captionText = (title || altText).trim();
        const imgTag = `<img src="${escapeHtmlAttr(resolved)}" alt="${escapeHtmlAttr(altText)}" class="border-2 border-border-strong bg-bg-2 p-1.5 max-w-full h-auto" />`;

        if (captionText) {
          return `<span class="block my-6 max-w-full">${imgTag}<span class="block mt-2 font-mono text-xs text-muted">${escapeHtmlAttr(captionText)}</span></span>`;
        }
        return `<span class="block my-6">${imgTag}</span>`;
      },
    },
  });

  const htmlContent = await parser.parse(postData.content);
  return {
    props: {
      postData: {
        ...postData,
        htmlContent,
      },
    },
  };
};
