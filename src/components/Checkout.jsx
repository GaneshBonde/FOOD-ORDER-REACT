import { useContext } from "react";
import CartContext from "./store/CartContext";
import Modal from "./UI/Modal";
import { currencyFormatter } from "../util/formatting";
import Input from "./UI/Input";
import Button from "./UI/Button";
import UserProgressContext from "./store/UserProgressContext";
import useHttp from "../hooks/useHttp";
import { useActionState } from "react";


const resquestConfig = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }    
}

export default function Checkout() {
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);
    const cartTotal = cartCtx.items.reduce((total, item) => total + item.price * item.quantity, 0);

   const { 
        data , 
        error, 
        sendRequest,
        clearData 
    } 
   = useHttp('http://localhost:3000/orders', resquestConfig);

    function handleClose() {
        userProgressCtx.hideCheckout();
    }

    function handleFinish(){
        userProgressCtx.hideCheckout();
        cartCtx.clearCart();
        clearData();
    }

  

    async function checkoutAction(prevState,fd) {
     
        const custeromerData = Object.fromEntries(fd.entries());

        await sendRequest(
            JSON.stringify({
                order: {    
                customer: custeromerData,
                items: cartCtx.items
                }
            })
            );
        
       
    }

    const [formState, formAction, pending ] = useActionState(checkoutAction, null);

    let actions =(
        <>

        <Button type="button" textOnly onClick={handleClose}>Close</Button>
        <Button   >Submit Order</Button>

        </>
        
    );

    if(pending) {
        actions = <span>Sending order data...</span>
    }

    if(data && !error) {
      return  <Modal open={userProgressCtx.progress === 'checkout'} onClose={handleFinish} >
            <h2>Sucess !!!</h2>
            <p>Your order has been submitted successfully.</p>
            <p>We will get back to you with more details via emails within the next few minutes.</p>
            <p className="modal-actions">
                <Button onClick= {handleFinish}>
                    Okay
                </Button>
            </p>
            </Modal>
    }

    return <Modal open={userProgressCtx.progress === 'checkout'} onClose={handleClose} >
        <form action={formAction} >
            <h2>Checkout</h2>
            <p>Total Amount: {currencyFormatter.format(cartTotal)}</p>

            <Input label="Your Name" id="name" type="text" />
            <Input label="E-mail Address" id="email" type="email" />
            <Input label="Street" id="street" type="text" />
            <div className="control-row">
                <Input label="Postal Code" id="postal-code" type="text" />
                <Input label="City" id="city" type="text" />
                
            </div>
    {error && <Error title="Failed To Submit Order" message={error} />}

            <p className="model-actions">
               {actions}
            </p>
        </form>
    </Modal>
}