import React from "react";
import { Title } from "../components/shared/Title";
const page = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-purple-700 via-pink-600 to-indigo-900 text-white p-4">
      <Title text="Bienvenido a Playtopia"/>
    </div>
  );
};

export default page;
