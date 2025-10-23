import dynamic from "next/dynamic";
const DynamicdiscountCategoryPage = dynamic(() =>
  import("../../components/admin/discountCategory")
);

const discountCategoryPage = () => {
  return (
    <>
      <DynamicdiscountCategoryPage />
    </>
  );
};

export default discountCategoryPage;
