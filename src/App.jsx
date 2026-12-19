import { useState } from "react";
import posts from "./data/posts.json";
import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import PostCard from "./components/PostCard.jsx";
import Footer from "./components/Footer.jsx";

// "All" plus every category found in the JSON, without duplicates.
const categories = ["All", ...new Set(posts.map((p) => p.category))];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const text = query.trim().toLowerCase();

  // Search and filter work together: a post must match both.
  const visiblePosts = posts.filter((p) => {
    const matchesCategory = category === "All" || p.category === category;
    const matchesSearch =
      p.title.toLowerCase().includes(text) ||
      p.excerpt.toLowerCase().includes(text) ||
      p.content.toLowerCase().includes(text);
    return matchesCategory && matchesSearch;
  });

  function clearAll() {
    setQuery("");
    setCategory("All");
  }

  return (
    <>
      <Header title="Dev Notes" subtitle="A small blog about web development and AI" total={posts.length} />
      <main className="blog">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />

        <p className="result-count" aria-live="polite">
          Showing {visiblePosts.length} of {posts.length} posts
        </p>

        {visiblePosts.length > 0 ? (
          <section className="card-grid" aria-label="Posts">
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </section>
        ) : (
          <div className="empty">
            <p>No posts match your search.</p>
            <button type="button" className="filter-btn" onClick={clearAll}>Clear search and filter</button>
          </div>
        )}
      </main>
      <Footer name="Pandikunta Ramya" year={2026} />
    </>
  );
}

export default App;
