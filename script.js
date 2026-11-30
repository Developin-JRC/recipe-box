const input = document.getElementById("recipe-id");
const button = document.getElementById("get-btn");
const statusText = document.getElementById("status");
const recipeArea = document.getElementById("recipe");

async function loadRecipe() {
    if (input.value === "") {
        statusText.textContent = "Type a number first.";
        return;
    }
    
    recipeArea.textContent = ""; //clear the old recipe.
    
    try {
        const url = "https://dummyjson.com/recipes/" + input.value;
        statusText.textContent = "Loading..."; //Tell the user something is happening
        const response = await fetch(url);
    
        if (!response.ok) {
            statusText.textContent = "No recipe with that number. Try 1 to 50.";
            return;
        }
        
        const recipe = await response.json();
        console.log(recipe);
        statusText.textContent = "";

        const card = document.createElement("div");
        card.className = "card p-3";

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

        recipeArea.appendChild(card);

        input.value = ""; //clear the box for the next number
    } catch (error) {
        statusText.textContent = "Type a dish name first.";
        return;
    }
}
    button.addEventListener("click", loadRecipe);


//Get the 4 POST elements:
const dishInput = document.getElementById("dish-name");
const postButton = document.getElementById("post-btn");
const postStatus = document.getElementById("post-status");
const savedArea = document.getElementById("saved");

//POST -Add a dish
async function addDish() {
    if (dishInput.value === "") {
        postStatus.textContent = "Type a dish name first.";
        return;
    }    
    
    savedArea.textContent = ""; //Clear the old message
try {
    postStatus.textContent = "Sending...";
    const response = await fetch ("https://dummyjson.com/recipes/add", {
    method: "POST",
    headers: {"Content-Type": "application/json" }, 
    body: JSON.stringify({ name: dishInput.value })
    });

    if (!response.ok) {
        postStatus.textContent = "The server didn't add it."
        return;
    }
    
        const newDish = await response.json();
        console.log(newDish);
        postStatus.textContent = ""; //clears "Sending..."

        const message = document.createElement("p");
        message.className = "alert alert-success";
        message.textContent = 'Added "' + newDish.name + '" as recipe #' + newDish.id + " (practice server: not really saved)";
        savedArea.appendChild(message); //puts it on the page
    
        dishInput.value = ""; //clear the box for the next dish
    } catch (error) {
        postStatus.textContent = "Can't reach the recipe server. Check your internet.";
        }
    }   

postButton.addEventListener("click", addDish);
 
/*    
        img.src = recipe.image;
        img.alt=recipe.name;
        img.className="rounded-2";
        card.appendChild(img);

message.className="alert alert-success";
*/