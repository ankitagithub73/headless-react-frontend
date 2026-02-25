import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const image =
    product._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  return (
  <div className="product-card">
    {image && (
      <img src={image} alt={product.title.rendered} loading="lazy"/>
    )}

    <h2 dangerouslySetInnerHTML={{ __html: product.title.rendered }} />

    <p className="price">₹{product.acf?.price}</p>

    <Link to={`/product/${product.id}`}>View Details</Link>
  </div>
);
}

export default ProductCard;
