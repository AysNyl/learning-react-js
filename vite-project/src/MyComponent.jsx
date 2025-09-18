import React, {useState} from "react";

function MyComponent(){

    const [name, setName] = useState("Guest");
    const [quantity, setQuantity] = useState(0);
    const [comment, setComment] = useState("");
    const [payment, setPayment] = useState("");
    const [shipping, setShipping] = useState("");

    function handleNameChange(event){
        setName(event.target.value);
    }

    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }

    function handleCommentChange(event){
        setComment(event.target.value);
    }

    function handlePaymentChange(event){
        setPayment(event.target.value);
    }

    function handleShippingChange(event){
        setShipping(event.target.value);
    }

    return (
        <div>
            <input type="text" value={name} onChange={handleNameChange}/>
            <p>Name: {name}</p>
            
            <input type="number" value={quantity} onChange={handleQuantityChange}/>
            <p>Quanity: {quantity}</p>

            <input type="text" value={comment} onChange={handleCommentChange}
            placeholder="Enter deliver instructions"/>
            <p>Comment: {comment}</p>

            <select name="payment" id="payment" value={payment} onChange={handlePaymentChange}>
                <option value="">Select an option</option>
                <option value="Visa">Visa</option>
                <option value="MasterCard">MasterCard</option>
                <option value="Gift Card">Gift Card</option>
            </select>
            <p>Payment: {payment}</p>

            <label htmlFor="Delivery">
                <input id="Delivery" type="radio" value="Delivery"
                checked={shipping === "Delivery"}
                onChange={handleShippingChange}/>
                Delivery
            </label>
            <br/>
            <label htmlFor="On Pickup">
                <input id="On Pickup" type="radio" value="On Pickup"
                checked={shipping === "On Pickup"}
                onChange={handleShippingChange}/>
                On Pickup
            </label>
            <p>Shipping: {shipping}</p>
        </div>
    )
}
export default MyComponent