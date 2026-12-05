interface KodaMarkProps {
  className?: string;
}

/** KODA mark: the support-agent avatar (white on transparent), served from /koda-avatar.png. */
export function KodaMark({ className = '' }: KodaMarkProps) {
  return <img src="/koda-avatar.png" alt="" aria-hidden="true" draggable={false} className={`object-contain ${className}`} />;
}

interface KodaAvatarProps {
  className?: string;
}

/** KODA avatar: the white support-agent mark on the same aurora gradient as the launcher button. */
export function KodaAvatar({ className = '' }: KodaAvatarProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 ${className}`}
    >
      <KodaMark className="h-[62%] w-[62%]" />
    </div>
  );
}
