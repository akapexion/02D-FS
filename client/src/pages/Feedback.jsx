import React, { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast';

const Feedback = () => {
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

            toast.success(response.data.message);
        }
        catch (err) {
            console.log(err);
            toast.error(err);
        }

    }


    return (
        <>

            <div
                className="hero h-[300px]"
                style={{
                    backgroundImage:
                        "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold">Feedback</h1>
                    </div>
                </div>
            </div>

            <div className='grid md:grid-cols-2 grid-cols-1 place-items-center py-24'>
                <div className="image-container">
                    <img src="/feedback.jpg" alt="" />
                </div>

                <div className='flex flex-col justify-self-center w-[100%]'>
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
            </div>



        </>
    )
}

export default Feedback