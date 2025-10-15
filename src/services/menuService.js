let menuItems = JSON.parse(localStorage.getItem('menuItems')) || [
  { id: 1, name: 'Espresso', price: 25000 },
  { id: 2, name: 'Caffe Latte', price: 30000 },
  { id: 3, name: 'Cappuccino', price: 30000 },
];

const saveToLocalStorage = () => {
  localStorage.setItem('menuItems', JSON.stringify(menuItems));
};

// READ
export const getMenuItems = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...menuItems];
};

// CREATE
export const createMenuItem = async (item) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  menuItems.push(item);
  saveToLocalStorage();
  return item;
};

// UPDATE
export const updateMenuItem = async (id, updatedItem) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  menuItems = menuItems.map(item => (item.id === id ? updatedItem : item));
  saveToLocalStorage();
  return updatedItem;
};

// DELETE
export const deleteMenuItem = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  menuItems = menuItems.filter(item => item.id !== id);
  saveToLocalStorage();
  return id;
};