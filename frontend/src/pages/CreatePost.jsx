import React from 'react'
import axios from "axios"
import { useNavigate } from "react-router-dom"

const CreatePost = () => {

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        try {
            await axios.post("http://localhost:3000/create-post", formData)
            navigate("/feed")
        } catch (err) {
            console.log(err)
            alert("Error creating post")
        }
    }

    return (
        <section className='min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#172554] to-[#1e3a8a] px-4'>

            <div className='bg-blue-900/20 backdrop-blur-xl border border-blue-300/20 shadow-xl shadow-blue-900/40 rounded-3xl p-8 w-full max-w-md'>

                <h1 className='text-2xl font-bold text-center text-blue-100 mb-6 tracking-wide'>
                    Create Post
                </h1>

                <form onSubmit={handleSubmit} className='flex flex-col gap-5'>

                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                        className='bg-blue-950/40 text-blue-100 border border-blue-400/30 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
                        required
                    />

                    <input
                        type="text"
                        name='caption'
                        placeholder='Enter caption'
                        required
                        className='bg-blue-950/40 text-blue-100 placeholder-blue-300 border border-blue-400/30 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'
                    />

                    <button
                        type='submit'
                        className='bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition duration-300 shadow-lg shadow-blue-500/40'
                    >
                        Submit
                    </button>

                </form>

            </div>

        </section>
    )
}

export default CreatePost