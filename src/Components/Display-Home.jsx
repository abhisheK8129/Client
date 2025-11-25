import React, { useEffect, useRef } from "react";
import { NavbarComponent } from "./Navbar";
import { AlbumsComponent } from "./Albums";
import { artistData, FeaturedCharts, songsData } from "../assets/Data/data.js";
import { SongsComponent } from "./Songs";
import { ArtistComponent } from "./Artist";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
export const DisplayHomeComponent = () => {
  const songScrollRef = useRef(null);
  const artistScrollRef = useRef(null);
  const chartScrollRef = useRef(null);

  const toScroll = (ref, direction) => {
    const container = ref.current;
    if (!container) return;

    const scrollAmount = container.clientWidth * 2;
    container.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="flex gap-3 cursor-pointer text-[15px]">
        <p className="bg-white hover:opacity-90 font-medium text-black rounded-full px-3">
          All
        </p>
        <p className="bg-white/30 text-white font-medium rounded-full px-3">
          Music
        </p>
        <p className="bg-white/30 text-white  font-medium rounded-full px-3">
          Podcasts
        </p>
      </div>

      {/* song component */}
      <div className="relative w-full">
        <button
          onClick={() => toScroll(songScrollRef, "left")}
          className=" absolute cursor-pointer left-[-2px] z-10 bg-black/60 hover:bg-black/80 text-white
                   p-2 rounded-full top-1/2 -translate-y-1/2"
        >
          <FaChevronLeft size={20} />
        </button>
        <div>
          <h1 className=" mt-3 px-2 py-2 text-2xl font-bold">
            <a href="#" className="hover:underline">
              Trending Songs
            </a>
          </h1>
        </div>
        <div
          className="flex overflow-x-scroll no-scrollbar   mt-1 gap-5"
          ref={songScrollRef}
        >
          {songsData.map((songs, index) => (
            <SongsComponent
              id={songs?.id}
              key={index}
              image={songs?.image}
              name={songs?.name}
              description={songs?.description}
              artistName1={songs?.artistName1}
              artistName2={songs?.artistName2}
              artistName3={songs?.artistName3}
            />
          ))}
        </div>
        <button
          onClick={() => toScroll(songScrollRef, "right")}
          className="absolute cursor-pointer right-0 z-10 bg-black/60 hover:bg-black/80 text-white
                   p-2 rounded-full top-1/2 -translate-y-1/2"
        >
          <FaChevronRight size={20} />
        </button>
      </div>

      {/* artis component */}
      <div className="relative w-full">
        <button
          onClick={() => toScroll(artistScrollRef, "left")}
          className=" absolute cursor-pointer left-[-2px] z-10 bg-black/60 hover:bg-black/80 text-white
                   p-2 rounded-full top-1/2 -translate-y-1/2"
        >
          <FaChevronLeft size={20} />
        </button>
        <div>
          <h1 className=" mt-3 px-2 py-2 text-2xl font-bold">
            <a href="#" className="hover:underline">
              Popular artists
            </a>
          </h1>
        </div>
        <div
          className="flex  overflow-x-scroll no-scrollbar  mt-1 gap-5"
          ref={artistScrollRef}
        >
          {artistData.map((artistNames, index) => (
            <ArtistComponent
              id={artistNames?.id}
              key={index}
              image={artistNames?.image}
              name={artistNames?.name}
              description={artistNames?.description}
            />
          ))}
        </div>
        <button
          onClick={() => toScroll(artistScrollRef, "right")}
          className="absolute cursor-pointer right-0 z-10 bg-black/60 hover:bg-black/80 text-white
                   p-2 rounded-full top-1/2 -translate-y-1/2"
        >
          <FaChevronRight size={20} />
        </button>
      </div>

      {/* charts */}
      <div className="w-full relative">
        <button
          onClick={() => toScroll(chartScrollRef, "left")}
          className="absolute cursor-pointer left-[-2px] z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full top-1/2 -translate-y-1/2"
        >
          <FaChevronLeft size={20} />
        </button>
        <div>
          <h1 className=" mt-3 px-2 py-2 text-2xl font-bold">
            <a href="#" className="hover:underline">
              Featured Charts
            </a>
          </h1>
        </div>
        <div
          className="flex overflow-x-scroll no-scrollbar  mt-1 gap-5"
          ref={chartScrollRef}
        >
          {FeaturedCharts.map((featuredItems, index) => (
            <AlbumsComponent
              id={featuredItems?.id}
              key={index}
              image={featuredItems?.image}
              name={featuredItems?.name}
              description={featuredItems?.description}
            />
          ))}
        </div>
        <button
          onClick={() => toScroll(chartScrollRef, "right")}
          className="absolute cursor-pointer right-0 z-10 bg-black/60 hover:bg-black/80 text-white
                   p-2 rounded-full top-1/2 -translate-y-1/2"
        >
          <FaChevronRight size={20} />
        </button>
      </div>
    </>
  );
};
