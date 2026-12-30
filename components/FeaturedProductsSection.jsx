import Image from "next/image";

const products = [
  {
    name: "Cozy Curve Sofa",
    price: "₹ 48,500",
    rating: "4.9",
    reviews: "128",
    badge: "Best Seller",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa24c86eaf0b376c1c2e6db_Product%20image%201.webp"
  },
  {
    name: "Arcus Two-Seater",
    price: "₹ 64,900",
    rating: "4.9",
    reviews: "210",
    badge: null,
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa24c19c2220127b89badf2_Product%20image%202.webp"
  },
  {
    name: "Linen Loveseat",
    price: "₹ 39,900",
    rating: "4.7",
    reviews: "74",
    badge: "Sale",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa24b74edc1641713156723_pdMain%20image.webp"
  },
  {
    name: "Nordic Lounge Chair",
    price: "₹ 24,500",
    rating: "4.8",
    reviews: "96",
    badge: "New",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa2448e9bbbfbc567f9e817_pd-thumb%20image%2001.webp"
  },
  {
    name: "Soft Oak Remix",
    price: "₹ 28,900",
    rating: "4.7",
    reviews: "64",
    badge: "Sale",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa24ab40ef760da4a907fbc_Product%20image%205.webp"
  },
  {
    name: "Highback Glide",
    price: "₹ 21,500",
    rating: "4.8",
    reviews: "73",
    badge: "New",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa24a4b4f359aa3265a50dc_Product%20image%206.webp"
  }
];

export default function FeaturedProductsSection() {
  return (
    <section
      className="choroo-products-section"
      id="products"
      aria-labelledby="products-title"
    >
      <div className="container">
        <div className="choroo-section-header">
          <div className="choroo-eyebrow">03 &mdash; Featured Products</div>
          <div className="choroo-header-row">
            <h2 className="choroo-title" id="products-title">
              Pieces Made To <span className="text-gold">Live With</span>
            </h2>
            <a href="#contact" className="choroo-outline-btn">
              <span>View All Products</span>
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

        <div className="choroo-products-grid">
          {products.map((product) => (
            <article className="choroo-product-card" key={product.name}>
              <div className="choroo-product-media">
                {product.badge && (
                  <span
                    className={`choroo-product-badge${
                      product.badge === "Sale"
                        ? " is-sale"
                        : product.badge === "New"
                        ? " is-new"
                        : ""
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
                <Image
                  src={product.image}
                  alt={product.name}
                  width={700}
                  height={700}
                  unoptimized
                />
              </div>

              <div className="choroo-product-info">
                <div className="choroo-product-rating">
                  <span className="star" aria-hidden="true">
                    &#9733;
                  </span>
                  <strong>{product.rating}</strong>
                  <span className="reviews">({product.reviews})</span>
                </div>
                <div className="choroo-product-details-row">
                  <h3 className="choroo-product-name">{product.name}</h3>
                  <p className="choroo-product-price">{product.price}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
