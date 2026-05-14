"use client";

import React, { useState } from "react";

type Props = {
  setStep: React.Dispatch<React.SetStateAction<number>>;
};

const Step1 = ({ setStep }: Props) => {

  const [step1, useStep1] = useState("Admin");

  return (
    <div className="w-full flex items-center justify-center">

      <div className="w-full max-w-[450px]">

        <h1 className="text-3xl font-bold text-center">
          Choose Role
        </h1>

        <p className="text-gray-500 text-center mt-2 mb-8">
          Select your account type
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 shadow-sm">

          <select
            value={step1}
            onChange={(e) => useStep1(e.target.value)}
            className="w-full h-[55px] px-4 border-2 border-gray-200 rounded-2xl outline-none focus:border-blue-500 bg-white text-lg font-medium transition-all"
          >
            <option value="Admin">
              Admin
            </option>

            <option value="User">
              User
            </option>
          </select>

          <button
            onClick={() => setStep(2)}
            className="w-full h-[55px] mt-6 bg-gradient-to-r from-blue-500 to-blue-600  text-white font-bold rounded-2xl shadow-lg"
          >
            Continue
          </button>

        </div>

      </div>

    </div>
  );
};

export default Step1;