import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

export default function Home() {
  return (
    <BackgroundGradientAnimation>
      <div className="absolute z-50 inset-0 flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-white font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight drop-shadow-lg">
            Turbo Pixels
          </h1>
          <p className="text-white/80 text-lg md:text-2xl mt-4 font-light tracking-wide">
            Coming Soon
          </p>
        </div>
      </div>
    </BackgroundGradientAnimation>
  );
}
