import { Route, Routes } from "react-router-dom";
import { DisplayComponent } from "./Components/Display";
import { NavbarComponent } from "./Components/Navbar";

import { PlayerComponent } from "./Components/Player";
import { SidebarComponent } from "./Components/Sidebar";
import { AlbumsComponent } from "./Components/Albums";
import { useContext } from "react";
import { PlayerContext } from "./context/PlayerContext";

function App() {
  const { audioRef, track } = useContext(PlayerContext);
  return (
    <div className="text-white  h-[98vh]  bg-black">
      <NavbarComponent />
      {/* <div className="lg:block hidden ">
      </div> */}
      {/* <div className="lg:hidden sm:block md:block">
        <MenuItems/>
      </div> */}
      <div className="h-[80%] flex">
        <SidebarComponent />
        <DisplayComponent />
      </div>
      <PlayerComponent />
      <audio ref={audioRef} src={track.file} preload="metadata" style={{display: 'none'}}></audio>
    </div>
  );
}

export default App;
