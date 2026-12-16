import React from 'react'
import './Home.css'
import secure from '../assets/icons/shield.svg'
import clock from '../assets/icons/clock.svg'
import delivery from '../assets/icons/express-delivery.svg'
import electronics from '../assets/images/category/electronics.jpeg'
import beauty from '../assets/images/category/beauty.jpeg'
import fashion from '../assets/images/category/fashion.png'
import home from '../assets/images/category/home.jpeg'
import books from '../assets/images/category/books.jpeg'
import sports from '../assets/images/category/sports.jpeg'
import trending from '../assets/icons/trending.jpg'
import cart from '../assets/icons/cart.svg'

const products = [
  {
    id: 1,
    name: "boAt Rockerz 450",
    category: "Electronics",
    price: 1599,
    rating: 4.5,
    reviews: 1200,
    image: "https://media-ik.croma.com/Croma%20Assets/Communication/Headphones%20And%20Earphones/Images/319189_0_ht7EddVOpx.png?updatedAt=1759234374473"
  },
  {
    id: 2,
    name: "Comic Book",
    category: "Books & Stationary",
    price: 1499,
    rating: 4.5,
    reviews: 540,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8Hj4dEk2izV3rxWbzyw77JvfQZvD6ilGF9HxPXTfMIg&s=10"
  },
  {
    id: 3,
    name: "Flower Vase",
    category: "Home & Kitchen",
    price: 999,
    rating: 4.5,
    reviews: 540,
    image: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AM5153s.jpg?im=Resize,width=750"
  },
  {
    id: 4,
    name: "Womens Casual Tops",
    category: "Fashion",
    price: 2099,
    rating: 4.5,
    reviews: 890,
    image: "https://images.meesho.com/images/products/1045000570/agqsi_512.webp?width=512"
  },
  {
    id: 5,
    name: "Noise ColorFit Pro 4",
    category: "Electronics",
    price: 2999,
    rating: 4.6,
    reviews: 2300,
    image: "https://s.alicdn.com/@sc04/kf/H6b5109ccaa21444d948630b5455ef0c5y.jpg"
  },
  {
    id: 6,
    name: "Red Tape Sneakers",
    category: "Fashion",
    price: 3099,
    rating: 4.5,
    reviews: 890,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtu33mvoi2MicvLoogu9QXbHbbZYdTRzKHT9VIJFK7qQ&s=10"
  },
  {
    id: 7,
    name: "Fictional Novel",
    category: "Books & Stationary",
    price: 450,
    rating: 4.5,
    reviews: 540,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC02hWXpLVo83ZQLCV1IADXlUILuuXkzvjDgP98jUMpQ&s=10"
  },
  {
    id: 8,
    name: "Levi's Jeans",
    category: "Fashion",
    price: 2500,
    rating: 4.5,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
  },
  {
    id: 9,
    name: "boAt Airdopes 141",
    category: "Electronics",
    price: 1299,
    rating: 4.4,
    reviews: 3400,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600"
  },
   {
    id: 10,
    name: "Cookware Set",
    category: "Home & Kitchen",
    price: 1499,
    rating: 4.5,
    reviews: 540,
    image: "https://m.media-amazon.com/images/I/712uR9TN1rL.jpg"
  },
  {
    id: 11,
    name: "Iphone 17 pro max",
    category: "Electronics",
    price: 124000,
    rating: 4.9,
    reviews: 2100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmqIvRNHndYLvrXZF1w-_Brbfp1O1XsY7vX1LV4dg89A&s"
  },
  {
    id: 12,
    name: "Motivational Books",
    category: "Books & Stationary",
    price: 300,
    rating: 4.5,
    reviews: 540,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxM2gYC1ROp8uqboJnAOFeg2Tc8Zdvb0R2L0Ye3kclkA&s=10"
  },
  {
    id: 13,
    name: "Men's Casual Shirt",
    category: "Fashion",
    price: 899,
    rating: 4.3,
    reviews: 760,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjUdz0r19jn81svlkJCdFPoqzfS914eKN6-wMYrNcQ9g&s"
  },
  {
    id: 14,
    name: "Minimalist Table Lamp",
    category: "Home & Kitchen",
    price: 1199,
    rating: 4.5,
    reviews: 540,
    image: "data:image/jpeg;base64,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"
  },
   {
    id: 15,
    name: "Trendy Sling Bag",
    category: "Fashion",
    price: 2500,
    rating: 4.5,
    reviews: 890,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm_oce3Sh0l8f_W59LJ5YHa4TlraLffamPviAB7sPWrw&s=10"
  },
   {
    id: 16,
    name: "Dark Romance Novel",
    category: "Books & Stationary",
    price: 1499,
    rating: 4.5,
    reviews: 540,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZujIOTxnuGlVCfqjnj_OyZRV68M7Jtg_LA5x8pm9isA&s=10"
  }
];

