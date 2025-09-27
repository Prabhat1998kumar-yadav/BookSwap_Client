import React, { useEffect, useState } from 'react'
import axiosClient from '../../utils/axiosClient';

function Home() {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        axiosClient.get("/book").then(res => setBooks(res.data));
    }, []);

    const requestBook = async (bookId) => {
        await axiosClient.post("/request", { book: bookId });
        alert("Request sent!");
    };
  return (
         <div>
            <h2>Books</h2>
            {books.map(b => (
                <div key={b._id}>
                    <h3>{b.title}</h3>
                    <p>{b.author}</p>
                    <button onClick={() => requestBook(b._id)}>Request</button>
                </div>
            ))}
        </div>
  )
}

export default Home