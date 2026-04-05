import { useState, useRef, useEffect } from "react";
import IngredientsList from "./IngredientsList";
import ClaudeRecipe from "./ClaudeRecipe";
import { getRecipeFromAI } from "../ai.js";

export default function Mainn() {
  const [ingredients, setIngredients] = useState([]);
  const [recipe, setRecipe] = useState("");
  const recipeSection = useRef(null);

  // console.log(recipeSection);

  useEffect(() => {
    if (recipe !== "" && recipeSection.current !== null)
      recipeSection.current.scrollIntoView({ behavior: "smooth" });
  }, [recipe]);

  //   this function goes with onSubmit event listener :
  /*
  const handleSubmit = (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    const newIngredient = formData.get("ingredient");
    setIngredients((prev) => [...prev, newIngredient]);
    formEl.reset();
  };
  */

  // this is the new react way wih the "action" attribute of form tag
  // handles everything like preventDefault() even the reset of fields
  const addIngredient = (formData) => {
    const newIngredient = formData.get("ingredient");
    if (newIngredient.trim() !== "") {
      setIngredients((prev) => [...prev, newIngredient]);
    }
  };

  async function getRecipe() {
    try {
      const recipeMarkdown = await getRecipeFromAI(ingredients);
      setRecipe(recipeMarkdown);
    } catch (err) {
      console.error("Failed to get recipe:", err);
    }
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          name="ingredient"
          aria-label="Add ingredient"
          placeholder="e.g. oregano"
        />
        <button>Add ingredient</button>
      </form>

      {ingredients.length > 0 && (
        <IngredientsList
          ingredients={ingredients}
          toggle={getRecipe}
          ref={recipeSection}
        />
      )}
      {recipe && <ClaudeRecipe recipe={recipe} />}
    </main>
  );
}
