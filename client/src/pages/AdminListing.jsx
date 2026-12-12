import axios from 'axios';
import React, { useEffect, useState } from 'react'

const AdminListing = () => {

    const [allFeedbacks, setAllFeedbacks] = useState([]);
    const [editingID, setEditingID] = useState(null);

    const [editFeedback, setEditFeedback] = useState({});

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

    const handleEdit = (af) => {
        setEditingID(af._id);

        setEditFeedback(af);
    }

    const saveEdit = async (id) => {
        try {
            const response = await axios.put(`${BASE_URL}/feedbacks/${id}`, {
                editFeedback
            });

            console.log(response);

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
                            <tr key={af._id}>
                                <th>{index + 1}</th>
                                <td> {
                                    editingID == af._id ?
                                        <input type="text" className='border border-gray-300 p-3' value={editFeedback.name} onChange={(e) => setEditFeedback({ ...editFeedback, name: e.target.value })} />
                                        :
                                        af.name
                                }  </td>
                                <td>{
                                    editingID == af._id ?
                                        <input type="text" className='border border-gray-300 p-3' value={editFeedback.email} onChange={(e) => setEditFeedback({ ...editFeedback, email: e.target.value })} />
                                        :
                                        af.email
                                }</td>
                                <td>{
                                    editingID == af._id ?
                                        <input type="text" className='border border-gray-300 p-3' value={editFeedback.name} onChange={(e) => setEditFeedback({ ...editFeedback, message: e.target.value })} />
                                        :
                                        af.message

                                }</td>
                                <td>

                                    {
                                        editingID == af._id ?
                                            <>
                                                <button onClick={() => saveEdit(af._id)} className="btn btn-soft btn-success">Save</button>
                                                <button className="btn btn-soft btn-warning" onClick={() => setEditingID(null)}>Cancel</button>
                                            </>
                                            :
                                            <>
                                                <button onClick={() => handleEdit(af)} className="btn btn-soft btn-info">Edit</button>
                                                <button className="btn btn-soft btn-error">Delete</button>
                                            </>
                                    }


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