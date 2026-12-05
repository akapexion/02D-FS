import React, { useState } from 'react'
import axios from 'axios'

const FeedbackForm = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const BASE_URL = "http://localhost:3000";

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(`${BASE_URL}/addfeedback`, {
                name, 
                email, 
                message
            });
            console.log(response);
            setName("");
            setEmail("");
            setMessage("");
        }
        catch (err) {
            console.log(err);
        }

    }


    return (
        <>
            <div className='flex flex-col justify-self-center'>
                <h1 className='font-bold text-2xl'>Feedback</h1>
                <form onSubmit={handleSubmit}>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Name</legend>
                        <input type="text" className="input" placeholder="My awesome page" value={name} onChange={(e) => setName(e.target.value)} />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email</legend>
                        <input type="text" className="input" placeholder="My awesome page" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Message</legend>
                        <textarea className="textarea" placeholder="Bio" value={message} onChange={(e) => setMessage(e.target.value)} ></textarea>
                    </fieldset>

                    <button className="btn btn-primary">SEND</button>

                </form>
            </div>

        </>
    )
}

export default FeedbackForm