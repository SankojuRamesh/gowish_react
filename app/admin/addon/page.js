import dynamic from "next/dynamic";
const DynamicaddonCategoryPage = dynamic(() =>
  import("../../components/admin/addon")
);

const addonCategoryPage = () => {
  return (
    <>
      <DynamicaddonCategoryPage />
    </>
  );
};

export default addonCategoryPage;
