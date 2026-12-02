## This is the cleaner, more readable and more efficient version of the Cash Register project

As stated before, I wanted to prove to myself that I learnt from my mistakes from the "numeral-roman-converter" and that I can identify when a problem naturally calls for a recursive approach. Looking back, I think I was a bit hasty here. While I do still think a clean recursive approach to this problem exists and would not be too difficult to code, I think iteration simplifies things, particularly when it comes to displaying to the user how much total money of each denomination should be returned to the user. This code is shorter while adding some extra functionality compared to the original, and is also easier to read. I made it a point to shorten the main function of the solution as well as distribute some of the work that function did to helper functions, all in an attempt to make the code easier to read and more intuitive. I urge you to have a look at the JS codes for the original and this one and (hopefully) see for yourself the improvement. Through this project, I have a much better grasp of when to use recursion vs iteration, and am very proud of the final result. 


## Skills applied and design choices

Much like the "original" version, during this project I made use of string and array manipulation, DOM manipulation and event listeners. The main difference lies in my decision to use an iterative approach which simplified some of the code. I also wanted the code to be more readable, and so I have a lot more helper functions that break down the code and make it easier to understand. I also wanted to add "Reset" functionality, partly for testing purposes and partly because I thought it would be useful for the user to return to the original state and play around with different denominations.

There are also some light tweaks to some of the UI elements such as the "INSUFFICIENT_FUNDS" now being an alert, automatically resetting the drawer if there is not enough money to give exact change, not clearing the "cash" user input after purchase, etc. Despite all of these additions, the code is still shorter and much more readable, which I was very proud of.


## How to run?

Using GitHub Pages, the following link should allow you to see the code in action: https://denisbubutanu.github.io/JavaScript-Projects/iterated-projects/cash-register/improved/index.html

Note, this implementation should look similar to the original one, although I added some extra functionality through the "Reset" button as well as some slightly different UI elements. It should also give the same answer as the original version.
