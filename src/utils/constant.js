const env = import.meta.env;
export const YOUTUBE_VIDEO_API = `https://youtube.googleapis.com/youtube/v3/videos?chart=mostPopular&maxResults=50&regionCode=NL&key=${env.VITE_YOUTUBE_API_KEY_PERSONAL_PEMA}`;

export const YOUTUBE_VIDEOS_BY_IDS = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&key=${env.VITE_YOUTUBE_API_KEY_PERSONAL_PEMA}`;

export const YOUTUBE_SEARCH_API = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&type=video&key=${env.VITE_YOUTUBE_API_KEY_PERSONAL_PEMA}`

export const YOUTUBE_SEARCH_SUGGESTION = `https://clients1.google.com/complete/search?client=youtube&gs_ri=youtube&ds=yt&q=`

// export const SUGGESTION_API=`https://suggestqueries-clients6.youtube.com/complete/search?ds=yt&hl=en&gl=in&client=youtube&gs_ri=youtube&sugexp=ytqsfp_e1%2Cytpo.bo.me%3D1%2Cytposo.bo.me%3D1%2Cytpo.bo.ei%3D51826751%2Cytposo.bo.ei%3D51826751%2Cymo.ei%3D51855968&tok=Z-RzOiciZ-mdDjBVhiGB6Q&h=180&w=320&ytvs=1&gs_id=k&cp=5&video_id=w_pZC4tSmoI&q=`