import React from "react";
import Blogs from "../components/Blogs";
import Header from "../components/Header";
import Pagination from "../components/Pagination";
function Home() {
    return (
        <div className="w-full h-full flex flex-col gap-y-1 justify-center items-center">
            <Header/>
            <div className="w-11/12 max-w-[650px] py-8 flex flex-col gap-y-7 mt-[60px] mb-[70px]">
                <Blogs/>
            </div>
            <Pagination/>
        </div>
    );
}
export default Home