import React, { useState } from "react";
import type { VideoLecType } from "../types/types";
import VideoLec from "./VideoLec";

interface PlayListProps {
  data: VideoLecType[];
  name?: string;
  currentPlayed: number;
}
const PlayList = ({ data, name, currentPlayed }: PlayListProps) => {
  const [currentVideo, setCurrentVideo] = useState<number>(currentPlayed);
  const handleCurrentVideo = (id: number) => {
    setCurrentVideo(id);
  };
  return (
    <div>
      <h1 className="text-2xl font-bold p-4">{name}</h1>
      {data.map((v, index) => (
        <div
          key={v.id}
          onClick={() => handleCurrentVideo(index)}>
          <VideoLec video={v} isPlaying={currentVideo === index} />
        </div>
      ))}
    </div>
  );
};

export default PlayList;
