import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Clock, Calendar, BookOpen, User, Sparkles } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import BlogModal from "../components/BlogModal";
import QuickInquiryFloating from "../components/QuickInquiryFloating";
import { blogPosts } from "../data";

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categories = [
    { id: "all", label: `All Guides (${blogPosts.length})` },
    { id: "Ladakh Guide", label: "🏔️ Ladakh Guides" },
    { id: "Kashmir Secrets", label: "🌸 Kashmir Secrets" },
    { id: "Adventure Biking", label: "🏍️ Biker Tips" },
    { id: "Food & Culture", label: "🍽️ Food & Culture" },
    { id: "Travel Health", label: "⚕️ Travel Health & AMS" },
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
                          (post.author && post.author.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = categoryFilter === "all" || post.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts[0];

  return (
    <>
      <div className="page-hero" style={{ backgroundImage: "url(/images/ladakh_pangong_hero.png)" }}>
        <div className="page-hero-content">
          <span className="eyebrow">Himalayan Travel Journal</span>
          <h1>Travel Guides & Blogs</h1>
          <p>Expert insights on acclimatization, Khardung La bike trips, Dal Lake houseboats, and secret Kashmir spots.</p>
        </div>
      </div>

      {/* Featured Main Article Banner */}
      {featuredPost && (
        <section className="featured-blog-section">
          <div className="container">
            <div
              className="featured-blog-card"
              onClick={() => setSelectedPost(featuredPost)}
              tabIndex={0}
              role="button"
              onKeyDown={e => e.key === "Enter" && setSelectedPost(featuredPost)}
            >
              <div className="featured-blog-img">
                <img src={featuredPost.image} alt={featuredPost.title} />
                <div className="featured-blog-overlay" />
                <span className="featured-tag"><Sparkles size={13} /> FEATURED GUIDE</span>
              </div>
              <div className="featured-blog-content">
                <div className="blog-meta">
                  <span><Calendar size={12} /> {featuredPost.date}</span>
                  <span><Clock size={12} /> {featuredPost.readTime}</span>
                </div>
                <h2>{featuredPost.title}</h2>
                <p>{featuredPost.excerpt}</p>
                <div className="featured-author-row">
                  <div className="featured-avatar">
                    <User size={16} />
                  </div>
                  <div>
                    <strong>{featuredPost.author}</strong>
                    <small>{featuredPost.authorRole || "Himalayan Specialist"}</small>
                  </div>
                  <span className="btn btn-yellow read-featured-btn">
                    Read Complete Guide <ArrowRight size={15} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section style={{ padding: "60px 0 100px", background: "var(--off-white)" }}>
        <div className="container">
          <div className="section-header-wrap">
            <SectionHeading
              eyebrow="Explore Knowledge"
              title="All Himalayan <span>Travel Guides</span>"
              text="Click any article card to read the full guide, route advice, and key takeaways."
            />

            {/* Filter & Search Bar */}
            <div className="filter-bar w-full">
              <div className="search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search Stargazing, Khardung La, Tulips, Wazwan, AMS..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <div className="filter-group">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`filter-btn ${categoryFilter === cat.id ? "active" : ""}`}
                    onClick={() => setCategoryFilter(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="blog-grid">
            {filteredPosts.map(post => (
              <article
                className="blog-card interactive-blog-card"
                key={post.id || post.title}
                onClick={() => setSelectedPost(post)}
                tabIndex={0}
                role="button"
                onKeyDown={e => e.key === "Enter" && setSelectedPost(post)}
              >
                <div className="blog-img">
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <span className="blog-category">{post.category}</span>
                  {post.region && (
                    <span className={`blog-region-pill ${post.region.toLowerCase()}`}>
                      {post.region}
                    </span>
                  )}
                </div>
                <div className="blog-body">
                  <div className="blog-meta">
                    <span><Calendar size={11} /> {post.date}</span>
                    <span><Clock size={11} /> {post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-author">
                    <div className="blog-avatar">{post.author.split(" ").map(n => n[0]).join("")}</div>
                    <span className="blog-author-name">{post.author}</span>
                    <span className="read-more">Read Article <ArrowRight size={12} /></span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="no-results-box">
              <h3>No travel guides match your query "{search}"</h3>
              <p>Try searching for a different keyword or reset filters.</p>
              <button className="btn btn-yellow" onClick={() => { setSearch(""); setCategoryFilter("all"); }}>
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Blog Article Reader Modal */}
      {selectedPost && (
        <BlogModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}

      <QuickInquiryFloating />
    </>
  );
}
