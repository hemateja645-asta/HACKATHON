Feature: Practo Healthcare Application Tests

  Background:
    Given I am on the Practo home page
  @Login
  Scenario: Login fails with invalid credentials
    When I try to login with username "invalidUser999" and password "WrongPassword123"
    Then I should see the login error message "Email/Mobile is not valid"
  @Add
  Scenario: Add Young India health checkup package to cart
    When I add the Young India health checkup package to the cart
    Then the cart badge should show "1" item
  @24x7
  Scenario: Find top 24x7 hospitals with parking in Bangalore
    When I search for "hospital" in "Bangalore"
    Then I should print the top 24x7 hospitals with a rating above 3.5 and parking availability
  @Available
  Scenario: Verify available appointment slots for Today and Tomorrow
    When I search for "dentist" doctors in "chennai"
    Then I verify and count the available slots for Today and Tomorrow
   @TopCities
  Scenario: Fetch top cities for diagnostic tests
    When I navigate to the Book Diagnostic Tests page
    Then I should fetch and print all the top cities
  @Wellness
  Scenario: Validate Corporate Wellness demo form button state
    When I navigate to Corporate Health & Wellness Plans
    And I fill the demo form with invalid contact details
    Then the "Schedule a demo" button should be disabled
  @profile
  Scenario: Open Doctor profile creation page
    When I click on the Practo Profile link
    Then a new tab should open with the doctor profile URL