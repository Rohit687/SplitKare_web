import { useMemo, useState } from 'react';

export default function BlogExplorer({ posts }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts],
  );

  const filtered = posts.filter((post) => {
    const haystack = `${post.title} ${post.description} ${post.category} ${post.tags.join(' ')}`.toLowerCase();
    const matchesQuery = haystack.includes(query.trim().toLowerCase());
    const matchesCategory = category === 'All' || post.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div>
      <input
        className="search-bar"
        type="search"
        placeholder="Search guides on rent, trips, UPI, couples, and more"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="filters">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter-btn${category === item ? ' active' : ''}`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="empty-state card">No guides match that search. Try rent, trip, or settle up.</div>
      ) : (
        <div className="blog-grid">
          {filtered.map((post) => (
            <a className="blog-card" href={`/blog/${post.slug}`} key={post.slug}>
              <span className="chip">{post.category}</span>
              <h3>{post.title}</h3>
              <p className="muted">{post.description}</p>
              <div className="meta">
                {post.date} · {post.readTime}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
