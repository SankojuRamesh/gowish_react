import dynamic from "next/dynamic";
const DynamictesubCategoryPage = dynamic(() =>
  import("../../components/admin/subCategory")
);

const subCategoryPage = () => {
  return (
    <>
      <DynamictesubCategoryPage />
    </>
  );
};

export default subCategoryPage;
