// onChange = event handler used primarily with from elements
// ex. <input>, <textarea>, <select>, <radio>
//  triggers a function everytime the value of the input changes

import React, { useState } from 'react';

function MyComponent() {

    const [name, setName] = useState("guest");
    const [quantity, setQuantity] = useState(0);
    const [comment, setComment] = useState("leave your comment");
    const [payment, setPayment] = useState("");
    const [Shipping, setShipping] = useState("Deliver");

    function handleNameChange(event) {
        setName(event.target.value);
    }

    function handleQuantityChange(event) {
        setQuantity(event.target.value);
    }

    function hangleCommentChange(event) {
        setComment(event.target.value);
    }

    function HandlesPaymentChange(event) {
        setPayment(event.target.value);
    }

    function handleShippingChange(event) {
        setShipping(event.target.value);
    }

    return (<div>
        <input value={name} onChange={handleNameChange} />
        <p>Name: {name}</p>
        <input value={quantity} onChange={handleQuantityChange} type="number" />
        <p>Quantity:{quantity}</p>
        <textarea value={comment} onChange={hangleCommentChange}
            placeholder="Enter Delivery instruction " />
        <p>comment: {comment}</p>
        <select value={payment} onChange={HandlesPaymentChange}>
            <option value="">Select an options</option>
            <option value="Visa">Visa</option>
            <option value="MasterCard">MasterCard</option>
            <option value="GiftCard">GiftCard</option>
        </select>
        <p>payment: {payment}</p>

        <label>
            <input type='radio' value="Pick Up"
                checked={Shipping === "Pick Up"}
                onChange={handleShippingChange} />
            Pick Up
        </label>
        <label>
            <input type='radio' value="Deliver"
                checked={Shipping === "Deliver"}
                onChange={handleShippingChange} />
            Deliver
        </label>
        <p>shipping: {Shipping}</p>
    </div>);
}
export default MyComponent