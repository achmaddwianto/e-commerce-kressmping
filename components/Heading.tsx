import React from "react";

const Heading = ({ title }: { title: string }) => {
  return (
    <h2 className="text-white text-2xl font-extrabold text-center mt-10 max-lg:text-5xl">
      {title}
    </h2>
  );
};

export default Heading;
