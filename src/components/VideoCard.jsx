import { formatViews } from "../utils/helperFunction";

export const VideoCard = ({ info }) => {
  if (!info) return null;
  const { snippet, statistics } = info;
  const { thumbnails, channelTitle, title } = snippet;
  console.log(
    "This isthumbnails, channelTitle, title ",
    thumbnails,
    channelTitle,
    title,
  );

  return (
    thumbnails?.medium?.url && statistics?.viewCount && (
      <div className="p-2 m-2 w-72 shadow-lg hover:scale-120 hover:border-x-lime-900">
        <img src={thumbnails?.medium?.url} alt="thumbnail image"  className="rounded-lg"/>
        <ul>
          <li className="font-bold py-2">{title}</li>
          <li>{channelTitle}</li>
          <li>{formatViews(statistics?.viewCount)}  views</li>
        </ul>
      </div>
    )
  );
};

// Here I think I can understand about rendering and re-rendering...
