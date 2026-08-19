import React from "react";
import { X, Calendar, Clock, User, ArrowRight, Share2, Sparkles, CheckCircle2, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";

export default function BlogModal({ post, onClose }) {
  if (!post) return null;

  function handleShare() {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Article link copied to clipboard!");
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card blog-article-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close article reader">
          <X size={20} />
        </button>

        <div className="modal-hero">
          <img src={post.image} alt={post.title} />
          <div className="modal-hero-overlay" />
          <div className="modal-hero-content">
            <div className="modal-tags">
              <span className="modal-badge">{post.category}</span>
              {post.region && <span className="modal-badge-sub">{post.region}</span>}
            </div>
            <h2>{post.title}</h2>
            <div className="article-author-chip">
              <User size={14} /> <span>{post.author} ({post.authorRole || "Travel Expert"})</span>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="article-meta-bar">
            <div className="article-meta-left">
              <span><Calendar size={14} /> {post.date}</span>
              <span><Clock size={14} /> {post.readTime}</span>
            </div>
            <button className="article-share-btn" onClick={handleShare}>
              <Share2 size={15} /> Share Guide
            </button>
          </div>

          {post.summary && (
            <div className="article-summary-box">
              <Sparkles size={20} color="#F5C518" />
              <div>
                <strong>Executive Travel Summary</strong>
                <p>{post.summary}</p>
              </div>
            </div>
          )}

          <div className="article-body-content">
            {post.content ? (
              post.content.trim().split("\n\n").map((paragraph, index) => {
                if (paragraph.startsWith("### ")) {
                  return <h3 key={index}>{paragraph.replace("### ", "")}</h3>;
                }
                if (paragraph.startsWith("- ")) {
                  const items = paragraph.split("\n- ").map(i => i.replace("- ", ""));
                  return (
                    <ul key={index} className="article-bullet-list">
                      {items.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  );
                }
                if (paragraph.startsWith("1. ")) {
                  const items = paragraph.split("\n").map(i => i.replace(/^\d+\.\s*/, ""));
                  return (
                    <ol key={index} className="article-num-list">
                      {items.map((item, i) => <li key={i}>{item}</li>)}
                    </ol>
                  );
                }
                return <p key={index}>{paragraph}</p>;
              })
            ) : (
              <p>{post.excerpt}</p>
            )}
          </div>

          {post.keyTakeaways && (
            <div className="article-takeaways-box">
              <h3><Bookmark size={18} color="#F5C518" /> Key Travel Takeaways</h3>
              <div className="takeaways-grid">
                {post.keyTakeaways.map((point, i) => (
                  <div className="takeaway-item" key={i}>
                    <CheckCircle2 size={16} color="#16a34a" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="article-cta-box">
            <div>
              <h4>Want to experience this trip in person?</h4>
              <p>Let our Srinagar & Leh team customize an itinerary including this destination.</p>
            </div>
            <Link
              to={`/contact?dest=${encodeURIComponent(post.title)}`}
              className="btn btn-yellow"
              onClick={onClose}
            >
              Plan Trip Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
