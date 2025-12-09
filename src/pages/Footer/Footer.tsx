import React from "react";

const Footer: React.FC = () => {
  return (
    <div className="request-section">
      <div className="container">
        <div className="request-card">
          <div className="request-title">
            Чтобы сделать заказ, укажите ваш телефон
          </div>
          <div className="request-subtitle">
            Мы перезвоним в течении 15 минут, чтобы уточнить ваши пожелания
          </div>

          <div className="request-form">
            <input type="tel" placeholder="Номер телефона" />
          </div>

          <div className="request-button-wrap">
            <a href="#" className="request-button">
              Сделать заказ
            </a>
          </div>

          <div className="request-approve">
            Нажалая на кнопку, вы соглашаетесь с условиями обработки персональных данных
          </div>

          <div className="request-checkmark">
            <img
              className="request-checkmark-icon"
              src="images/checkbox-icon.png"
              alt=""
            />
          </div>

          <div className="bottom-links">
            <div className="bottom-link1">Согласие на обработку данных</div>
            <div className="bottom-link2">Служба поддержки</div>
            <div className="bottom-link3">Политика конфиденциальности</div>
            <div className="bottom-link4">
              © nazvaniesaita.ru, 2054 | Название компании или ИП ОГРН 0000000000000
            </div>
          </div>
        </div>
      </div>

      <div className="request-decor">
        <img
          className="request-clouds"
          src="images/footer-clouds.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default Footer;
