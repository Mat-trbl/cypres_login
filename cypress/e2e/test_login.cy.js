import LoginPage from '../pages/login_page';
import InventoryPage from '../pages/inventory_page';

const loginPage = new LoginPage();
const inventoryPage = new InventoryPage();

describe('Pruebas de Login y Logout', () => { // <--- Usamos '=>' en describe, es seguro.

  // Tarea 1: Login Exitoso (Podemos seguir usando 'this' o cambiar a then())
  it('Debería permitir un inicio de sesión exitoso y luego cerrar sesión', () => { 
    // Ahora cargamos el fixture directamente dentro del test
    cy.fixture('users').then((userData) => { 
        // Inicia sesión usando el Page Object
        loginPage.login(userData.standard_user.username, userData.standard_user.password);

        // Verificación: Debería estar en la página de Inventario
        inventoryPage.isLoaded();
        cy.url().should('include', '/inventory.html');

        // Cierra sesión
        inventoryPage.logout();
    });
    // La URL se puede verificar fuera del then() si no depende de la data
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });

  // Tarea 2: Login Inválido (ESTO RESUELVE EL ERROR)
  it('Debería manejar credenciales inválidas correctamente', () => { 
    // Aquí es donde cargamos y usamos la data inmediatamente
    cy.fixture('users').then((userData) => { // Usamos userData como variable local
        loginPage.login(userData.locked_out_user.username, userData.locked_out_user.password);
        
        // Verificación: El mensaje de error debe ser visible y contener el texto esperado
        loginPage.getErrorMessage()
            .should('be.visible')
            .and('contain.text', userData.locked_out_user.expectedError);
    });
  });

 //Tarea 3: Login Inválido (ESTO RESUELVE EL ERROR)
 it('Debería manejar credenciales inválidas correctamente', () => { 
    // Aquí es donde cargamos y usamos la data inmediatamente
    cy.fixture('users').then((userData) => { // Usamos userData como variable local
        loginPage.login(userData.user_bad.username, userData.user_bad.password);
        
        // Verificación: El mensaje de error debe ser visible y contener el texto esperado
        loginPage.getErrorMessage()
            .should('be.visible')
            .and('contain.text', userData.user_bad.expectedError);
    });
});
});