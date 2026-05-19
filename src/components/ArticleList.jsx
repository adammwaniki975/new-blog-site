/**
 * ArticleList.jsx
 * 
 * Displays a list of Article components in the main content area.
 * Receives an array of article objects and renders each as an Article component.
 * Each Article is assigned a unique key attribute for React's list rendering.
 * 
 * Props:
 *   - articles (array): Array of article objects, each containing id, title, date, and preview
 */

import Article from "./Article";

export default function ArticleList({ articles }) {
  return (
    <main className="flex-1">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Latest Articles</h2>
      {articles.map((article) => (
        <Article
          key={article.id}
          title={article.title}
          date={article.date}
          preview={article.preview}
        />
      ))}
    </main>
  );
}