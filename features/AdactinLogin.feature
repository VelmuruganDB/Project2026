Feature: Validate Adactin Hotel Login Functionality

  Background:
    Given User is on login page
  @reg
  Scenario Outline: Verify login with valid credentials
    When User enters "<username>" and "<password>" and click on login button
    Then User verify search hotel page is displayed

    Examples:
      | username    | password |
      | Velmurugan0 | 8X9KZS   |
  Scenario: Verify login with empty username
    When User enters password and click on login button
    Then User verify username error message "Enter Username" is displayed
  @fail
  Scenario: Verify login with empty password
    When User enters username and click on login button
    Then User verify password error message "Enter Password" is displayed

  Scenario: Verify login with empty fields
    When User click the login button
    Then User verify username error message "Enter Username" is displayed