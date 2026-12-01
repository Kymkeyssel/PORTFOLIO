import type { ComponentType } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { SiBehance, SiDribbble, SiFiverr, SiUpwork } from 'react-icons/si';
import { useLanguage } from '@/context/LanguageContext';
import type { Profile } from '@/data/portfolio';

type PlatformKey = keyof Profile['links'];

interface Platform {
  key: PlatformKey;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

/** Display order of the profile links. A link only shows once its URL is filled in the data files. */
const PLATFORMS: Platform[] = [
  { key: 'github', label: 'GitHub', icon: Github },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'upwork', label: 'Upwork', icon: SiUpwork },
  { key: 'fiverr', label: 'Fiverr', icon: SiFiverr },
  { key: 'behance', label: 'Behance', icon: SiBehance },
  { key: 'dribbble', label: 'Dribbble', icon: SiDribbble },
];

const VARIANTS = {
  plain: {
    link: 'text-white/60 transition hover:text-white',
    icon: 'h-5 w-5',
  },
  round: {
    link: 'grid h-9 w-9 place-items-center rounded-full glass transition hover:bg-white/15',
    icon: 'h-4 w-4 text-white',
  },
  tile: {
    link: 'glass-card bg-white/15 flex flex-col items-center gap-2 p-4 transition hover:-translate-y-1 hover:bg-white/20',
    icon: 'h-5 w-5 text-white',
  },
} as const;

interface Props {
  variant: keyof typeof VARIANTS;
}

/** Renders one link per platform that has a URL, without a wrapper so callers keep their own layout. */
export default function SocialLinks({ variant }: Props) {
  const { tData } = useLanguage();
  const styles = VARIANTS[variant];
  const platforms = PLATFORMS.filter(({ key }) => tData.PROFILE.links[key]);

  return (
    <>
      {platforms.map(({ key, label, icon: Icon }) => (
        <a key={key} href={tData.PROFILE.links[key]} target="_blank" rel="noreferrer"
          aria-label={label} title={label} className={styles.link}>
          <Icon className={styles.icon} />
          {variant === 'tile' && <span className="text-xs text-white/60">{label}</span>}
        </a>
      ))}
    </>
  );
}
