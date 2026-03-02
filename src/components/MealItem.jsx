import { useContext } from "react";
import { currencyFormatter } from "../util/formatting";
import CartContext from "./store/CartContext";
import Button from "./UI/Button";
export default function MealItem({meal}) {

        const cartCTx = useContext(CartContext);

        function handleMealToCart() {
            
            cartCTx.addItem(meal);
        }

    return (
        <li className="meal-item">
           <article> 
             <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
             <div>
                <h3>{meal.name}</h3>
                <p className="meal-item-price">{currencyFormatter.format(meal.price)}</p>
                <p className="meal-item-description">{meal.description}</p>
             </div>
             <p className="meal-item-actions">
                <Button onClick={handleMealToCart}>Add to Cart</Button>
             </p>
            </article>  
        </li>
    )
}