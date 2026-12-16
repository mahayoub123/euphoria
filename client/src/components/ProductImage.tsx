// ضع هنا صور المنتجات بنفسك، المفتاح = product.image من الباك إند
// مثال: import p1 from "../assets/products/p1.jpg";  ثم  p1,
export const PRODUCT_IMAGES: Record<string, string> = {};

interface Props {
  imageKey: string;
  alt: string;
  className?: string;
}

export default function ProductImage({ imageKey, alt, className = "" }: Props) {
  const src = PRODUCT_IMAGES[imageKey];

  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 text-xs text-gray-400 ${className}`}
        aria-label={alt}
      >
        {/* IMAGE PLACEHOLDER: {imageKey} */}
        {imageKey}
      </div>
    );
  }

  return <img src={src} alt={alt} className={`object-cover ${className}`} />;
}
