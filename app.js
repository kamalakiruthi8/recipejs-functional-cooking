const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "Creamy Italian pasta dish.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Spiced tomato chicken curry.",
        category: "curry"
    },
    {
        id: 3,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables with feta.",
        category: "salad"
    }
];

const recipeContainer = document.querySelector('#recipe-container');

const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>
            <p>⏱ ${recipe.time} minutes</p>
            <p>Difficulty: ${recipe.difficulty}</p>
            <p>${recipe.description}</p>
        </div>
    `;
};

const renderRecipes = (recipesToRender) => {
    const cards = recipesToRender.map(createRecipeCard).join('');
    recipeContainer.innerHTML = cards;
};

renderRecipes(recipes);
