import { appPromoBannerData, assets } from "../../assets/assets";

const AppPromoBanner = () => {
  return (
    <section className="flex max-w-7xl mx-auto px-4x sm:px-6 lg:px-8 py-20 my-14 bg-green-800 rounded-2xl">
      {/* Left side content */}
      <div className="flex flex-col md:flex-row items-center justify-beween gap-8 xl:px-10">
        <div className="text-center md:text-left">
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-3">
            {appPromoBannerData.title}
          </h2>
          <p className="text-white/70 mb-6 max-w-md">
            {appPromoBannerData.description}
          </p>
          <div className="flex flex-wrap gap-3 justify-center md:justify-statrt">
            <button className="px-6 py-3 bg-white text-green-950 font-semibold rounded-xl hover:bg-orange-200">
              App Store
            </button>
            <button className="px-6 py-3 bg-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20">
              Google Play
            </button>
          </div>
        </div>
      </div>
      {/* right side image */}
      <img src={assets.delivery_truck} alt="Delivery Truck" className="mt-8 md:mt-0 md:ml-8 w-full max-w-md mx-auto md:mx-0" />
    </section>
  );
};

export default AppPromoBanner;
