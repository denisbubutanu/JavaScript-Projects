let itemPrice = document.querySelector("#price span");
let cashRegister = document.querySelector("#register");
const purchaseBtn = document.querySelector("#purchase-btn");
let price = 1.87;
itemPrice.textContent = price;
let changeDueSection = document.querySelector("#change-due");
let resetBtn = document.querySelector("#reset-btn");
let cash;
let difference;

/* The amount of money of each denomination in the register, followed by how much each denomination is actually worth. For instance, there are enough dimes in the cash to make up $3.1 */
let cid = [
  ['PENNY', 1.01, 0.01],
  ['NICKEL', 2.05, 0.05],
  ['DIME', 3.1, 0.10],
  ['QUARTER', 4.25, 0.25],
  ['ONE', 90, 1],
  ['FIVE', 55, 5],
  ['TEN', 20, 10],
  ['TWENTY', 60, 20],
  ['ONE HUNDRED', 100, 100]
];


/* Created a deep clone of the cid array, as I wanted a clean copy of the cid array for the reset function */
let workingCid = structuredClone(cid);

/* Code that runs on the first load of the page to load the cid values on the page. Looking back, I probably could have combined this and the updateDrawer function into one */
const firstLoadDrawer = (array) => {
  for (let [noteName, amount, denomination] of array) {
  let newDiv = document.createElement("div");
  newDiv.className = "cash-values";
  newDiv.id = `${noteName.toLowerCase().replace(/\s+/g, "-")}`
  newDiv.textContent = `${noteName} (${denomination}):\u00A0\u00A0 $${amount}`;
  cashRegister.appendChild(newDiv);
  }
}

/* Main update function that updates the cash in the drawer based on the name of the note that was just used */
const updateDrawer = (noteName, array) => {
    const found = array.find((subarray) => {
       return subarray[0] === noteName;
    })
    if (found) {
        let [note, amount, denomination] = found;
        document.getElementById(`${noteName.toLowerCase().replace(/\s+/g, "-")}`).textContent = `${note} (${denomination}):\u00A0\u00A0 $${amount}`;
    }
}

/* New reset function that resets the drawer to its original state */
const resetDrawer = (array) => {
    changeDueSection.textContent = "";
    workingCid = structuredClone(cid);
    for (let [noteName, amount, denomination] of array) {
      let noteDiv = document.getElementById(`${noteName.toLowerCase().replace(/\s+/g, "-")}`);
      noteDiv.textContent = `${noteName} (${denomination}):\u00A0\u00A0 $${amount}`;
    }
}

/* Comparasion function between the case handed in by the user and the price of the item which deals with the easy cases and calls the main function if cash > price  */
const cashPriceCompare = () => {
  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
  } else if (cash === price) {
    changeDueSection.textContent = "No change due - customer paid with exact cash";
  } else {
    calculateChange(cash, price);
  };
};


/* Main function of the code. I am very happy with how compact it is! It is also a lot easier to read than the one in the original version of the code.
This function utilises a for loop that iterates through the cid array in reverse and uses a while loop for every needed iteration of every array in cid 
that calculates how money to subtract from each denomination, calculates the new difference and runs again if it can. It also uses the iteration number to 
more easily display to the user via the changeDueSection element how much change of each denomination is needed. Also note how it distributes some of the work 
to helper functions to keep the code more readable */
const calculateChange = () => {
  let difference = Number((cash - price).toFixed(2));
  const lastPos = workingCid.length - 1;
  const stopAt = 0;
  for (let i = lastPos; i >= stopAt; i -= 1) {
    let foundArray = workingCid[i];
    let iterationNumber = 0;
    while (difference > 0 && foundArray[2] <= difference && foundArray[1] > 0) {
      foundArray[1] = Number((foundArray[1] - foundArray[2]).toFixed(2));
      difference = Number((difference - foundArray[2]).toFixed(2));
      iterationNumber++;
    } if (iterationNumber > 0) {
        updateDrawer(foundArray[0], workingCid);
        const amount = Number((iterationNumber * foundArray[2]).toFixed(2));
        displayChange(foundArray[0], amount);
      }
    }
      if (difference > 0) {
        insufficientFunds();
      } else {
        changeDueSection.prepend("STATUS OPEN");
  }
}

/* Function used in the main function above to add and display the denomination amounts in the changeDueSection */
const displayChange = (denomination, amount) => {
  const line = document.createElement("div");
  line.textContent = `${denomination}: $${amount}`;
  changeDueSection.appendChild(line);
};

/* Function used to handle the case in which the function does not have enough funds for exact change */
const insufficientFunds = () => {
  alert("INSUFFICIENT_FUNDS");
  const cashInput = document.querySelector("#cash");
  cashInput.value = "";
  resetDrawer(cid);
}

/* Event listener for when the purchase button is clicked. It also adds an extra check that what is input in the input field is a number */
purchaseBtn.addEventListener("click", () => {
  changeDueSection.textContent = "";
    cash = parseFloat(document.querySelector("#cash").value);
    if (isNaN(cash)) {
        alert("Please input a number!")
    } else {
        cashPriceCompare();
    }
});

/* Event listener for the reset button */
resetBtn.addEventListener("click", () => {
    resetDrawer(cid);
});