function Home() {
  return (
    <div>
      {/* {Hero Section} */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Good Choices <br /><span>Great Prices.</span></h1>
          <p>Everything You Need, <br />delivered to your door.</p>

          <div className="hero-button">
            <button className="shop-btn">Shop Now →</button>
            <button className="deal-btn">Explore Deals </button>
          </div>
          {/* {Hero Benefits} */}
          <div className="hero-benefits">
            <div className="benefit-item">
              <img src={secure} alt="sheild" />
              <p>100% Secure Payments</p>
            </div>
            <div className="benefit-item">
              <img src={clock} alt="clock" />
              <p>7 Days easy return</p>
            </div>
            <div className="benefit-item">
              <img src={delivery} alt="delivery" />
              <p>Fast & Free Delivery</p>
            </div>
          </div>

        </div>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <h2>Shop By Category</h2>
          <a href="#">View All Categories →</a>
        </div>

        <div className="category-list">
          <div className="category-card electronics">
            <img src={electronics} alt="Electronics" />
            <h3>Electronics</h3>
            <p>1200+ Products</p>
          </div>


          <div className="category-card fashion">
            <img src={fashion} alt="Fashion" />
            <h3>Fashion</h3>
            <p>1800+ Products</p>
          </div>

          <div className="category-card home-kitchen">
            <img src={home} alt="Home & Kitchen" />
            <h3>Home & Kitchen</h3>
            <p>950+ Products</p>
          </div>

          <div className="category-card beauty">
            <img src={beauty} alt="Beauty & Personal Care" />
            <h3>Beauty & self care</h3>
            <p>750+ Products</p>
          </div>

          <div className="category-card sports">
            <img src={sports} alt="Sports & Fitness" />
            <h3>Sports & Fitness</h3>
            <p>600+ Products</p>
          </div>
          <div className="category-card books">
            <img src={books} alt="Books & Stationery" />
            <h3>Books & Stationery</h3>
            <p>500+ Products</p>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="trending-products-section" id="trending">
        <div className="trending-section-heading">

          <div className="trending-heading">
            <h2 className="trending-title">
              <span className="trending-icon">
                <img src={trending} alt="Trending" />
              </span>

              <span> Trending <strong>Now</strong> </span>
            </h2>

            <div className="trending-accent"></div>

            <p className="trending-subtitle">
              Most popular choices this week
            </p>
          </div>

          <a href="/products" className="trending-view-products"> View All Products <span>→</span> </a>
        </div>

        <div className="trending-product-grid">
          {products.map((product) => (
            <div className="trending-product-card" key={product.id}>

              <div className="trending-product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <div className="trending-product-details">

                <div className="trending-product-meta">
                  <span className="trending-product-category">
                    {product.category}
                  </span>

                  <span className="trending-product-rating">
                    ⭐ {product.rating} ({product.reviews})
                  </span>
                </div>

                <h3>{product.name}</h3>

                <div className="trending-product-price">
                  ₹{product.price}
                </div>

                <div className="trending-product-actions">
                  <button className="trending-buy-now-button"> Buy Now </button>

                  <button className="trending-cart-button">
                    <img
                      src={cart}
                      alt="Cart"
                    />
                  </button>
                </div>

              </div>

            </div>

          )
          )

          }
        </div>

      </section>
    </div>
  );
}

export default Home







// index.html  --> main.jsx --> App.jsx ---> Home
//                                          |--> About
//                                          | --> Product
//                                          | --> Cart
//                                          | --> Contact
