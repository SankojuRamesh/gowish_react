import dynamic from "next/dynamic";
const DynamicsubCategory = dynamic(() => import("../components/subCategory"));

const subCategory = () => {
  return (
    <>
      <DynamicsubCategory />
    </>
  );
};

export default subCategory;
