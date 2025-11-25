import { artistData, songsData } from "@/assets/Data/data";
import { PlayerContext } from "@/context/PlayerContext";
import { Play } from "lucide-react";
import React, { useContext } from "react";
import { useParams } from "react-router-dom";

export const ArtistSongsComponent = () => {
  const { playTheArtistSongsUsingId } = useContext(PlayerContext);
  const { id } = useParams();
  const artist = artistData.find((a) => a.id === Number(id));

  return (
    <>
      <div className="relative ">
        <img
          src={artist.image}
          className="w-[300px] h-[300px] object-top rounded-xl"
        />

        <p className="absolute  bottom-3 left-3 text-white text-xl font-bold">
          {artist.name}
        </p>
      </div>
   

      {artist.songList.map((artistSongs, index) => (
        <div
          onClick={() => playTheArtistSongsUsingId(artist.id, index)}
          key={index}
          className="flex justify-between items-center p-2 gap-2 mt-4  rounded-2xl  hover:bg-[#ffffff2b]"
        >

          <div className="flex">
            <p className="text-white text-[15px]">
              <b className="mr-4 ">{index + 1}</b>
              <img
                src={artistSongs.img}
                className="w-10 inline mr-2"
                alt="song image"
              />
            </p>
            <p>{artistSongs.name}</p>
          </div>
          
          <p>{artistSongs.duration}</p>
        </div>
      ))}
    </>
  );
};
