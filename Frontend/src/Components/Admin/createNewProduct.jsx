// import { useRef, useState } from "react";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { createAdminProduct } from "../../redux/slices/adminProductSlice";

// const CreateNewProduct = () => {
// const dispatch = useDispatch();
// const navigate = useNavigate();
// const fileInputRef = useRef(null);

// const [productData, setProductData] = useState({
// name: "",
// description: "",
// price: "",
// countInStock: "",
// sku: "",
// category: "",
// brand: "",
// sizes: [],
// colors: [],
// collections: "",
// material: "",
// gender: "",
// images: [],
// });

// const [uploading, setUploading] = useState(false);
// const [saving, setSaving] = useState(false);

// // Common input styling
// const inputClass =
// "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-violet-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10";

// const labelClass =
// "mb-2 block text-sm font-semibold text-slate-700";

// // Handle normal input changes
// const handleChange = (e) => {
// const { name, value } = e.target;


// setProductData((prevData) => ({
//   ...prevData,
//   [name]: value,
// }));


// };

// // Handle sizes
// const handleSizesChange = (e) => {
// setProductData((prevData) => ({
// ...prevData,
// sizes: e.target.value
// .split(",")
// .map((size) => size.trim())
// .filter(Boolean),
// }));
// };

// // Handle colors
// const handleColorsChange = (e) => {
// setProductData((prevData) => ({
// ...prevData,
// colors: e.target.value
// .split(",")
// .map((color) => color.trim())
// .filter(Boolean),
// }));
// };

// // Validate all required fields
// const validateProduct = () => {
// const requiredFields = [
// { value: productData.name, label: "Product Name" },
// { value: productData.description, label: "Description" },
// { value: productData.price, label: "Price" },
// { value: productData.countInStock, label: "Count in Stock" },
// { value: productData.sku, label: "SKU" },
// { value: productData.category, label: "Category" },
// { value: productData.brand, label: "Brand" },
// { value: productData.collections, label: "Collections" },
// { value: productData.material, label: "Material" },
// { value: productData.gender, label: "Gender" },
// ];


// for (const field of requiredFields) {
//   if (
//     field.value === undefined ||
//     field.value === null ||
//     String(field.value).trim() === ""
//   ) {
//     alert(`Please fill in the ${field.label} field first.`);
//     return false;
//   }
// }

// // Validate price
// if (
//   !Number.isFinite(Number(productData.price)) ||
//   Number(productData.price) < 0
// ) {
//   alert("Please enter a valid Price.");
//   return false;
// }

// // Validate stock
// if (
//   !Number.isInteger(Number(productData.countInStock)) ||
//   Number(productData.countInStock) < 0
// ) {
//   alert("Please enter a valid whole number for Count in Stock.");
//   return false;
// }

// // Validate sizes
// if (productData.sizes.length === 0) {
//   alert("Please enter at least one Product Size.");
//   return false;
// }

// // Validate colors
// if (productData.colors.length === 0) {
//   alert("Please enter at least one Product Color.");
//   return false;
// }

// // Validate gender
// if (!["Men", "Women", "Unisex"].includes(productData.gender)) {
//   alert("Please select a valid Gender.");
//   return false;
// }

// // Validate images
// if (productData.images.length === 0) {
//   alert("Please upload at least one Product Image.");
//   return false;
// }

// return true;


// };

// // Handle image upload
// const handleImageUpload = async (e) => {
// const file = e.target.files[0];


// if (!file) return;

// const formData = new FormData();
// formData.append("image", file);

// try {
//   setUploading(true);

//   const { data } = await axios.post(
//     `${import.meta.env.VITE_BACKEND_URL}/api/upload`,
//     formData,
//     {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     }
//   );

//   if (!data.imageUrl) {
//     throw new Error("Image URL was not returned by the server.");
//   }

//   setProductData((prevData) => ({
//     ...prevData,
//     images: [
//       ...prevData.images,
//       {
//         url: data.imageUrl,
//         altText: "",
//       },
//     ],
//   }));

