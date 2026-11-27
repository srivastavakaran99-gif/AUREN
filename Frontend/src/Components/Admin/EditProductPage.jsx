// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import {
// fetchProductDetails,
// updateProduct,
// } from "../../redux/slices/productsSlice";

// const inputClass =
// "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-violet-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100";

// const labelClass =
// "mb-2 block text-sm font-semibold text-slate-700";

// const SectionHeading = ({ number, title, description }) => (

//   <div className="mb-6 flex items-start gap-4 border-b border-slate-100 pb-5">
//     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-sm font-bold text-violet-700">
//       {number}
//     </div>
//     <div>
//       <h3 className="text-base font-bold text-slate-800">{title}</h3>
//       <p className="mt-1 text-xs text-slate-500">{description}</p>
//     </div>
//   </div>
// );

// const EditProductPage = () => {
// const dispatch = useDispatch();
// const navigate = useNavigate();
// const { id } = useParams();

// const { selectedProduct, detailsLoading, detailsError } = useSelector(
// (state) => state.products
// );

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
// const [uploadError, setUploadError] = useState("");

// useEffect(() => {
// if (id) {
// dispatch(fetchProductDetails(id));
// }
// }, [dispatch, id]);

// useEffect(() => {
// if (selectedProduct && selectedProduct._id === id) {
// setProductData({
// name: selectedProduct.name || "",
// description: selectedProduct.description || "",
// price: selectedProduct.price ?? "",
// countInStock: selectedProduct.countInStock ?? "",
// sku: selectedProduct.sku || "",
// category: selectedProduct.category || "",
// brand: selectedProduct.brand || "",
// sizes: selectedProduct.sizes || [],
// colors: selectedProduct.colors || [],
// collections: selectedProduct.collections || "",
// material: selectedProduct.material || "",
// gender: selectedProduct.gender || "",
// images: selectedProduct.images || [],
// });
// }
// }, [selectedProduct, id]);

// const handleChange = (e) => {
// const { name, value } = e.target;


// setProductData((prevData) => ({
//   ...prevData,
//   [name]: value,
// }));


// };

// const handleArrayChange = (e, field) => {
// setProductData((prevData) => ({
// ...prevData,
// [field]: e.target.value
// .split(",")
// .map((item) => item.trim())
// .filter(Boolean),
// }));
// };

// const handleImageUpload = async (e) => {
// const file = e.target.files?.[0];


// if (!file) return;

// const formData = new FormData();
// formData.append("image", file);

// try {
//   setUploading(true);
//   setUploadError("");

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
// } catch (error) {
//   console.error("Image upload error:", error);

//   setUploadError(
//     error.response?.data?.message ||
//       error.message ||
//       "Image upload failed. Please try again."
//   );
// } finally {
//   setUploading(false);
//   e.target.value = "";
// }


// };

// const handleImageDelete = (indexToDelete) => {
// setProductData((prevData) => ({
// ...prevData,
// images: prevData.images.filter(
// (_, index) => index !== indexToDelete
// ),
// }));
// };

// const handleSubmit = async (e) => {
// e.preventDefault();


// if (uploading) {
//   alert("Please wait until image upload is complete.");
//   return;
// }

// if (!productData.name.trim()) {
//   alert("Please enter Product Name.");
//   return;
// }

// if (!productData.description.trim()) {
//   alert("Please enter Product Description.");
//   return;
// }

// if (
//   !Number.isFinite(Number(productData.price)) ||
//   Number(productData.price) < 0
// ) {
//   alert("Please enter a valid Price.");
//   return;
// }

// if (
//   !Number.isInteger(Number(productData.countInStock)) ||
//   Number(productData.countInStock) < 0
// ) {
//   alert("Please enter a valid Count in Stock.");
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
//   };

//   await dispatch(updateProduct({ id, productData: payload })).unwrap();

//   navigate("/admin/products");
// } catch (error) {
//   console.error("Update product error:", error);

//   alert(
//     typeof error === "string"
//       ? error
//       : error?.message || "Failed to update product."
//   );
// } finally {
//   setSaving(false);
// }


