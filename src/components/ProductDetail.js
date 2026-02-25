import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost/headless_products/wp-json/wp/v2/posts/${id}?_embed`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const image =
    product._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

 return (
  <div className="product-detail">
    {image && <img src={image} alt={product.title.rendered} loading="lazy"/>}

    <div className="detail-content">
      <h1 dangerouslySetInnerHTML={{ __html: product.title.rendered }} />

      <p className="detail-price">
        ₹{product.acf?.price}
      </p>

      <div
        className="detail-description"
        dangerouslySetInnerHTML={{
          __html: product.content.rendered,
        }}
      />
    </div>
  </div>
);
}

export default ProductDetail;