//   alert("Image uploaded successfully!");
// } catch (error) {
//   console.error("Image upload error:", error);

//   alert(
//     error.response?.data?.message ||
//       error.message ||
//       "Image upload failed. Please try again."
//   );
// } finally {
//   setUploading(false);
//   e.target.value = "";
// }


// };

// // Delete uploaded image
// const handleImageDelete = (indexToDelete) => {
// setProductData((prevData) => ({
// ...prevData,
// images: prevData.images.filter(
// (_, index) => index !== indexToDelete
// ),
// }));
// };

// // Handle form submission
// const handleSubmit = async (e) => {
// e.preventDefault();


// if (!validateProduct()) {
//   return;
// }

// if (uploading) {
//   alert("Please wait until image upload is complete.");
//   return;
// }

// try {
//   setSaving(true);

//   const payload = {
//     ...productData,
//     name: productData.name.trim(),
//     description: productData.description.trim(),
//     price: Number(productData.price),
//     countInStock: Number(productData.countInStock),
//     sku: productData.sku.trim(),
//     category: productData.category.trim(),
//     brand: productData.brand.trim(),
//     collections: productData.collections.trim(),
//     material: productData.material.trim(),
//     gender: productData.gender,
//   };

//   await dispatch(createAdminProduct(payload)).unwrap();

//   alert("Product created successfully!");
//   navigate("/admin/products");
// } catch (error) {
//   console.error("Create product error:", error);

//   alert(
//     typeof error === "string"
//       ? error
//       : error?.message || "Failed to create product."
//   );
// } finally {
//   setSaving(false);
// }


// };

// // Section heading component
// const SectionHeading = ({ number, title, description }) => ( <div className="mb-6 flex items-start gap-4"> <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-500/20">
// {number} </div>


//   <div>
//     <h3 className="text-lg font-bold text-slate-800">
//       {title}
//     </h3>
//     <p className="mt-1 text-sm text-slate-500">
//       {description}
//     </p>
//   </div>
// </div>


// );

// return ( <div className="min-h-screen bg-[#f5f6fc] px-4 py-8 sm:px-6 lg:px-8"> <div className="mx-auto max-w-5xl">


//     {/* Page Heading */}
//     <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//       <div>
//         <div className="mb-2 flex items-center gap-2">
//           <span className="h-2 w-2 rounded-full bg-violet-600"></span>
//           <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
//             AUREN / ADMIN PANEL
//           </span>
//         </div>

//         <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
//           Add New Product
//         </h2>

//         <p className="mt-2 text-sm text-slate-500">
//           Create and manage your store products from one place.
//         </p>
//       </div>

//       <button
//         type="button"
//         onClick={() => navigate("/admin/products")}
//         className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 shadow-sm transition-all hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
//       >
//         <span className="text-lg">←</span>
//         Back to Products
//       </button>
//     </div>

//     {/* Main Form Card */}
//     <form
//       onSubmit={handleSubmit}
//       noValidate
//       className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50"
//     >

//       {/* Form Top Banner */}
//       <div className="relative overflow-hidden bg-gradient-to-r from-violet-700 via-violet-600 to-indigo-600 px-6 py-7 sm:px-8">
//         <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10"></div>
//         <div className="absolute -bottom-24 right-36 h-52 w-52 rounded-full bg-white/10 blur-2xl"></div>

//         <div className="relative z-10">
//           <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white">
//             PRODUCT CREATION
//           </span>

//           <h3 className="mt-3 text-2xl font-bold text-white">
//             Product Information
//           </h3>

//           <p className="mt-1 max-w-xl text-sm text-violet-100">
//             Enter accurate product details, pricing, inventory and images.
//           </p>
//         </div>
//       </div>

//       <div className="space-y-10 p-5 sm:p-8">

//         {/* Section 1: Basic Information */}
//         <section>
//           <SectionHeading
//             number="01"
//             title="Basic Information"
//             description="Add the main details that customers will see."
//           />

