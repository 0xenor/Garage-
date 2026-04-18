import { Syne } from "next/font/google";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Collection from "@/components/Collection";
import CarsDetails from "@/components/CarsDetails"
import Reviews from "@/components/Reviews";
import Brands from "@/components/Brands";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

export default function Home() {

  return (
    <main className={`${syne.variable}`} style={{ fontFamily: "var(--font-syne)" }}>
      <Navbar />

      <section
        id="home"
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
        <video
          autoPlay muted loop playsInline
          style={{
            position: "absolute", top: "50%", left: "50%",
            width: "max(100vw, 177.78vh)", height: "max(100vh, 56.25vw)",
            transform: "translate(-50%, -50%)",
            objectFit: "cover", zIndex: 0, pointerEvents: "none",
          }}>
          <source src="https://res.cloudinary.com/ds9q7zw2m/video/upload/v1774824174/The_BMW_M3_Competition___lost_soul___4K_oylb6d.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 z-10 bg-black/55" />
        <div className="relative z-20 flex flex-col items-center text-center px-6 sm:px-10 w-full max-w-4xl mx-auto">
          <h1 className="text-white mb-5 sm:mb-6 w-full"
            style={{ fontSize: "clamp(2.8rem, 10vw, 6.5rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.08 }}>
            <span className="hidden sm:inline">Luxury Cars,{"\n"}</span>
            <span className="sm:hidden">Luxury<br />Cars<br /></span> 
            Fast Delievred.
          </h1>
          <p className="text-white mb-10 sm:mb-12 max-w-[300px] sm:max-w-md"
            style={{ fontSize: "clamp(0.88rem, 1.8vw, 1rem)", fontWeight: 400, lineHeight: 1.65 }}>
            Discover the finest collection of premium automobiles
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
            <button className="w-[210px] sm:w-auto px-10 py-4 bg-white text-black rounded-xl font-bold cursor-pointer transition-all duration-200 hover:bg-gray-100 active:scale-95"
              style={{ fontSize: "0.95rem", letterSpacing: "0.02em" }}>
              Buy Car
            </button>
            <button className="w-[210px] sm:w-auto px-10 py-4 bg-transparent text-white rounded-xl border-2 border-white font-bold cursor-pointer transition-all duration-200 hover:bg-white hover:text-black active:scale-95"
              style={{ fontSize: "0.95rem", letterSpacing: "0.02em" }}>
              Contact Me
            </button>
          </div>
        </div>
      </section>

      <Brands/>
      <About />
      <Collection/>
      <Reviews/>
      

    </main>
  );
}