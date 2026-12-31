import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import type { Product } from "../types";
import { dummyProducts } from "../assets/assets";
import Loading from "../components/Loading";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  HomeIcon,
  LeafIcon,
  Minus,
  PlusIcon,
  ShoppingCart,
  StarIcon,
} from "lucide-react";
import ProductReviews from "../components/ProductReviews";
import ProductCard from "../components/ProductCard";

const ProductsPage = () => {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, addToCart, updateQuantity, setIsCartOpen } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    const product = dummyProducts.find((product) => product._id === id);
    setProduct(product!);
    setRelatedProducts(dummyProducts.filter((prod) => prod._id !== id));
    setLoading(false);
  }, [id, navigate]);

  if (loading) return <Loading />;
  if (!product) return null;

  const cartItem = items.find((item) => item.product._id === product._id);
  const inCart = !!cartItem;
  const displayQuantity = cartItem?.quantity ?? 0;
  const categoryLabel = product.category.replace(/-/g, " ");
  const handleDecrease = () => {
    updateQuantity(product._id, displayQuantity - 1);
  };

  const handleIncrease = () => {
    addToCart(product, 1, false);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mxauto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-app-text-light mb-6">
          <Link to="/" className="hover:text-app-text-green transition-colors">
            <HomeIcon />
          </Link>
          <span>/</span>
          <Link
            to="/products"
            className="hover:text-app-text-green transition-colors">
            Products
          </Link>
          <span>/</span>
          <Link
            to={`/products?category=${product.category}`}
            className="hover:text-app-text-green transition-colors capitalize">
            {categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-app-green font-medium truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>
        {/* back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-1.5 text-sm text-app-text-light hover:text-app-green transition-colors">
          <ArrowLeftIcon className="size-4" /> Back
        </button>
        {/* Prod details sect */}
        <div className="bg-white/100 rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/*  left side image */}
            <div className="relative flex-center p-8 md:p-12 min-h-[320] md:min-h-[480px] bg-[]">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[360px] w-auto object-contain rounded-2xl "
              />
              {/* badge */}
              <div className="absolute top-5 left-5 flex flex-wrap gap-1.5">
                {product.isOrganic && (
                  <span className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-app-green text-white rounded-full">
                    <LeafIcon className="w-3 h-3" />
                    Organic
                  </span>
                )}
                {/* discount */}
                {product.discount > 0 && (
                  <span className="bg-app-orange rounded-xl px-1.5 py-0.5 text-sm">
                    {product.discount}%OFF
                  </span>
                )}
              </div>
            </div>

            {/* right side details */}
            <div className="p-6 md:p-10 flex flex-col justify-center">
              <span className="text-xs font-medium text-app-text-light tracking-wider mb-2 capitalize">
                {categoryLabel}
              </span>
              <h1 className="text-2xl md:text-3xl font-semibold text-app-green mb-">
                {product.name}
              </h1>

              {/* rating */}
              {product.rating > 0 && (
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon
                        key={star}
                        className={`w-4 h-4 ${star <= Math.round(product.rating) ? "text-app-warning fill-app-warning" : "text-app-border"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-sm text-app-text-light">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
              )}

              {/* price */}
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-3xl md:text-4xl font-semibold text-app-green">
                  {currency}
                  {product.price.toFixed(2)}
                </span>

                {product.originalPrice > product.price && (
                  <span className="text-lg text-app-text-light line-through">
                    {currency}
                    {product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              {/* description */}
              <p className="text-sm text-app-text-light leading-relaxed mb-6">
                {product.description}
              </p>
              {/* stock */}
              <div className="mb-6">
                {product.stock > 0 ? (
                  <span className="text-sm text-app-success font-medium">
                    In Stock ({product.stock} available)
                  </span>
                ) : (
                  <span className="text-sm text-app-error font-medium">
                    Out of Stock
                  </span>
                )}
              </div>
              {/* quantity and add to cart */}
              <div className="flex items-center gap-3">
                {/* quantity */}
                <div className="flex items-center border border-app-border rounded-xl overflow-hidden">
                  <button
                    aria-label="Decrease quantity"
                    disabled={!inCart}
                    onClick={handleDecrease}
                    className="p-3 hover:bg-app-cream transition-colors">
                    <Minus className="size-4" />
                  </button>
                  <span className="px-5 text-sm font-semibold min-w-[40px] text-center">
                    {displayQuantity}
                  </span>
                  <button
                    aria-label="Increase quantity"
                    onClick={handleIncrease}
                    className="p-3 hover:bg-app-cream transition-colors">
                    <PlusIcon className="size-4" />
                  </button>
                </div>
                {/* add to cart */}
                <button
                  onClick={() =>
                    inCart ? setIsCartOpen(true) : addToCart(product)
                  }
                  className={`flex-1 py-3 font-semibold rounded-xl transition-colors flex-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] ${inCart ? "bg-app-cream text-app-green border border-app-green" : "bg-app-orange text-white hover:bg-app-orange-dark"}`}>
                  <ShoppingCart />
                  {inCart ? "View Cart" : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* customer review */}
        {product.reviewCount > 0 && <ProductReviews key={product._id} product={product} />}
        {/* related products */}
        {relatedProducts.length > 0 && (
          <section className="mt-12 mb-44">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-app-green">Related Products</h2>
                <p className="text-sm text-app-text-light mt-1">More from {categoryLabel}</p>
              </div>
              <Link to={`/products?category=${product.category}`} className="text-sm font-semibold text-app-orange hover:text-app-orange-dark flex items-center gap-1 transition-colors">
              View All <ArrowRightIcon className="size-4"/>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 xl:gap-8">
              {relatedProducts.slice(0, 5).map((rp) => (
                <ProductCard key={rp._id} product={rp} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