//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

//             <div className="md:col-span-2">
//               <label className={labelClass}>
//                 Product Name <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="name"
//                 value={productData.name}
//                 onChange={handleChange}
//                 placeholder="Enter product name"
//                 className={inputClass}
//               />
//             </div>

//             <div className="md:col-span-2">
//               <label className={labelClass}>
//                 Description <span className="text-red-500">*</span>
//               </label>

//               <textarea
//                 name="description"
//                 value={productData.description}
//                 onChange={handleChange}
//                 placeholder="Write a detailed product description..."
//                 rows={5}
//                 className={`${inputClass} resize-y`}
//               />
//               <p className="mt-2 text-xs text-slate-400">
//                 Describe the product features, quality and important details.
//               </p>
//             </div>

//             <div>
//               <label className={labelClass}>
//                 Category <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="category"
//                 value={productData.category}
//                 onChange={handleChange}
//                 placeholder="e.g. Clothing, Shoes"
//                 className={inputClass}
//               />
//             </div>

//             <div>
//               <label className={labelClass}>
//                 Brand <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="brand"
//                 value={productData.brand}
//                 onChange={handleChange}
//                 placeholder="Enter brand name"
//                 className={inputClass}
//               />
//             </div>
//           </div>
//         </section>

//         <div className="border-t border-dashed border-slate-200"></div>

//         {/* Section 2: Pricing & Inventory */}
//         <section>
//           <SectionHeading
//             number="02"
//             title="Pricing & Inventory"
//             description="Set the product price and available stock."
//           />

//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

//             <div>
//               <label className={labelClass}>
//                 Price <span className="text-red-500">*</span>
//               </label>

//               <div className="relative">
//                 <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
//                   $
//                 </span>

//                 <input
//                   type="number"
//                   name="price"
//                   value={productData.price}
//                   onChange={handleChange}
//                   min="0"
//                   placeholder="0.00"
//                   className={`${inputClass} pl-9`}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className={labelClass}>
//                 Count in Stock <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="number"
//                 name="countInStock"
//                 value={productData.countInStock}
//                 onChange={handleChange}
//                 min="0"
//                 step="1"
//                 placeholder="Available quantity"
//                 className={inputClass}
//               />
//             </div>

//             <div>
//               <label className={labelClass}>
//                 SKU <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="sku"
//                 value={productData.sku}
//                 onChange={handleChange}
//                 placeholder="e.g. AUR-1001"
//                 className={inputClass}
//               />
//               <p className="mt-2 text-xs text-slate-400">
//                 Unique product identification code.
//               </p>
//             </div>

//             <div>
//               <label className={labelClass}>
//                 Collections <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="collections"
//                 value={productData.collections}
//                 onChange={handleChange}
//                 placeholder="e.g. Summer Collection"
//                 className={inputClass}
//               />
//             </div>
//           </div>
//         </section>

//         <div className="border-t border-dashed border-slate-200"></div>

//         {/* Section 3: Product Attributes */}
//         <section>
//           <SectionHeading
//             number="03"
//             title="Product Attributes"
//             description="Specify sizes, colors, material and target audience."
//           />

//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

//             <div>
//               <label className={labelClass}>
//                 Sizes <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 value={productData.sizes.join(", ")}
//                 onChange={handleSizesChange}
//                 placeholder="S, M, L, XL"
//                 className={inputClass}
//               />

//               <p className="mt-2 text-xs text-slate-400">
//                 Separate multiple sizes with commas.
//               </p>
//             </div>

//             <div>
//               <label className={labelClass}>
//                 Colors <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 value={productData.colors.join(", ")}
//                 onChange={handleColorsChange}
//                 placeholder="Black, White, Blue"
//                 className={inputClass}
//               />

//               <p className="mt-2 text-xs text-slate-400">
//                 Separate multiple colors with commas.
//               </p>
//             </div>

