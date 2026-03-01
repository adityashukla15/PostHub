import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {

    const [posts, setPosts] = useState([])

    useEffect(() => {
        axios.get("http://localhost:3000/posts")
            .then((res) => {
                setPosts(res.data.posts)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])

    return (
        <section className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#172554] to-[#1e3a8a] py-10 px-4">

            <h1 className="text-3xl font-semibold text-center text-blue-100 mb-10 tracking-wide">
                Feed
            </h1>

            {posts.length > 0 ? (

                <div className="flex flex-col gap-8 max-w-sm mx-auto">

                    {posts.map((post) => (
                        <div
                            key={post._id}
                            className="bg-blue-900/20 backdrop-blur-xl border border-blue-300/20 rounded-3xl overflow-hidden shadow-lg shadow-blue-900/30 transition duration-300 hover:scale-[1.02] hover:shadow-blue-500/30"
                        >
                            <img
                                src={post.image}
                                alt={post.caption}
                                className="w-full h-72 object-cover"
                            />

                            <div className="p-5">
                                <p className="text-blue-100 text-sm leading-relaxed">
                                    {post.caption}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>

            ) : (

                <div className="flex justify-center items-center mt-20">
                    <h1 className="text-blue-200 text-lg">
                        No posts available
                    </h1>
                </div>

            )}

        </section>
    )
}

export default Feed