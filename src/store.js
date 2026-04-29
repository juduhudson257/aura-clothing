export const getProducts = () => {
  const products = localStorage.getItem('aura_products');
  return products ? JSON.parse(products) : [];
};

export const saveProduct = (product) => {
  const products = getProducts();
  const newProduct = { ...product, id: Date.now().toString() };
  products.push(newProduct);
  localStorage.setItem('aura_products', JSON.stringify(products));
  return newProduct;
};

export const getCart = () => {
  const cart = localStorage.getItem('aura_cart');
  return cart ? JSON.parse(cart) : [];
};

export const addToCart = (product, size, price) => {
  const cart = getCart();
  const existingItemIndex = cart.findIndex(item => item.id === product.id && item.size === size);
  
  if (existingItemIndex >= 0) {
    cart[existingItemIndex].quantity += 1;
  } else {
    cart.push({ ...product, size, price, quantity: 1 });
  }
  
  localStorage.setItem('aura_cart', JSON.stringify(cart));
};

export const removeFromCart = (id, size) => {
  let cart = getCart();
  cart = cart.filter(item => !(item.id === id && item.size === size));
  localStorage.setItem('aura_cart', JSON.stringify(cart));
};

export const updateCartQuantity = (id, size, quantity) => {
  if (quantity < 1) return removeFromCart(id, size);
  let cart = getCart();
  cart = cart.map(item => 
    item.id === id && item.size === size ? { ...item, quantity } : item
  );
  localStorage.setItem('aura_cart', JSON.stringify(cart));
};

export const clearCart = () => {
  localStorage.removeItem('aura_cart');
};

export const getUserInfo = () => {
  const info = localStorage.getItem('aura_user');
  return info ? JSON.parse(info) : null;
};

export const setUserInfo = (info) => {
  localStorage.setItem('aura_user', JSON.stringify(info));
};

export const logoutUser = () => {
  localStorage.removeItem('aura_user');
};

export const getAdminContact = () => {
  const contact = localStorage.getItem('aura_contact');
  return contact ? JSON.parse(contact) : { whatsapp: '1234567890', instagram: 'auraposters' };
};

export const saveAdminContact = (contact) => {
  localStorage.setItem('aura_contact', JSON.stringify(contact));
};