// };

// if (detailsLoading) {
// return ( <div className="flex min-h-[400px] items-center justify-center"> <div className="text-center"> <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" /> <p className="mt-4 text-sm font-semibold text-slate-600">
// Loading product details... </p> </div> </div>
// );
// }

// if (detailsError) {
// return ( <div className="mx-auto max-w-3xl rounded-2xl border border-red-100 bg-red-50 p-8 text-center"> <h3 className="text-lg font-bold text-red-700">
// Unable to load product </h3> <p className="mt-2 text-sm text-red-600">{detailsError}</p>
// <button
// type="button"
// onClick={() => dispatch(fetchProductDetails(id))}
// className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
// >
// Try Again </button> </div>
// );
// }

// if (!selectedProduct || selectedProduct._id !== id) {
// return ( <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center"> <p className="font-semibold text-slate-600">
// Product details are not available. </p> </div>
// );
// }

// return ( <div className="mx-auto max-w-6xl space-y-7 pb-10">
// {/* Page Header */} <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-900 p-7 text-white shadow-xl shadow-violet-950/15 sm:p-9"> <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" /> <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl" />


//     <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//       <div>
//         <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-violet-200">
//           <span className="h-2 w-2 rounded-full bg-emerald-400" />
//           Product Management
//         </div>

//         <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
//           Edit Product
//         </h1>

//         <p className="mt-2 max-w-xl text-sm leading-6 text-violet-200">
//           Update product information, inventory, pricing and images
//           from one place.
//         </p>
//       </div>

//       <button
//         type="button"
//         onClick={() => navigate("/admin/products")}
//         className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 sm:self-center"
//       >
//         <span aria-hidden="true">←</span>
//         Back to Products
//       </button>
//     </div>
//   </div>

//   {/* Form */}
//   <form onSubmit={handleSubmit} className="space-y-6">
//     {/* Basic Information */}
//     <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//       <SectionHeading
//         number="01"
//         title="Basic Information"
//         description="Manage the product name and its description."
//       />

//       <div className="grid grid-cols-1 gap-5">
//         <div>
//           <label className={labelClass}>Product Name *</label>
//           <input
//             type="text"
//             name="name"
//             value={productData.name}
//             onChange={handleChange}
//             placeholder="Enter product name"
//             className={inputClass}
//             required
//           />
//         </div>

//         <div>
//           <label className={labelClass}>Description *</label>
//           <textarea
//             name="description"
//             value={productData.description}
//             onChange={handleChange}
//             placeholder="Write a detailed product description..."
//             className={`${inputClass} min-h-[130px] resize-y`}
//             rows={4}
//             required
//           />
//         </div>
//       </div>
//     </section>

//     {/* Pricing and Inventory */}
//     <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//       <SectionHeading
//         number="02"
//         title="Pricing & Inventory"
//         description="Control product pricing, available stock and SKU."
//       />

//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
//         <div>
//           <label className={labelClass}>Price *</label>
//           <div className="relative">
//             <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
//               $
//             </span>
//             <input
//               type="number"
//               name="price"
//               value={productData.price}
//               onChange={handleChange}
//               min="0"
//               step="0.01"
//               placeholder="0.00"
//               className={`${inputClass} pl-9`}
//               required
//             />
//           </div>
//         </div>

//         <div>
//           <label className={labelClass}>Count in Stock *</label>
//           <input
//             type="number"
//             name="countInStock"
//             value={productData.countInStock}
//             onChange={handleChange}
//             min="0"
//             step="1"
//             placeholder="Available quantity"
//             className={inputClass}
//             required
//           />
//         </div>

//         <div>
//           <label className={labelClass}>SKU</label>
//           <input
//             type="text"
//             name="sku"
//             value={productData.sku}
//             onChange={handleChange}
//             placeholder="e.g. AUR-PRD-001"
//             className={inputClass}
//           />
//         </div>
//       </div>
//     </section>

//     {/* Product Classification */}
//     <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//       <SectionHeading
//         number="03"
//         title="Product Classification"
//         description="Organize your product using category, brand and other attributes."
//       />

