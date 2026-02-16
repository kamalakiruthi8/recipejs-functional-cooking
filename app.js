// ===============================
// Recipe Data
// ===============================

const recipes = [
  { id: 1, title: "Spaghetti Aglio e Olio", time: 20, difficulty: "easy", description: "Simple Italian pasta with garlic and olive oil.", category: "pasta" },
  { id: 2, title: "Chicken Stir Fry", time: 25, difficulty: "easy", description: "Quick stir-fried chicken with vegetables.", category: "asian" },
  { id: 3, title: "Beef Tacos", time: 35, difficulty: "medium", description: "Seasoned beef served in crispy taco shells.", category: "mexican" },
  { id: 4, title: "Margherita Pizza", time: 60, difficulty: "medium", description: "Classic pizza with tomato, mozzarella, and basil.", category: "italian" },
  { id: 5, title: "Butter Chicken", time: 75, difficulty: "hard", description: "Rich and creamy Indian chicken curry.", category: "curry" },
  { id: 6, title: "Grilled Salmon", time: 30, difficulty: "medium", description: "Perfectly grilled salmon with lemon butter.", category: "seafood" },
  { id: 7, title: "Chocolate Lava Cake", time: 50, difficulty: "hard", description: "Warm chocolate cake with molten center.", category: "dessert" },
  { id: 8, title: "Caesar Salad", time: 15, difficulty: "easy", description: "Fresh romaine lettuce with Caesar dressing.", category: "salad" }
];

// ===============================
// State
// ===============================

let currentFilter = "all";
let currentSort = "none";

// ===============================
// DOM Elements
// ===============================

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// ===============================
// Create Recipe Card
// ===============================

const createRecipeCard = (recipe) => `
  <div class="recipe-card" data-id="${recipe.id}">
    <h3>${recipe.title}</h3>
    <div class="recipe-meta">
      <span>⏱️ ${recipe.time} min</span>
      <span class="difficulty ${recipe.difficulty}">
        ${recipe.difficulty}
      </span>
    </div>
    <p>${recipe.description}</p>
  </div>
`;

// ===============================
// Render Recipes
// ===============================

const renderRecipes = (recipesArray) => {
  recipeContainer.innerHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");
};

// ===============================
// Filter Functions (PURE)
// ===============================

const applyFilter = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
    case "medium":
    case "hard":
      return recipes.filter(recipe => recipe.difficulty === filterType);
    case "quick":
      return recipes.filter(recipe => recipe.time < 30);
    default:
      return recipes;
  }
};

// ===============================
// Sort Functions (PURE)
// ===============================

const applySort = (recipes, sortType) => {
  switch (sortType) {
    case "name":
      return [...recipes].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    case "time":
      return [...recipes].sort((a, b) =>
        a.time - b.time
      );
    default:
      return recipes;
  }
};

// ===============================
// Update Display
// ===============================

const updateDisplay = () => {
  let updatedRecipes = recipes;

  updatedRecipes = applyFilter(updatedRecipes, currentFilter);
  updatedRecipes = applySort(updatedRecipes, currentSort);

  renderRecipes(updatedRecipes);

  console.log(
    `Displaying ${updatedRecipes.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
  );
};

// ===============================
// Update Active Buttons
// ===============================

const updateActiveButtons = () => {
  filterButtons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.filter === currentFilter
    );
  });

  sortButtons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.sort === currentSort
    );
  });
};

// ===============================
// Event Listeners
// ===============================

const setupEventListeners = () => {
  filterButtons.forEach(btn => {
    btn.addEventListener("click", (event) => {
      currentFilter = event.target.dataset.filter;
      updateActiveButtons();
      updateDisplay();
    });
  });

  sortButtons.forEach(btn => {
    btn.addEventListener("click", (event) => {
      currentSort = event.target.dataset.sort;
      updateActiveButtons();
      updateDisplay();
    });
  });
};

// ===============================
// Initialize App
// ===============================

updateDisplay();
setupEventListeners();
