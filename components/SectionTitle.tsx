import React from "react";

const SectionTitle = ({ title, path }: { title: string; path: string }) => {
  return (
    <div className="h-[200px] border-b py-8 items-center  justify-center flex border-white bg-white mb-2 max-sm:h-[200px] max-sm:pt-16">
      <h1 className="section-title-title text-7xl text-center  max-sm:text-5xl text-blue-500 max-sm:mb-2">
        {title}
      </h1>
      {/* <p className="section-title-path text-xl text-center max-sm:text-xl text-white">
        {path}
      </p> */}
    </div>
  );
};

export default SectionTitle;
