import "./App.css";
import PlayList from "./Components/PlayList";
import type { VideoLecType } from "./types/types";

function App() {
  const list1: VideoLecType[] = [
  {
    id: 1,
    title: "Intro to Machine Learning (ML Zero to Hero - Part 1)",
    duration: "5:26",
    views: "1.1M",
    videoUrl: "https://placehold.co/300x200",
    uploadedAt: "6 years ago",
    channelName: "TensorFlow",
  },
  {
    id: 2,
    title: "Basic Computer Vision with ML (ML Zero to Hero - Part 2)",
    duration: "7:24",
    views: "446K",
    videoUrl: "https://placehold.co/300x200",
    uploadedAt: "6 years ago",
    channelName: "TensorFlow",
  },
  {
    id: 3,
    title: "Introducing convolutional neural networks (ML Zero to Hero-Part 3)",
    duration: "5:33",
    views: "324K",
    videoUrl: "https://placehold.co/300x200",
    uploadedAt: "6 years ago",
    channelName: "TensorFlow",
  },
];
  const list2: VideoLecType[] = [
  {
    id: 11,
    title: "Change Intro to Machine Learning (ML Zero to Hero - Part 1)",
    duration: "5:26",
    views: "1.1M",
    videoUrl: "https://placehold.co/300x200",
    uploadedAt: "6 years ago",
    channelName: "TensorFlow",
  },
  {
    id: 12,
    title: "Computer Vision with ML (ML Zero to Hero - Part 2)",
    duration: "7:24",
    views: "446K",
    videoUrl: "https://placehold.co/300x200",
    uploadedAt: "6 years ago",
    channelName: "TensorFlow",
  },
  {
    id: 13,
    title: "Introducing convolutional neural networks (ML Zero to Hero-Part 3)",
    duration: "5:33",
    views: "324K",
    videoUrl: "https://placehold.co/300x200",
    uploadedAt: "6 years ago",
    channelName: "TensorFlow",
  },
];

  return (
    <> <PlayList data={list1} currentPlayed={list1[2].id} name={"PlayList1"}/> <hr />
     <PlayList data={list2} currentPlayed={list2[1].id} name={"Playlist2"}/>
    </>
  );
}

export default App;
