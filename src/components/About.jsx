import React from "react";
import { useGSAP } from "@gsap/react" ;
import gsap from "gsap";
import {ScrollTrigger} from "gsap/all";
import AnimatedTitle from "./AnimatedTitle.jsx";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger:{
        trigger: "#clip",
        start:'center center',
        end:'+=800 center',
        scrub: 0.5,
        pin: true,
        pinSpacing:true,
      },
    })

      clipAnimation.to('.mask-clip-path', {
          width:'100vw',
          height:'100vh',
          borderRadius:0
      })
  })

  return (
    <div id="about" className="min-h-screen w-screen">
      <div
        className="relative mb-8 mt-36 flex flex-col
      items-center gap-5"
      >
        <p
          className="font-general text-sm uppercase
        md:text-[10px]"
        >
          Welcome to Zentry
        </p>

          <AnimatedTitle title = "D<b>e</b>scubra a maior <br /> a<b>v</b>entura compartilhada do mundo!"
          containerClass="mt-5 !text-black text-center"/>

          <div className="about-subtext">
              <p>O Jogo dos Jogos, começo da sua vida, agora um MMORPG épico.</p>
              <p>Zentry une jogadores de inúmeros jogos e plataformas.</p>
          </div>


      </div>
      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="img/about.webp"
            alt="Background"
            className="absolute left-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};
export default About;
