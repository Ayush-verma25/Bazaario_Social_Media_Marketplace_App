import React from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [input, setInput] = React.useState("");
  const navigate = useNavigate();

  const onSubmitHandler = (e) => {
    e.preventDefault();
    const searchTerm = input.trim();
    navigate(
      searchTerm
        ? `/marketplace?search=${encodeURIComponent(searchTerm)}`
        : "/marketplace",
    );
  };

  return (
    <>
      <div className="relative flex flex-col items-center justify-center overflow-hidden text-sm px-4 md:px-16 lg:px-24 xl:px-40 text-gray-800">
        <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-96 w-[min(44rem,90vw)] -translate-x-1/2 rounded-full bg-[#FF6D00]/[0.07] blur-3xl" />
        {/* Avatars + Stars */}
        <div className="mt-20 flex items-center rounded-full border border-[#FFB300]/25 bg-white/80 px-3 py-2 shadow-sm backdrop-blur md:mt-28">
          <div className="flex -space-x-3 pr-3">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200"
              alt="user3"
              className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-1"
            />
            <img
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
              alt="user1"
              className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-2"
            />
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
              alt="user2"
              className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-3"
            />
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200"
              alt="user3"
              className="size-8 object-cover rounded-full border-2 border-white hover:-translate-y-0.5 transition z-4"
            />
            <img
              src="https://randomuser.me/api/portraits/men/75.jpg"
              alt="user5"
              className="size-8 rounded-full border-2 border-white hover:-translate-y-0.5 transition z-5"
            />
          </div>

          <div>
            <div className="flex ">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-star fill-[#FF6D00] text-[#FF6D00]"
                    aria-hidden="true"
                  >
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                  </svg>
                ))}
            </div>
            <p className="text-sm font-medium text-gray-700">
              {" "}
              Used by 10,000+ users{" "}
            </p>
          </div>
        </div>

        {/* Headline */}
        <h1 className="mt-6 max-w-lg text-center text-4xl font-semibold leading-tight tracking-[-0.03em] md:max-w-2xl md:text-6xl md:leading-[1.08]">
          Buy & Sell Your
          <span className="relative bg-gradient-to-r from-[#FFB300] via-[#FF6D00] to-[#FF1744] bg-clip-text text-transparent">
            {" "}
            Social
            <div className="absolute bottom-0 left-0 z-10 w-full scale-160 opacity-80">
              <img
                src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gradient_arc.svg"
                alt="gradient"
              />
            </div>
          </span>{" "}
          <span className="relative text-[#8E0A2B]"> Profiles Over</span>{" "}
          <span className="bg-gradient-to-r from-[#FFB300] via-[#FF6D00] to-[#FF1744] bg-clip-text text-transparent">
            Bazaario.
          </span>
        </h1>

        <p className="my-7 max-w-xl text-center text-base leading-7 text-gray-600">
          A secure marketplace to buy and sell Instagram, YouTube, Twitter,
          Telegram and more - fast, safe and hassle-free.
        </p>

        {/* Search Box */}
        <form
          onSubmit={onSubmitHandler}
          className="group flex w-full justify-center"
        >
          <label className="flex w-full max-w-md items-center rounded-2xl border border-[#E8C79A] bg-white p-1.5 shadow-[0_12px_40px_rgba(179,71,0,0.12)] transition focus-within:border-[#FF6D00] focus-within:ring-4 focus-within:ring-[#FF6D00]/10">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              aria-label="Search marketplace accounts"
              placeholder="Instagram account"
              className="min-w-0 flex-1 px-3 py-2.5 text-gray-800 outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-gradient-to-r from-[#B34700] to-[#8E0A2B] px-5 py-3 font-semibold text-white shadow-md shadow-[#8E0A2B]/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#8E0A2B]/30 active:translate-y-0 md:px-6"
            >
              Search
            </button>
          </label>
        </form>
      </div>
    </>
  );
};

export default Hero;
