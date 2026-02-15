// ===============================
// Recipe Data
// ===============================

const recipes = [
  {
    id: 1,
    title: "Spaghetti Aglio e Olio",
    time: 20,
    difficulty: "easy",
    description: "A simple Italian pasta made with garlic, olive oil, and chili flakes.",
    category: "pasta"
  },
  {
    id: 2,
    title: "Chicken Stir Fry",
    time: 25,
    difficulty: "easy",
    description: "Quick and flavorful stir-fried chicken with fresh vegetables.",
    category: "asian"
  },
  {
    id: 3,
    title: "Beef Tacos",
    time: 35,
    difficulty: "medium",
    description: "Seasoned ground beef served in crispy taco shells.",
    category: "mexican"
  },
  {
    id: 4,
    title: "Margherita Pizza",
    time: 60,
    difficulty: "medium",
    description: "Classic pizza topped with tomato sauce, mozzarella, and basil.",
    category: "italian"
  },
  {
    id: 5,
    title: "Butter Chicken",
    time: 75,
    difficulty: "hard",
    description: "Rich and creamy Indian curry with tender chicken pieces.",
    category: "curry"
  },
  {
    id: 6,
    title: "Grilled Salmon",
    time: 30,
    difficulty: "medium",
    description: "Perfectly grilled salmon served with lemon butter sauce.",
    category: "seafood"
  },
  {
    id: 7,
    title: "Chocolate Lava Cake",
    time: 50,
    difficulty: "hard",
    description: "Warm chocolate cake with a gooey molten center.",
    category: "dessert"
  },
  {
    id: 8,
    title: "Caesar Salad",
    time: 15,
    difficulty: "easy",
    description: "Crisp romaine lettuce with creamy Caesar dressing and croutons.",
    category: "salad"
  }
];

// ===============================
// DOM Selection
// ===============================

const recipeContainer = document.querySelector("#recipe-container");

// ===============================
// Create Recipe Card
// ===============================

const createRecipeCard = (recipe) => {
  return `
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
};

// ===============================
// Render Recipes
// ===============================

const renderRecipes = (recipesArray) => {
  const recipesHTML = recipesArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipesHTML;
};

// ===============================
// Initialize App
// ===============================

renderRecipes(recipes);
