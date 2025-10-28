import React from "react";
import type { VideoLecType } from "../types/types";
interface VideoListProps {
  video: VideoLecType;
}
const VideoLec = ({ video }: VideoListProps) => {
  const { id, title, duration, videoUrl, channelName, views, uploadedAt } =
    video;
  return (
    <div className="flex flex-col gap-2 bg-white items-start hover:bg-gray-100">
      <div className=" flex p-4 w-full text-left">
      <span className="text-left pt-16 pr-7">{id}</span>
      <div className="relative w-fit h-fit size-fit">
        <img src={videoUrl} alt={title} className="rounded-lg" />
        <span className="bg-neutral-900 text-white font-semibold px-1.5 absolute bottom-2 right-2">
          {duration}
        </span>
      </div>
      <div className="ml-2 mt-1">
        <h1 className="font-bold text-2xl">{title}</h1>
        <div className="flex gap-2 text-center pt-2 text-stone-400 font-semibold">
          <p>{channelName} .</p>
          <p>{views} views .</p>
          <p>{uploadedAt}</p>
        </div>
      </div>
    </div>
    </div>
  );
};

export default VideoLec;
