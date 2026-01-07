import { useEffect , useState } from "react";
import ProductCard from "./ProductCard";
import "./ProductCard.css";

function Products() {
    const [ products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

useEffect(() => {
    fetch("https://dummyjson.com/products")
    .then(res => res.json())
    .then(data => {
        setProducts(data.products);
        setLoading(false)
    })
    .catch(err => {
        console.error(err);
        setLoading(false)
    });
},[]);

if(loading) return <h2 className="loading">Loading products...</h2>

return (
   <div className="container">
    <img src= {products.thumbnail} />
    <h1 className="title">product Store</h1>
    <div className="grid">
        {products.map(product => (
            <ProductCard key={product.id} product={product}/>
        ))}
        </div>
    </div>
);
}

export default Products;