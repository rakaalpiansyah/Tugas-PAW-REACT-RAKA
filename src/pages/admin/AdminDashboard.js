import React, { useState, useEffect } from 'react';
import { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem } from '../../services/menuService';
import { logout } from '../../services/authService';
import { useNavigate } from 'react-router-dom';
import './AdminStyles.css';

const AdminDashboard = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [currentItem, setCurrentItem] = useState({ id: null, name: '', price: '' });
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadMenuItems();
  }, []);

  const loadMenuItems = async () => {
    const items = await getMenuItems();
    setMenuItems(items);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentItem({ ...currentItem, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEditing) {
      await updateMenuItem(currentItem.id, currentItem);
    } else {
      await createMenuItem({ ...currentItem, id: Date.now() }); // ID sementara
    }
    resetForm();
    loadMenuItems();
  };
  
  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentItem(item);
  };
  
  const handleDelete = async (id) => {
    if (window.confirm('Anda yakin ingin menghapus item ini?')) {
        await deleteMenuItem(id);
        loadMenuItems();
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentItem({ id: null, name: '', price: '' });
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-dashboard">
      <header>
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </header>

      <div className="content-wrapper">
        <div className="form-section">
          <h2>{isEditing ? 'Edit Menu' : 'Tambah Menu Baru'}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={currentItem.name}
              onChange={handleInputChange}
              placeholder="Nama Kopi"
              required
            />
            <input
              type="number"
              name="price"
              value={currentItem.price}
              onChange={handleInputChange}
              placeholder="Harga"
              required
            />
            <div className="form-buttons">
                <button type="submit">{isEditing ? 'Update' : 'Tambah'}</button>
                {isEditing && <button type="button" onClick={resetForm}>Batal</button>}
            </div>
          </form>
        </div>

        <div className="table-section">
          <h2>Daftar Menu Kopi</h2>
          <table>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Harga</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>Rp {Number(item.price).toLocaleString('id-ID')}</td>
                  <td>
                    <button className="btn-edit" onClick={() => handleEdit(item)}>Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(item.id)}>Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;