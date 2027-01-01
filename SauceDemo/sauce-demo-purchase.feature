@sauce-demo
Feature: SauceDemo purchase
  As a customer
  I want to purchase the first listed product
  So that I can complete the checkout journey

  Scenario: Complete a purchase of the first product
    Given I open the SauceDemo login page
    When I log in with the configured SauceDemo credentials
    And I add the first product to my cart
    And I open the cart
    Then I should see "Sauce Labs Backpack" in the cart
    When I proceed to checkout
    And I enter first name "abc", last name "pqr", and zip code "444101"
    Then I should see the checkout overview
    When I finish checkout
    Then I should see the order confirmation

  Scenario: Complete a purchase of the second product
    Given I open the SauceDemo login page
    When I log in with the configured SauceDemo credentials
    And I add the second product to my cart
    And I open the cart
    Then I should see "Sauce Labs Bike Light" in the cart
    When I proceed to checkout
    And I enter first name "abc", last name "pqr", and zip code "444101"
    Then I should see the checkout overview
    When I finish checkout
    Then I should see the order confirmation

  Scenario: Verify titles of the fourth through sixth products
    Given I open the SauceDemo login page
    When I log in with the configured SauceDemo credentials
    Then I should see the product titles "Sauce Labs Fleece Jacket", "Sauce Labs Onesie", and "Test.allTheThings() T-Shirt (Red)"

  Scenario: Verify products can be sorted from A to Z
    Given I open the SauceDemo login page
    When I log in with the configured SauceDemo credentials
    And I sort products by "Name (A to Z)"
    Then the products should be displayed in this order
      | Sauce Labs Backpack            |
      | Sauce Labs Bike Light          |
      | Sauce Labs Bolt T-Shirt         |
      | Sauce Labs Fleece Jacket        |
      | Sauce Labs Onesie               |
      | Test.allTheThings() T-Shirt (Red) |

  Scenario: Verify products can be sorted from Z to A
    Given I open the SauceDemo login page
    When I log in with the configured SauceDemo credentials
    And I sort products by "Name (Z to A)"
    Then the products should be displayed in this order
      | Test.allTheThings() T-Shirt (Red) |
      | Sauce Labs Onesie               |
      | Sauce Labs Fleece Jacket        |
      | Sauce Labs Bolt T-Shirt         |
      | Sauce Labs Bike Light           |
      | Sauce Labs Backpack             |
