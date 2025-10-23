import dynamic from "next/dynamic";
const DynamicEmployee = dynamic(() =>
  import("../../components/admin/eManagement")
);

const employeManagement = () => {
  return (
    <>
      <DynamicEmployee />
    </>
  );
};

export default employeManagement;
