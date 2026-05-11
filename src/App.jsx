import { useState } from 'react'
import './App.css'
import matcha from './assets/matchalatte.jpg'
import matcha2 from './assets/matchalate.jpg'
import matcha3 from './assets/matchahoney.jpg'
import matcha4 from './assets/matchaberry.jpg'

import cookies from './assets/cookies.jpg'
import cupcake from './assets/cupcake.jpg'
import sandwich from './assets/gnarly.jpg'
import strawberryroll from './assets/strawberryroll.jpg'

import salad from './assets/salad.jpg'
import lamen from './assets/lamen.jpg'
import salmon from './assets/salmon.jpg'
import sushi from './assets/sushi.jpg'

 function App(){

  

  const products = [
    {
      id: 1,
      name: 'Matcha Latte',
      price: 7.99,
      image: matcha,
      category: 'drink'

    },

    {
      id:2,
      name: 'Chocolate Matcha',
      price: 8.99,
      image: matcha2,
      category: 'drink'
    },
  {
      id:4,
      name:'Strawberry Matcha',
      price: 8.99,
      image: matcha4,
      category: 'drink'
    },
    
    {
      id:3,
      name:'Honey Matcha',
      price: 8.99,
      image: matcha3,
      category: 'drink'

    },

    {
      id:5,
      name:'Matcha Cookies',
      price: 3.99,
      image: cookies,
      category: 'food-candy'

    },

    {
      id:6,
      name:'Matcha Cupcake',
      price: 4.99,
      image: cupcake,
      category: 'food-candy'
    },

     {
      id:8,
      name:'Strawberry Roll',
      price: 4.99,
      image: strawberryroll,
      category: 'food-candy'

    },

    {
      id:7,
      name:'Sandwich',
      price: 5.99,
      image: sandwich,
      category: 'food-salty'


    },

    {
      id:9,
      name:'Salad',
      price: 6.99,
      image: salad,
      category: 'food-salty'
    },

    {
      id:10,
      name:'Lamen',
      price: 8.99,
      image: lamen,
      category: 'food-salty'
    },

     {
      id:12,
      name:'Sushi',
      price: 15.99,
      image: sushi,
      category: 'food-salty'
    },

    {
      id:11,
      name:'Salmon',
      price: 12.99,
      image: salmon,
      category: 'food-salty'
    },

  ];

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  const [favorites, setFavorites] = useState([]);

  function toggleFavorite(product) {
    const alredyfavorite = favorites.some((item) => item.id === product.id
  )
    if(alredyfavorite){
      setFavorites(
        favorites.filter((item) => item.id !== product.id)
      )
    } else {
      setFavorites([...favorites, product]);
    }
  }

  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter((product) => {

    const matchesSearch = 
    product.name.toLowerCase().includes(searchTerm.toLowerCase())

    const [selectedCategory, setSelectedCategory] = useState('all');
    
    const matchesCategory =
       selectedCategory === 'all' || product.category === selectedCategory;
       product.category === selectedCategory;

    return matchesSearch && matchesCategory;
   }
  );

  return (
    <>   <nav className="navbar">
      <div className="logo">Anhya.</div>
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">New</a>
        <a href="#"><strong>Menu</strong></a>
      </div>
      <div className="search">
        <input 
          type="text" 
          placeholder="O que iremos comer hoje?" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <i className="bi bi-search"></i>
      </div>
      <div className="icons">
      <div className="favorites">
        <i className="bi bi-bookmark"></i>
      </div>
      <div className="profile">
        <i className="bi bi-person-heart"></i>
      </div></div>
    </nav>
    <section className="hero">
    <section className="products">
      <div className="container">
        <h2>-----TODAY'S SPECIALS-----</h2>
        <div className="drinks">
          {products.filter((product) => 
            product.name.toLowerCase().includes(searchTerm.toLowerCase())
          ).map((product) => (
            <div className="drink" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>
              <div className="button-container">
              <button className="add-to-list" onClick={() => addToCart(product)}>
                Add to List
              </button>
              <button className="favorite-button" onClick={() => toggleFavorite(product)}>
                <i className={favorites.some((item) => item.id === product.id) ? "bi bi-bookmark-fill" : "bi bi-bookmark"
                }
                
                onClick={() => toggleFavorite(product)}></i>
              </button>
            </div>
            </div>
          ))}

        </div>
      </div>
    </section>
    <section className="Bag">
       <div className="circle"></div>
       <h2>YOUR ORDER</h2>
   
      <div className="foodorder">
        
       
        <div className="order-items">
          {cartItems.length === 0 ? (
            <p className="empty">Your list is empty, maybe <strong>you should</strong> try something here!! :o </p>
          
          ) : (
            cartItems.map((item) => (
              <div className="order-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>${item.price.toFixed(2)}</p>
                </div>
                <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))
          )}
        </div>
        <div className="resume">
          <p>RESUME---------------------------------------------------------------------------------------</p>
          <div className="prices">
            <span>Cost: ${cartItems.reduce((total, item) => total + item.price, 0).toFixed(2)}</span>
            <span>Shipping: $5.99</span>
            <span>Total: ${(cartItems.reduce((total, item) => total + item.price, 0) + 5.99).toFixed(2)}</span>
          </div>
          <div className="pay-button">
            <button>Pay Now</button>
          </div>
      </div>
      </div>
    </section>
    </section>
  </>
  )
}
   
export default App