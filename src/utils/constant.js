const env = import.meta.env;
export const YOUTUBE_VIDEO_API = `https://youtube.googleapis.com/youtube/v3/videos?chart=mostPopular&maxResults=50&regionCode=GB&key=${env.VITE_YOUTUBE_API_KEY}`;

export const YOUTUBE_VIDEOS_BY_IDS = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&key=${env.VITE_YOUTUBE_API_KEY}`;