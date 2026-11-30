@RENIEC-BASE
Feature: Co-author identity validation against RENIEC
  As a professor registering an article in the UNMSM Research Portal
  I want co-author IDs to be validated against RENIEC
  So that only real people are registered as co-authors

  Background:
    Given the professor is on the registration system

  Scenario: The entered ID does not exist in RENIEC
    Given they have entered the National ID "00000000" in the co-authors section
    When the system requests validation from the RENIEC external API
    Then the portal must display the error message "The entered ID does not exist in the national registry"
    And the "Save" button must remain disabled
    And the article status must be updated to "Rejected"

  Scenario: RENIEC service is down (safe degradation)
    Given they have entered the National ID "45678912" in the co-authors section
    And the RENIEC external service is currently down
    When the system requests validation from the RENIEC external API
    Then the portal must display the warning message "Validation service temporarily unavailable"
    And the article status must be updated to "Draft Pending Validation"
