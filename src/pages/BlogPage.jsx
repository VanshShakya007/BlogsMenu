import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"; 
import { appContext } from "../context/appContext";
import BlogDetails from "../components/BlogDetails";
import Header from "../components/Header";

function BlogPage() {
    const [blog, setBlog] = useState(null);
    const [relatedblogs, setRelatedBlogs] = useState([]);
    
    const location = useLocation();
    const navigate = useNavigate();
    
    const { setLoading, loading } = useContext(appContext);
    const blogId = location.pathname.split("/").at(-1);

    async function fetchRelatedBlogs() {
        setLoading(true);
        let url = `https://codehelp-apis.vercel.app/api/get-blog?blogId=${blogId}`;
        try {
            const res = await fetch(url);
            const data = await res.json();
            setBlog(data.blog || null);
            setRelatedBlogs(data.relatedBlogs || []);
        } catch (error) {
            console.error("Error fetching single blog views:", error);
            setBlog(null);
            setRelatedBlogs([]);
        }
        setLoading(false);
    }

    useEffect(() => {
        if (blogId) {
            fetchRelatedBlogs();
        }
    }, [location.pathname]);

    return (
        <div className="wrapper">
            <Header />
            
            <div className="blog-page-container">
                <div className="w-full mb-4">
                    <button className="back-button" onClick={() => navigate(-1)}>
                        Back
                    </button>
                </div>
                
                {loading ? (
                    <div className="spinner"></div>
                ) : blog ? (
                    <div className="w-full">
                        <BlogDetails post={blog} />
                        
                        <h2 className="text-2xl font-extrabold my-6 text-left border-b pb-2">
                            Related Blogs
                        </h2>
                        
                        <div className="flex flex-col gap-y-10">
                            {relatedblogs.map((post) => (
                                <BlogDetails key={post.id || post._id} post={post} />
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="w-full text-center py-8">
                        <p className="text-gray-500 font-semibold">No Blog Found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
export default BlogPage