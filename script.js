const searchBtn = document.getElementById("searchBtn");
const randomBtn = document.getElementById("randomBtn");
const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");
const highlight = document.getElementById("highlight");

// Search by ingredient
searchBtn.addEventListener("click", () => {
  let query = searchInput.value.trim();
  if (query) {
    fetchRecipes(query);
  }
});

// Surprise Me button
randomBtn.addEventListener("click", () => {
  fetchRandomRecipe();
});

// Fetch recipes by ingredient
async function fetchRecipes(query) {
  highlight.style.display = "none"; // hide highlight when searching
  results.innerHTML = "<p>Loading recipes...</p>";
  
  try {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`);
    let data = await res.json();
    
    if (data.meals) {
      displayRecipes(data.meals);
    } else {
      results.innerHTML = "<p>No recipes found. Try another ingredient!</p>";
    }
  } catch (err) {
    results.innerHTML = "<p>Something went wrong 😢</p>";
    console.error(err);
  }
}

// Fetch a random recipe
async function fetchRandomRecipe() {
  results.innerHTML = ""; // clear results
  highlight.style.display = "block";
  highlight.innerHTML = "<p>Fetching a random recipe...</p>";
  
  try {
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
    let data = await res.json();
    if (data.meals) {
      displayHighlightRecipe(data.meals[0]);
    }
  } catch (err) {
    highlight.innerHTML = "<p>Failed to load a random recipe 😢</p>";
    console.error(err);
  }
}

// Display recipes (search results)
function displayRecipes(meals) {
  results.innerHTML = "";
  meals.forEach(meal => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
      <a href="https://www.themealdb.com/meal/${meal.idMeal}" target="_blank">View Recipe</a>
    `;
    results.appendChild(card);
  });
}

// Display highlighted recipe (random)
function displayHighlightRecipe(meal) {
  highlight.innerHTML = `
    <h2>🎲 Surprise Recipe!</h2>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
    <h2>${meal.strMeal}</h2>
    <a href="https://www.themealdb.com/meal/${meal.idMeal}" target="_blank">View Full Recipe</a>
  `;
}

