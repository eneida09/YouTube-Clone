import React from 'react'
import ChannelRow from './ChannelRow';
import { useParams } from "react-router-dom";
import "./SearchPage.css"
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import VideoRow from './VideoRow';



function SearchPage() {
    const { searchTerm } = useParams();

  return (
    <div className='searchPage'>
        <div className='searchPage_filter'>
            <TuneOutlinedIcon/>
            <h2>FILTER</h2>
        </div>
  <hr/>
  <ChannelRow
  views="500K"
  subs="1.2M"
  description="Learn React step by step with projects."
  timestamp="2 days ago"
  channel="React Mastery"
  title="React Hooks Tutorial"
  image="https://i.ytimg.com/vi/DLX62G4lc44/hqdefault.jpg"
/>
  
<hr/>
<VideoRow
        views="1.5M"
        subs="2M"
        description="Learn React JS from scratch with this crash course."
        timestamp="1 month ago"
        channel="Traversy Media"
        title="React JS Crash Course"
        image="https://i.ytimg.com/vi/w7ejDZ8SWv8/hqdefault.jpg"
      />

<VideoRow
        views="920K"
        subs="1.3M"
        description="Learn Node.js step by step for beginners."
        timestamp="3 weeks ago"
        channel="Programming with Mosh"
        title="Node.js Tutorial for Beginners"
        image="https://i.ytimg.com/vi/TlB_eWDSMt4/hqdefault.jpg"
      />
      <VideoRow
        views="2.8M"
        subs="5M"
        description="Full HTML & CSS course in one video."
        timestamp="2 months ago"
        channel="FreeCodeCamp"
        title="HTML & CSS Full Course"
        image="https://i.ytimg.com/vi/mU6anWqZJcc/hqdefault.jpg"
      />
  </div>
  )
}

export default SearchPage