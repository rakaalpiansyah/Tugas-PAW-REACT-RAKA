import React, { useState, useEffect } from 'react';
import { getMenuItems } from '../../services/menuService';
import { useCart } from '../../context/CartContext'; 
import Navbar from '../../components/common/Navbar'; 
import './PublicStyles.css'; 
const MenuPage = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); 

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const items = await getMenuItems();
        setMenu(items);
      } catch (error) {
        console.error("Gagal memuat menu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  if (loading) {
    return <div className="loader">Loading menu...</div>;
  }

return (
    <>
      <Navbar /> 
      <div className="public-container">
        <header className="public-header">
          <h1>Our Coffee Menu</h1>
          <p>Freshly brewed, just for you.</p>
        </header>
        <div className="menu-grid">
          {menu.map((item) => (
            <div key={item.id} className="menu-card">
              <h3>{item.name}</h3>
              <p>Rp {Number(item.price).toLocaleString('id-ID')}</p>
              <button className="btn-add-to-cart" onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default MenuPage;