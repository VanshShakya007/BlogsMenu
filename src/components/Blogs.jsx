import React, { useContext } from "react";
import Spinner from "./Spinner";
import { appContext } from "../context/appContext";
import BlogDetails from "./BlogDetails";


function Blogs() {
    const { posts, loading } = useContext(appContext);
    
    console.log("Printing inside blogs component", posts);
    
    return (
        <div className="blogs-wrapper-list">
            {loading ? (
                <Spinner />
            ) : posts.length === 0 ? (
                <div className="no-posts-found">
                    <p>No posts found</p>
                </div>
            ) : (
                posts.map((post) => (
                    <BlogDetails key={post.id} post={post} /> 
                ))
            )}
        </div>
    );
}

export default Blogs;