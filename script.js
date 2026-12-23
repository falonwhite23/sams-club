// Update prices here. Use null if you haven't checked a price.
const samsPrice = 2.74;
const lastUpdated = "December 20, 2026";
const competitors = {
  Murphy: null,
  Texaco: null,
  Chevron: null,
  Shell: null
};

const money = (n) => "$" + n.toFixed(2);

document.getElementById("sams-price").textContent = money(samsPrice);
document.getElementById("updated").textContent = "Last updated: " + lastUpdated;

let highestName = "";
let highestPrice = 0;

for (const [name, price] of Object.entries(competitors)) {
  const row = document.createElement("li");
  const label = document.createElement("span");
  const value = document.createElement("span");
  label.textContent = name;
  value.textContent = price === null ? "Not checked yet" : money(price);
  row.append(label, value);
  document.getElementById("competitors").append(row);

  if (price !== null && price > highestPrice) {
    highestName = name;
    highestPrice = price;
  }
}

if (highestPrice > samsPrice) {
  document.getElementById("savings").textContent =
    "You save " + money(highestPrice - samsPrice) + " per gallon vs. " + highestName;
}