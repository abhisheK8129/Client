import React, { useEffect, useRef } from "react";
import { Route, Routes, useLocation, useParams } from "react-router-dom";
import { DisplayHomeComponent } from "./Display-Home";
import { DisplayAlbumComponent } from "./Display-Album";
import { artistData, FeaturedCharts } from "@/assets/Data/data";
import { ArtistSongsComponent } from "./artist-songs";

export const DisplayComponent = () => {
  const displayRef = useRef();
  const bgRef = useRef();
  const location = useLocation();

  const isAlbum = location.pathname.includes("album");
  const albumId = isAlbum ? location.pathname.slice(-1) : "";
  const bgColor = FeaturedCharts[Number(albumId)].bgColor;

  const isArtist = location.pathname.includes("artist");
  const artistId = isArtist ? location.pathname.slice(-1) : "";
  const artistBgColor = artistData[Number(artistId)].artistBgColor;

  useEffect(() => {
    if (albumId) {
      // displayRef.current.style.background = ` linear-gradient(to right, red 20%, yellow 50%, green 80%)(${bgColor}, #121212)`;
      displayRef.current.style.background = `linear-gradient(to bottom, ${bgColor} 50%, black 80%)`;
    } else {
      displayRef.current.style.background = `#121212`;
    }
  });

  useEffect(() => {
    if (artistId) {
      // displayRef.current.style.background = ` linear-gradient(to right, red 20%, yellow 50%, green 80%)(${bgColor}, #121212)`;
      displayRef.current.style.background = `linear-gradient(to bottom, ${artistBgColor} 10%, black 80%)`;
    } else {
      displayRef.current.style.background = `black`;
    }
  });

  return (
    <div
      ref={displayRef}
      className="w-[100%]  lg:w-[75%] pt-4 rounded bg-black m-2 px-6 text-white  overflow-auto mr-4 "
    >
      <Routes>
        <Route path="/" element={<DisplayHomeComponent />}></Route>
        <Route path="/album/:id" element={<DisplayAlbumComponent />}></Route> 
        <Route path="/artist/:id" element={<ArtistSongsComponent />}></Route>
      </Routes>
    </div>
  );
};
