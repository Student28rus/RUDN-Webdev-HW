import React from "react";
import { Cake } from "../../types";
import CakeCard from "../../components/CakeCard";

const cakes: Cake[] = [
  {
    id: 1,
    title: "Кремовый замок",
    description: "Нежный крем любого цвета на выбор, вафельная основа",
    price: 150,
    image: "images/cake1.png",
  },
  {
    id: 2,
    title: "Малиновый рай",
    description: "Воздушный крем, темная основа и ягода малины",
    price: 150,
    image: "images/cake2.png",
  },
  {
    id: 3,
    title: "Фейерверк",
    description: "Разноцветные крем, с бисквитной основой",
    price: 150,
    image: "images/cake3.png",
  },
  {
    id: 4,
    title: "Шоколадный мир",
    description: "Ореховая стружка, нежный крем и шоколадная основа",
    price: 150,
    image: "images/cake4.png",
  },
  {
    id: 5,
    title: "Слезы дракона",
    description: "Нежный крем любого цвета на выбор, вафельная основа",
    price: 150,
    image: "images/img5.png",
  },
  {
    id: 6,
    title: "Летняя фантазия",
    description: "Украшения в форме сердец, для любимого человека",
    price: 150,
    image: "images/img6.png",
  },
  {
    id: 7,
    title: "Мыс безумия",
    description: "Разноцветная основа, стружка и нежный крем",
    price: 150,
    image: "images/img7.png",
  },
  {
    id: 8,
    title: "Облачная сказка",
    description: "Светлая основа, нежный крем со стружкой сверху",
    price: 150,
    image: "images/img8.png",
  },
  {
    id: 9,
    title: "Темный рыцарь",
    description: "Тёмная основа, нежный крем и вкусные шарики",
    price: 150,
    image: "images/img9.png",
  }
];

const Catalog: React.FC = () => {
  return (
    <div id="catalog" className="products-section">
      <div className="container">
        <div className="products-title">
          Для любых событий и дорогих вам людей
        </div>
        <div className="products-grid">
          {cakes.map((cake) => (
            <CakeCard key={cake.id} cake={cake} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catalog;
