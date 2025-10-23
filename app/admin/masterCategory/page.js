import dynamic from "next/dynamic";
const DynamictemasterCategoryPage = dynamic(() =>
  import("../../components/admin/masterCategory")
);

const masterCategoryPage = () => {
  return (
    <>
      <DynamictemasterCategoryPage />
    </>
  );
};

export default masterCategoryPage;
