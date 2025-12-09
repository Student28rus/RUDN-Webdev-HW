import React from "react";

const Gallery: React.FC = () => {
  return (
    <div className="photo-section">
      <div className="container">
        <div className="photo-heading-block">
          <span className="photo-heading">Сделали более 3.000 заказов за 2 года</span>
        </div>
        <div className="photo-subheading-block">
          <span className="photo-subheading">
            Посмотрите фото реальных заказов из нашего instagram
          </span>
        </div>
        <div className="photo-grid">
          <img src="images/photo1.png" alt="" />
          <img src="images/photo2.png" alt="" />
          <img src="images/photo3.png" alt="" />
          <img src="images/photo4.png" alt="" />
          <img src="images/photo5.png" alt="" />
          <img src="images/photo6.png" alt="" />
          <img src="images/photo7.png" alt="" />
          <img src="images/photo8.png" alt="" />
          <img src="images/photo9.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
