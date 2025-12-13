class LoginPage {
  // Selectores
  URL_PAGE = '/'; // La URL base se configura en cypress.config.js
  USERS_INPUT = '#user-name';
  PASSWORD_INPUT = '#password';
  LOGIN_BUTTON = '#login-button';
  ERROR_MASSAGE = '.error-message-container';

  // Métodos
  visit() {
    cy.visit(this.URL_PAGE);
  }

  fillCredentials(username, password) {
    cy.get(this.USERS_INPUT).type(username);
    cy.get(this.PASSWORD_INPUT).type(password);
  }

  submitLogin() {
    cy.get(this.LOGIN_BUTTON).click();
  }

  login(username, password) {
    this.visit();
    this.fillCredentials(username, password);
    this.submitLogin();
  }

  getErrorMessage() {
    return cy.get(this.ERROR_MASSAGE);
  }
}

export default LoginPage;