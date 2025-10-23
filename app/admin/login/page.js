import dynamic from "next/dynamic";
const DynamicTemplete = dynamic(() => import("../../components/admin/login"));

const templeteDesigns = () => {
  return (
    <>
      <DynamicTemplete />
    </>
  );
};

export default templeteDesigns;
