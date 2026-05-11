window.OfflineStore = {
  cart: [],
  wishlist: [],
  getCart() { return JSON.parse(localStorage.getItem('jewelry_cart') || '[]'); },
  setCart(items) { localStorage.setItem('jewelry_cart', JSON.stringify(items)); },
  addToCart(product) {
    const cart = this.getCart();
    const existing = cart.find(item => item.id === product.id);
    if (existing) existing.quantity += product.quantity || 1;
    else cart.push({ ...product, quantity: product.quantity || 1 });
    this.setCart(cart);
    return true;
  },
  removeFromCart(productId) {
    const cart = this.getCart().filter(item => item.id !== productId);
    this.setCart(cart);
  },
  updateQuantity(productId, quantity) {
    const cart = this.getCart();
    const item = cart.find(item => item.id === productId);
    if (item) { item.quantity = Math.max(1, quantity); this.setCart(cart); }
  },
  getWishlist() { return JSON.parse(localStorage.getItem('jewelry_wishlist') || '[]'); },
  setWishlist(items) { localStorage.setItem('jewelry_wishlist', JSON.stringify(items)); },
  addToWishlist(product) {
    const wishlist = this.getWishlist();
    if (!wishlist.find(item => item.id === product.id)) {
      wishlist.push(product);
      this.setWishlist(wishlist);
    }
  },
  removeFromWishlist(productId) {
    const wishlist = this.getWishlist().filter(item => item.id !== productId);
    this.setWishlist(wishlist);
  },
  isInWishlist(productId) { return this.getWishlist().some(item => item.id === productId); },
  getCartTotal() { return this.getCart().reduce((total, item) => total + (item.price * item.quantity), 0); },
  getCartCount() { return this.getCart().length; },
  getWishlistCount() { return this.getWishlist().length; }
};

function updateBadges() {
  const cartBadge = document.querySelector('[data-cart-count]');
  const wishlistBadge = document.querySelector('[data-wishlist-count]');
  if (cartBadge) cartBadge.textContent = window.OfflineStore.getCartCount();
  if (wishlistBadge) wishlistBadge.textContent = window.OfflineStore.getWishlistCount();
}

document.addEventListener('DOMContentLoaded', updateBadges);
