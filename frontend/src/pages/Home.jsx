import { useState } from "react";

import "../styles/home.css";

export default function Home() {
    const [size, setSize] = useState("100");
    const [quantity, setQuantity] = useState(1);


    const products = {
  "100": { price: 200, img: "/photos/100.jpg" },
  "300": { price: 500, img: "/photos/300.jpg" },
 
  "700": { price: 900, img: "/photos/700.jpg" },
  "1000": { price: 1400, img: "/photos/1000.jpg" },
};

    return (
        <div className="container">
            <header className="header">
                <h1 className="title">order Your grain Now</h1>

            </header>

            <img
                src={products[size].img}
                alt="product"
                className="product-img"
            />
            <p className="price">{products[size].price} DA</p>

           

            {/* Sizes */}
            <div className="section">
                <p>Size</p>
                <div className="sizes">
                    {["100", "300", "700", "1000"].map((s) => (
                        <button
                            key={s}
                            className={size === s ? "active" : ""}
                            onClick={() => setSize(s)}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Quantity */}
            <div className="section">
                <p>Quantity</p>
                <div className="qty">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
            </div>
            {/* Order Form */}
            <div className="form">
            <form 
                className="form">
                <input type="text"
                    placeholder="Your name" 
                    required />
                <input type="tel"
                    placeholder="Phone number" 
                     required />
                     <input type="text"
                    placeholder="Address" 
                     required />
                     <label htmlFor="deliveryOption">Delivery Option</label>
                   <label htmlFor="delivery"> <input type="radio" id="delivery" name="deliveryOption" />home delivery</label> 
                    <label htmlFor="pickup"> <input type="radio" id="pickup" name="deliveryOption" />pickup</label>
                    
                <button type="submit" className="submit"> Order Now </button>
            </form>
            </div>

        </div>
    );
}