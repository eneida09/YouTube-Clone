import React from "react";
import VideoCard from "./VideoCard";
import "./RecommendedVideo.css";

function RecommendedVideo() {
  return (
    <div className="recommendedVideos">
      <h2>Recommended</h2>
      <div className="recommendedVideos_videos">
        <VideoCard
  title="React JS Crash Course"
  views="1.5M Views"
  timestamp="1 month ago"
  channelImage="https://yt3.ggpht.com/ytc/AMLnZu_abc123"
  channel="Traversy Media"
  image="https://i.ytimg.com/vi/w7ejDZ8SWv8/hqdefault.jpg"
/>

<VideoCard
  title="Node.js Tutorial for Beginners"
  views="920K Views"
  timestamp="3 weeks ago"
  channelImage="https://yt3.ggpht.com/ytc/AMLnZu_xyz456"
  channel="Programming with Mosh"
  image="https://i.ytimg.com/vi/TlB_eWDSMt4/hqdefault.jpg"
/>

<VideoCard
  title="HTML & CSS Full Course"
  views="2.8M Views"
  timestamp="2 months ago"
  channelImage="https://yt3.ggpht.com/ytc/AMLnZu_qwe789"
  channel="FreeCodeCamp"
  image="https://i.ytimg.com/vi/mU6anWqZJcc/hqdefault.jpg"
/>

<VideoCard
  title="Python for Beginners"
  views="3.2M Views"
  timestamp="1 year ago"
  channelImage="https://yt3.ggpht.com/ytc/AMLnZu_python101"
  channel="Programming with Mosh"
  image="https://i.ytimg.com/vi/_uQrJ0TkZlc/hqdefault.jpg"
/>

<VideoCard
  title="Build a YouTube Clone with React JS"
  views="500K Views"
  timestamp="6 months ago"
  channelImage="https://yt3.ggpht.com/ytc/AMLnZu_clone321"
  channel="Clever Programmer"
  image="https://i.ytimg.com/vi/NT299zIk2JY/hqdefault.jpg"
/>

        <VideoCard
          title="Learn React JS - Full Course"
          views="1.1M Views"
          timestamp="1 week ago"
          channelImage="https://yt3.ggpht.com/ytc/AKedOLSPK3m9nq4aW8Uw"
          channel="FreeCodeCamp"
          image="https://i.ytimg.com/vi/DLX62G4lc44/hqdefault.jpg"
        />
        <VideoCard
          title="JavaScript Tutorial for Beginners"
          views="850K Views"
          timestamp="2 weeks ago"
          channelImage="https://yt3.ggpht.com/ytc/AAUvwnh9pP"
          channel="Programming with Mosh"
          image="https://i.ytimg.com/vi/W6NZfCO5SIk/hqdefault.jpg"
        />
        <VideoCard
  title="Build a YouTube Clone with React JS"
  views="500K Views"
  timestamp="6 months ago"
  channelImage="https://yt3.ggpht.com/ytc/AMLnZu_clone321"
  channel="Clever Programmer"
  image="https://i.ytimg.com/vi/NT299zIk2JY/hqdefault.jpg"
/>

        <VideoCard
          title="Learn React JS - Full Course"
          views="1.1M Views"
          timestamp="1 week ago"
          channelImage="https://yt3.ggpht.com/ytc/AKedOLSPK3m9nq4aW8Uw"
          channel="FreeCodeCamp"
          image="https://i.ytimg.com/vi/DLX62G4lc44/hqdefault.jpg"
        />
        <VideoCard
          title="JavaScript Tutorial for Beginners"
          views="850K Views"
          timestamp="2 weeks ago"
          channelImage="https://yt3.ggpht.com/ytc/AAUvwnh9pP"
          channel="Programming with Mosh"
          image="https://i.ytimg.com/vi/W6NZfCO5SIk/hqdefault.jpg"
        />
       
      </div>
    </div>
  );
}

export default RecommendedVideo;
