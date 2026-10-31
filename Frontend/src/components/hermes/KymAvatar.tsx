interface KymAvatarProps {
  className?: string;
}

export function KymAvatar({ className = '' }: KymAvatarProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative shrink-0 overflow-hidden rounded-full bg-slate-950 ${className}`}
    >
      <img
        src="/kym-avatar.jpg"
        alt=""
        className="absolute inset-x-0 top-0 h-[118%] w-full object-cover object-top"
      />
    </div>
  );
}
