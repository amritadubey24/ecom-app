import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Row } from "react-bootstrap";
import axios from "axios";
import Card from "../components/Card";
import { Swiper, SwiperSlide } from "swiper/react";

const RelatedProduct = () => {
    const { categorySlug } = useParams();

    const [categoryId, setCategoryId] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // 🔹 get categoryId from categorySlug
    useEffect(() => {
        const fetchCategoryId = async () => {
            try {
                const res = await axios.get(`/api/categories/slug/${categorySlug}`);
                console.log(res)
                setCategoryId(res.data.category?._id);
            } catch (err) {
                console.error("Category slug error:", err);
            }
        };

        fetchCategoryId();
    }, [categorySlug]);

    // 🔹 get products of same category
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get(`/api/products/category/${categoryId}`);
                setProducts(res.data.products || []);
            } catch (err) {
                console.error("Products fetch error:", err);
            } finally {
                setLoading(false);
            }
        };

        if (categoryId) fetchProducts();
    }, [categoryId]);

    if (loading) return <p>Loading related products...</p>;

    return (
        <section className="productCard--section">
            {products.length > 0 ? (
                <Row>
                    <Swiper spaceBetween={10} slidesPerView={5}>
                        {products.map(product => (
                            <SwiperSlide key={product._id}>
                                <Card
                                    type="product"
                                    key={product._id}
                                    image={`/uploads/products/${product.image}`}
                                    name={product.name}
                                    category={product.category?.name}
                                    link={`/products/${product.category?.slug}/${product.slug}/${product.brand}/${product._id}`}
                                    offerPrice={product.offerPrice}
                                    price={product.price}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </Row>
            ) : (
                <p>No related products found.</p>
            )}
        </section>
    );
};

export default RelatedProduct;