//             <div>
//               <label className={labelClass}>
//                 Material <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="material"
//                 value={productData.material}
//                 onChange={handleChange}
//                 placeholder="e.g. Cotton, Leather"
//                 className={inputClass}
//               />
//             </div>

//             <div>
//               <label className={labelClass}>
//                 Gender <span className="text-red-500">*</span>
//               </label>

//               <div className="relative">
//                 <select
//                   name="gender"
//                   value={productData.gender}
//                   onChange={handleChange}
//                   className={`${inputClass} cursor-pointer appearance-none pr-12`}
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="Men">Men</option>
//                   <option value="Women">Women</option>
//                   <option value="Unisex">Unisex</option>
//                 </select>

//                 <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
//                   <svg
//                     className="h-4 w-4"
//                     viewBox="0 0 20 20"
//                     fill="currentColor"
//                   >
//                     <path
//                       fillRule="evenodd"
//                       d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.09 1.032l-4.25 4.5a.75.75 0 01-1.09 0l-4.25-4.5a.75.75 0 01.02-1.06z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         <div className="border-t border-dashed border-slate-200"></div>

//         {/* Section 4: Product Images */}
//         <section>
//           <SectionHeading
//             number="04"
//             title="Product Images"
//             description="Upload clear product images to display in your store."
//           />

//           <div className="rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/40 p-6 text-center transition-all duration-200 hover:border-violet-400 hover:bg-violet-50 sm:p-8">

//             <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25">
//               <svg
//                 className="h-8 w-8"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="1.7"
//                   d="M12 16V4m0 0L7 9m5-5l5 5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"
//                 />
//               </svg>
//             </div>

//             <h4 className="text-base font-bold text-slate-800">
//               Upload Product Images
//             </h4>

//             <p className="mt-2 text-sm text-slate-500">
//               Choose an image from your device to upload.
//             </p>

//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/*"
//               onChange={handleImageUpload}
//               disabled={uploading}
//               className="hidden"
//             />

//             <button
//               type="button"
//               onClick={() => fileInputRef.current?.click()}
//               disabled={uploading}
//               className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {uploading ? (
//                 <>
//                   <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span>
//                   Uploading...
//                 </>
//               ) : (
//                 <>
//                   <span className="text-lg">+</span>
//                   Choose Image
//                 </>
//               )}
//             </button>

//             <p className="mt-3 text-xs text-slate-400">
//               You can upload multiple images one by one.
//             </p>
//           </div>

//           {/* Image Preview */}
//           <div className="mt-6">
//             <div className="mb-4 flex items-center justify-between">
//               <h4 className="text-sm font-bold text-slate-700">
//                 Uploaded Images
//               </h4>

//               <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
//                 {productData.images.length} Images
//               </span>
//             </div>

//             {productData.images.length > 0 ? (
//               <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
//                 {productData.images.map((image, index) => (
//                   <div
//                     key={image.url || index}
//                     className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition-all hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
//                   >
//                     <div className="aspect-square overflow-hidden rounded-xl bg-slate-50">
//                       <img
//                         src={image.url}
//                         alt={image.altText || "Product Image"}
//                         className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
//                       />
//                     </div>

//                     <div className="flex items-center justify-between px-1 pt-3">
//                       <span className="text-xs font-semibold text-slate-600">
//                         Image {index + 1}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={() => handleImageDelete(index)}
//                         className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-500 hover:text-white"
//                         aria-label="Remove image"
//                         title="Remove image"
//                       >
//                         <svg
//                           className="h-4 w-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M6 7h12m-10 0V5h8v2m-9 0l1 13h8l1-13M10 11v5m4-5v5"
//                           />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-8 text-center">
//                 <p className="text-sm font-medium text-slate-400">
//                   No images uploaded yet.
//                 </p>
//               </div>
//             )}
//           </div>
//         </section>

//       </div>

//       {/* Bottom Action Area */}
//       <div className="border-t border-slate-200 bg-slate-50/80 px-5 py-6 sm:px-8">
//         <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">

//           <p className="text-xs text-slate-400">
//             <span className="text-red-500">*</span> Required fields must be completed.
//           </p>

