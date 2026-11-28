let itemPrice = document.querySelector("#price span");
let cashRegister = document.querySelector("#register");
const purchaseBtn = document.querySelector("#purchase-btn");
let price = 1.87;
itemPrice.textContent = price;
let changeDueSection = document.querySelector("#change-due");
let resetBtn = document.querySelector("#reset-btn");
let cash;
let difference;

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

let workingCid = structuredClone(cid);


const firstLoadDrawer = (array) => {
  for (let [noteName, amount, denomination] of array) {
  let newDiv = document.createElement("div");
  newDiv.className = "cash-values";
  newDiv.id = `${noteName.toLowerCase().replace(/\s+/g, "-")}`
  newDiv.textContent = `${noteName} (${denomination}):\u00A0\u00A0 $${amount}`;
  cashRegister.appendChild(newDiv);
  }
}

const updateDrawer = (noteName, array) => {
    const found = array.find((subarray) => {
       return subarray[0] === noteName;
    })
    if (found) {
        let [note, amount, denomination] = found;
        document.getElementById(`${noteName.toLowerCase().replace(/\s+/g, "-")}`).textContent = `${note} (${denomination}):\u00A0\u00A0 $${amount}`;
    }
}

const resetDrawer = (array) => {
    changeDueSection.textContent = "";
    workingCid = structuredClone(cid);
    for (let [noteName, amount, denomination] of array) {
      let noteDiv = document.getElementById(`${noteName.toLowerCase().replace(/\s+/g, "-")}`);
      noteDiv.textContent = `${noteName} (${denomination}):\u00A0\u00A0 $${amount}`;
    }
}

const cashPriceCompare = () => {
  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
  } else if (cash === price) {
    changeDueSection.textContent = "No change due - customer paid with exact cash";
  } else {
    calculateChange(cash, price);
  };
};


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


const displayChange = (denomination, amount) => {
  const line = document.createElement("div");
  line.textContent = `${denomination}: $${amount}`;
  changeDueSection.appendChild(line);
};


const insufficientFunds = () => {
  alert("INSUFFICIENT_FUNDS");
  const cashInput = document.querySelector("#cash");
  cashInput.value = "";
}


purchaseBtn.addEventListener("click", () => {
  changeDueSection.textContent = "";
    cash = parseFloat(document.querySelector("#cash").value);
    if (isNaN(cash)) {
        alert("Please input a number!")
    } else {
        cashPriceCompare();
    }
});

resetBtn.addEventListener("click", () => {
    resetDrawer(cid);
});
