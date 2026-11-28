const input = document.getElementById("recipe-id");
const button = document.getElementById("get-btn");
const statusText = document.getElementById("status");
const recipeArea = document.getElementById("recipe");

async function getRecipe() {
    const url = "https://dummyjson.com/recipes/" + input.value;

    recipeArea.textContent=""; //clears old recipe every time we call it

    const response = await fetch(url);
    const recipe = await response.json();
    console.log(recipe);
    
    const card = document.createElement("div");
    card.className = "card p-3 mb-5 w-50";

    const title = document.createElement("h2");
    title.className = "h4";
    title.textContent = recipe.name;
    card.appendChild(title);

    const cuisine = document.createElement("p");
    cuisine.textContent = "Cuisine: " + recipe.cuisine;
    card.appendChild(cuisine);

    const time = document.createElement("p");
     time.textContent = "Ready in " + recipe.prepTimeMinutes + " minutes";
        card.appendChild(time);
    
        // const response = await fetch ("https://dummyjson.com/recipes/add", {
        // method:  "POST", 
        // headers: {"Content-Type": "application/json" }
        // body: JSON.stringify({ name: "Juicy Remedies Special" })   

        recipeArea.appendChild(card);

        input.value = ""; //clear the box for the next number
}

button.addEventListener("click", getRecipe);

const dishInput = document.getElementById("dish-name");
const postButton = document.getElementById("post-btn");
const postStatus = document.getElementById("pos-status");
const savedArea = document.getElementById("saved");

//POST -Add a dish
async function addDish() {
    savedArea.textContent = "";
    const response= await fetch ("https://dummyjson.com/recipes/add", {
    method: "POST",
    headers: {"Content-Type": "application/json" }, 
    body: JSON.stringify({ name: dishInput.value })
    });

    const newDish = await response.json();
    console.log(newDish);

    const message = document.createElement("p");
    message.className = "alert alert-success";
    message.textContent = 'Added "' + newDish.name + '" as recipe #' + newDish.id + " (practice server: not really saved)";
    savedArea.appendChild(message);
    
    dishInput.value = ""; //clear the box for the nextDish;
}
/*getBtn.addEventListener("click", getRecipe);
        const img=document.createElement("img");
        img.src = recipe.image;
        img.alt=recipe.name;
        img.className="rounded-2";
        card.appendChild(img);

message.className="alert alert-success"; */