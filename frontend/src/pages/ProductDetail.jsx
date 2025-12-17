import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Thumbs } from "swiper/modules";
import axios from "axios";


import RelatedProduct from "../components/RelatedProduct";

const ProductDetail = () => {
    const { categorySlug, productSlug, brandName, id } = useParams();
    console.log(categorySlug, productSlug, brandName)

    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);


    // ✅ Fetch product details by ID

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`/api/products/${id}`);
                setProduct(res.data.product);
            } catch (err) {
                console.error("Product fetch error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <p>Loading product...</p>;
    if (!product) return <p>Product not found.</p>;

    // ✅ Handle product images array
    const productImages = product.images?.length
        ? product.images.map((img) => `/uploads/products/${img}`)
        : [`/uploads/products/${product.image}`]; // fallback for single image




    return (
        <>
            <section className="product-detail">
                <Row className="mt-4">
                    {/* ===== LEFT: IMAGE GALLERY ===== */}
                    <Col lg={6}>
                        <div className="product-gallery">
                            {/* MAIN SLIDER */}
                            <Swiper
                                modules={[Autoplay, Navigation, Thumbs]}
                                navigation
                                spaceBetween={10}
                                autoplay={{
                                    delay: 2500,
                                    disableOnInteraction: false,
                                }}
                                loop={true}
                                thumbs={{
                                    swiper:
                                        thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
                                }}
                                className="main-slider"
                            >
                                {productImages.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <img src={img} alt={product.name} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* THUMB SLIDER */}
                            <Swiper
                                modules={[Thumbs]}
                                onSwiper={setThumbsSwiper}
                                spaceBetween={10}
                                slidesPerView={4}
                                watchSlidesProgress
                                className="thumb-slider"
                            >
                                {productImages.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <img src={img} alt={`${product.name}-${index}`} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </Col>

                    {/* ===== RIGHT: PRODUCT DETAILS ===== */}
                    <Col lg={6}>
                        <div className="product-info">
                            <h3 className="product-name">{product.name}</h3>

                            <div className="price">
                                <span className="offer">₹{product.offerPrice}</span>
                                {product.price && (
                                    <span className="original">₹{product.price}</span>
                                )}
                            </div>

                            <p className="description">{product.description}</p>

                            <ul className="product-meta">
                                <li>
                                    <strong>Category:</strong> {product.category?.name}
                                </li>
                                <li>
                                    <strong>Brand:</strong> {product.brand}
                                </li>
                                <li>
                                    <strong>SKU:</strong> {product.sku || "N/A"}
                                </li>
                                <li>
                                    <strong>Stock:</strong>{" "}
                                    {product.stockStatus || "Available"}
                                </li>
                            </ul>

                            {product.variants?.color && (
                                <div className="variant">
                                    <strong>Color:</strong> <span>{product.variants.color}</span>
                                </div>
                            )}

                            {product.variants?.size && (
                                <div className="variant">
                                    <strong>Size:</strong> <span>{product.variants.size}</span>
                                </div>
                            )}

                            <div className="action-btns">
                                <button className="btn btn-primary">Add to Cart</button>
                                <button className="btn btn-outline-secondary">Wishlist</button>
                            </div>
                        </div>
                    </Col>
                </Row>
            </section>
            {/* related product  */}

            <RelatedProduct />

        </>
    );
};

export default ProductDetail;
