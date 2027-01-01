Feature: Validation of Parabank Banking Web Application
    
    @e2e
    Scenario: Main bank journey
        Given a new customer with unique registration data
        When  the customer registers
        Then  the customer account is created

        When  the customer selects to open a new account
        And   the customer opens a new 'CHECKING' account type
        Then  a new account is created

        When  the customer clicks on checking accounts overview
        Then  the already created account appeared in the contracts overview
        And   the expected account information for all accounts matches
        
        When   the customer access to the account details
        Then   the account detail matches

        When  the customer accesses to the fund transactions associated to the account
        Then  the information about the fund transactions matches
        
        When  the customer updates their contact information
        Then  the updated information is displayed

        When  the customer opens a new account with the minimum deposit
        Then  the new account appears in the account overview
        And   the account has the required minimum balance

        When  the customer pays a bill
        Then  the bill payment is confirmed
        And   the transaction can be found by its ID, date, and amount

        When  the customer transfers money between accounts
        Then  the transfer is confirmed

        When  the customer requests a loan with a down payment greater than the source balance
        Then  the loan is denied

        When  the customer requests a loan with a down payment equal to or less than the source balance
        Then  the loan is approved
        And   a new account is created with the requested loan amount

        When  the customer logs out
        Then  the customer is logged out
    