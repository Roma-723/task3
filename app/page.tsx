"use client"
import { useState } from "react"
import { Steps } from "antd"
import Step1 from "./pages/step1"
import Step2 from "./pages/step2"
import Step3 from "./pages/step3"
export default function Home() {

  const [step, setStep] = useState(1)
  const items = [
    {
      title: "Account",
      description: "Choose role",
    },
    {
      title: "Media",
      description: "Select type",
    },
    {
      title: "Upload",
      description: "Send file",
    },
  ]

  return (
    <div className="w-full h-screen bg-liner-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center p-5">
      <div className="w-full max-w-212 bg-white/80 backdrop-blur-lg border border-white/40 rounded-[35px] shadow-2xl p-10">
        <div className="mb-14">
          <h1 className="text-4xl font-bold text-center">
            Multi Step Form
          </h1>
        </div>
        <Steps
          current={step - 1}
          items={items}
        />
        <div className="mt-14 min-h-80 flex items-center justify-center">
          {step === 1 && (
            <Step1 setStep={setStep} />
          )}
          {step === 2 && (
            <Step2 setStep={setStep} />
          )}
          {step === 3 && (
            <Step3 setStep={setStep} />
          )}  
        </div>
      </div>
    </div>
  )
}