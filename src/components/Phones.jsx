import Phone from "./Phone";
import bir from "../assets/images/bir.jpg";
import iki from "../assets/images/iki.jpg";
import uc from "../assets/images/uc.jpg";
import dord from "../assets/images/dord.jpg";
import bes from "../assets/images/bes.webp";
import alti from "../assets/images/alti.webp";
import yeddi from "../assets/images/yeddi.webp";
import sekkiz from "../assets/images/sekkiz.jpg";
import doqquz from "../assets/images/doqquz.jpeg";
import on from "../assets/images/on.jpg";

const Phones = ()=>{

    const phones = [
  {
    id: 1,
    brand: "Apple",
    model: "iPhone 15 Pro",
    price: 2200,
    image: bir
  },
  {
    id: 2,
    brand: "Samsung",
    model: "Galaxy S24 Ultra",
    price: 2100,
    image: iki
  },
  {
    id: 3,
    brand: "Xiaomi",
    model: "14 Pro",
    price: 1500,
    image: uc
  },
  {
    id: 4,
    brand: "Google",
    model: "Pixel 8 Pro",
    price: 1700,
    image: dord
  },
  {
    id: 5,
    brand: "OnePlus",
    model: "12",
    price: 1600,
    image: bes
  },
  {
    id: 6,
    brand: "Huawei",
    model: "P60 Pro",
    price: 1800,
    image: alti
  },
  {
    id: 7,
    brand: "Sony",
    model: "Xperia 1 V",
    price: 1900,
    image: yeddi
  },
  {
    id: 8,
    brand: "Oppo",
    model: "Find X6 Pro",
    price: 1650,
    image: sekkiz
  },
  {
    id: 9,
    brand: "Realme",
    model: "GT 5 Pro",
    price: 1400,
    image: doqquz
  },
  {
    id: 10,
    brand: "Nokia",
    model: "X30",
    price: 1100,
    image: on
  }
];

    return (
        <div className="phones">
        {phones.map(({model, brand, price, image}) => {
          return <Phone model={model} brand={brand} price={price} image={image} />

        })}
      </div>
    )
}

export default Phones;