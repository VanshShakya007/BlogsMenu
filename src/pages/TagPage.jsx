import React from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import Header from "../components/Header";
import Pagination from "../components/Pagination";
import Blogs from "../components/Blogs";

function TagPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const tag = location.pathname.split("/").at(-1);
    
    return (
        <div className="wrapper">
            <Header />
            <div className="page-navigation-bar">
                <button className="back-button" onClick={() => navigate(-1)}>
                    Back
                </button>
                <h2>
                    Blogs Tagged <span className="highlight-text">#{tag}</span>
                </h2>
            </div>
            <Blogs />
            <Pagination />
        </div>
    );
}

export default TagPage;