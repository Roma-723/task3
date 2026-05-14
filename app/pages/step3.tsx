"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Upload, Button, message } from "antd";
import type { UploadFile } from "antd";

import {
  UploadOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";

type Props = {
  setStep: React.Dispatch<React.SetStateAction<number>>;
};

const Step3 = ({ setStep }: Props) => {

  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm();

  const onSubmit = (data: any) => {

    console.log(data);

    message.success("Успешно отправлено");

    reset();

    setFileList([]);
  };

  return (
    <div className="w-full flex items-center justify-center">

      <div className="w-full max-w-125">

        <div className="flex items-center justify-between mb-8">

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-all"
          >
            <ArrowLeftOutlined />
          </button>

          <h1 className="text-3xl font-bold">
            Upload Video
          </h1>

          <div className="w-11" />

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>

            <input
              placeholder="Name"
              {...register("example", {
                required: "Input required",
              })}
              className="w-full h-13 border border-gray-300 rounded-2xl px-4 outline-none"
            />

            {errors.example && (
              <p className="text-red-500 text-sm mt-2">
                {String(errors.example.message)}
              </p>
            )}

          </div>

          <div>

            <Upload
              beforeUpload={(file) => {

                setValue("video", file);

                return false;
              }}

              fileList={fileList}

              onChange={({ fileList }) =>
                setFileList(fileList)
              }

              maxCount={1}
            >
              <Button
                icon={<UploadOutlined />}
                className="w-full h-13"
              >
                Select Video
              </Button>
            </Upload>

            <input
              type="hidden"
              {...register("video", {
                required: "Video required",
              })}
            />

            {errors.video && (
              <p className="text-red-500 text-sm mt-2">
                {String(errors.video.message)}
              </p>
            )}

          </div>

          <button
            type="submit"
            className="w-full h-13 bg-blue-500 hover:bg-blue-600 transition-all text-white font-bold rounded-2xl"
          >
            Отправить
          </button>

        </form>

      </div>

    </div>
  );
};

export default Step3;