//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//         <div>
//           <label className={labelClass}>Category</label>
//           <input
//             type="text"
//             name="category"
//             value={productData.category}
//             onChange={handleChange}
//             placeholder="Enter category"
//             className={inputClass}
//           />
//         </div>

//         <div>
//           <label className={labelClass}>Brand</label>
//           <input
//             type="text"
//             name="brand"
//             value={productData.brand}
//             onChange={handleChange}
//             placeholder="Enter brand name"
//             className={inputClass}
//           />
//         </div>

//         <div>
//           <label className={labelClass}>Collections</label>
//           <input
//             type="text"
//             name="collections"
//             value={productData.collections}
//             onChange={handleChange}
//             placeholder="Enter collection"
//             className={inputClass}
//           />
//         </div>

//         <div>
//           <label className={labelClass}>Material</label>
//           <input
//             type="text"
//             name="material"
//             value={productData.material}
//             onChange={handleChange}
//             placeholder="e.g. Cotton, Leather"
//             className={inputClass}
//           />
//         </div>

//         <div>
//           <label className={labelClass}>Sizes</label>
//           <input
//             type="text"
//             value={productData.sizes.join(", ")}
//             onChange={(e) => handleArrayChange(e, "sizes")}
//             placeholder="S, M, L, XL"
//             className={inputClass}
//           />
//           <p className="mt-2 text-xs text-slate-400">
//             Separate multiple sizes with commas.
//           </p>
//         </div>

//         <div>
//           <label className={labelClass}>Colors</label>
//           <input
//             type="text"
//             value={productData.colors.join(", ")}
//             onChange={(e) => handleArrayChange(e, "colors")}
//             placeholder="Black, White, Blue"
//             className={inputClass}
//           />
//           <p className="mt-2 text-xs text-slate-400">
//             Separate multiple colors with commas.
//           </p>
//         </div>

//         <div className="sm:col-span-2">
//           <label className={labelClass}>Gender</label>
//           <div className="relative">
//             <select
//               name="gender"
//               value={productData.gender}
//               onChange={handleChange}
//               className={`${inputClass} cursor-pointer appearance-none pr-11`}
//             >
//               <option value="">Select Gender</option>
//               <option value="Men">Men</option>
//               <option value="Women">Women</option>
//               <option value="Unisex">Unisex</option>
//             </select>

//             <svg
//               className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
//               viewBox="0 0 20 20"
//               fill="currentColor"
//               aria-hidden="true"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M5.22 7.47a.75.75 0 011.06 0L10 11.19l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 8.53a.75.75 0 010-1.06z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* Product Images */}
//     <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//       <SectionHeading
//         number="04"
//         title="Product Images"
//         description="Manage existing images or upload additional product images."
//       />

//       <label
//         className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/50 px-5 py-9 text-center transition-all duration-200 hover:border-violet-400 hover:bg-violet-50 ${
//           uploading ? "pointer-events-none opacity-60" : ""
//         }`}
//       >
//         <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 transition group-hover:scale-110 group-hover:bg-violet-200">
//           <svg
//             className="h-7 w-7"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             aria-hidden="true"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="1.8"
//               d="M12 16V4m0 0L7 9m5-5l5 5M5 16v3a1 1 0 001 1h12a1 1 0 001-1v-3"
//             />
//           </svg>
//         </div>

//         <span className="text-sm font-bold text-slate-800">
//           {uploading ? "Uploading image..." : "Click to upload image"}
//         </span>

//         <span className="mt-2 text-xs text-slate-500">
//           Select an image from your device
//         </span>

//         <input
//           type="file"
//           accept="image/*"
//           onChange={handleImageUpload}
//           disabled={uploading}
//           className="hidden"
//         />
//       </label>

//       {uploading && (
//         <div className="mt-4 flex items-center gap-3 rounded-xl border border-violet-100 bg-violet-50 p-3">
//           <div className="h-5 w-5 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600" />
//           <p className="text-sm font-medium text-violet-700">
//             Uploading your image. Please wait...
//           </p>
//         </div>
//       )}

