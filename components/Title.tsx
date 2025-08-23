"use client";

const Title = ({ theTitle }: {theTitle: string}) => {

  return (
    <div className="flex flex-col items-center my-10 w-fit h-fit">
      <h1 className="title-gradient">{theTitle}</h1>
      <span className="w-10 h-1 rounded-full bg-amber-700"/>
    </div>
  );
};

export default Title;
