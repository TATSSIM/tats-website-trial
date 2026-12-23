interface Props {
  ytId: string;
  title: string;
  thumb?: string;
}

export default function YouTubeFacade({ ytId, title, thumb }: Props) {
  return (
    <a href={`https://www.youtube.com/watch?v=${ytId}`} target="_blank" rel="noopener noreferrer" className="watch-yt" aria-label={`Watch ${title} on YouTube`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={thumb || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
    </a>
  );
}
