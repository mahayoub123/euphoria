import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useT } from "../store";
import type { RootState } from "../store";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface Product {
  id: number;
  image: string;
  name?: string;
  category?: string;
  price?: number;
  description?: string;
  sizes?: string[];
}

const ProductDetails: React.FC = () => {
  const { t } = useT();
  const { id, category } = useParams<{
    id: string;
    category: string;
  }>();

  const navigate = useNavigate();

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  // Get the correct product based on its category
  const { product, isAuthenticated } = useSelector((state: RootState) => {
    const products =
      category === "women"
        ? (state.women as Product[])
        : (state.men as Product[]);

    return {
      product: products.find((item) => String(item.id) === id),
      isAuthenticated: Boolean(
        (state.auth as { isAuthenticated?: boolean })?.isAuthenticated,
      ),
    };
  });

  const isWomen = category === "women";

  const shopPath = isWomen ? "/women" : "/men";

  const sizes = product?.sizes ?? ["S", "M", "L", "XL"];

  const handleBuyNow = () => {
    if (!product || product.price == null) return;

    const checkoutPath =
      `/checkout?productId=${product.id}` +
      `&size=${selectedSize}&quantity=${quantity}`;

    if (!isAuthenticated) {
      navigate(`/login?redirect=${encodeURIComponent(checkoutPath)}`);
      return;
    }

    navigate(checkoutPath);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {!product ? (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
          <h2 className="text-2xl font-bold text-[#3C4242]">{t("notFound")}</h2>

          <button
            onClick={() => navigate(shopPath)}
            className="rounded-md bg-[#3C4242] px-6 py-3 text-white transition hover:bg-black"
          >
            {t("backToShop")}
          </button>
        </div>
      ) : (
        <main className="px-6 py-12 md:px-20">
          {/* Breadcrumb */}
          <div className="mb-8 text-sm text-gray-500">
            <button onClick={() => navigate("/")}>{t("home")}</button>

            <span className="mx-2">/</span>

            <button onClick={() => navigate(shopPath)}>
              {isWomen ? t("women") : t("men")}
            </button>

            <span className="mx-2">/</span>

            <span className="text-[#3C4242]">{t("productDetails")}</span>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2">
            {/* Product Image */}
            <div className="overflow-hidden rounded-xl bg-[#EDEDED]">
              <img
                src={product.image}
                alt={product.name || "Product image"}
                className="h-full max-h-[650px] w-full object-cover"
              />
            </div>

            {/* Product Information */}
            <div className="flex flex-col justify-center">
              <p className="mb-3 text-sm uppercase tracking-widest text-gray-500">
                {product.category ||
                  (isWomen ? "Women's Collection" : "Men's Collection")}
              </p>

              <h1 className="mb-4 text-3xl font-bold text-[#3C4242] md:text-4xl">
                {product.name || `Product #${product.id}`}
              </h1>

              {/* Price */}
              <div className="mb-6">
                {product.price != null ? (
                  <span className="text-2xl font-semibold text-[#3C4242]">
                    ${Number(product.price).toFixed(2)}
                  </span>
                ) : (
                  <span className="text-sm text-gray-500">
                    {t("priceNotAvailable")}
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="mb-8 border-b border-gray-200 pb-8">
                <h3 className="mb-3 font-semibold text-[#3C4242]">
                  {t("productDescription")}
                </h3>

                <p className="leading-7 text-gray-600">
                  {product.description ||
                    "Discover this item from our latest collection."}
                </p>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <h3 className="mb-4 font-semibold text-[#3C4242]">
                  {t("selectSize")}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 min-w-12 rounded-md border px-4 transition ${
                        selectedSize === size
                          ? "border-[#3C4242] bg-[#3C4242] text-white"
                          : "border-gray-300 text-[#3C4242] hover:border-[#3C4242]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <h3 className="mb-4 font-semibold text-[#3C4242]">
                  {t("quantity")}
                </h3>

                <div className="flex w-fit items-center overflow-hidden rounded-md border border-gray-300">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="px-4 py-2 hover:bg-gray-100"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>

                  <span className="min-w-12 text-center">{quantity}</span>

                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="px-4 py-2 hover:bg-gray-100"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Purchase Button */}
              <button
                onClick={handleBuyNow}
                disabled={product.price == null}
                className="w-full rounded-md bg-[#3C4242] py-4 font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isAuthenticated ? t("buyNow") : t("loginToPurchase")}
              </button>

              <p className="mt-4 text-center text-sm text-gray-500">
                {isAuthenticated
                  ? t("proceedToCheckout")
                  : t("signInToPurchase")}
              </p>
            </div>
          </div>
        </main>
      )}
      <Footer />
    </div>
  );
};

export default ProductDetails;
