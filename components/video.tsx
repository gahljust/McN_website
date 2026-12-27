import styles from './video.module.css';

type VideoSource = { src: string; title: string; poster?: string; captions?: string; credit?: string };

export default function Video({ video }: { video: VideoSource }) {
  return (
    <figure className={styles.video} id={video.src.split('/').pop()?.replace(/\.\w+$/, '')}>
      <video controls playsInline preload="metadata" src={video.src} poster={video.poster} aria-label={video.title}>
        {video.captions ? <track kind="captions" srcLang="en" label="English" src={video.captions} /> : null}
      </video>
      <figcaption className={styles.title}>
        {video.title}
        {video.credit ? <span className={styles.credit}>{video.credit}</span> : null}
      </figcaption>
    </figure>
  );
}
