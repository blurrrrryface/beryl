import { useDropzone } from "react-dropzone";
import { useForm, useFieldArray } from "react-hook-form";
import { useState } from "react";
import { BsImage, BsChevronDown } from "react-icons/bs";
import { BsTrash } from "react-icons/bs";

export default function ItemData({ onSaveVariant }) {
  const { register, handleSubmit, control, reset } = useForm({
    defaultValues: {
      productName: "",
      category: "",
      brand: "",
      color: "black",
      description: "",
      basePrice: "",
      discountPrice: "",
      isSale: false,
      isFavor: false,
      variants: [{ size: "xs", quantity: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });

  //drad&drop field for images
  const [images, setImages] = useState([]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [],
    },
    onDrop: (acceptedFiles) => {
      const updatedFiles = acceptedFiles.map((file) =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
        }),
      );

      setImages((prev) => [...prev, ...updatedFiles]);
    },
  });

  const files = images.map((file, idx) => (
    <div
      key={`${file.path}-${idx}`}
      className="py-6 flex flex-col items-center p-4 justify-center w-36 h-36 rounded-[20px] border border-gray-300   text-gray-300 text-[14px] text-center"
    >
      <img className="h-18 w-18 object-cover" src={file.preview}></img>
      <p className="text-[10px]">{file.path}</p>
    </div>
  ));

  const onSubmit = (data) => {
    const sizeObject = data.variants.reduce((acc, variant) => {
      if (variant.size && variant.quantity !== "") {
        acc[variant.size] = Number(variant.quantity);
      }
      return acc;
    }, {});

    const payload = {
      id: crypto.randomUUID(),
      productName: data.productName,
      category: data.category,
      brand: data.brand,
      color: data.color,
      description: data.description,
      basePrice: Number(data.basePrice),
      discountPrice: Number(data.discountPrice),
      isSale: Number(data.discountPrice) > 0,
      images: images,
      sizes: sizeObject,
    };

    onSaveVariant(payload);

    reset();
    setImages([]);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="w-full bg-gray-100 border border-gray-300 mt-4">
        <h1 className="text-2xl font-semibold px-6 py-3">Add New Product</h1>
      </div>
      <div className="border border-gray-300 px-6 py-3">
        <div className="flex items-start gap-8">
          <div className="w-full">
            <h2 className="text-[20px] font-semibold mt-6  mb-4">
              Product Information
            </h2>
            <div>
              <div>
                <div className="w-full grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-2">
                    Product Name
                    <input
                      type="text"
                      placeholder="Summer Dress"
                      {...register("productName", { required: true })}
                      className="bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
                    ></input>
                  </label>
                  <label className=" flex flex-col gap-2">
                    Category
                    <input
                      type="text"
                      placeholder="Dresses"
                      {...register("category", { required: true })}
                      className="bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
                    ></input>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-4 my-4">
                  <label className="flex flex-col gap-2">
                    Brand
                    <input
                      type="text"
                      placeholder="Zara"
                      {...register("brand", { required: true })}
                      className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
                    ></input>
                  </label>
                  <label className="flex flex-col gap-2">
                    Color
                    <div className="relative">
                      <select
                        {...register("color", { required: true })}
                        className="appearance-none w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 pl-4 pr-10 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition cursor-pointer"
                      >
                        <option value="black">Black</option>
                        <option value="red">Red</option>
                        <option value="green">Green</option>
                        <option value="yellow">Yellow</option>
                        <option value="blue">Blue</option>
                        <option value="magenta">Magenta</option>
                        <option value="cyan">Cyan</option>
                        <option value="white">White</option>
                      </select>
                      <BsChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm"></BsChevronDown>
                    </div>
                  </label>
                </div>
              </div>

              <label className="flex flex-col gap-2">
                Description
                <textarea
                  rows="6"
                  cols="40"
                  {...register("description", { required: true })}
                  placeholder="Write a description"
                  className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 pt-4 pb-32 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
                ></textarea>
              </label>
            </div>
            <div className="my-6">
              <h2 className="text-[20px] font-semibold mb-4">Pricing</h2>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col gap-2">
                  Base Price
                  <input
                    type="number"
                    min="0"
                    {...register("basePrice", { required: true })}
                    placeholder="0"
                    className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
                  ></input>
                </label>
                <label className="flex flex-col gap-2">
                  Discount Price
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    {...register("discountPrice")}
                    className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
                  ></input>
                </label>
              </div>
            </div>
          </div>
          <div className="w-1/2">
            <h2 className="text-[20px] font-semibold my-6">Product Image</h2>

            <div className="flex items-start gap-4">
              <div
                {...getRootProps({
                  className:
                    "cursor-pointer py-6 flex flex-col items-center p-4 justify-center w-36 h-36 rounded-[20px] border border-gray-300 hover:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] hover:border-black transition text-gray-300 text-[14px] text-center",
                })}
              >
                <BsImage></BsImage>
                Drop your image here or select
                <span className="text-beryl hover:text-emerald-300 transition">
                  Click to browse
                </span>
                <input {...getInputProps()} className="hidden"></input>
              </div>

              <div className="grid grid-cols-2 items-center gap-4">{files}</div>
            </div>

            <hr className="border-t border-gray-300 mt-6"></hr>
            <div className="w-full">
              <div className="flex justify-between my-6">
                <h2 className="text-[20px] font-semibold">Create sizes</h2>
                <button
                  type="button"
                  onClick={() => append({ size: "xs", quantity: "" })}
                  className="cursor-pointer text-beryl hover:text-emerald-300 transition"
                >
                  + Add size
                </button>
              </div>

              {fields.map((variant, index) => (
                <div key={variant.id}>
                  <div className="flex justify-between my-4">
                    <h3 className="font-semibold">Option {index + 1}</h3>
                    {fields.length > 1 && (
                      <button type="button" onClick={() => remove(index)}>
                        <BsTrash className="cursor-pointer hover:text-beryl transition"></BsTrash>
                      </button>
                    )}
                  </div>
                  <div className="flex justify-between gap-4">
                    <label className="flex flex-col gap-2">
                      Size
                      <div className="relative">
                        <select
                          {...register(`variants.${index}.size`)}
                          className="appearance-none w-32 bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 pl-4 pr-10 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition cursor-pointer"
                        >
                          <option value="xs">XS</option>
                          <option value="s">S</option>
                          <option value="m">M</option>
                          <option value="l">L</option>
                          <option value="xl">XL</option>
                          <option value="xxl">XXL</option>
                        </select>
                        <BsChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm"></BsChevronDown>
                      </div>
                    </label>

                    <label className="flex flex-col gap-2 flex-1">
                      Quantity{" "}
                      <input
                        type="number"
                        min="0"
                        {...register(`variants.${index}.quantity`)}
                        className="w-full bg-white border rounded-4xl border-gray-300 placeholder:text-gray-300 px-4 py-2 focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] outline-none focus:border-black transition"
                      ></input>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full my-6 flex justify-center">
        <button
          className="h-11 w-100 border border-black rounded-4xl text-black font-semibold hover:bg-beryl hover:border-beryl hover:text-white transition cursor-pointer"
          type="submit"
        >
          Save Variant
        </button>
      </div>
    </form>
  );
}
