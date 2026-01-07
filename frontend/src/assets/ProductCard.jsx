import "./ProductCard.css";

const ProductCard = ({ product }) => {
    return (
        <div className="card">
            <h3>{product.title}</h3>
            <img src={product.thumbnail} alt={product.title} className="product-image" />
            <p className="category">{product.category}</p>
            <p className="desc">
                {product.description.substring(0, 80)}...
            </p>
            <p className="price">$ {product.price}</p>
        </div>
    );
};

export default ProductCard;