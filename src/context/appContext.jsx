import { createContext, useState } from "react";
import { baseUrl } from "../baseUrl";

export const appContext = createContext();

export default function AppContextProvider({ children }) {
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(null);

    async function fetchBlogPosts(page = 1, tag = null, category = null) {
        setLoading(true);
        // Base URL ke aage hum direct query parameters lagayenge
        let url = `${baseUrl}?page=${page}`;
        
        if (tag) {
            url += `&tag=${tag}`;
        }
        if (category) {
            url += `&category=${category}`;
        }
        
        try {
            const result = await fetch(url);
            const data = await result.json();
            setPage(data.page);
            setPosts(data.posts || []);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error("Error in fetching data:", error);
            setPage(1);
            setPosts([]);
            setTotalPages(null);
        }
        setLoading(false);
    }

    function handlePageChange(page) {
        setPage(page);
        fetchBlogPosts(page);
    }

    const value = {
        posts,
        setPosts,
        loading,
        setLoading,
        page,
        setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        handlePageChange
    };

    return (
        <appContext.Provider value={value}>
            {children}
        </appContext.Provider>
    );
}