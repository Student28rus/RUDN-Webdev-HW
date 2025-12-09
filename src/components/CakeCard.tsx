import React, { useState } from "react";
import { Cake } from "../types";

interface Props {
  cake: Cake;
}

const CakeCard: React.FC<Props> = ({ cake }) => {
  const [count, setCount] = useState(0);

  const handleOrderClick = () => {
    setCount(1);
  };

  const handleDecrease = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleIncrease = () => {
    setCount((prev) => prev + 1);
  };

  const total = count * cake.price;

  return (
    <div className="product-card">
      <div className="product-card-image">
        <img className="product-image" src={cake.image} alt={cake.title} />
      </div>
      <div className="product-name">{cake.title}</div>
      <div className="product-description">
        {cake.description.split("\n").map((line) => (
          <>
            {line}
            <br />
          </>
        ))}
      </div>
      <div className="product-price">{cake.price} ₽/шт.</div>
      <div className="product-actions">
        {count === 0 ? (
          <button type="button" className="product-order-button" onClick={handleOrderClick}>
            Заказать
          </button>
        ) : (
          <div className="order-counter">
            <div className="order-counter-box">
              <button
                type="button"
                className="order-counter-button"
                onClick={handleDecrease}
              >
                −
              </button>
              <span className="order-counter-value">{count}</span>
              <button
                type="button"
                className="order-counter-button"
                onClick={handleIncrease}
              >
                +
              </button>
            </div>
            <div className="order-counter-total">{total} ₽</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CakeCard;
