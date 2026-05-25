/* eslint-disable react/prop-types */
import React from "react";

const Pagination = ({ page, setPage, totalPages }) => {

    console.log(page,);
    console.log(setPage);
    console.log(totalPages);
  return (
    <div style={{ marginTop: "20px" }}>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;