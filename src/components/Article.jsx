/**
 * Displays a single article/blog post with title, date, and preview.
 * Receives article data as props and renders it in an article element.
 * 
 * Props:
 *   - title (string): The title of the article
 *   - date (string): The publication date of the article
 *   - preview (string): A preview/summary of the article content
 */

export default function Article({ title, date, preview }) {
  return (
    <article className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600 mb-6 hover:shadow-lg transition-shadow">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
      <small className="text-gray-500 text-sm block mb-4">{date}</small>
      <p className="text-gray-700 leading-relaxed">{preview}</p>
    </article>
  );
}
