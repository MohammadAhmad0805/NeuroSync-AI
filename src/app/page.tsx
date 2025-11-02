"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="list-none text-white bg-gradient-to-r from-[#050520] via-[#050520] to-[#050520]  font-sans shadow-        [0_8px_12px_rgba(0,0,0,0.6)]">
        <div className=" flex flex-col px-[3vw] pt-4 max-sm:pt-2 max-md:px-[7vw] max-md:pt-[1vw] sticky top-0 z-[100] w-full max-xl:px-[2.5vw] max-xl:py-[0.8vw]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_#6dfafb_20%,_#4628c6_0%,_#060522_0%)] blur-[100px] opacity-90"></div>
          <nav
            className={`flex flex-row px-[2vw] max-xl:py-[1vw] max-md:py-[1vw] py-2.5 max-sm:py-[1.2vw] max-xl:py-0.5 justify-between  rounded-[2vw] items-center w-full top-0 left-0 z-50  transition-all duration-300 ${scrolled ? "bg-[#29b4e3]" : "bg-transparent"
            }`}
          >
            <div className="w-[13.5vw] z-10 max-xl:w-[15vw] max-lg:w-[18vw] max-sm:w-[37vw] max-md:w-[25vw]">
              <img src="/Images/logo.png" alt="" />
            </div>
            <button
              className="md:hidden text-white font-[900] leading-[1] z-10 drop"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={35} /> : <Menu size={35} />}
            </button>
            <ul
              className={`flex flex-row gap-5 max-sm:pb-[10vw] max-lg:gap-[1vw] max-md:pb-[10vw] max-sm:gap-0 max-md:gap-1 cursor-pointer text-sm justify-between items-center overflow-hidden max-md:flex-col max-md:absolute max-md:left-0 max-md:w-full max-md:bg-[#28b3e3] max-md:rounded-b-2xl transition-all duration-1000 ease-in-out transform ${isOpen ? "max-md:translate-y-0 max-md:opacity-100 max-md:top-0" : "max-md:-translate-y-[100%] max-md:opacity-0 max-md:top-0"
                }`}
            >
              <div className="flex flex-row max-md:flex-col cursor-pointer gap-3 max-lg:gap-[0vw] max-md:gap-0 text-center max-md:mt-[6rem]">
                <li className="py-1.5 px-4 text-[1vw] cursor-pointer font-[200] max-xl:text-[13px] max-sm:text-[20px] max-sm:font-[500] max-md:text-[20px] max-md:font-[600] max-md:py-3 max-md:w-screen max-md:border-none max-md:hover:text-black  max-md:hover:bg-[#fc41e8] max-md:rounded-none text-white border border-transparent hover:border-white rounded-[0.8vw] transition">
                  <a href="#about">About</a>
                </li>
                <li className="py-1.5 px-4 text-[1vw] font-[200] max-xl:text-[13px] max-sm:text-[20px] max-sm:font-[500] max-md:text-[20px] max-md:font-[600] max-md:py-3 max-md:w-screen max-md:border-none max-md:hover:text-black  max-md:hover:bg-[#fc41e8] max-md:rounded-none text-white border border-transparent hover:border-white rounded-[0.8vw] transition">
                  <a href="#tokenomics">Tokenomics</a>
                </li>
                <li className="py-1.5 px-4 text-[1vw] font-[200] max-xl:text-[13px] max-sm:text-[20px] max-sm:font-[500] max-md:text-[20px] max-md:font-[600] max-md:py-3 max-md:w-screen max-md:border-none max-md:hover:text-black  max-md:hover:bg-[#fc41e8] max-md:rounded-none text-white border border-transparent hover:border-white rounded-[0.8vw] transition">
                  <a href="#featuers">Featuers</a>
                </li>
                <li className="py-1.5 px-4 text-[1vw] font-[200] max-xl:text-[13px] max-sm:text-[20px] max-sm:font-[500] max-md:text-[20px] max-md:font-[600] max-md:py-3 max-md:w-screen max-md:border-none max-md:hover:text-black  max-md:hover:bg-[#fc41e8] max-md:rounded-none text-white border border-transparent hover:border-white rounded-[0.8vw] transition">
                  <a href="#roadmap">Roadmap</a>
                </li>
                <li className={`py-1.5 max-sm:items-center max-md:items-center max-md:justify-center max-sm:py-[2vw] max-sm:w-[10vw]vw] max-sm:justify-center gap-2 text-[1vw] hover:bg-[#050520] px-4 bg-[#113247] flex font-[200] max-xl:text-[13px] max-sm:text-[20px] max-sm:font-[500] max-md:text-[20px] max-md:font-[600] max-md:bg-[#29b4e3] max-sm:bg-[#29b4e3] max-md:py-5 max-sm:gap-[2vw] max-md:w-screen max-md:border-none max-md:hover:text-black  max-md:hover:bg-[#fc41e8] max-md:rounded-none text-white border border-transparent hover:border-white rounded-[0.7vw]  text-center items-center transition
                ${scrolled ? "bg-transparent hover:bg-transparent" : "bg-transparen"
                  }`}
                >
                  <a href="https://ww25.docs.neurosyncai.io/?subid1=20251102-0513-3222-94be-9533b5d2d9a8">Whitepaper</a>
                  <img className="flex justify-center w-[0.7vw] h-[0.7vw] max-md:w-[2.2vw] max-md:h-[2.2vw] max-sm:w-[2.2vw] max-sm:h-[2.2vw] items-center" src="/Images/green down arrow.png" alt="" />
                </li>
              </div>
              <div className="flex flex-row items-center max-sm:gap-[3vw] max-lg:gap-[1vw] gap-4 max-xl:gap-2">
                <div className=" hover:bg-white transition">
                  <Image
                    src="/Images/twitter.png"
                    alt="Twitter"
                    width={40}
                    height={20}
                    className="max-sm:w-[10vw] max-md:w-[8vw] max-xl:w-[3vw] max-lg:w-[4vw]"
                  />
                </div>
                <div className=" hover:bg-white transition">
                  <Image
                    src="/Images/telegram.png"
                    alt="Telegram"
                    width={40}
                    height={20}
                    className="max-sm:w-[10vw] max-md:w-[8vw] max-xl:w-[3vw] max-lg:w-[4vw]"
                  />
                </div>
                <div className=" hover:bg-white transition">
                  <Image
                    src="/Images/medium.png"
                    alt="Telegram"
                    width={40}
                    height={20}
                    className="max-sm:w-[10vw] max-md:w-[8vw] max-xl:w-[3vw] max-lg:w-[4vw]"
                  />
                </div>
              </div>
            </ul>
          </nav>
        </div>
        <div className="flex flex-row max-sm:flex-col max-sm:items-center px-[5vw] max-sm:gap-[5vw] max-md:pt-[0.5vw] pt-[4.6vw] pb-[3.3vw] items-center">
          <h1 className="text-[4.7vw] max-sm:text-[6.8vw] max-sm:leading-[1.2] max-sm:text-center font-[600] leading-[1.3]">NeuroSync AI Builder - guide to the world of AI technology</h1>
          <p className="w-[65.5%] text-[1vw] max-sm:text-[2.9vw] max-sm:w-[88vw] max-sm:leading-[1.4] max-sm:text-center ">NeuroSync AI Builder is an innovative project harnessing the power of cutting-edge AI technology to revolutionize software development. By seamlessly integrating advanced neural networks, NeuroSync empowers developers to create intelligent & adaptable applications with unparalleled efficiency.</p>
        </div>
        <div className="flex flex-row max-sm:flex-col-reverse px-[5vw] relative  gap-[0.8vw] max-sm:gap-[3vw] bg-[#050520]" >
          <div className="flex flex-row max-sm:px-[1.8vw] gap-[1vw] max-sm:gap-[4vw]">
            <img className="w-[36vw] max-sm:w-[52vw] max-sm:h-[36vw] max-xl:h-[22vw]" src="/Images/ai.png" alt="Ai" />
            <div className="flex items-center text-[1.3vw] max-sm:text-[3.3vw] max-sm:h-[13vw] max-xl:h-[6vw] max-xl:font-[400] max-xl:text-[1.5vw] px-[2.5vw] max-md:px-[2.3vw] rounded-[1.5vw] max-sm:rounded-[2.5vw] h-[5.5vw] bg-gradient-to-b from-[#225b96] via-[#225b96] to-[#050520]">
              <p>100+ VPS & GPU</p>
            </div>
            <div className="flex flex-col absolute p-[2vw] w-[23.5vw] max-sm:w-[43vw] max-xl:w-[24.8vw] gap-4 max-xl:gap-2  bg-[#28b3e3] rounded-[1.8vw] left-[33.5vw] top-[11.4vw] max-md:left-[33.2vw] max-sm:left-[50vw] max-sm:top-[70.5vw]">
              <h1 className="text-[1.1vw] max-xl:text-[1.2vw] max-md:leading-[1.4] max-sm:text-[2.2vw] font-[100]" >Enhancing financial privacy and freedom is at the heart of our mission</h1>
              <div className="flex flex-row  items-center gap-4 list-none">
                <img className="w-[5vw] max-xl:w-[6vw] max-sm:w-[14vw] " src="/Images/community.png" alt="" />
                <li className="text-[0.55vw] max-sm:text-[2vw] max-xl:font-[100] max-sm:leading-[1.2] max-xl:text-[0.6vw]" >Join our Community, We are waiting for you</li>
              </div>
            </div>
          </div>
          <div className="flex max-sm:px-[1.8vw] flex-col gap-[1.3vw] max-sm:gap-[3.2vw]">
            <div className="px-[2vw] pt-[2vw] rounded-[1.8vw] justify-between w-[35vw] max-sm:h-[36vw] max-sm:w-[88vw] overflow-hidden relative bg-gradient-to-r from-[#1d9feb]  to-[#050520] flex flex-row">
              <div className="flex flex-col relative">
                <img className="w-[9.5vw] h-[10.8vw] max-sm:w-[23vw] max-sm:h-[28vw] relative max-xl:h-[11.3vw] bottom" src="/Images/shape1.png" alt="" />
                <img className="w-[9vw] h-[7.6vw] max-sm:w-[21vw] max-sm:h-[18vw] absolute max-xl:w-[9.2vw] max-xl:h-[7.7vw] left bottom-[0] left-[2vw] max-sm:left-[5.3vw]" src="/Images/shape2.png" alt="" />
              </div>
              <div className=" flex flex-col-reverse relative">
                <img className="w-[13.8vw] h-[13.8vw] max-sm:w-[34vw] max-sm:h-[34vw] relative rotate max-xl:w-[14vw] max-xl:h-[14vw] top-[-0.5vw] max-sm:top-[0.5vw]" src="/Images/shape3.png" alt="" />
                <img className="w-[2vw] max-sm:w-[5vw] max-lg:w-[1.9vw] absolute max-xl:w-6 fadeInUp max-xl:left-[3.8vw] z-10 left-[3vw] max-sm:left-[5vw] " src="/Images/shape4.png" alt="" />
              </div>
            </div>
            <div className="w-full">
              <button className="flex w-full max-xl:text-[2vw] rounded-[1.2vw] p-[0.85vw] max-sm:p-[1.2vw] max-sm:text-[5.2vw] text-[1.8vw] font-[300] max-sm:font-[400] text-center justify-center transition-all duration-300 bg-gradient-to-r from-[#00f1d2] via-[#09afb9] to-[#97f5ec] hover:from-[#1F1F1F] hover:via-[#1F1F1F] hover:to-[#1F1F1F] hover:border">
                Experience Now
              </button>
            </div>
          </div>
        </div>
        <div className="flex p-[7vw] flex-col gap-[1.5vw] max-sm:gap-[6vw] max-sm:pt-[10vw] items-center bg-[#050520]">
          <div className="text-[1vw] max-sm:text-[2.8vw] text-[#435eec]">
            <p> Official NeuroSync AI links</p>
          </div>
          <div className="flex flex-row gap-[10vw] max-sm:gap-[7.5vw] items-center">
            <img className="w-[10vw] h-[2.5vw] max-sm:w-[16vw] max-sm:h-[4vw]" src="/Images/p1.png" alt="" />
            <img className="w-[10vw] h-[2.3vw] max-sm:w-[17vw] max-sm:h-[4vw]" src="/Images/p2.png" alt="" />
            <img className="w-[10vw] h-[3vw] max-sm:w-[18vw] max-sm:h-[5vw]" src="/Images/p3.png" alt="" />
            <img className="w-[10vw] h-[1.7vw] max-sm:w-[17vw] max-sm:h-[3vw]" src="/Images/p4.png" alt="" />
          </div>
        </div>
        <div id="about" className="flex flex-col gap-[1.5vw] max-sm:pt-[5vw] max-sm:gap-[7vw] bg-[#05051e]">
          <div className="flex flex-row max-sm:flex-col max-sm:gap-[7vw] max-sm:px-[13vw] justify-center gap-[1.5vw]">
            <div className="relative flex flex-col w-[35vw] max-sm:gap-[2.5vw] max-sm:rounded-[6vw] max-sm:p-[5vw] max-sm:items-center max-sm:w-full p-[3.5vw] rounded-[2.5vw] gap-[1vw]
              bg-[#050520]
              shadow-[inset_0_0_85px_rgba(105,101,101,0.6),inset_0_0_50px_rgba(105,101,101,0.4)]
              border border-white/10
              overflow-hidden text-white">
              <img className="w-[3vw] max-sm:w-[10vw] z-10" src="/Images/box1.png" alt="VPS" />
              <h1 className="text-[1.4vw] max-sm:text-[4.3vw] max-sm:font-[400] font-light z-10">VPS</h1>
              <p className="text-[1vw] max-sm:text-center max-sm:text-[2.9vw] max-sm:w-full opacity-70 leading-[1.4] w-[28.5vw] z-10">
                A virtual private server (VPS) is a machine that contains all the software and all the data
                necessary to run the {`application's`} website. It is called virtual because it consumes only
                part of the physical resources of the server managed by a third-party provider.
              </p>
            </div>
            <div className="relative flex flex-col w-[35vw] max-sm:gap-[2.5vw] max-sm:rounded-[6vw] max-sm:p-[5vw] max-sm:items-center max-sm:w-full p-[3.5vw] rounded-[2.5vw] gap-[1vw]
              bg-[#050520]
              shadow-[inset_0_0_85px_rgba(105,101,101,0.6),inset_0_0_50px_rgba(105,101,101,0.4)]
              border border-white/10
              overflow-hidden text-white">
              <img className="w-[3vw] max-sm:w-[10vw]" src="/Images/box2.png" alt="" />
              <h1 className="text-[1.4vw] max-sm:text-[4.3vw] max-sm:font-[400]" >GPU</h1>
              <p className="text-[1vw] max-sm:text-center max-sm:text-[2.9vw] max-sm:w-[65vw] opacity-70 leading-[1.4] w-[24.6vw]" >Most often, a cloud GPU server is a cloud-based virtualization service with a graphics accelerator.
                As in other cases, the GPU allows the cloud to run faster, provides high reliability and fault tolerance of the environment. </p>
            </div>
          </div>
          <div className="flex flex-row max-sm:flex-col max-sm:gap-[7vw] max-sm:px-[13vw] justify-center gap-[1.5vw]">
            <div className="relative flex flex-col w-[35vw] max-sm:gap-[2.5vw] max-sm:rounded-[6vw] max-sm:p-[5vw] max-sm:items-center max-sm:w-full p-[3.5vw] rounded-[2.5vw] gap-[1vw]
              bg-[#050520]
              shadow-[inset_0_0_85px_rgba(105,101,101,0.6),inset_0_0_50px_rgba(105,101,101,0.4)]
              border border-white/10
              overflow-hidden text-white">
              <img className="w-[3vw] max-sm:w-[10vw]" src="/Images/box3.png" alt="" />
              <h1 className="text-[1.4vw] max-sm:text-[4.3vw] max-sm:font-[400]" >Decentralized</h1>
              <p className="text-[1vw] max-sm:text-center max-sm:text-[2.9vw] max-sm:w-full opacity-70 leading-[1.4] w-[28.5vw]" >A virtual private server (VPS) is a machine that contains all the software and all the data necessary to run the {`application's`} website. It is called virtual because it consumes only part of the physical resources of the server managed by a third-party provider.</p>
            </div>
            <div className="relative flex flex-col w-[35vw] max-sm:gap-[2.5vw] max-sm:rounded-[6vw] max-sm:p-[5vw] max-sm:items-center max-sm:w-full p-[3.5vw] rounded-[2.5vw] gap-[1vw]
              bg-[#050520]
              shadow-[inset_0_0_85px_rgba(105,101,101,0.6),inset_0_0_50px_rgba(105,101,101,0.4)]
              border border-white/10
              overflow-hidden text-white">
              <img className="w-[3vw] max-sm:w-[10vw]" src="/Images/box1.png" alt="" />
              <h1 className="text-[1.4vw] max-sm:text-[4.3vw] max-sm:font-[400]" >Secure</h1>
              <p className="text-[1vw] max-sm:text-center max-sm:text-[2.9vw] max-sm:w-[65vw] opacity-70 leading-[1.4] w-[24.6vw]" >Most often, a cloud GPU server is a cloud-based virtualization service with a graphics accelerator.
                As in other cases, the GPU allows the cloud to run faster, provides high reliability and fault tolerance of the environment.</p>
            </div>
          </div>
        </div>
        <div id="tokenomics" className="flex flex-row max-sm:flex-col max-sm:pt-[20vw] max-sm:items-center justify-center items-start max-sm:gap-[8vw] gap-[18vw] max- bg-[#010103] p-[10vw]">
          <div className="flex flex-col max-sm:items-center gap-[1.5vw]">
            <h1 className="text-[3.5vw] max-sm:text-[6vw] font-[300]" >Economic overview</h1>
            <li className="py-3 gap-3 text-[1vw] w-[17.5vw] max-2xl:px-[3] items-center justify-center max-sm:w-[49vw] max-sm:rounded-[2vw] max-sm:px-[4vw] max-sm:py-[1.5vw] max-sm:text-[3vw] px-7 bg-[#1f1f1f] flex font-[200] text-white border border-transparent hover:border-white max-lg:py-[1vw] rounded-[1vw] text-center"
            >
              <a href="#ourroadmap">View Detailed Tokenomics</a>
              <img className="flex justify-center w-[0.8vw] h-[0.8vw] max-sm:w-[2.2vw] max-sm:h-[2.2vw] items-center" src="/Images/green down arrow.png" alt="" />
            </li>
          </div>
          <div className=" flex flex-col gap-[5vw] max-sm:gap-[10vw] max-sm:items-center pt-[2vw]">
            <div className="flex flex-col items-center leading-[1]">
              <h1 className="text-[5.5vw] max-sm:text-[12.5vw] font-[600] bg-gradient-to-r from-[#067b9b] to-[#03c5c0] bg-clip-text text-transparent" >1000000</h1>
              <p className="text-[1vw] max-sm:text-[3.2vw] font-[200]" >Total supply</p>
            </div>
            <div className="flex flex-row gap-[5vw] max-sm:gap-[13vw]">
              <div className="flex flex-col gap-[4vw] max-sm:gap-[9.2vw]">
                <div className="flex flex-col items-center leading-[1.1]">
                  <h1 className="text-[5.5vw] max-sm:text-[12.5vw] font-[600] bg-gradient-to-r from-[#067b9b] to-[#03c5c0] bg-clip-text text-transparent" >5/5</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] font-[200]" >Tax</p>
                </div>
                <div className="flex flex-col items-center leading-[1]">
                  <h1 className="text-[5.5vw] max-sm:text-[12.5vw] font-[600] bg-gradient-to-r from-[#067b9b] to-[#03c5c0] bg-clip-text text-transparent" >2%</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] font-[200]" >Marketing Fund</p>
                </div>
                <div className="flex flex-col items-center leading-[1]">
                  <h1 className="text-[5.5vw] max-sm:text-[12.5vw] font-[600] bg-gradient-to-r from-[#067b9b] to-[#03c5c0] bg-clip-text text-transparent" >5%</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] font-[200]" >Team Tokens</p>
                </div>
              </div>
              <div className="flex flex-col gap-[4.4vw] max-sm:gap-[10vw]">
                <div className="flex flex-col items-center leading-[1]">
                  <h1 className="text-[5.5vw] max-sm:text-[12.5vw] font-[600] bg-gradient-to-r from-[#067b9b] to-[#03c5c0] bg-clip-text text-transparent" >2%</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] font-[200]" >Development Fund</p>
                </div>
                <div className="flex flex-col items-center leading-[1]">
                  <h1 className="text-[5.5vw] max-sm:text-[12.5vw] font-[600] bg-gradient-to-r from-[#067b9b] to-[#03c5c0] bg-clip-text text-transparent" >1%</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] font-[200]" >Liquidity Pool</p>
                </div>
                <div className="flex flex-col items-center leading-[1]">
                  <h1 className="text-[5.5vw] max-sm:text-[12.5vw] font-[600] bg-gradient-to-r from-[#067b9b] to-[#03c5c0] bg-clip-text text-transparent" >5%</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] font-[200]" >For Exchange Listings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="featuers" className=" flex flex-col gap-[4vw] py-[5vw] max-sm:gap-[9vw] max-sm:pt-[30vw] max-sm:pb-[15vw] bg-[#050521]">
          <div className="flex flex-col gap-[0.8vw] justify-center items-center">
            <button className="text-[0.8vw] font-[300] max-sm:text-[2.3vw] text-center py-[0.5vw] px-[1vw] max-sm:px-[2vw] max-sm:py-[1vw] border border-[#2a2b48] rounded-full bg-[#18182d] text-[#9b9ba6]" >OUR FEATURES</button>
            <h1 className="text-[3.5vw] max-sm:text-[5.8vw] font-[300]" >Mission Statement</h1>
            <li className="py-3.5 gap-3 text-[1vw] bg-gradient-to-r from-[#00f1d2] via-[#00f1d2] via-[#067b9b]  to-[#a7fcf1] w-[13.5vw] max-sm:w-[35vw] max-sm:text-[3vw] max-sm:font-[400] max-sm:py-[1.5vw] max-sm:rounded-[2vw] max-sm:px-[3.5vw] max-sm:text-black px-9 hover:bg-gradient-to-r hover:from-[#1f1f1f] hover:via-[#1f1f1f] hover:via-[#1f1f1f] hover:to-[#1f1f1f] flex font-[200] max-2xl:px-[3] max-lg:py-[1vw]  justify-center  text-white border border-transparent hover:border-white rounded-[1vw]  text-center items-center transition"
            >
              <a href="#ourroadmap"> See Whitepaper</a>
              <img className="flex justify-center w-[0.8vw] h-[0.8vw] max-sm:w-[2vw] max-sm:h-[2vw] items-center" src="/Images/black down arrow.png" alt="" />
            </li>
          </div>
          <div className="px-[10vw]">
            <div className="border border-[#adfff3] bg-[#080727] rounded-[2vw] max-sm:rounded-[5vw] shadow-[inset_0px_20px_50px_#0eabce,inset_-0px_-15px_70px_#0b4565] overflow-hidden">
              <div className="flex flex-row max-sm:flex-col">
                <div className="flex flex-row max-sm:flex-col-reverse max-sm:items-center max-sm:gap-[1vw] max-sm:pt-[12vw] max-sm:pb-[7vw] max-sm:text-center px-[2vw] border-b border-r pt-[4vw] pr-[4.9vw] justify-center border-[#22213d]">
                  <div className="flex flex-col max-sm:gap-[0.5vw]">
                    <h1 className="text-[1.3vw] max-sm:text-[4vw] max-sm:font-[400]" >Scalability
                    </h1>
                    <p className="text-[1vw] max-sm:text-[3vw] opacity-70 font-[200] leading-[1.4] w-[24vw] max-sm:w-[69vw] " >Designed with growth in mind, NeuroSync AI enables businesses to easily scale their AI infrastructure up or down based on their evolving needs, ensuring that they have the right resources at the right time.</p>
                  </div>
                  <div className="w-[22vw] max-sm:w-[32vw] relative top-[-30]">
                    <img src="/Images/features-img1.png" alt="" />
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center gap-[1.5vw] max-sm:gap-[3vw] max-sm:py-[7vw] p-[3.5vw] border-b border-[#22213d]">
                  <img className="w-[5vw] max-sm:w-[15vw]" src="/Images/features-img2.png" alt="" />
                  <h1 className="text-[1.3vw] max-sm:text-[4vw] max-sm:font-[400]"  >Automated Optimization</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] opacity-70 font-[200] leading-[1.4] w-[19vw] text-center max-sm:w-[69vw]" >NeuroSync AI intelligent algorithms continuously analyze your AI workloads & automatically adjust resources for optimal performance & cost-efficiency.</p>
                </div>
              </div>
              <div className="flex flex-row max-sm:flex-col justify-center items-center">
                <div className="flex flex-col items-center gap-[1.3vw] max-sm:gap-[3vw] max-sm:py-[7vw] py-[2vw] px-[3.5vw] max-sm:border-b max-sm:border-[#22213d]">
                  <img className="w-[5vw] max-sm:w-[15vw]" src="/Images/features-img3.png" alt="" />
                  <h1 className="text-[1.3vw] max-sm:text-[4vw] max-sm:font-[400] text-center leading-[1.3]" >Customer Support and Community</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] opacity-70 font-[200] leading-[1.4] w-[20vw] max-sm:w-[72vw] text-center" >Enjoy our 24/7 fully managed support. Our team of expert system administrators will help you with any issues.</p>
                </div>
                <div className="flex flex-col items-center gap-[1.3vw] max-sm:gap-[3vw] max-sm:py-[7vw] py-[2vw] px-[3.5vw] border-x max-sm:border-none border-[#22213d]">
                  <img className="w-[5vw] max-sm:w-[15vw]" src="/Images/features-img4.png" alt="" />
                  <h1 className="text-[1.3vw] max-sm:text-[4vw] max-sm:font-[400]" >Technical</h1>
                  <p className="text-[1vw] max-sm:text-[3vw] opacity-70 font-[200] leading-[1.4] w-[20.3vw] max-sm:w-[69vw] text-center" >NeuroSync continuously analyzes user workloads and adjusts resources in real-time to optimize performance & cost. It ensure that users get the most out of their infrastructure without overpaying for unused capacity.</p>
                </div>
                <div className="flex flex-col items-center gap-[1.3vw] max-sm:gap-[3vw] max-sm:py-[7vw] py-[2vw] px-[3.5vw] max-sm:border-t max-sm:border-[#22213d]">
                  <img className="w-[5vw] max-sm:w-[15vw]" src="/Images/features-img5.png" alt="" />
                  <h1 className="text-[1.3vw] max-sm:text-[4vw] max-sm:font-[400]" >Cloud</h1>
                  <p className="text-[1vw] max-sm:text-[3vw]  opacity-70 font-[200] leading-[1.4] w-[20.5vw] max-sm:w-[72vw] text-center" >NeuroSync AI utilizes a robust cloud-based framework to ensure global accessibility & scalability. This infrastructure supports a wide array of GPU server configurations to cater to diverse AI workloads.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="roadmap" className="flex flex-col p-[5vw] gap-[3vw] max-sm:gap-[10vw] max-sm:py-[15vw] bg-[#060c28] shadow-  [inset_0_0_85px_rgba(105,101,101,0.6),inset_0_0_50px_rgba(105,101,101,0.4)]">
          <div className="flex flex-col max-sm:gap-[2vw] justify-center items-center leading-[1.2]">
            <button className="text-[0.9vw] max-sm:text-[2.5vw] max-sm:font-[400] font-[300] text-center py-[0.5vw] px-[1vw] max-sm:px-[3vw] max-sm:py-[1.4vw] border border-[#2a2b48] rounded-full bg-[#18182d]" >Our way forward</button>
            <h1 className="text-[3.4vw] max-sm:text-[5.8vw] font-[300]" >NeuroSync Roadmap</h1>
          </div>
          <div className="flex flex-row max-sm:flex-col max-sm:items-center max-sm:text-center max-sm:gap-[12vw] justify-center gap-[5.5vw]">
            <div className="flex flex-col gap-[0.8vw] max-sm:items-center max-sm:gap-[3vw]">
              <img className="w-[3.4vw] max-sm:w-[7vw]" src="/Images/map-img1.png" alt="" />
              <h1 className="text-[1.3vw] max-sm:text-[3.7vw]" >Phase 01</h1>
              <p className="text-[1vw] opacity-70 font-[200] leading-[1.2] w-[17.1vw] list-disc max-sm:list-none  max-sm:w-[69vw] max-sm:text-[2.7vw]" >
                <li>Foundation Creation of a core team (technical specialists, developers, marketers)</li>
                <li>Developing blockchain infrastructure for (our product) with a focus on privacy & security features.</li>
                <li>Launch of website, technical document Community building begins through social media channels & crypto forums.</li>
              </p>
            </div>
            <div className="flex flex-col gap-[0.8vw] max-sm:items-center max-sm:gap-[3vw]">
              <img className="w-[3.4vw] max-sm:w-[7vw]" src="/Images/map-img2.png" alt="" />
              <h1 className="text-[1.3vw] max-sm:text-[3.7vw]" >Phase 02</h1>
              <p className="text-[1vw] opacity-70 font-[200] leading-[1.2] w-[17.1vw] list-disc max-sm:list-none max-sm:w-[69vw] max-sm:text-[2.7vw]" >
                <li>Introduction of the $NSAI token and smart contract deployment.</li>
                <li>Development of key features: GPU, VPS, & blockchain node rentals</li>
                <li>Initiate beta testing of platform features with a select group of community members.</li>
                <li>Large-scale marketing</li>
              </p>
            </div>
            <div className="flex flex-col gap-[0.8vw] max-sm:items-center max-sm:gap-[3vw]">
              <img className="w-[3.4vw] max-sm:w-[7vw]" src="/Images/map-img1.png" alt="" />
              <h1 className="text-[1.3vw] max-sm:text-[3.7vw]" >Phase 03</h1>
              <p className="text-[1vw] opacity-70 font-[200] leading-[1.2] w-[17.1vw] list-disc max-sm:list-none max-sm:w-[69vw] max-sm:text-[2.7vw]" >
                <li>Official launch of the NeuroSync AI platform with a full control panel & access to all functions.</li>
                <li>Expand marketing efforts, including partnerships with related blockchain projects and participation in industry events.</li>
                <li>Staking $NSAI development</li>
              </p>
            </div>
            <div className="flex flex-col gap-[0.8vw] max-sm:items-center max-sm:gap-[3vw]">
              <img className="w-[3.4vw] max-sm:w-[7vw]" src="/Images/map-img1.png" alt="" />
              <h1 className="text-[1.3vw] max-sm:text-[3.7vw]" >Phase 04</h1>
              <p className="text-[1vw] opacity-70 font-[200] leading-[1.2] w-[17.1vw] list-disc max-sm:list-none max-sm:w-[69vw] max-sm:text-[2.7vw]" >
                <li>Develop and implement additional features & services based on community feedback & technological advances.</li>
                <li>Increase community engagement through marketing & through decentralized governance features that allow token holders to vote on key decisions.</li>
                <li>Establish new partnerships with large companies & integrate our product to expand service offerings.</li>
                <li>Initiate global expansion efforts to enter new markets & serve a wider audience.</li>
              </p>
            </div>
          </div>
        </div>
        <div className="relative flex flex-col items-center justify-center text-center gap-[1.8vw] max-sm:py-[15vw] py-[10vw] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_#6dfafb_20%,_#4628c6_35%,_#060522_50%)] blur-[55px] opacity-90"></div>
          <div className="relative z-10 flex flex-col items-center max-sm:gap-[2.5vw] gap-[1.8vw]">
            <h1 className="text-[2.9vw] max-sm:w-[85vw] max-sm:text-[4.8vw] max-sm:font-[400] font-[300] leading-[1.2] w-[50vw]">
              Join us on the forefront of AI innovation with
              <span className="font-[400]"> NeuroSync AI Builder.</span>
            </h1>

            <button className="py-3.5 justify-center max-2xl:px-[3] max-lg:py-[1vw] gap-3.5 text-[1vw]  w-[11.5vw] px-8 bg-[#ffffff] hover:bg-[#1f1f1f]  flex font-[400] max-sm:w-[30vw] max-sm:text-[3.2vw] max-sm:rounded-[2vw] max-sm:py-[1.7vw] max-sm:px-[1vw] text-black border border-transparent hover:border-white rounded-[1vw]  text-center items-center transition">
              Get Started
              <img src="/Images/black down arrow.png" alt="arrow" className="w-[0.8vw] h-[0.8vw] max-sm:w-[2vw] max-sm:h-[2vw]" />
            </button>
          </div>
        </div>
        <div id="bottom" className="flex flex-row w-[99vw] max-sm:flex-col max-sm:items-center max-sm:justify-center  px-[5vw] pb-[2vw]  bg-[#050520] ">
          <div className=" flex pt-[16vw] max-sm:gap-[10vw] max-sm:items-center max-sm:text-center  max-sm:flex-col-reverse gap-[7.5vw]r">
            <div className="flex flex-col  w-[45%] max-sm:items-center gap-[3vw] max-sm:gap-[4vw]">
              <img className="w-[12vw] max-sm:w-[35vw]" src="/Images/logo.png" alt="" />
              <div className="flex flex-col gap-[1.4vw] max-sm:items-center max-sm:gap-[2vw]">
                <p className="text-[1vw] max-sm:text-[3.2vw]  max-sm:w-[84vw] font-[200] leading-[1.3] ">NeuroSync AI Builder is an innovative project harnessing the power of cutting-edge AI technology to revolutionize software development.</p>
                <p className="text-[1vw] max-sm:text-[2.9vw] max-sm:w-[78vw] font-[200]" >Copyright © 2025 NeuroSync AI. All Rights Reserved</p>
              </div>
            </div>
            <div className="flex flex-row max-sm:gap-[10vw] max-sm:flex-col-reverse max-sm:justify-center max-sm:items-center  justify-between max-sm:pl-0 pl-[7vw] w-[45vw] ">
              <div className="flex flex-col gap-7 max-sm:gap-[1.5vw] max-md:gap-[2vw]">
                <div className="">
                  <h1 className="text-[1vw] max-sm:text-[4.8vw] max-sm:font-[400] font-[300]">Quick Links</h1>
                </div>
                <div className="text-[1.1vw] max-sm:text-[3.7vw] font-[200] leading-[1.9] text-[#8d8d8d]">
                  <a href="#about">
                    <li>About</li>
                  </a>
                  <a href="#tokenomics">
                    <li>Tokenomics</li>
                  </a>
                  <a href="#featuers">
                    <li>Featuers</li>
                  </a>
                  <a href="#roadmap">
                    <li>Roadmap</li>
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-6 max-sm:gap-[1.5vw] max-md:gap-[2vw]">
                <div className="">
                  <h1 className="text-[1vw] max-sm:text-[4.8vw] max-sm:font-[400] font-[200]">Resources</h1>
                </div>
                <div className="text-[1.1vw] max-sm:text-[3.7vw] font-[200] leading-[1.9] text-[#8d8d8d]">
                  <a href="https://ww25.docs.neurosyncai.io/?subid1=20251102-0513-3222-94be-9533b5d2d9a8">
                    <li>Whitepaper</li>
                  </a>
                  <a href="">
                    <li>Dextools</li>
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-6 max-sm:items-center max-sm:gap-[2vw] max-md:gap-[2vw]">
                <div className="">
                  <h1 className="text-[1vw] max-sm:text-[4.8vw] max-sm:font-[400] font-[200]">Socials</h1>
                </div>
                <div className="flex flex-row gap-3.5 max-sm:gap-[3vw] max-md:gap-[1vw]">
                  <Image
                    src="/Images/twitter.png"
                    alt="Twitter"
                    width={50}
                    height={20}
                    className="max-sm:w-[10vw] max-md:w-[3.2vw]"
                  />
                  <Image
                    src="/Images/telegram.png"
                    alt="Telegram"
                    width={50}
                    height={20}
                    className="max-sm:w-[10vw] max-md:w-[3.2vw]"
                  />
                </div>
                <div className=" flex flex-col text-[1vw] text-white font-[200] gap-[1vw]">
                  <li className=" text-[1vw] max-sm:text-[4.8vw] max-sm:text-white max-sm:font-[400]">Email Us</li>
                  <li className=" text-[1vw] max-sm:text-[3vw] max-sm:text-white">chahmad0805@gmail.com</li>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
