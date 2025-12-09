import React from "react";

const Header: React.FC = () => {
  return (
    <div className="hero">
      <div className="container">
        <div className="hero-bar">
          <div className="brand-nav">
            <a className="brand-link" href="@">
              Сладкий сундук
            </a>
          </div>

          <div className="hero-location">
            <div className="hero-location-wrap">
              <a href="#">
                <img className="hero-location-icon" src="images/location-pin.png" alt="" />
              </a>
              <div className="hero-location-text">
                г. Санкт Петербург,
                <br /> ул. Куйбышева 31
              </div>
            </div>
          </div>

          <div className="hero-phone-link">
            <div className="hero-phone">
              <div className="hero-phone-icon">
                <img src="images/header-phone-icon.png" alt="" />
              </div>
              <div className="number">
                <a className="hero-phone-main" href="#">
                  8 (812) 844-95-49
                </a>
              </div>
            </div>
            <div className="hero-phone-caption">Ежедневно с 9:00 до 20:00</div>
          </div>
        </div>

        <div className="hero-main">
          <div className="hero-label">
            <span className="hero-label-text">Вкуснейшие</span>
          </div>

          <div className="hero-title">
            Пирожные и капкейки <br />
            от 150 ₽/шт. с доставкой
            <br /> по Санкт Петербургу
          </div>

          <div className="hero-subtitle">
            Приготовим за 3 часа в день заказа. <br />
            Доставка на авто в холодильнике.
          </div>

          <div className="hero-cta-wrap">
            <a href="#" className="hero-cta">
              Перейти в каталог
            </a>
          </div>

          <div className="hero-decor">
            <img className="hero-berry-1" src="images/decor-berry1.png" alt="" />
            <img className="hero-berry-2" src="images/decor-berry2.png" alt="" />
            <img className="hero-berry-3" src="images/decor-berry3.png" alt="" />
            <img className="hero-leaf" src="images/decor-leaf.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
