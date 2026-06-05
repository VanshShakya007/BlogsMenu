import React, { useContext } from "react";
import { appContext } from "../context/appContext";
function Pagination() {
    const { page, handlePageChange, totalPages } = useContext(appContext)
    return (
        <div className="w-full flex justify-center items-center border border-gray-300 fixed bottom-0 bg-white">
            <div className="flex flex-row justify-between w-11/12 max-w-[750px] py-2">
            <div className="flex gap-x-2">
{
                    page > 1 &&
                    <button className="rounded-sm bg-gray-100 border px-2" onClick={() => handlePageChange(page - 1)}>
                        Previous
                    </button>
                }
                {page < totalPages &&
                    (<button className="rounded-sm bg-gray-100 border px-2" onClick={() => handlePageChange(page + 1)}>
                        Next
                    </button>)
                }
               
            </div>
                 <p className="font-bold text-sm">
                    Page {page} of {totalPages}
                </p>
            </div>
        </div>
    )
}
export default Pagination