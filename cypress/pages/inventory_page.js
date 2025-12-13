class InventoryPage {
  // Selectores
  PAGE_HEADER = '.app_logo';
  ADD_TO_CART_BUTTON = '[data-test^="add-to-cart"]'; // Busca cualquier botón "add-to-cart"
  REMOVE_BUTTON = '[data-test^="remove"]'; // Busca cualquier botón "remove"
  SHOPPING_CART_BADGE = '.shopping_cart_badge';
  MENU_BUTTON = '#react-burger-menu-btn';
  LOGOUT_LINK = '#logout_sidebar_link';
  
  // Método para verificar que la página de inventario se cargó
  isLoaded() {
    cy.get(this.PAGE_HEADER).should('be.visible');
  }

  // Métodos para interactuar con la lista
  addItemToCart(index = 0) {
    cy.get(this.ADD_TO_CART_BUTTON).eq(index).click();
  }

  removeItemFromCart(index = 0) {
    cy.get(this.REMOVE_BUTTON).eq(index).click();
  }

  getCartBadgeCount() {
    return cy.get(this.SHOPPING_CART_BADGE).invoke('text');
  }

  // Método para cerrar sesión
  logout() {
    cy.get(this.MENU_BUTTON).click();
    cy.get(this.LOGOUT_LINK).click();
  }
}

export default InventoryPage;