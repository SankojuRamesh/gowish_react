import dynamic from "next/dynamic";
const DynamicaddControlCategoryPage = dynamic(() =>
  import("../../components/admin/addControl")
);

const addControlCategoryPage = () => {
  return (
    <>
      <DynamicaddControlCategoryPage />
    </>
  );
};

export default addControlCategoryPage;
