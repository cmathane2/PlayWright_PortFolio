@tractor
Feature: Browse tractors on Bajaj Mall
  As a customer interested in tractors
  I want to review tractor details, dealer availability, and EMI information
  So that I can make an informed decision

  Background:
    Given I am on the Bajaj Mall homepage

  @guest
  Scenario: Browse tractors and view product details
    When I open tractor listings
    Then I should see tractor listings
    When I select the tractor "Sonalika DI 35 (Blue)"
    Then I should see product details for "Sonalika DI 35 (Blue)"

  @guest @emi
  Scenario: Calculate a tractor loan EMI
    When I open the tractor loan EMI calculator
    And I calculate a loan of "500000" at "12" percent for "48" months
    Then I should see a monthly EMI of "13167"
    And I should see total interest payable of "132012"

  @guest @dealer
  Scenario: Search for tractor dealerships by PIN code
    When I open tractor listings
    And I select the tractor "Sonalika DI 35 (Blue)"
    And I search dealerships using PIN code "411014"
    Then I should see a dealership availability result
