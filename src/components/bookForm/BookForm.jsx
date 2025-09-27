import React, { useState } from 'react'
import axiosClient from '../../utils/axiosClient';

function BookForm() {
   const [form, setForm] = useState({ title: "", author: "", condition: "", image: "" });

    const handleSubmit = async e => {
        e.preventDefault();
        await axiosClient.post("/book", form);
        alert("Book added!");
    };
  return (
    <form onSubmit={handleSubmit}>
            <input placeholder="Title" onChange={e => setForm({ ...form, title: e.target.value })} />
            <input placeholder="Author" onChange={e => setForm({ ...form, author: e.target.value })} />
            <input placeholder="Condition" onChange={e => setForm({ ...form, condition: e.target.value })} />
            <input placeholder="Image URL" onChange={e => setForm({ ...form, image: e.target.value })} />
            <button>Add Book</button>
        </form>
  )
}

export default BookForm