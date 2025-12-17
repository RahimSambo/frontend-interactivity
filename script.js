const data = [
  { id: 1, title: "Read" },
  { id: 2, title: "Pray" },
];

const cardsContainer = document.getElementById("cardsContainer");
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const themeToggle = document.getElementById("themeToggle");

let nextId = 3;

function createCard(id, title) {
  const card = document.createElement("div");
  card.className = "bg-white p-4 rounded-xl shadow border border-gray-200 card";
  card.setAttribute("data-id", id);

  card.innerHTML = `
        <div class="flex justify-between items-center">
            <span class="text-lg">${title}</span>
            <button class="delete-btn px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                    aria-label="Delete ${title} task"
                    tabindex="0">
                ×
            </button>
        </div>
    `;

  return card;
}

function addCard() {
  const text = taskInput.value.trim();

  if (text) {
    const card = createCard(nextId, text);
    cardsContainer.appendChild(card);

    const deleteBtn = card.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
      card.remove();
    });

    taskInput.value = "";
    nextId++;
  }
}

function renderInitialData() {
  data.forEach((item) => {
    const card = createCard(item.id, item.title);
    cardsContainer.appendChild(card);

    const deleteBtn = card.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
      card.remove();
    });
  });
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("bg-gray-100");
  document.body.classList.toggle("text-gray-800");

  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    card.classList.toggle("bg-white");
    card.classList.toggle("border-gray-200");
  });
}

addButton.addEventListener("click", addCard);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addCard();
  }
});

themeToggle.addEventListener("click", toggleTheme);

document.addEventListener("DOMContentLoaded", () => {
  renderInitialData();
});
