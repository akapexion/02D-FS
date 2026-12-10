import axios from 'axios';
import React, { useEffect, useState } from 'react'

const RecordedFeedbacks = () => {

    const [allFeedbacks, setAllFeedbacks] = useState([]);
    const BASE_URL = "http://localhost:3000";

    const fetchFeedbacks = async () => {
        try {
            const response = await axios.get(`${BASE_URL}/feedbacks`);
            console.log(response.data.feedbacks);
            setAllFeedbacks(response.data.feedbacks);
        }
        catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        fetchFeedbacks();
    }, []);

    return (
        <>
            <div className="grid md:grid-cols-3 grid-cols-1 place-items-center p-24 gap-36">

                {allFeedbacks.length > 0 ? allFeedbacks.map((af) => (
                    <div className="card card-border bg-base-100 w-96">
                        <div className="card-body">
                            <h2 className="card-title">{af.name}</h2>
                            <p>{af.email}</p>
                            <p>{af.message}</p>
                            <div className="card-actions justify-end">
                                <button className="btn btn-primary">Buy Now</button>
                            </div>
                        </div>
                    </div>
                )) :
                    <p>No Feedbacks</p>
                }
            </div>
        </>
    )
}

export default RecordedFeedbacks