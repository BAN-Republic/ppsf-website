import { ArticleHappiness } from "@/components/articles/article-happiness";
import { ArticleMentoring } from "@/components/articles/article-mentoring";
import { MoreToRead } from "@/components/articles/more-to-read";

export default function Articles() {
  return (
    <main>
      <ArticleHappiness />
      <ArticleMentoring />
      <MoreToRead />
    </main>
  );
}
