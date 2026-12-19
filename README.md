# Calculator App 

## What I struggled with -

* How to convert string operators to real operators and push it inside array for calculation. After googling, found the fix = we don't do the conversion, we make an object where each operator is a key and its function is the value, then call the right function where needed, eg -
 - const obj = {         // obj["+"] will allow to access the function which do addition
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "x": (a, b) => a * b,
    "/": (a, b) => a / b
   }

* Deleting. It was very difficult to keep, number being typed, number array and display screen in sync, and i needed help here.





## What I leanred -

* Function can be stored as a value inside an object.
* Logic of shrinking the array with splice after each step. First calculate "x" and "/", then "+" and "-" (BODMAS rule).
* How to keep display screen and user input in sync.
* How to test edge cases. eg
    - an operator pressed before any number.
    - multiple operators pressed in a row.
    - dividing by 0.





## Test Cases passed -

* Order of math
   - 88 - 24 / 2 x 6 + 10 =	26
   - 2 + 3 x 4 - 6 / 2 =	11
   - 8 / 2 x 4 =	16
   - 100 / 10 / 5 =	2

* Decimals
  - 0.1 + 0.2 = 0.3
  - 0.1 + 0.7 x 10 =	7.1
  - 1.1 x 1.1 =	1.21
  - 1.2.3 = 1.23 (second dot is ignored)

* Bad Input
  - 0 / 0 =	Invalid Format
  - 0 - 5 / 0 =	Invalid Format
  - "+" as the first key = Nothing happens
  - 5 + x 3= 15 (Second operator replaces the first)
  - 5+ then =	Nothing happens





  ## Features which will be added later -

  * Continue calculating from the last answer
  * Allow negative numbers, like -5 + 3 and 5 x -3
  * Limit input to 15 digits, because JavaScript loses accuracy after that
  * Keyboard Support and saving theme in local storage






