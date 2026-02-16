
const RecipeApp = (function () {

  let currentFilter = "all";
  let currentSort = "default";

  const recipes = [
    {
      id: 1,
      name: "Caesar Salad",
      difficulty: "Easy",
      time: 15,
      description: "Fresh romaine lettuce with Caesar dressing.",
      ingredients: ["Lettuce", "Croutons", "Parmesan", "Caesar dressing"],
      steps: [
        "Wash lettuce",
        "Add croutons",
        {
          step: "Prepare Dressing",
          substeps: [
            "Mix mayonnaise",
            "Add garlic",
            "Add lemon juice"
          ]
        },
        "Toss everything together"
      ]
    },
    {
      id: 2,
      name: "Spaghetti Aglio e Olio",
      difficulty: "Easy",
      time: 20,
      description: "Simple Italian pasta with garlic and olive oil.",
      ingredients: ["Spaghetti", "Garlic", "Olive oil", "Chili flakes"],
      steps: [
        "Boil pasta",
        {
          step: "Prepare Sauce",
          substeps: [
            "Heat olive oil",
            "Add garlic",
            "Add chili flakes"
          ]
        },
        "Mix pasta with sauce"
      ]
    },
    {
      id: 3,
      name: "Chicken Stir Fry",
      difficulty: "Easy",
      time: 25,
      description: "Quick stir-fried chicken with vegetables.",
      ingredients: ["Chicken", "Vegetables", "Soy sauce", "Oil"],
      steps: [
        "Cut chicken",
        "Heat oil",
        {
          step: "Stir Fry",
          substeps: [
            "Cook chicken",
            "Add vegetables",
            "Add soy sauce"
          ]
        }
      ]
    },
    {
      id: 4,
      name: "Grilled Salmon",
      difficulty: "Medium",
      time: 30,
      description: "Perfectly grilled salmon with lemon butter.",
      ingredients: ["Salmon", "Butter", "Lemon", "Salt"],
      steps: [
        "Season salmon",
        "Heat grill",
        "Grill for 10 minutes"
      ]
    },
    {
      id: 5,
      name: "Beef Tacos",
      difficulty: "Medium",
      time: 35,
      description: "Seasoned beef served in crispy taco shells.",
      ingredients: ["Beef", "Taco shells", "Lettuce", "Cheese"],
      steps: [
        {
          step: "Cook Beef",
          substeps: [
            "Heat pan",
            "Add beef",
            "Add seasoning"
          ]
        },
        "Fill taco shells",
        "Add toppings"
      ]
    },
    {
      id: 6,
      name: "Chocolate Lava Cake",
      difficulty: "Hard",
      time: 50,
      description: "Warm chocolate cake with molten center.",
      ingredients: ["Chocolate", "Flour", "Eggs", "Butter"],
      steps: [
        "Preheat oven",
        "Mix ingredients",
        "Bake for 12 minutes"
      ]
    },
    {
      id: 7,
      name: "Margherita Pizza",
      difficulty: "Medium",
      time: 60,
      description: "Classic pizza with tomato, mozzarella, and basil.",
      ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil"],
      steps: [
        "Prepare dough",
        {
          step: "Add Toppings",
          substeps: [
            "Spread sauce",
            "Add cheese",
            "Add basil"
          ]
        },
        "Bake for 15 minutes"
      ]
    },
    {
      id: 8,
      name: "Butter Chicken",
      difficulty: "Hard",
      time: 75,
      description: "Rich and creamy Indian chicken curry.",
      ingredients: ["Chicken", "Butter", "Cream", "Spices"],
      steps: [
        {
          step: "Prepare Masala",
          substeps: [
            "Heat butter",
            "Add spices",
            "Add tomato puree"
          ]
        },
        "Add chicken",
        "Cook for 30 minutes"
      ]
    }
  ];

  function init() {
    renderRecipes(recipes);
    attachEventListeners();
  }

  function renderRecipes(data) {
    const container = document.getElementById("recipe-container");
    container.innerHTML = "";

    data.forEach(recipe => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h3>${recipe.name}</h3>
        <p>⏱ ${recipe.time} min 
          <span class="badge ${recipe.difficulty.toLowerCase()}">
            ${recipe.difficulty}
          </span>
        </p>
        <p>${recipe.description}</p>

        <div class="card-buttons">
          <button class="toggle-steps">Show Steps</button>
          <button class="toggle-ingredients">Show Ingredients</button>
        </div>

        <div class="steps hidden"></div>
        <div class="ingredients hidden"></div>
      `;

      card.querySelector(".steps")
          .appendChild(renderSteps(recipe.steps));

      card.querySelector(".ingredients")
          .appendChild(renderIngredients(recipe.ingredients));

      container.appendChild(card);
    });
  }

  // 🔁 Recursive function
  function renderSteps(steps) {
    const ul = document.createElement("ul");

    steps.forEach(step => {
      const li = document.createElement("li");

      if (typeof step === "string") {
        li.textContent = step;
      } else {
        li.textContent = step.step;
        li.appendChild(renderSteps(step.substeps));
      }

      ul.appendChild(li);
    });

    return ul;
  }

  function renderIngredients(ingredients) {
    const ul = document.createElement("ul");

    ingredients.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });

    return ul;
  }

  function attachEventListeners() {

    document.addEventListener("click", function (e) {

      if (e.target.dataset.filter) {
        currentFilter = e.target.dataset.filter;
        updateDisplay();
      }

      if (e.target.dataset.sort) {
        currentSort = e.target.dataset.sort;
        updateDisplay();
      }

      if (e.target.classList.contains("toggle-steps")) {
        toggleSection(e.target, "steps");
      }

      if (e.target.classList.contains("toggle-ingredients")) {
        toggleSection(e.target, "ingredients");
      }
    });
  }

  function toggleSection(button, type) {
    const card = button.closest(".card");
    const section = card.querySelector("." + type);

    section.classList.toggle("hidden");

    button.textContent =
      section.classList.contains("hidden")
        ? (type === "steps" ? "Show Steps" : "Show Ingredients")
        : (type === "steps" ? "Hide Steps" : "Hide Ingredients");
  }

  function updateDisplay() {

    let filtered = recipes;

    if (currentFilter === "quick") {
      filtered = recipes.filter(r => r.time < 30);
    } else if (currentFilter !== "all") {
      filtered = recipes.filter(r => r.difficulty === currentFilter);
    }

    let sorted = [...filtered];

    if (currentSort === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (currentSort === "time") {
      sorted.sort((a, b) => a.time - b.time);
    }

    renderRecipes(sorted);
  }

  return {
    init
  };

})();

RecipeApp.init();
