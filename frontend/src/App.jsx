import React from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import CreatePost from './pages/CreatePost.jsx'
import Feed from './pages/Feed.jsx'

const Layout = ({ children }) => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#0b1120] to-[#020617] text-white">

      {/* Navbar */}
      <header className="backdrop-blur-xl bg-blue-900/20 border-b border-blue-400/20 px-6 py-4 flex justify-between items-center max-w-md mx-auto rounded-b-3xl shadow-lg shadow-blue-900/30">

        <h1
          onClick={() => navigate('/feed')}
          className="text-2xl font-semibold tracking-wide cursor-pointer hover:text-blue-400 transition"
        >
          Post Hub
        </h1>

        <button
          onClick={() => navigate('/create-post')}
          className="bg-blue-600 px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 active:scale-95 transition shadow-lg shadow-blue-500/40"
        >
          + Create
        </button>

      </header>

      {/* Heading */}
      <div className="text-center mt-6">
        <h2 className="text-blue-300 tracking-widest uppercase text-sm">
          Welcome to
        </h2>
        <h1 className="text-3xl font-bold mt-1 tracking-wide text-blue-100">
          Post Hub
        </h1>
      </div>

      {/* Page Content */}
      <main className="mt-8 px-4 max-w-md mx-auto">
        {children}
      </main>

    </div>
  )
}

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/create-post" element={<CreatePost />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App