import React, { useContext } from "react";
import { appContext } from "../context/appContext";

function Pagination() {
    const { page, handlePageChange, totalPages } = useContext(appContext);
    
    return (
        <div className="pagination-container">
            <div className="pagination-content-inner">
                <div className="pagination-buttons">
                    {page > 1 && (
                        <button onClick={() => handlePageChange(page - 1)}>
                            Previous
                        </button>
                    )}
                    {page < totalPages && (
                        <button onClick={() => handlePageChange(page + 1)}>
                            Next
                        </button>
                    )}
                </div>
                <p>
                    Page {page} of {totalPages}
                </p>
            </div>
        </div>
    );
}

export default Pagination;