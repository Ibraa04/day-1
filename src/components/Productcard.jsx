import { useState } from "react";

function Productcard({ food, addToCart }) {

  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addToCart(food);
    setAdded(true);
  };

  let icon = "🍽️";

  if (food.name === "Pizza") icon = "🍕";
  if (food.name === "Burger") icon = "🍔";
  if (food.name === "Biryani") icon = "🍛";
  if (food.name === "Fried Rice") icon = "🍚";
  if (food.name === "Ice Cream") icon = "🍦";
  if (food.name === "Cake") icon = "🎂";

  return (
    <div className="card">

      <div className="icon">{icon}</div>

      <h2>{food.name}</h2>

      <h3>₹{food.price}</h3>

      <button
        className={added ? "added-btn" : "add-btn"}
        onClick={handleClick}
      >
        {added ? "✔ Added" : "Add To Cart"}
      </button>

    </div>
  );
}

export default Productcard;