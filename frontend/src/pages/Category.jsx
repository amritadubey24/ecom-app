import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Card from "../components/Card";
import axios from "axios";
import { Link } from "react-router-dom";

const Category = ({ title }) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    // const [error, setError] = useState("");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get("/api/categories/all");
                setCategories(res.data.categories || []);
            } catch (err) {
                console.error("Category API error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const toggleCategory = async (id) => {
        try {
            const res = await axios.patch(`/api/categories/toggle/${id}`);

            const { isActive } = res.data;

            setCategories(prev =>
                prev.map(cat =>
                    cat._id === id ? { ...cat, isActive } : cat
                )
            );
        } catch (err) {
            console.error("Toggle error:", err);
        }
    };

    console.log(toggleCategory());


    if (loading) return <p>Loading categories...</p>;
    // if (error) return <p>{error}</p>;

    return (
        <section className="productCard--section">
            <Row>
                <Col>
                    <div className="section-title">
                        <h2>{title}</h2>
                    </div>
                </Col>
            </Row>

            <Row>
                <Row>

                    {categories
                        .filter(cat => cat.isActive)
                        .map(cat => (
                            <>
                                <Col lg={2} md={3} sm={4} xs={12}>
                                    <Card
                                        key={cat._id}
                                        type="category"
                                        image={`/uploads/categories/${cat.image}`}
                                        name={cat.name}
                                        link={`/products/category/${cat.slug}`}
                                    />
                                </Col>

                            </>
                        ))}

                </Row>

            </Row>
        </section>
    );
};

export default Category;
