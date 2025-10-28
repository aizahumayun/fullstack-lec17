import React from "react";
import type { VideoLecType } from "../types/types";
import VideoLec from "./VideoLec";

interface PlayListProps {
  data: VideoLecType[];
  name?: string;
  currentPlayed: number;
}
const PlayList = ({data,name, currentPlayed }:PlayListProps) => {
  return (
    <div >
      <h1 className="text-2xl font-bold p-4">{name}</h1>
      <h2>{currentPlayed} Now Playing</h2>
      {data.map((v) => <VideoLec key={v.id} video={v} />)}
    </div>
  );
};

export default PlayList;
