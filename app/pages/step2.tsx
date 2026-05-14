import React, { useState } from "react";
import {
  ArrowLeftOutlined,
} from "@ant-design/icons";

type Props = {
  setStep: React.Dispatch<React.SetStateAction<number>>;
};

const Step2 = ({ setStep }: Props) => {

  const [step2, useStep2] = useState("Video");

  return (
    <div className="w-full flex items-center justify-center">

      <div className="w-full max-w-125">

        <div className="flex items-center justify-between mb-8">

          <button
            onClick={() => setStep(1)}
            className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-all"
          >
            <ArrowLeftOutlined />
          </button>

          <h1 className="text-3xl font-bold">
            Media Type
          </h1>

          <div className="w-11" />

        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 shadow-sm">

          <p className="text-gray-500 mb-4">
            Select upload type
          </p>

          <select
            value={step2}
            onChange={(e) => useStep2(e.target.value)}
            className="w-full h-13 px-4 border-2 border-gray-200 rounded-2xl outline-none focus:border-blue-500 bg-white text-lg font-medium transition-all"
          >
            <option value="Video">
              Video
            </option>

            <option value="Image">
              Image
            </option>
          </select>

          <button
            onClick={() => setStep(3)}
            className="w-full h-13 mt-6 bg-linear-to-r from-blue-500 to-blue-600 hover:scale-[1.02] active:scale-[0.98] transition-all text-white font-bold rounded-2xl shadow-lg"
          >
            Continue
          </button>

        </div>

      </div>

    </div>
  );
};

export default Step2;