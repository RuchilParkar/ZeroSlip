import {
  Calendar,
  Heart,
  Mail,
  MessageCircleHeart,
  Smile,
  Sparkles,
  SquareCheckBig,
  Star,
  type LucideIcon,
} from 'lucide-react';

export interface NavLinkItem {
  label: string;
  to: string;
}

export interface DropdownMenuItem {
  title: string;
  subtitle: string;
  to: string;
  icon: LucideIcon;
}

export interface DropdownConfig {
  id: 'memories' | 'explore';
  label: string;
  header: string;
  basePath: string;
  items: DropdownMenuItem[];
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Playlist', to: '/playlist' },
  { label: 'Distance', to: '/distance' },
];

export const MEMORIES_DROPDOWN: DropdownConfig = {
  id: 'memories',
  label: 'Memories',
  header: 'Little Moments & Letters',
  basePath: '/memories',
  items: [
    {
      title: 'Miss You',
      subtitle: 'Comfort notes & reassuring letters',
      to: '/memories/miss-you',
      icon: Heart,
    },
    {
      title: 'Letter',
      subtitle: 'A letter written straight from my heart',
      to: '/memories/letter',
      icon: Mail,
    },
    {
      title: 'Moments',
      subtitle: 'Our dates, milestones & countdowns',
      to: '/memories/moments',
      icon: Calendar,
    },
    {
      title: 'Reasons',
      subtitle: '100 little reasons why I love you',
      to: '/memories/reasons',
      icon: Smile,
    },
    {
      title: 'Love Jar',
      subtitle: 'A jar full of sweet daily reminders',
      to: '/memories/love-jar',
      icon: MessageCircleHeart,
    },
  ],
};

export const EXPLORE_DROPDOWN: DropdownConfig = {
  id: 'explore',
  label: 'Explore',
  header: 'Adventures & Wishes',
  basePath: '/explore',
  items: [
    {
      title: 'Bucket List',
      subtitle: 'Things we want to do together',
      to: '/explore/bucket-list',
      icon: SquareCheckBig,
    },
    {
      title: 'Our Game',
      subtitle: 'The little things only we know',
      to: '/explore/our-game',
      icon: Sparkles,
    },
    {
      title: 'Our Future',
      subtitle: 'A little dream of our tomorrows',
      to: '/explore/our-future',
      icon: Star,
    },
  ],
};
