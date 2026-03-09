let totalInvested = 0;
let profit = 0;
let maintenance = 0;

function invest() {
  let amount = event.target.previousElementSibling.value;

  if (amount === "" || amount <= 0) {
    alert("Enter a valid amount");
    return;
  }

  amount = parseInt(amount);

  totalInvested += amount;
  profit += amount * 0.02;        // 2% monthly profit example
  maintenance += amount * 0.003;  // maintenance cost

  document.getElementById("totalInvested").innerText = "R" + totalInvested;
  document.getElementById("monthlyProfit").innerText = "R" + profit.toFixed(2);
  document.getElementById("maintenance").innerText = "R" + maintenance.toFixed(2);
  document.getElementById("netReturn").innerText =
    "R" + (profit - maintenance).toFixed(2);

  alert("Investment successful!");
}
