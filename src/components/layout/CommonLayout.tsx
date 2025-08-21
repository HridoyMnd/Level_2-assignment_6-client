import Footer from "@/components/my_components/Footer";
import Navbar from "@/components/my_components/Navbar";
import type { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

const CommonLayout = ({ children }: IProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="grow">{children}</div>
      <Footer />
    </div>
  );
};

export default CommonLayout;
