import { artistData, songsData } from "@/assets/Data/data";
import { createContext, useEffect, useRef, useState } from "react";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
  const audioRef = useRef();
  const seekBg = useRef();
  const seekBar = useRef();

  // useStates
  const [track, setTrack] = useState(songsData[3]);
  // const [currentIndex, setCurrentIndex] = useState(null);
  // const [currentQueue, setCurrentQueue] = useState([]);
  const [volume, setVolume] = useState(0.7);
  const [preVolume, setPreVolume] = useState(0.7);
  const [playStatus, setPlayStatus] = useState(false);
  const [time, setTime] = useState({
    currentTime: {
      second: 0,
      minute: 0,
    },
    totalTime: {
      second: 0,
      minute: 0,
    },
  });

  // to play the function
  const playFun = () => {
    audioRef.current.play();
    setPlayStatus(true);
  };

  // to mute the volume
  const toMute = () => {
    // if no audio is available
    if(!audioRef.current) return
    // to unmute 
    if(audioRef.current.volume === 0 || audioRef.current.muted){
      // if preVolume is greater than 0 then set preVolume otherwise set the volume to 0.5
      // const beforeMutedVolume = preVolume > 0 ? preVolume : 0.5
      const beforeMutedVolume =  0.5
      audioRef.current.volume  = beforeMutedVolume
      audioRef.current.muted = false // false the mute

      setVolume(beforeMutedVolume)
    }
    else{
      // to mute
      setPreVolume(audioRef.current.volume)
      audioRef.current.volume = 0
      audioRef.current.muted = true
      setVolume(0)
    }

  }

  // to pause the function
  const pauseFun = () => {
    audioRef.current.pause();
    setPlayStatus(false);
  };

  const previous = async () => {
    if (track.id > 0) {
      await setTrack(songsData[track.id - 1]);
      await audioRef.current.play();
      await setPlayStatus(true);
    }
    // if (currentQueue.length === 0) return;
    // const newIndex = (currentIndex - 1) % currentQueue.length;
    // await setCurrentIndex(newIndex);

    // const prevSong = currentQueue[newIndex];
    // const newTrack = {
    //   file: prevSong.file,
    //   name: prevSong.name,
    //   image: prevSong.img,
    //   artistName1: prevSong.artistName,
    // };

    // await setTrack(newTrack);
    // await audioRef.current.play();
    // await setPlayStatus(true);
  };

  const next = async () => {
    if (track.id < songsData.length - 3) {
      await setTrack(songsData[track.id + 1]);
      await audioRef.current.play();
      await setPlayStatus(true);
    }
    //  if (currentQueue.length === 0) return;
    // const newIndex = (currentIndex + 1) % currentQueue.length;
    // await setCurrentIndex(newIndex);

    // const nextSong = currentQueue[newIndex];
    // const newTrack = {
    //   file: nextSong.file,
    //   name: nextSong.name,
    //   image: nextSong.img,
    //   artistName1: nextSong.artistName,
    // };

    await setTrack(newTrack);
    await audioRef.current.play();
    await setPlayStatus(true);
  };
  // created the different playFunction for songs according to artist
  const playTheArtistSongsUsingId = async (artistId, index) => {
    const artist = await artistData[artistId];

    if (!artist || !artist.songList) {
      console.log("Artist or song list not found.");
      return;
    }
    const selectedSong = await artist.songList[index];
    const newTrack = {
      file: selectedSong.file,
      name: selectedSong.name,
      image: selectedSong.img,
      artistName1: selectedSong.artistName,
    };
    await setTrack(newTrack);
    await audioRef.current.play();
    await setPlayStatus(true);
  };
  // nativeEvent,offsetX

  const seekSong = async (e) => {
    audioRef.current.currentTime =
      (e.nativeEvent.offsetX / seekBg.current.offsetWidth) *
      audioRef.current.duration
  };

  // to play the songs using song id
  const playTheSongUsingId = async (id) => {
    await setTrack(songsData[id]);
    await audioRef.current.play();
    await setPlayStatus(true);
  };
  // const playTheArtistSongsUsingId = async (artistId, index) => {
  //   const artist = artistData[artistId];
  //   const selectedSong = artist.songList[index];

  //   const newTrack = {
  //     file: selectedSong.file,
  //     name: selectedSong.name,
  //     image: selectedSong.img,
  //     artistName1: selectedSong.artistName,
  //   };

  //   await setTrack(newTrack);
  //   audioRef.current.currentTime = 0;
  //   audioRef.current.play();
  //   setPlayStatus(true);
  // };

  const contextValue = {
    audioRef,
    seekBg,
    seekBar,
    track,
    setTrack,
    playStatus,
    setPlayStatus,
    time,
    setTime,
    playFun,
    pauseFun,
    playTheSongUsingId,
    playTheArtistSongsUsingId,
    previous,
    next,
    seekSong,
    volume,
    setVolume,
    setPreVolume,
    toMute
  };

  useEffect(() => {
    audioRef.current.ontimeupdate = () => {
      seekBar.current.style.width =
        Math.floor(
          (audioRef.current.currentTime / audioRef.current.duration) * 100
        ) + "%";

      setTime({
        currentTime: {
          second: Math.floor(audioRef.current.currentTime % 60),
          minute: Math.floor(audioRef.current.currentTime / 60),
        },
        totalTime: {
          second: Math.floor(audioRef.current.duration % 60),
          minute: Math.floor(audioRef.current.duration / 60),
        },
      });
    };
  }, [audioRef]);

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
