const items = [
  "Apple 🍎",
  "Banana 🍌",
  "Cherry 🍒",
  "Grapes 🍇",
  "Kiwi 🥝",
  "Orange 🍊",
  "Pineapple 🍍",
  "Mango 🥭",
  "Strawberry 🍓",
  "Watermelon 🍉"
];

function searchItems() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const resultDiv = document.getElementById("searchResult");

  const filteredItems = items.filter(item => item.toLowerCase().includes(searchTerm));

  resultDiv.innerHTML = '';

  if (filteredItems.length > 0) {
    resultDiv.innerHTML = `
      <ul class="bg-white shadow-lg rounded-lg p-4 space-y-2">
        ${filteredItems.map(item => `
          <li 
            class="text-lg text-gray-700 p-2 hover:bg-blue-100 rounded-md cursor-pointer"
            onclick="showCard('${item}')"
          >${item}</li>`).join('')}
      </ul>
    `;
  } else {
    resultDiv.innerHTML = `<p class="text-center text-gray-100">No results found</p>`;
  }

  // Optional: hide the card when searching again
  document.getElementById("fruitCard").classList.add("hidden");
}

function showCard(fruit) {
  const cardDiv = document.getElementById("fruitCard");
  const nameHeading = document.getElementById("fruitName");

  nameHeading.textContent = fruit;
  cardDiv.classList.remove("hidden");
}

