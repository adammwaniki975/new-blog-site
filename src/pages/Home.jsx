/**
 * Home.jsx
 * 
 * Main page component that serves as the blog's home page.
 * Imports blog data and passes it down as props to Header, About, and ArticleList components.
 * Demonstrates component composition and props-based data flow.
 */

import Header from "@/components/Header";
import About from "@/components/About";
import ArticleList from "@/components/ArticleList";
import { blogData, articles } from "@/blog";

export default function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f9fafb"
    }}>
      {/* Header component receives blog name as prop */}
      <Header name={blogData.name} />

      {/* Main content area with sidebar and article list */}
      <div className="container" style={{
        paddingTop: "3rem",
        paddingBottom: "3rem"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem"
        }}>
          {/* About component receives image and about text as props */}
          <aside style={{
            gridColumn: "span 1"
          }}>
            <About image={blogData.image} about={blogData.about} />
          </aside>

          {/* ArticleList component receives articles array as prop */}
          <div style={{
            gridColumn: "span 2"
          }}>
            <ArticleList articles={articles} />
          </div>
        </div>
      </div>
    </div>
  );
}