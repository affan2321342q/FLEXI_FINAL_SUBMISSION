const VideoPlayer = ({ videoUrl, onEnded }) => {
  return (
    <div className="video-player">
      <video 
        controls 
        onEnded={onEnded}
        key={videoUrl}
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;