import React from 'react';
import footerLogo from'../../assets/Images/Footer.svg'
const Footer = () => {
    return (
        <footer id="footer">
      <div className="container">
        <div className="footer">
          <div className="footer--logo">
            <img src={footerLogo} alt="img" width={150} />
            <button>Вступить в сообщество</button>
          </div>
          <div className="footer--nav">
            <h3>Главное</h3>
            <a href="#">О TMDB</a>
            <a href="#">Связаться с нами</a>
            <a href="#">Форумы поддержки</a>
            <a href="#">API Documentation</a>
            <a href="#">Статус системы</a>
          </div>
          <div className="footer--nav">
            <h3>Участвуйте</h3>
            <a href="#">Библия редакторов</a>
            <a href="#">Добавить новый фильм</a>
            <a href="#">Добавить новый сериал</a>
          </div>
          <div className="footer--nav">
            <h3>Сообщество</h3>
            <a href="#">Руководства</a>
            <a href="#">Обсуждения</a>
            <a href="#">Доска почёта</a>
          </div>
          <div className="footer--nav">
            <h3>О праве</h3>
            <a href="#">Условия использования</a>
            <a href="#">API Правила использования</a>
            <a href="#">Политика конфиденциальности</a>
            <a href="#">DMCA Policy</a>
          </div>
        </div>
      </div>
    </footer>
    );
};

export default Footer;