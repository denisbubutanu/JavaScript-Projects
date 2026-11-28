## This is one of the latest and most difficult projects I have done with JavaScript

This is a Cash Register, whereby the amount of money in the register can be changed, as well as the "price" of an item and the cash the user has. It then (via a greedy algorithm) calculates the change due after purchasing one unit of an item, until the cash register no longer has the funds to give back exact change.

## Why did I decide to do this?

I decided to do this because, similarly to the "numeral-roman-converter", I could not instantly think of a way to approach it, and so I thought it would make for a nice challenge. After some thinking, I came up with a solution which involved recursion. I initially thought recursion was a clever way of dealing with this project because it seemed as if the problem of giving change could be broken down into smaller, self-similar problems. However, the recursion call ended up getting me in some trouble when it came to handling the stack (probably also in part due to poor code cleanliness and over-complicated logic which I wanted to trim down anyway), which I thought an iterative approach may circumvent. It has been proven that recursive solutions can always be transformed into iteration solutions and vice versa, although which of them one should use depends on the problem at hand, this being one of the ones where I think iteration slightly simplifies things, particularly when it comes to updating the UI so that the user can see how much of each denomination they owe. 

TLDR: I wanted to apply what I had learnt in the "numeral-roman-converter" using recursion where it seemed appropriate but I realised that for this project an iterative approach may be easier to work with and read (although I still believe a cleaner recursive approach is totally valid). Each README.md file goes into slightly more depth. 

## How to run?

Each README.md file for both the "improved" and "original" versions will have a GitHub Pages link. 
