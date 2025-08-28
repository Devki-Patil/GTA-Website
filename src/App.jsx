import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css';

function App() {
  const [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
    })
      .to(".vi-mask-group", {
        scale: 10,
        duration: 1.5,
        delay: -1.8,
        ease: "expo.inOut",
        transformOrigin: "50% 50%",
        opacity: 0,
        onUpdate: function () {
          if (this.progress() >= 0.9) {
            const svgContainer = document.querySelector(".svg");
            if (svgContainer) svgContainer.remove();
            setShowContent(true);
            this.kill();
          }
        },
      });
  }, []);

  useGSAP(() => {

    if(!showContent) return;

    gsap.to(".main", {
      scale:1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "Exo.easeInOut",
    });

    gsap.to(".Sky", {
      scale:1.1,
      rotate: 0,
      duration: 2,
      delay: "-.6",
      ease: "Exo.easeInOut",
    });

    gsap.to(".City", {
      scale:1.1,
      rotate: 0,
      duration: 2,
      delay: "-.6",
      ease: "Exo.easeInOut",
    });

    gsap.to(".Girl", {
      scale: 1.4,
      bottom: "-25%",
      rotate: 0,
      duration: 2,
      delay: "-.6",
      ease: "Exo.easeInOut",
    });

    gsap.to(".Language", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Exo.easeInOut",
    });

    if (showContent) {
      setTimeout(() => {
        const main = document.querySelector(".main");
        main?.addEventListener("mousemove", function (e) {
          const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
          gsap.to(".images .text", {
            x: `${xMove * 0.5}%`
          });
          gsap.to(".Sky", {
            x: xMove,
          });
          gsap.to(".City", {
            x: xMove * 1.7,
          });
        });
      }, 0);
    }
  }, [showContent]);

  return (
    <>
      {/* SVG Loader */}
      <div className="svg fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden">
        <svg
          className="w-full h-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <text
                x="50%"
                y="50%"
                fontSize="250"
                textAnchor="middle"
                fill="white"
                dominantBaseline="middle"
                fontFamily="Arial Black"
              >
                VI
              </text>
            </mask>
          </defs>
          <image
            className="vi-mask-group"
            href="/BG Image 3.jpg"
            width="800"
            height="600"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {/* Content */}
      {showContent && (
        <>
          {/* Main animated screen */}
          <div className="main rotate-[10deg] scale-[1.7] w-full h-screen relative overflow-hidden bg-black">
            <div className="NavBar absolute overflow-hidden top-0 left-0 z-[10] w-full py-10 px-10">
              <div className="logo flex gap-7">
                <div className="lines flex flex-col gap-[6px]">
                  <div className="line w-15 h-2 bg-white"></div>
                  <div className="line w-8 h-2 bg-white"></div>
                  <div className="line w-5 h-2 bg-white"></div>
                </div>
                <h3 className="text-4xl -mt-[5px] leading-none text-white">Rockstar</h3>
              </div>
            </div>

            <div className="images">
              {/* Sky background */}
              <img
                src="/Sky.png"
                alt="Sky"
                className="Sky absolute scale-[1.5] rotate-[-20deg] top-0 left-0 w-full h-screen object-cover"
              />

              {/* City background */}
              <img
                src="Sky 1.png"
                alt="City"
                className="City absolute scale-[1.8] rotate-[-3deg] top-0 left-0 w-full h-full object-cover"
              />

              {/* Moving Text */}
              <div className="language text-white absolute top-5 left-1/2 -translate-x-1/2">
                <h1 className="text-9xl font-extrabold relative -left-30">Grand</h1>
                <h1 className="text-9xl font-extrabold relative left-30">Theft</h1>
                <h1 className="text-9xl font-extrabold relative -left-30">Auto</h1>
              </div>
            </div>

            {/* Girl Image */}
            <img
              src="GTA Girl Image.png"
              alt="City"
              className="Girl absolute -bottom-[150%] left-0 w-full h-[90%] scale-[1.4] rotate-[-10deg] object-contain"
            />

            {/* Bottom bar */}
            <div className="btmbar text-white absolute bottom-0 left-0 w-full py-15 px-10 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-4 items-center">
                <i className="text-4xl ri-arrow-down-line"></i>
                <h3 className="text-xl font[Helvetica_Now_Display]">Scroll Down</h3>
              </div>

              <img
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[75px]"
                src="PS5 Logo.png"
                alt="PS5"
              />
            </div>
          </div>


          <div className="w-full h-screen flex items-center justify-center bg-black text-white">
  <div className="cntnr text-white w-full h-[80%]  flex relative">
    {/* Left image container */}
    <div className="limg w-1/2 h-full relative">
      <img
        className="absolute scale[1.2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        src="Img.jpg"
        alt=""
      />
    </div>

    {/* Right side container */}
    <div className="rg w-[40%] h-full ">
      <h2 className="text-7xl">Still Running,</h2>
      <h2 className="text-7xl">Not Hunting</h2>
      <p className="mt-10 font-[Helvetica_Now_Display]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem cupiditate enim tempora!</p>
      <p className="mt-3 font-[Helvetica_Now_Display]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo dolorem modi ab laudantium?</p>
      <p className="mt-6 font-[Helvetica_Now_Display]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo dolorem modi ab laudantium?</p>
      <button className="bg-yellow-500 px-5 py-5 font-extrabold text-black mt-10 font-[Helvetica_Now_Display] text-5xl">Download Now</button>
    </div>
  </div>
</div>

        </>
      )}
    </>
  );
}

export default App;
