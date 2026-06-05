import { useContext, useEffect, useState } from 'react'
import React from 'react'
import './App.css'
import Blogs from './components/Blogs'
import Header from './components/Header'
import Pagination from './components/Pagination'
import { appContext } from './context/appContext'


function App() {
   const{fetchBlogPosts}=useContext(appContext)
   useEffect(()=>{
    fetchBlogPosts()
   },[])
  return (
    <div className='ww-full h-full flex flex-col gap-y-1 justify-center items-center'>
<Header/>
<Blogs/>
<Pagination/>
    </div>
  )
}
export default App
