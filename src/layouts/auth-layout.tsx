import { Outlet } from "react-router-dom";

const AuthenticationLayout = () => {
  return (
    <div className="w-screen h-screen overflow-hidden flex items-center justify-center relative">
         <img
        src="/assets/img/bg.jpg"
        className="absolute w-full h-full object-cover opacity-6bg0"
        alt=""
      />
      <Outlet />
    </div>
  );
};

export default AuthenticationLayout;