import dynamic from "next/dynamic";
const DynamictempleDesigns = dynamic(() =>
  import("../../components/admin/templeteDesigns")
);

const templeDesigns = () => {
  return (
    <>
      <DynamictempleDesigns />
    </>
  );
};

export default templeDesigns;
