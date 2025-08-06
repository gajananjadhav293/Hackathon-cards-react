import React from "react";

function Heading({ headingTitle }) {
  return (
    <h1
      className={`text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 `}
    >
      {headingTitle}
    </h1>
  );
}

export default Heading;
