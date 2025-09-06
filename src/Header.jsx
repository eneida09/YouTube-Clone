import React from "react";
import "./Header.css";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import AppsIcon from "@mui/icons-material/Apps";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { Avatar } from "@mui/material";
function Header() {
  return (
    <div className="header">
      <div className="header__left">
        <MenuIcon />
        <img
          className="header__logo"
          src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
          alt=""
        />
      </div>
      <div className="header__input">
        <input placeholder="Search" type="text" />
        <SearchIcon className="header__inputButton" />


      </div>
      <div className="header__icons">
        <VideoCallIcon  className="header__Icon"/>

        <AppsIcon className="header__icon"/>
        <NotificationsIcon  className="header__icon"/>

        <Avatar
          alt="Eneida"
          src="https://ui-avatars.com/api/?name=Eneida&background=0D8ABC&color=fff"
        />
      </div>
    </div>
  );
}

export default Header;
