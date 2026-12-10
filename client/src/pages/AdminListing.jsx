import axios from 'axios';
import React, { useEffect, useState } from 'react'

const AdminListing = () => {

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
            <div className="overflow-x-auto rounded-box bg-base-100 w-[700px] justify-self-center my-36">
                <h1 className='text-center font-bold text-3xl mb-4'>Feedback List</h1>
                <table className="table border border-base-content/5">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Index</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Message</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>

                        {allFeedbacks.length > 0 ? allFeedbacks.map((af, index) => (
                            <tr>
                                <th>{index + 1}</th>
                                <td> {af.name}  </td>
                                <td>{af.email}</td>
                                <td>{af.message}</td>
                                <td>
                                    <button className="btn btn-soft btn-info">Edit</button>
                                    <button className="btn btn-soft btn-error">Delete</button>

                                </td>
                            </tr>

                        )) :
                            <tr>
                                <td colSpan={4}>No Feedbacks</td>
                            </tr>
                        }


                    </tbody>
                </table>
            </div>
        </>
    )
}

export default AdminListing