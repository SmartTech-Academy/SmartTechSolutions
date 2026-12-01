import HomePage from "./homepage/landing";
import BackToTop from "./backToTop";
import { getRecentPosts } from "@/helper/wpgraphql";

export default function Home({ newsPosts, blogPosts }) {
  return (
    <>
      <main className="">
        <HomePage newsPosts={newsPosts} blogPosts={blogPosts} />
        <BackToTop />
      </main>
    </>
  );
}

// Server-rendered so the "Latest News" and "Blog Posts" sections have real
// content in the initial HTML (crawlers/AI search tools don't run the
// client-side fetch useRecentPosts otherwise falls back to). Revalidated
// hourly so new blog posts show up without a full redeploy.
export async function getStaticProps() {
  const [newsPosts, blogPosts] = await Promise.all([
    getRecentPosts(3, { categoryName: "NEWS" }).catch(() => []),
    getRecentPosts(4, { excludeCategoryName: "NEWS" }).catch(() => []),
  ]);

  return {
    props: { newsPosts, blogPosts },
    revalidate: 3600,
  };
}