//           <div className="flex flex-col gap-3 sm:flex-row">
//             <button
//               type="button"
//               onClick={() => navigate("/admin/products")}
//               disabled={saving || uploading}
//               className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={saving || uploading}
//               className="inline-flex min-w-[190px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
//             >
//               {saving ? (
//                 <>
//                   <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span>
//                   Creating Product...
//                 </>
//               ) : uploading ? (
//                 "Please wait..."
//               ) : (
//                 <>
//                   Create Product
//                   <span className="text-lg">→</span>
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//     </form>
//   </div>
// </div>


// );
// };

// export default CreateNewProduct;


//========================= ALPHA 1 END

import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { createAdminProduct } from "../../redux/slices/adminProductSlice";

const CreateNewProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    purchasePrice: "",
    countInStock: "",
    sku: "",
    category: "",
    brand: "",
    sizes: "",
    colors: "",
    collections: "",
    material: "",
    gender: "",
    images: [],
  });

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  // SKU Availability Status
  const [skuStatus, setSkuStatus] = useState({
    checking: false,
    available: null,
    message: "",
    checkedSku: "",
  });

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-violet-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProductData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle Sizes
  const handleSizesChange = (e) => {
    setProductData((prevData) => ({
      ...prevData,
      sizes: e.target.value,
    }));
  };

  // Handle Colors
  const handleColorsChange = (e) => {
    setProductData((prevData) => ({
      ...prevData,
      colors: e.target.value,
    }));
  };

  // Real-Time SKU Availability Check
  useEffect(() => {
    const sku = productData.sku.trim().toUpperCase();

    if (!sku) {
      setSkuStatus({
        checking: false,
        available: null,
        message: "",
        checkedSku: "",
      });

      return;
    }

    const controller = new AbortController();

    setSkuStatus({
      checking: true,
      available: null,
      message: "Checking SKU availability...",
      checkedSku: "",
    });

    const timer = setTimeout(async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/products/check-sku`,
          {
            params: { sku },

            headers: {
              Authorization: `Bearer ${localStorage.getItem("userToken")}`,
            },

            signal: controller.signal,
          }
        );

        setSkuStatus({
          checking: false,
          available: data.available,
          message: data.message,
          checkedSku: sku,
        });
      } catch (error) {
        if (error.code === "ERR_CANCELED") return;

        console.error("SKU Check Error:", error);

        setSkuStatus({
          checking: false,
          available: null,
          message:
            error.response?.data?.message ||
            "Unable to verify SKU. Please try again.",
          checkedSku: sku,
        });
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [productData.sku]);

  // Validate Product
  const validateProduct = () => {
    const requiredFields = [
      { value: productData.name, label: "Product Name" },
      { value: productData.description, label: "Description" },
      { value: productData.price, label: "Selling Price" },
      { value: productData.purchasePrice, label: "Purchase Price" },
      { value: productData.countInStock, label: "Count in Stock" },
      { value: productData.sku, label: "SKU" },
      { value: productData.category, label: "Category" },
      { value: productData.brand, label: "Brand" },
      { value: productData.collections, label: "Collections" },
      { value: productData.material, label: "Material" },
      { value: productData.gender, label: "Gender" },
    ];

    for (const field of requiredFields) {
      if (
        field.value === undefined ||
        field.value === null ||
        String(field.value).trim() === ""
      ) {
        alert(`Please fill in the ${field.label} field first.`);
        return false;
      }
    }

    // Validate Selling Price
    if (
      !Number.isFinite(Number(productData.price)) ||
      Number(productData.price) < 0
    ) {
      alert("Please enter a valid Selling Price.");
      return false;
    }

    // Validate Purchase Price
    if (
      !Number.isFinite(Number(productData.purchasePrice)) ||
      Number(productData.purchasePrice) < 0
    ) {
      alert("Please enter a valid Purchase Price.");
      return false;
    }

    // Validate Stock
    if (
      !Number.isInteger(Number(productData.countInStock)) ||
      Number(productData.countInStock) < 0
    ) {
      alert("Please enter a valid whole number for Count in Stock.");
      return false;
    }

    // Validate SKU Availability
    const currentSku = productData.sku.trim().toUpperCase();

    if (
      skuStatus.checking ||
      skuStatus.available !== true ||
      skuStatus.checkedSku !== currentSku
    ) {
      alert("Please enter a valid and available SKU.");
      return false;
    }

    // Validate Sizes
    const sizesArray = productData.sizes
      .split(",")
      .map((size) => size.trim())
      .filter(Boolean);

    if (sizesArray.length === 0) {
      alert("Please enter at least one Product Size.");
      return false;
    }

    // Validate Colors
    const colorsArray = productData.colors
      .split(",")
      .map((color) => color.trim())
      .filter(Boolean);

    if (colorsArray.length === 0) {
      alert("Please enter at least one Product Color.");
      return false;
    }

    // Validate Gender
    if (!["Men", "Women", "Unisex"].includes(productData.gender)) {
      alert("Please select a valid Gender.");
      return false;
    }

    // Validate Images
    if (productData.images.length === 0) {
      alert("Please upload at least one Product Image.");
      return false;
    }

    return true;
  };

  // Handle Image Upload
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);

      const { data } = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (!data.imageUrl) {
        throw new Error("Image URL was not returned by the server.");
      }

      setProductData((prevData) => ({
        ...prevData,
        images: [
          ...prevData.images,
          {
            url: data.imageUrl,
            altText: "",
          },
        ],
      }));

      alert("Image uploaded successfully!");
    } catch (error) {
      console.error("Image upload error:", error);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Image upload failed. Please try again."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // Delete Uploaded Image
  const handleImageDelete = (indexToDelete) => {
    setProductData((prevData) => ({
      ...prevData,
      images: prevData.images.filter(
        (_, index) => index !== indexToDelete
      ),
    }));
  };

  // Submit Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateProduct()) return;

    if (uploading) {
      alert("Please wait until image upload is complete.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...productData,

        name: productData.name.trim(),
        description: productData.description.trim(),

        price: Number(productData.price),
        purchasePrice: Number(productData.purchasePrice),
        countInStock: Number(productData.countInStock),

        sku: productData.sku.trim().toUpperCase(),

        category: productData.category.trim(),
        brand: productData.brand.trim(),

        // Convert comma-separated strings into arrays
        sizes: productData.sizes
  .split(",")
  .map((size) => size.trim().toUpperCase())
  .filter(Boolean),

        colors: productData.colors
          .split(",")
          .map((color) => color.trim())
          .filter(Boolean),

        collections: productData.collections.trim(),
        material: productData.material.trim(),

        gender: productData.gender,
      };

      await dispatch(createAdminProduct(payload)).unwrap();

      alert("Product created successfully!");

      navigate("/admin/products");
    } catch (error) {
      console.error("Create product error:", error);

      alert(
        typeof error === "string"
          ? error
          : error?.message || "Failed to create product."
      );
    } finally {
      setSaving(false);
    }
  };

  // Section Heading
  const SectionHeading = ({ number, title, description }) => (
    <div className="mb-6 flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-500/20">
        {number}
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f6fc] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-600"></span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                AUREN / ADMIN PANEL
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Add New Product
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Create and manage your store products from one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 shadow-sm transition-all hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
          >
            <span className="text-lg">←</span>
            Back to Products
          </button>
        </div>

        {/* Main Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50"
        >
          {/* Banner */}
          <div className="relative overflow-hidden bg-gradient-to-r from-violet-700 via-violet-600 to-indigo-600 px-6 py-7 sm:px-8">
            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10"></div>
            <div className="absolute -bottom-24 right-36 h-52 w-52 rounded-full bg-white/10 blur-2xl"></div>

            <div className="relative z-10">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white">
                PRODUCT CREATION
              </span>

              <h3 className="mt-3 text-2xl font-bold text-white">
                Product Information
              </h3>

              <p className="mt-1 max-w-xl text-sm text-violet-100">
                Enter accurate product details, pricing, inventory and images.
              </p>
            </div>
          </div>

          <div className="space-y-10 p-5 sm:p-8">

            {/* Section 1: Basic Information */}
            <section>
              <SectionHeading
                number="01"
                title="Basic Information"
                description="Add the main details that customers will see."
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className={labelClass}>Product Name *</label>

                  <input
                    type="text"
                    name="name"
                    value={productData.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Description *</label>

                  <textarea
                    name="description"
                    value={productData.description}
                    onChange={handleChange}
                    placeholder="Write a detailed product description..."
                    rows={5}
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    Describe the product features, quality and important details.
                  </p>
                </div>

                <div>
                  <label className={labelClass}>Category *</label>

                  <input
                    type="text"
                    name="category"
                    value={productData.category}
                    onChange={handleChange}
                    placeholder="e.g. Clothing, Shoes"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Brand *</label>

                  <input
                    type="text"
                    name="brand"
                    value={productData.brand}
                    onChange={handleChange}
                    placeholder="Enter brand name"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            <div className="border-t border-dashed border-slate-200"></div>

            {/* Section 2: Pricing & Inventory */}
            <section>
              <SectionHeading
                number="02"
                title="Pricing & Inventory"
                description="Set selling price, purchase cost and available stock."
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* Selling Price */}
                <div>
                  <label className={labelClass}>Selling Price *</label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
                      $
                    </span>

                    <input
                      type="number"
                      name="price"
                      value={productData.price}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                </div>

                {/* Purchase Price */}
                <div>
                  <label className={labelClass}>
                    Purchase Price *
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
                      $
                    </span>

                    <input
                      type="number"
                      name="purchasePrice"
                      value={productData.purchasePrice}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      placeholder="Enter purchase cost"
                      className={`${inputClass} pl-9`}
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    Actual cost paid by your business to purchase this product.
                  </p>
                </div>

                {/* Stock */}
                <div>
                  <label className={labelClass}>Count in Stock *</label>

                  <input
                    type="number"
                    name="countInStock"
                    value={productData.countInStock}
                    onChange={handleChange}
                    min="0"
                    step="1"
                    placeholder="Available quantity"
                    className={inputClass}
                  />
                </div>

                {/* SKU */}
                <div>
                  <label className={labelClass}>SKU *</label>

                  <input
                    type="text"
                    name="sku"
                    value={productData.sku}
                    onChange={handleChange}
                    placeholder="e.g. AUR-1001"
                    className={`${inputClass} ${
                      skuStatus.available === false
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                        : skuStatus.available === true &&
                          skuStatus.checkedSku ===
                            productData.sku.trim().toUpperCase()
                        ? "border-green-400 focus:border-green-500 focus:ring-green-500/10"
                        : ""
                    }`}
                  />

                  {/* SKU Status Message */}
                  {productData.sku.trim() && (
                    <div className="mt-2">
                      {skuStatus.checkedSku !==
                        productData.sku.trim().toUpperCase() ||
                      skuStatus.checking ? (
                        <p className="flex items-center gap-2 text-xs font-medium text-blue-600">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500"></span>
                          Checking SKU availability...
                        </p>
                      ) : skuStatus.available === true ? (
                        <p className="flex items-center gap-2 text-xs font-semibold text-green-600">
                          <span>✓</span>
                          {skuStatus.message}
                        </p>
                      ) : skuStatus.available === false ? (
                        <p className="flex items-center gap-2 text-xs font-semibold text-red-600">
                          <span>✕</span>
                          {skuStatus.message}
                        </p>
                      ) : (
                        <p className="text-xs font-medium text-red-500">
                          {skuStatus.message}
                        </p>
                      )}
                    </div>
                  )}

                  <p className="mt-2 text-xs text-slate-400">
                    Unique product identification code.
                  </p>
                </div>

                {/* Collections */}
                <div>
                  <label className={labelClass}>Collections *</label>

                  <input
                    type="text"
                    name="collections"
                    value={productData.collections}
                    onChange={handleChange}
                    placeholder="e.g. Summer Collection"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            <div className="border-t border-dashed border-slate-200"></div>

            {/* Section 3: Product Attributes */}
            <section>
              <SectionHeading
                number="03"
                title="Product Attributes"
                description="Specify sizes, colors, material and target audience."
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* Sizes */}
                <div>
                  <label className={labelClass}>Sizes *</label>

                  <input
                    type="text"
                    value={productData.sizes}
                    onChange={handleSizesChange}
                    placeholder="S, M, L, XL"
                    className={inputClass}
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    Separate multiple sizes with commas.
                  </p>
                </div>

                {/* Colors */}
                <div>
                  <label className={labelClass}>Colors *</label>

                  <input
                    type="text"
                    value={productData.colors}
                    onChange={handleColorsChange}
                    placeholder="Black, White, Blue"
                    className={inputClass}
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    Separate multiple colors with commas.
                  </p>
                </div>

                {/* Material */}
                <div>
                  <label className={labelClass}>Material *</label>

                  <input
                    type="text"
                    name="material"
                    value={productData.material}
                    onChange={handleChange}
                    placeholder="e.g. Cotton, Leather"
                    className={inputClass}
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className={labelClass}>Gender *</label>

                  <select
                    name="gender"
                    value={productData.gender}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select Gender</option>
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </div>
              </div>
            </section>

            <div className="border-t border-dashed border-slate-200"></div>

            {/* Section 4: Product Images */}
            <section>
              <SectionHeading
                number="04"
                title="Product Images"
                description="Upload clear product images to display in your store."
              />

              <div className="rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/40 p-6 text-center transition-all duration-200 hover:border-violet-400 hover:bg-violet-50 sm:p-8">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-3xl text-white shadow-lg shadow-violet-500/25">
                  ↑
                </div>

                <h4 className="text-base font-bold text-slate-800">
                  Upload Product Images
                </h4>

                <p className="mt-2 text-sm text-slate-500">
                  Choose an image from your device to upload.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {uploading ? "Uploading..." : "+ Choose Image"}
                </button>

                <p className="mt-3 text-xs text-slate-400">
                  You can upload multiple images one by one.
                </p>
              </div>

              {/* Image Preview */}
              <div className="mt-6">
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-700">
                    Uploaded Images
                  </h4>

                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                    {productData.images.length} Images
                  </span>
                </div>

                {productData.images.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                    {productData.images.map((image, index) => (
                      <div
                        key={image.url || index}
                        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
                      >
                        <div className="aspect-square overflow-hidden rounded-xl bg-slate-50">
                          <img
                            src={image.url}
                            alt={image.altText || "Product Image"}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="flex items-center justify-between px-1 pt-3">
                          <span className="text-xs font-semibold text-slate-600">
                            Image {index + 1}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleImageDelete(index)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                            aria-label="Remove image"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-8 text-center">
                    <p className="text-sm font-medium text-slate-400">
                      No images uploaded yet.
                    </p>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Bottom Actions */}
          <div className="border-t border-slate-200 bg-slate-50/80 px-5 py-6 sm:px-8">
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-400">
                <span className="text-red-500">*</span> Required fields must be completed.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate("/admin/products")}
                  disabled={saving || uploading}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-100 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    saving ||
                    uploading ||
                    skuStatus.checking ||
                    skuStatus.available !== true ||
                    skuStatus.checkedSku !==
                      productData.sku.trim().toUpperCase()
                  }
                  className="inline-flex min-w-[190px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Creating Product..."
                    : uploading
                    ? "Please wait..."
                    : skuStatus.checking ||
                      (productData.sku.trim() &&
                        skuStatus.checkedSku !==
                          productData.sku.trim().toUpperCase())
                    ? "Checking SKU..."
                    : "Create Product →"}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateNewProduct;