import React, { useRef, useEffect } from 'react';
import Marquee from 'react-fast-marquee';
import './VideoBackground.css';

const VideoBackground = ({ videoFile }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoFile && videoRef.current) {
      const videoURL = URL.createObjectURL(videoFile);
      videoRef.current.src = videoURL;

      return () => {
        URL.revokeObjectURL(videoURL);
      };
    }
  }, [videoFile]);

  if (!videoFile) {
    return (
      <div className="video-background default-background">
        <div className="background-overlay"></div>
        <div className="animated-elements">
          <Marquee speed={20} gradient={false} className="marquee-row marquee-1">
            <div className="floating-element">📦</div>
            <div className="floating-element">🚚</div>
            <div className="floating-element">✈️</div>
            <div className="floating-element">📍</div>
            <div className="floating-element">⚡</div>
            <div className="floating-element">🏃‍♂️</div>
            <div className="floating-element">📦</div>
            <div className="floating-element">🚚</div>
            <div className="floating-element">✈️</div>
            <div className="floating-element">📍</div>
          </Marquee>

          <Marquee speed={15} gradient={false} direction="right" className="marquee-row marquee-2">
            <div className="floating-element">🌍</div>
            <div className="floating-element">💼</div>
            <div className="floating-element">🎯</div>
            <div className="floating-element">💨</div>
            <div className="floating-element">📊</div>
            <div className="floating-element">🔍</div>
            <div className="floating-element">🌍</div>
            <div className="floating-element">💼</div>
            <div className="floating-element">🎯</div>
            <div className="floating-element">💨</div>
          </Marquee>

          <Marquee speed={25} gradient={false} className="marquee-row marquee-3">
            <div className="floating-element">⏰</div>
            <div className="floating-element">🏆</div>
            <div className="floating-element">📲</div>
            <div className="floating-element">💯</div>
            <div className="floating-element">🚀</div>
            <div className="floating-element">📈</div>
            <div className="floating-element">⏰</div>
            <div className="floating-element">🏆</div>
            <div className="floating-element">📲</div>
            <div className="floating-element">💯</div>
          </Marquee>
        </div>
      </div>
    );
  }

  return (
    <div className="video-background">
      <div className="video-container">
        <Marquee speed={30} gradient={false} className="video-marquee">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="background-video"
          />
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="background-video"
          />
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="background-video"
          />
        </Marquee>
      </div>
      <div className="video-overlay"></div>
    </div>
  );
};

export default VideoBackground;
