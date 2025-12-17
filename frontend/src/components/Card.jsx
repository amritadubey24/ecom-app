import React from "react";
// import { Heart } from "lucide-react";
import { Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const Card = ({ type, image, name, category, offerPrice, price, link }) => {
    return (

        <div className="product-card">

            <div className="product-img">
                <Link to={link}>
                    <img src={image} alt={name} />
                </Link>
                {/* <button className="wishlist-btn">
                        <Heart size={20} />
                    </button> */}
            </div>

            <div className="product-info">
                {type === "category" && (
                    <p className="category">{name}</p>
                )}
                {
                    type === "product" && (
                        <>
                            <p className="category">{category}</p>
                            <h5 className="name">{name}</h5>
                            <div className="price-box">
                                <span className="offer-price">₹{offerPrice}</span>
                                <span className="price">₹{price}</span>
                            </div>
                        </>
                    )
                }

            </div>
        </div>

    );
};

export default Card;
