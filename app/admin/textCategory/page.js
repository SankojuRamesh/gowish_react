import dynamic from "next/dynamic";
const DynamicttextCategoryPage = dynamic(() =>
  import("../../components/admin/textCategory")
);

const textCategoryPage = () => {
  return (
    <>
      <DynamicttextCategoryPage />
    </>
  );
};

export default textCategoryPage;
