import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import axios from "axios";
import Card from "../components/Card";
import FilterCategory from "../components/FilterCategory";

const Product = () => {
    const { slug } = useParams(); // may be undefined for /products
    const navigate = useNavigate();

    const [categoryId, setCategoryId] = useState(null); // for slug category
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [loading, setLoading] = useState(true);

    // ✅ 1️⃣ Get categoryId from slug if exists
    useEffect(() => {
        const fetchCategoryId = async () => {
            try {
                if (!slug) {
                    setCategoryId(null); // no slug → show all products
                    return;
                }
                const res = await axios.get(`/api/categories/slug/${slug}`);
                setCategoryId(res.data.category?._id);
            } catch (err) {
                console.error("Category slug error:", err);
            }
        };
        fetchCategoryId();
    }, [slug]);

    // ✅ 2️⃣ Fetch all or filtered products
    const fetchProducts = async (id = null) => {
        try {
            setLoading(true);
            let res;
            if (id) {
                // filter by category ID
                res = await axios.get(`/api/products/category/${id}`);
            } else {
                // show all products if no filter
                res = await axios.get(`/api/products`);
            }
            setProducts(res.data.products || []);
        } catch (err) {
            console.error("Products fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    // ✅ 3️⃣ Fetch when slug or categoryId changes
    useEffect(() => {
        if (slug && categoryId) {
            fetchProducts(categoryId); // filtered
        } else if (!slug) {
            fetchProducts(); // all
        }
    }, [slug, categoryId]);

    // ✅ 4️⃣ Handle Filter Apply
    const handleFilterChange = (selectedCategoryId) => {
        setSelectedCategory(selectedCategoryId);
        fetchProducts(selectedCategoryId);
    };

    // ✅ 5️⃣ Handle Clear Filter → show all + change URL
    const handleClearFilter = () => {
        setSelectedCategory("");
        navigate("/product"); // back to all products page
        fetchProducts(); // show all products
    };

    if (loading) return <p>Loading products...</p>;

    return (
        <section className="productCard--section">
            <Row>
                {/* ===== LEFT FILTER ===== */}
                <Col md="3">
                    <div className="productLeft">
                        <div className="section-title">
                            <p>Filter by Category</p>
                        </div>
                        <div className="filterBox">
                            <FilterCategory
                                selected={selectedCategory || categoryId}
                                onFilterChange={handleFilterChange}
                                onClearFilter={handleClearFilter}
                            />
                        </div>
                    </div>
                </Col>

                {/* ===== RIGHT PRODUCT GRID ===== */}
                <Col md="9">


                    {products.length > 0 ? (
                        <Row>
                            {products.map((product) => (
                                <Col lg={3} md={3} sm={4} xs={12}>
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
                                </Col>
                            ))}
                        </Row>
                    ) : (
                        <p>No products found.</p>
                    )}
                </Col>
            </Row>
        </section>
    );
};

export default Product;
