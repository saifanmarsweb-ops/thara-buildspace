import Image from "next/image";

const featuredArticle = {
  category: "Interior Design",
  title: "How To Create a Cozy Scandinavian Living Room in 2026",
  excerpt:
    "Explore the timeless principles of Nordic design — warmth, simplicity and purposeful furniture that makes a house feel like home.",
  author: "Ananya Rao",
  authorImg:
    "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa2307d397c349fca994324_Author_5.png",
  date: "Sep 10th, 2026",
  image:
    "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa23985f4068703fc1a827e_Featured%20blog%20image(For%20blog%20page).webp"
};

const sideArticles = [
  {
    category: "Care Guides",
    title: "Caring for Your Premium Furniture: A Complete Guide",
    date: "10 Sep 26",
    readTime: "3 min read",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa238eb5fa207d877b760f6_Blog%20image%2001(For%20blog%20page).webp"
  },
  {
    category: "Trends",
    title: "2026 Furniture Trends You Need To Know This Year",
    date: "10 Sep 26",
    readTime: "5 min read",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa2383d63d38f57df0f54ac_Blog%20image%2002(For%20blog%20page).webp"
  },
  {
    category: "Small Spaces",
    title: "Small Space, Big Style: Furnishing Compact Homes",
    date: "10 Sep 26",
    readTime: "6 min read",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa237fdf1ed215f50a1be06_Blog%20image%2003(For%20blog%20page).webp"
  }
];

export default function StoriesSection() {
  return (
    <section
      className="choroo-stories-section"
      id="stories"
      aria-labelledby="stories-title"
    >
      <div className="container">
        <div className="choroo-section-header">
          <div className="choroo-eyebrow">07 &mdash; From The Journal</div>
          <div className="choroo-header-row">
            <h2 className="choroo-title" id="stories-title">
              Stories &amp; <span className="text-gold">Inspiration</span>
            </h2>
            <a href="#contact" className="choroo-outline-btn">
              <span>View All Articles</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="8 7 17 7 17 16" />
              </svg>
            </a>
          </div>
        </div>

        <div className="choroo-stories-grid">
          <article className="choroo-story-featured">
            <div className="choroo-story-featured-img">
              <Image
                src={featuredArticle.image}
                alt={featuredArticle.title}
                width={1000}
                height={660}
                unoptimized
              />
            </div>
            <div className="choroo-story-featured-body">
              <span className="choroo-story-tag">{featuredArticle.category}</span>
              <h3>{featuredArticle.title}</h3>
              <p>{featuredArticle.excerpt}</p>
              <div className="choroo-story-author">
                <Image
                  src={featuredArticle.authorImg}
                  alt={featuredArticle.author}
                  width={40}
                  height={40}
                  unoptimized
                />
                <span>{featuredArticle.author}</span>
                <span className="meta-dot">&bull;</span>
                <span className="meta-date">{featuredArticle.date}</span>
              </div>
            </div>
          </article>

          <div className="choroo-stories-side">
            {sideArticles.map((article) => (
              <article className="choroo-story-item" key={article.title}>
                <div className="choroo-story-thumb">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={420}
                    height={320}
                    unoptimized
                  />
                </div>
                <div className="choroo-story-meta">
                  <span className="choroo-story-tag subtle">
                    {article.category}
                  </span>
                  <h3>{article.title}</h3>
                  <div className="choroo-story-footer-meta">
                    <span>{article.date}</span>
                    <span className="meta-dot">&bull;</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
