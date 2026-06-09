import { useContext, useEffect } from 'react'
import React from 'react'
import './App.css'
import { useLocation, Routes, Route, useSearchParams } from 'react-router-dom'
import Home from './pages/Home'
import BlogPage from './pages/BlogPage'
import TagPage from './pages/TagPage'
import CategoryPage from './pages/CategoryPage'
import { appContext } from './context/appContext'

function App() {
   const [searchParams] = useSearchParams()
   const location = useLocation()
   const { fetchBlogPosts } = useContext(appContext)

   useEffect(() => {
      const page = searchParams.get("page") ?? 1
      
      if (location.pathname.includes("/blog/")) {
         return; 
      }

      if (location.pathname.includes("tags")) {
         const tag = location.pathname.split("/").at(-1).replace("-", " ")
         fetchBlogPosts(Number(page), tag)
      } 
      else if (location.pathname.includes("categories")) {
         const category = location.pathname.split("/").at(-1).replace("-", " ")
         fetchBlogPosts(Number(page), null, category)
      } 
      else {
         fetchBlogPosts(Number(page))
      }
   }, [location.pathname, location.search])

   return (
      <Routes>
         <Route path="/" element={<Home/>} />
         <Route path="/blog/:blogId" element={<BlogPage/>} />
         <Route path="/tags/:tag" element={<TagPage/>} />
         <Route path="/categories/:category" element={<CategoryPage/>} />
      </Routes>
   )
}

export default App