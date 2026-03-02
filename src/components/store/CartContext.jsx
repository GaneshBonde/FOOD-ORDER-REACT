import { createContext, useReducer } from "react";

const CartContext = createContext({
    items: [],
    totalAmount: 0,
    addItem: (item) => {},
    removeItem: (id) => {},
    clearCart: () => {}
});

function cartReducer(state, action) {
    if(action.type === 'ADD_ITEM') {
      const existingCartItemIndex = state.items.findIndex(item => item.id === action.item.id);
      const updatedItems = [...state.items];

      if(existingCartItemIndex > -1) {
       const existingCartItem = state.items[existingCartItemIndex]; 
        const updatedItem = {
            ...existingCartItem,
            quantity:  existingCartItem.quantity + 1
        }
        updatedItems[existingCartItemIndex] = updatedItem;
      } else {
        updatedItems.push({...action.item, quantity: 1});
      }

      return { ...state, items: updatedItems};
    }

    if(action.type === 'REMOVE_ITEM') {
        const existingCartItemIndex = state.items.findIndex(item => item.id === action.id);
        const exitingCartItem = state.items[existingCartItemIndex];
        const updatedItems = [...state.items];
        if(exitingCartItem.quantity === 1) {
            
            updatedItems.splice(existingCartItemIndex, 1);
            return { ...state, items: updatedItems};
        } else {
            
           const updatedItem = {
                ...exitingCartItem,
                quantity: exitingCartItem.quantity - 1
            }
            updatedItems[existingCartItemIndex] = updatedItem;
            return { ...state, items: updatedItems};
        }
    }

    if(action.type === 'CLEAR_CART') {
        return { ...state, items: []};
    }

    return state;
}

export function CartContextProvider({children}) {
    const [cartState, dispatchCartAction] = useReducer(cartReducer, {
        items: []
           });

   

    function addItem(item) {
        dispatchCartAction({type: 'ADD_ITEM', item: item});
    }

    function removeItem(id) {
        dispatchCartAction({type: 'REMOVE_ITEM', id});

    }

    function clearCart() {
        dispatchCartAction({type: 'CLEAR_CART'});
    }

     const cartContext = {
        items: cartState.items,
        addItem,
        removeItem,
        clearCart
       
    };

  

    return (
        <CartContext.Provider value={cartContext}>
            {children}
        </CartContext.Provider>
    )   
}

export default CartContext;

