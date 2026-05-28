describe('OneDrugStore - Login to Checkout Flow', () => {
  const BASE_URL = 'https://staging.onedrugstore.ng';
  const EMAIL = 'test00@mailinator.com';
  const PASSWORD = 'New-password1$';

  it('should login, add a product to cart, and proceed to checkout', () => {
    // Step 1: Visit homepage
    cy.visit(BASE_URL);

    // Step 2: Navigate to login page
    cy.get('a[href="/login"]').click();
    cy.url().should('include', '/login');

    // Step 3: Fill in login credentials
    cy.get('#emailAddress').type(EMAIL);
    cy.get('#password').type(PASSWORD);

    // Step 4: Submit login form
    cy.get('button[type="submit"]').click();

    // Step 5: Verify successful login - redirected to homepage
    cy.url().should('eq', `${BASE_URL}/`);

    // Step 6: Add first product to cart (Sandoz Celecoxib)
    cy.contains('button', 'Add to cart').first().click();

    // Step 7: Verify product was added to cart via toast notification
    cy.contains('Added to Cart').should('be.visible');

    // Step 8: Navigate to cart
    cy.get('a[href="/cart"]').click();
    cy.url().should('include', '/cart');

     // Step 9: Verify cart contents and Checkout button

cy.contains('Celecoxib', { timeout: 30000 })
  .should('be.visible');

cy.contains('button', 'Checkout')
  .should('be.visible');

    // Step 10: Proceed to checkout
    cy.contains('button', 'Checkout').click();

    // Step 11: Verify payment page reached
    cy.url().should('include', '/payment');

    // Step 12: Verify order summary is displayed
    cy.contains('ORDER SUMMARY').should('be.visible');
    cy.contains('Order Total').should('be.visible');

    // Step 13: Verify delivery information is shown
    cy.contains('DELIVERY INFORMATION').should('be.visible');

    // Step 14: Verify Wallet Balance is shown as payment method
    cy.contains('Wallet Balance').should('be.visible');

    // Step 15: Click Pay With Wallet button
    cy.contains('button', 'Pay With Wallet').click();

    // Step 16: Verify successful payment - order success page
    cy.url().should('include', '/order/success');
    cy.contains('Payment Successful').should('be.visible');
  });
});