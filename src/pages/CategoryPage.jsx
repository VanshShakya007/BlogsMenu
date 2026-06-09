import React from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import Header from "../components/Header";
import Pagination from "../components/Pagination";
import Blogs from "../components/Blogs";

function CategoryPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const category = location.pathname.split("/").at(-1);

    return (
        <div className="wrapper">
            <Header />
            <div className="page-navigation-bar">
                <button className="back-button" onClick={() => navigate(-1)}>
                    Back
                </button>
                <h2>
                    Blogs on <span className="highlight-text">{category.replace("-", " ")}</span>
                </h2>
            </div>
            <Blogs />
            <Pagination />
        </div>
    );
}

export default CategoryPage;