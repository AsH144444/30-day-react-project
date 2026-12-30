
import { useState } from 'react';
import './App.css'

function App() {
  const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 1200,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400"
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 4500,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400"
  },
  {
    id: 3,
    name: "Headphones",
    price: 2500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
  },
  {
    id: 4,
    name: "USB Hub",
    price: 900,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400"
  },
  {
    id: 5,
    name: "Monitor Stand",
    price: 1800,
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400"
  },
  {
    id: 6,
    name: "Webcam",
    price: 3200,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"
  }
];
  const [cart,setCart]=useState([])
function save(e) {
  const existing = cart.find((elm) => elm.id === e.id);

  if (existing) {
    setCart(
      cart.map((elm) => {
        if (elm.id === e.id) {
          return {
            ...elm,
            qu: elm.qu + 1
          };
        }
        return elm;
      })
    );
  } else {
    setCart([
      ...cart,
      {
        id: e.id,
        name: e.name,
        price: e.price,
        qu: 1
      }
    ]);
  }
}
  return (
   <>
   <h1>My Shop</h1>
   <div className="con">
    {products.map((e)=>{
      return <div className="card-con">
        <img src={e.image}/>
      <h5>{e.name}</h5>
      <h6>{`Price:${e.price}`}</h6>
      <button onClick={()=>{save(e)}}> Add to Cart</button>
      </div>
    })}
    <div className="card-con">
      <h6>Card</h6>
      {cart.map((e)=>{
        return <div className="card-item" key={e.id}>
          <h5>{e.name}</h5>
          <p>{`x ${e.qu}`}</p>
          <h5>{e.price * e.qu}</h5>
        </div>
      })}
    </div>

   </div>
   </>
  )
}

export default App
