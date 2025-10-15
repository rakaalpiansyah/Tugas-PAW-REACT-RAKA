export const login = async (username, password) => {
  if (username === 'admin' && password === 'admin123') {
    localStorage.setItem('adminToken', 'fake-jwt-token');
    return true;
  }
  return false;
};

// Fungsi untuk logout
export const logout = () => {
  localStorage.removeItem('adminToken');
};

// Fungsi untuk memeriksa apakah admin sudah login
export const isAuthenticated = () => {
  return localStorage.getItem('adminToken') !== null;
};