import React from "react";
import { NavLink } from "react-router-dom";

function BlogDetails({ post }) {
    if (!post) return null;

    return (
        <div className="blog-post-card">
            <NavLink to={`/blog/${post.id}`}>
                <span className="post-title">{post.title}</span>
            </NavLink>
            <p className="post-metadata">
                By <span className="post-author">{post.author}</span> on{" "}
                {post.category && (
                    <NavLink to={`/categories/${post.category.replaceAll(" ", "-")}`}>
                        <span className="post-category">{post.category}</span>
                    </NavLink>
                )}
            </p>
            <p className="post-date">Posted on {post.date}</p>
            <p className="post-content">{post.content}</p>
            <div className="post-tags-container">
                {post.tags?.map((tag, index) => (
                    <NavLink key={index} to={`/tags/${tag.replaceAll(" ", "-")}`}> 
                        <span className="post-tag">{`#${tag}`}</span>
                    </NavLink>
                ))}
            </div>
        </div>
    );
}

export default BlogDetails;