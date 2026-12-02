## As explained earlier, this is my first take on the Cash Register project

This was my first take on the project. As you can see by simply looking at the JS code, it is quite hard to read. In order for this project to pass a set of tests (the idea for this project came from freeCodeCamp, where the final code was checked agaisnt some strict tests), certain things unfortunately could not be avoided. For instance, I do not like that I had to create another array of arrays in order to define how much each coin/note is actually worth (something I quickly changed in the improved version), but editing of the "cid" array was not allowed.

Regardless, the main issues come from the main, long "calculateChange" function. The recursive logic that I used seemed like a good idea at the start, but it actually got me in some trouble, particularly when it came to displaying to the user how much of each denomination of change should be returned. I circumvented this by creating elements and searching if they exist, in which case instead of creating another element I would add a denomination instead. While on paper it is intuitive, this method (or at least its implementation) is not easily readable. In addition, the main function is also terribly long as it attempts to do a lot. I made it a point in the improved version to delegate some of the work it was doing to helper functions, making the code easier to understand. 

Although this version "works", I was really not happy with how unreadable it was and was not satisfied with the outcome; hence the existance of the "improved" version, but I still kept this around for comparison and improvement purposes. 


## Skills applied and design choices

During this project I made use of string and array manipulation, DOM manipulation and event listeners, as well as a recursive approach for the main bulk of the solution. While I think a recursive approach is not at all unreasonable (and was my first instinct when I attempted this), looking back at it, I believe an iterative approach makes a bit more sense regarding what this project in particular wanted to accomplish. 


## How to run?

Using GitHub Pages, the following link should allow you to see the code in action: https://denisbubutanu.github.io/JavaScript-Projects/iterated-projects/cash-register/original/index.html

Note, this implementation should look similar to the improved version, although the improved one has some extra functionality, quality of life features and more intuitive UI. It should also give the same answer as the improved version.
