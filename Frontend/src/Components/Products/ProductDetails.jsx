import { useEffect, useState } from "react";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProductDetails,
  fetchSimilarProducts,
} from "../../redux/slices/productsSlice";

import { addToCart } from "../../redux/slices/cartSlice";
import { useCurrency } from "../../context/CurrencyContext";

import {
  HiOutlineShoppingBag,
  HiOutlineShieldCheck,
  HiOutlineTruck,
  HiArrowPathRoundedSquare,
  HiMinus,
  HiPlus,
  HiCheck,
} from "react-icons/hi2";

const ProductDetails = ({ productId }) => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selectedProduct, loading, error, similarProducts } = useSelector(
    (state) => state.products
  );

  const { user, guestId } = useSelector((state) => state.auth);
  const { currency } = useCurrency();

  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedsize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const productFetchId = productId || id;

  // Reset product selections whenever product changes
  useEffect(() => {
    setSelectedsize("");
    setSelectedColor("");
    setQuantity(1);
    setMainImage("");
    setIsButtonDisabled(false);
  }, [productFetchId]);

  // Currency conversion
  const formatPrice = (price) => {
    const exchangeRate = 90;
    const numericPrice = Number(price) || 0;

    const convertedPrice =
      currency === "INR" ? numericPrice * exchangeRate : numericPrice;

    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency: currency === "INR" ? "INR" : "USD",
      maximumFractionDigits: 2,
    }).format(convertedPrice);
  };

  // Fetch product details
  useEffect(() => {
    if (productFetchId) {
      dispatch(fetchProductDetails(productFetchId));

      dispatch(
        fetchSimilarProducts({
          id: productFetchId,
        })
      );
    }
  }, [dispatch, productFetchId]);

  // Set main image
  useEffect(() => {
    if (selectedProduct?.images?.length > 0) {
      setMainImage(selectedProduct.images[0].url);
    }
  }, [selectedProduct]);

  // Quantity change
  const handleQuantityChange = (action) => {
    if (action === "plus") {
      setQuantity((prev) => prev + 1);
    }

    if (action === "minus" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // Add to cart
  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select a size and color before adding to cart.", {
        duration: 1000,
      });
      return;
    }

    setIsButtonDisabled(true);

    dispatch(
      addToCart({
        productId: productFetchId,
        quantity,
        size: selectedSize,
        color: selectedColor,
        guestId,
        userId: user?._id,
      })
    )
      .then(() => {
        toast.success("Product added to cart!", {
          duration: 1000,
        });
      })
      .finally(() => {
        setIsButtonDisabled(false);
      });
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-[#f5f3ff] via-white to-pink-50">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-purple-200 border-t-violet-600 rounded-full animate-spin mx-auto" />

          <p className="text-gray-500 text-sm mt-5 tracking-wide">
            Preparing your experience...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-5 bg-[#f8f7ff]">
        <div className="text-center rounded-3xl border border-red-100 bg-white p-8 shadow-lg shadow-red-100/30">
          <p className="text-red-500 text-lg font-semibold">
            Unable to load product
          </p>

          <p className="text-gray-500 mt-2 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!selectedProduct) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#f8f7ff]">
        <p className="text-gray-500">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#f3f0ff] via-[#faf9ff] to-white px-4 py-10 sm:px-6 lg:px-8 md:py-16">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full bg-purple-300/20 blur-[130px]" />

      <div className="pointer-events-none absolute top-[700px] -left-40 h-96 w-96 rounded-full bg-pink-300/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs uppercase tracking-wider text-gray-400">
          <span>Auren</span>
          <span>/</span>
          <span>Collection</span>
          <span>/</span>

          <span className="truncate font-semibold text-violet-600">
            {selectedProduct.name}
          </span>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">

          {/* LEFT: Product Gallery */}
          <div className="relative rounded-[2rem] border border-white/80 bg-gradient-to-br from-white/90 via-[#f5f3ff]/90 to-[#fce7f3]/50 p-3 shadow-[0_25px_70px_rgba(79,70,229,0.10)] backdrop-blur-xl sm:p-5">

            {/* Gallery Heading */}
            <div className="mb-5 flex items-center justify-between px-1">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                  AUREN Gallery
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Explore every detail
                </p>
              </div>

              <span className="rounded-full border border-purple-100 bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-purple-600 shadow-sm">
                Premium
              </span>
            </div>

            <div className="flex flex-col-reverse gap-4 md:flex-row">

              {/* Desktop Thumbnails */}
              <div className="hidden w-20 shrink-0 flex-col gap-3 md:flex">
                {selectedProduct.images?.map((image, index) => (
                  <button
                    type="button"
                    key={image._id || image.url || index}
                    onClick={() => setMainImage(image.url)}
                    className={`relative h-24 w-20 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                      mainImage === image.url
                        ? "border-violet-600 shadow-lg shadow-purple-200"
                        : "border-white hover:border-purple-300"
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={image.altText || `Thumbnail ${index + 1}`}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    />

                    {mainImage === image.url && (
                      <div className="absolute inset-0 bg-violet-600/10" />
                    )}
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="min-w-0 flex-1">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white bg-gradient-to-br from-purple-100 via-gray-100 to-pink-100 shadow-inner">

                  {mainImage ? (
                    <img
                      src={mainImage}
                      alt={selectedProduct.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-gray-400">
                      No Image Available
                    </div>
                  )}

                  {/* Image Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />

                  {/* Product Badge */}
                  <div className="absolute left-5 top-5">
                    <span className="rounded-full border border-white/50 bg-white/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-800 shadow-lg backdrop-blur-md">
                      Auren Exclusive
                    </span>
                  </div>

                  {/* Image Counter */}
                  <div className="absolute bottom-5 right-5">
                    <span className="rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs text-white shadow-lg backdrop-blur-md">
                      {Math.max(
                        (selectedProduct.images?.findIndex(
                          (image) => image.url === mainImage
                        ) ?? -1) + 1,
                        1
                      )}{" "}
                      / {selectedProduct.images?.length || 0}
                    </span>
                  </div>
                </div>

                {/* Mobile Thumbnails */}
                <div className="scrollbar-hide flex gap-3 overflow-x-auto py-4 md:hidden">
                  {selectedProduct.images?.map((image, index) => (
                    <button
                      type="button"
                      key={image._id || image.url || index}
                      onClick={() => setMainImage(image.url)}
                      className={`h-24 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                        mainImage === image.url
                          ? "border-violet-600 shadow-md"
                          : "border-white"
                      }`}
                    >
                      <img
                        src={image.url}
                        alt={image.altText || `Thumbnail ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Product Information */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-gradient-to-br from-white via-white to-[#f5f0ff] p-5 shadow-[0_25px_70px_rgba(124,58,237,0.09)] sm:p-8 lg:p-9">

            {/* Information Background Glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-200/25 blur-[100px]" />

            <div className="relative z-10 flex flex-col lg:py-2">

              {/* Product Label */}
              <div className="mb-4 flex items-center gap-2">
                <span className="auren-gradient h-[2px] w-8 rounded-full" />

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-violet-600">
                  Premium Collection
                </span>
              </div>

              {/* Product Name */}
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 md:text-4xl xl:text-5xl">
                {selectedProduct.name}
              </h1>

              {/* Price */}
              <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-purple-100/70 bg-gradient-to-r from-purple-50/80 via-white to-pink-50/70 p-4">
                <p className="auren-gradient-text text-2xl font-bold md:text-3xl">
                  {currency ? formatPrice(selectedProduct.price) : "Loading..."}
                </p>

                {selectedProduct.originalPrice && (
                  <>
                    <p className="text-lg text-gray-400 line-through">
                      {currency
                        ? formatPrice(selectedProduct.originalPrice)
                        : ""}
                    </p>

                    <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
                      Special Price
                    </span>
                  </>
                )}
              </div>

              <div className="my-7 h-px w-full bg-gradient-to-r from-purple-200 via-pink-100 to-transparent" />

              {/* Description */}
              <div className="rounded-2xl border border-gray-100 bg-white/70 p-4">
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-900">
                  Product Description
                </h3>

                <p className="text-sm leading-7 text-gray-500">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Color Selection */}
              <div className="mt-8 rounded-2xl border border-purple-100/70 bg-gradient-to-br from-purple-50/70 to-white p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-sm font-bold text-gray-900">
                    Select Color
                  </p>

                  <span className="text-xs font-semibold text-violet-600">
                    {selectedColor || "Choose a color"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4">
                  {selectedProduct.colors?.map((color) => (
                    <button
                      type="button"
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select ${color} color`}
                      title={color}
                      className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                        selectedColor === color
                          ? "scale-110 ring-2 ring-violet-600 ring-offset-4"
                          : "ring-1 ring-gray-300 hover:scale-110 hover:ring-violet-400"
                      }`}
                      style={{
                        backgroundColor: color.toLowerCase(),
                      }}
                    >
                      {selectedColor === color && (
                        <HiCheck className="text-lg text-white drop-shadow-md" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mt-5 rounded-2xl border border-indigo-100/70 bg-gradient-to-br from-indigo-50/60 to-white p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-sm font-bold text-gray-900">
                    Select Size
                  </p>

                  <span className="text-xs font-semibold text-violet-600">
                    {selectedSize || "Choose a size"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {selectedProduct.sizes?.map((size) => (
                    <button
                      type="button"
                      key={size}
                      onClick={() => setSelectedsize(size)}
                      className={`min-w-12 h-12 rounded-xl border px-4 text-sm font-semibold transition-all duration-300 ${
                        selectedSize === size
                          ? "auren-gradient border-transparent text-white shadow-lg shadow-purple-200"
                          : "border-gray-200 bg-white text-gray-700 hover:-translate-y-1 hover:border-violet-400 hover:text-violet-700"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-8">
                <p className="mb-4 text-sm font-bold text-gray-900">
                  Quantity
                </p>

                <div className="inline-flex overflow-hidden rounded-xl border border-purple-100 bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange("minus")}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-12 w-12 items-center justify-center text-gray-600 transition-colors hover:bg-purple-50 hover:text-violet-700 disabled:opacity-40"
                  >
                    <HiMinus className="text-lg" />
                  </button>

                  <span className="flex w-14 items-center justify-center font-bold text-gray-900">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleQuantityChange("plus")}
                    aria-label="Increase quantity"
                    className="flex h-12 w-12 items-center justify-center text-gray-600 transition-colors hover:bg-purple-50 hover:text-violet-700"
                  >
                    <HiPlus className="text-lg" />
                  </button>
                </div>
              </div>

              {/* Add To Cart */}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isButtonDisabled}
                className={`group relative mt-9 w-full overflow-hidden rounded-2xl px-6 py-4 text-sm font-bold tracking-wider text-white shadow-xl transition-all duration-300 ${
                  isButtonDisabled
                    ? "cursor-not-allowed bg-gray-400"
                    : "auren-gradient hover:-translate-y-1 hover:shadow-purple-300/60 active:scale-[0.98]"
                }`}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <HiOutlineShoppingBag className="text-xl" />

                  {isButtonDisabled ? "ADDING TO CART..." : "ADD TO CART"}
                </span>
              </button>

              {/* Service Benefits */}
              <div className="mt-7 grid grid-cols-3 gap-3">
                <div className="flex flex-col items-center gap-2 rounded-xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <HiOutlineTruck className="text-2xl text-violet-600" />

                  <span className="text-[10px] font-medium text-gray-600 sm:text-xs">
                    Fast Delivery
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2 rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <HiOutlineShieldCheck className="text-2xl text-indigo-600" />

                  <span className="text-[10px] font-medium text-gray-600 sm:text-xs">
                    Secure Payment
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2 rounded-xl border border-pink-100 bg-gradient-to-br from-pink-50 to-white p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <HiArrowPathRoundedSquare className="text-2xl text-pink-600" />

                  <span className="text-[10px] font-medium text-gray-600 sm:text-xs">
                    Easy Returns
                  </span>
                </div>
              </div>

              {/* Product Information */}
              <div className="mt-8 rounded-2xl border border-purple-100 bg-gradient-to-br from-white via-[#faf9ff] to-purple-50/70 p-5 shadow-sm sm:p-6">
                <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
                  Product Information
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-gray-500">Brand</span>

                    <span className="text-right font-semibold text-gray-900">
                      {selectedProduct.brand || "AUREN"}
                    </span>
                  </div>

                  <div className="h-px bg-gradient-to-r from-purple-100 via-gray-100 to-transparent" />

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-gray-500">Material</span>

                    <span className="text-right font-semibold text-gray-900">
                      {selectedProduct.material || "Not specified"}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Similar Products */}
        <section className="relative mt-24 overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#f1edff] via-white to-[#fceefa] px-4 py-10 shadow-[0_20px_60px_rgba(124,58,237,0.06)] md:mt-32 md:px-8 md:py-14">

          <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-purple-300/15 blur-[100px]" />

          <div className="relative z-10">

            <div className="mb-12 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-violet-600">
                Complete Your Look
              </span>

              <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
                You May Also
                <span className="auren-gradient-text"> Like.</span>
              </h2>

              <p className="mt-4 text-sm text-gray-500">
                Discover more styles selected for you.
              </p>

              <div className="auren-gradient mx-auto mt-6 h-1 w-16 rounded-full" />
            </div>

            <ProductGrid
              products={similarProducts}
              loading={false}
              error={null}
            />

          </div>
        </section>

      </div>
    </div>
  );
};

export default ProductDetails;