//       {uploadError && (
//         <p className="mt-3 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
//           {uploadError}
//         </p>
//       )}

//       <div className="mt-7">
//         <div className="mb-4 flex items-center justify-between gap-3">
//           <h4 className="text-sm font-bold text-slate-800">
//             Uploaded Images
//           </h4>
//           <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
//             {productData.images.length} Images
//           </span>
//         </div>

//         {productData.images.length > 0 ? (
//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
//             {productData.images.map((image, index) => (
//               <div
//                 key={image._id || image.url || index}
//                 className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2 transition-all duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100"
//               >
//                 <div className="aspect-square overflow-hidden rounded-xl bg-white">
//                   <img
//                     src={image.url}
//                     alt={image.altText || "Product Image"}
//                     className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
//                   />
//                 </div>

//                 <div className="px-1 pb-1 pt-3">
//                   <p className="truncate text-xs font-semibold text-slate-600">
//                     Product Image {index + 1}
//                   </p>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => handleImageDelete(index)}
//                   className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-lg font-bold text-white shadow-lg transition hover:scale-110 hover:bg-red-600"
//                   aria-label="Remove image"
//                   title="Remove image"
//                 >
//                   ×
//                 </button>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="rounded-2xl border border-slate-200 bg-slate-50 py-9 text-center">
//             <p className="text-sm font-semibold text-slate-500">
//               No product images available.
//             </p>
//             <p className="mt-1 text-xs text-slate-400">
//               Upload an image using the area above.
//             </p>
//           </div>
//         )}
//       </div>
//     </section>

//     {/* Submit Actions */}
//     <div className="flex flex-col-reverse gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
//       <button
//         type="button"
//         onClick={() => navigate("/admin/products")}
//         className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
//       >
//         Cancel
//       </button>

//       <button
//         type="submit"
//         disabled={saving || uploading}
//         className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition duration-200 hover:-translate-y-0.5 hover:from-violet-800 hover:to-indigo-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
//       >
//         {saving ? (
//           <>
//             <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//             Updating Product...
//           </>
//         ) : uploading ? (
//           "Please wait for image upload..."
//         ) : (
//           <>
//             Update Product
//             <span aria-hidden="true">→</span>
//           </>
//         )}
//       </button>
//     </div>
//   </form>
// </div>


// );
// };

// export default EditProductPage;

//================================= ALPHA 1 
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import {
  fetchProductDetails,
  updateProduct,
} from "../../redux/slices/productsSlice";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-violet-300 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100";

const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

const SectionHeading = ({ number, title, description }) => (
  <div className="mb-6 flex items-start gap-4 border-b border-slate-100 pb-5">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-sm font-bold text-violet-700">
      {number}
    </div>

    <div>
      <h3 className="text-base font-bold text-slate-800">{title}</h3>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  </div>
);

const EditProductPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { selectedProduct, detailsLoading, detailsError } = useSelector(
    (state) => state.products
  );

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    purchasePrice: "",
    countInStock: "",
    sku: "",
    category: "",
    brand: "",
    sizes: [],
    colors: [],
    collections: "",
    material: "",
    gender: "",
    images: [],
  });

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    if (id) {
      dispatch(fetchProductDetails(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedProduct && selectedProduct._id === id) {
      setProductData({
        name: selectedProduct.name || "",
        description: selectedProduct.description || "",
        price: selectedProduct.price ?? "",
        purchasePrice: selectedProduct.purchasePrice ?? "",
        countInStock: selectedProduct.countInStock ?? "",
        sku: selectedProduct.sku || "",
        category: selectedProduct.category || "",
        brand: selectedProduct.brand || "",
        sizes: selectedProduct.sizes || [],
        colors: selectedProduct.colors || [],
        collections: selectedProduct.collections || "",
        material: selectedProduct.material || "",
        gender: selectedProduct.gender || "",
        images: selectedProduct.images || [],
      });
    }
  }, [selectedProduct, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProductData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleArrayChange = (e, field) => {
    setProductData((prevData) => ({
      ...prevData,
      [field]: e.target.value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      setUploadError("");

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
    } catch (error) {
      console.error("Image upload error:", error);

      setUploadError(
        error.response?.data?.message ||
          error.message ||
          "Image upload failed. Please try again."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleImageDelete = (indexToDelete) => {
    setProductData((prevData) => ({
      ...prevData,
      images: prevData.images.filter(
        (_, index) => index !== indexToDelete
      ),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (uploading) {
      alert("Please wait until image upload is complete.");
      return;
    }

    if (!productData.name.trim()) {
      alert("Please enter Product Name.");
      return;
    }

    if (!productData.description.trim()) {
      alert("Please enter Product Description.");
      return;
    }

    if (
      !Number.isFinite(Number(productData.price)) ||
      Number(productData.price) < 0
    ) {
      alert("Please enter a valid Selling Price.");
      return;
    }

    if (
      productData.purchasePrice === "" ||
      !Number.isFinite(Number(productData.purchasePrice)) ||
      Number(productData.purchasePrice) < 0
    ) {
      alert("Please enter a valid Purchase Price.");
      return;
    }

    if (
      !Number.isInteger(Number(productData.countInStock)) ||
      Number(productData.countInStock) < 0
    ) {
      alert("Please enter a valid Count in Stock.");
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
        sku: productData.sku.trim(),
        category: productData.category.trim(),
        brand: productData.brand.trim(),
        collections: productData.collections.trim(),
        material: productData.material.trim(),
      };

      await dispatch(
        updateProduct({ id, productData: payload })
      ).unwrap();

      navigate("/admin/products");
    } catch (error) {
      console.error("Update product error:", error);

      alert(
        typeof error === "string"
          ? error
          : error?.message || "Failed to update product."
      );
    } finally {
      setSaving(false);
    }
  };

  if (detailsLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
          <p className="mt-4 text-sm font-semibold text-slate-600">
            Loading product details...
          </p>
        </div>
      </div>
    );
  }

  if (detailsError) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
        <h3 className="text-lg font-bold text-red-700">
          Unable to load product
        </h3>

        <p className="mt-2 text-sm text-red-600">{detailsError}</p>

        <button
          type="button"
          onClick={() => dispatch(fetchProductDetails(id))}
          className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!selectedProduct || selectedProduct._id !== id) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="font-semibold text-slate-600">
          Product details are not available.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-10">
      {/* Page Header */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-900 p-7 text-white shadow-xl shadow-violet-950/15 sm:p-9">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-violet-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Product Management
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Edit Product
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-violet-200">
              Update product information, inventory, pricing and images
              from one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 sm:self-center"
          >
            <span aria-hidden="true">←</span>
            Back to Products
          </button>
        </div>
      </div>

      {/* Form */}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <SectionHeading
            number="01"
            title="Basic Information"
            description="Manage the product name and its description."
          />

          <div className="grid grid-cols-1 gap-5">
            <div>
              <label className={labelClass}>Product Name *</label>

              <input
                type="text"
                name="name"
                value={productData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Description *</label>

              <textarea
                name="description"
                value={productData.description}
                onChange={handleChange}
                placeholder="Write a detailed product description..."
                className={`${inputClass} min-h-[130px] resize-y`}
                rows={4}
                required
              />
            </div>
          </div>
        </section>

        {/* Pricing and Inventory */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <SectionHeading
            number="02"
            title="Pricing & Inventory"
            description="Manage purchase price, selling price, available stock and SKU."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                  required
                />
              </div>
            </div>

            {/* Purchase Price */}

            <div>
              <label className={labelClass}>Purchase Price *</label>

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
                  placeholder="Enter purchase price"
                  className={`${inputClass} pl-9`}
                  required
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Your actual cost price for purchasing this product.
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
                required
              />
            </div>

            {/* SKU */}

            <div>
              <label className={labelClass}>SKU</label>

              <input
                type="text"
                name="sku"
                value={productData.sku}
                onChange={handleChange}
                placeholder="e.g. AUR-PRD-001"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Product Classification */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <SectionHeading
            number="03"
            title="Product Classification"
            description="Organize your product using category, brand and other attributes."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Category</label>

              <input
                type="text"
                name="category"
                value={productData.category}
                onChange={handleChange}
                placeholder="Enter category"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Brand</label>

              <input
                type="text"
                name="brand"
                value={productData.brand}
                onChange={handleChange}
                placeholder="Enter brand name"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Collections</label>

              <input
                type="text"
                name="collections"
                value={productData.collections}
                onChange={handleChange}
                placeholder="Enter collection"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Material</label>

              <input
                type="text"
                name="material"
                value={productData.material}
                onChange={handleChange}
                placeholder="e.g. Cotton, Leather"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Sizes</label>

              <input
                type="text"
                value={productData.sizes.join(", ")}
                onChange={(e) => handleArrayChange(e, "sizes")}
                placeholder="S, M, L, XL"
                className={inputClass}
              />

              <p className="mt-2 text-xs text-slate-400">
                Separate multiple sizes with commas.
              </p>
            </div>

            <div>
              <label className={labelClass}>Colors</label>

              <input
                type="text"
                value={productData.colors.join(", ")}
                onChange={(e) => handleArrayChange(e, "colors")}
                placeholder="Black, White, Blue"
                className={inputClass}
              />

              <p className="mt-2 text-xs text-slate-400">
                Separate multiple colors with commas.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Gender</label>

              <div className="relative">
                <select
                  name="gender"
                  value={productData.gender}
                  onChange={handleChange}
                  className={`${inputClass} cursor-pointer appearance-none pr-11`}
                >
                  <option value="">Select Gender</option>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Unisex">Unisex</option>
                </select>

                <svg
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.22 7.47a.75.75 0 011.06 0L10 11.19l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 8.53a.75.75 0 010-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Product Images */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <SectionHeading
            number="04"
            title="Product Images"
            description="Manage existing images or upload additional product images."
          />

          <label
            className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/50 px-5 py-9 text-center transition-all duration-200 hover:border-violet-400 hover:bg-violet-50 ${
              uploading ? "pointer-events-none opacity-60" : ""
            }`}
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 transition group-hover:scale-110 group-hover:bg-violet-200">
              <svg
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M12 16V4m0 0L7 9m5-5l5 5M5 16v3a1 1 0 001 1h12a1 1 0 001-1v-3"
                />
              </svg>
            </div>

            <span className="text-sm font-bold text-slate-800">
              {uploading ? "Uploading image..." : "Click to upload image"}
            </span>

            <span className="mt-2 text-xs text-slate-500">
              Select an image from your device
            </span>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>

          {uploading && (
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-violet-100 bg-violet-50 p-3">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600" />

              <p className="text-sm font-medium text-violet-700">
                Uploading your image. Please wait...
              </p>
            </div>
          )}

          {uploadError && (
            <p className="mt-3 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
              {uploadError}
            </p>
          )}

          <div className="mt-7">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-slate-800">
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
                    key={image._id || image.url || index}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-2 transition-all duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100"
                  >
                    <div className="aspect-square overflow-hidden rounded-xl bg-white">
                      <img
                        src={image.url}
                        alt={image.altText || "Product Image"}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="px-1 pb-1 pt-3">
                      <p className="truncate text-xs font-semibold text-slate-600">
                        Product Image {index + 1}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleImageDelete(index)}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-lg font-bold text-white shadow-lg transition hover:scale-110 hover:bg-red-600"
                      aria-label="Remove image"
                      title="Remove image"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 py-9 text-center">
                <p className="text-sm font-semibold text-slate-500">
                  No product images available.
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Upload an image using the area above.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Submit Actions */}

        <div className="flex flex-col-reverse gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition duration-200 hover:-translate-y-0.5 hover:from-violet-800 hover:to-indigo-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {saving ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Updating Product...
              </>
            ) : uploading ? (
              "Please wait for image upload..."
            ) : (
              <>
                Update Product
                <span aria-hidden="true">→</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProductPage;