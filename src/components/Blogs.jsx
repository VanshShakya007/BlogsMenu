import React, { useContext } from "react";
import Spinner from "./Spinner";
import { appContext } from "../context/appContext";
function Blogs() {
    const { posts, loading } = useContext(appContext)
    console.log("Printing inside blogs component")
    console.log(posts)
    return (
        <div className="py-3 flex flex-col gap-y-7 w-full max-w-[750px] mt-[60px] justify-center items-center">
            {
                loading ? (<Spinner />) : (
                    posts.length === 0 ? (<div>
                        <p>No posts found</p>
                    </div>) :
                        (posts.map((post) => (
                            <div key={post.id}>
                                <p className="font-bold text-lg">{post.title}</p>
                                <p className="text-[12px]">
                                    By <span className="italic font-bold"> {post.author}</span> on <span className="underline font-bold">{post.category}</span>
                                </p>

                                <p className="text-[12px]">Posted on {post.date}</p>
                                <p className="py-2 text-[14px] mt-[10px]">{post.content}</p>
                                <br />
                                <div>
                                    {post.tags.map((tag, index) => {
                                        return <span className="p-1 text-blue-800 underline cursor-pointer" key={index}>{`#${tag}`}</span>
                                    })}
                                </div>
                            </div>
                        )))
                )
            }
        </div>
    )
}
export default Blogs