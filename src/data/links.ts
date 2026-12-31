import instagram from '../assets/icons/instagram.svg'
import tiktok from '../assets/icons/tiktok.svg'
import youtube from '../assets/icons/youtube.svg'
import facebook from '../assets/icons/facebook.svg'
import itemku from '../assets/icons/itemku.svg'
import eldorado from '../assets/icons/eldorado.svg'
import discord from '../assets/icons/discord.svg'
import saweria from '../assets/icons/saweria.svg'
import buymeacoffee from '../assets/icons/buymeacoffee.svg'

/** Gaya kartu: social (kecil), highlight (kuning), plain (putih), soon (putus-putus, belum aktif). */
export type CardVariant = 'social' | 'highlight' | 'plain' | 'soon'

/**
 * Susunan kolom per seksi:
 * - pair: selalu 2 kolom
 * - pair-from-tablet: 1 kolom di mobile, 2 kolom mulai tablet
 * - single: selalu 1 kolom
 */
export type SectionLayout = 'pair' | 'pair-from-tablet' | 'single'

export interface LinkItem {
  label: string
  description: string
  icon: string
  variant: CardVariant
  /** Kosong = kartu tidak bisa diklik. */
  href?: string
  badge?: string
}

export interface LinkSection {
  title: string
  layout: SectionLayout
  items: LinkItem[]
}

export interface Profile {
  name: string
  tagline: string
  sections: LinkSection[]
}

// Ganti data di sini; komponen tidak perlu diubah.
export const profile: Profile = {
  name: 'Adam Perxy',
  tagline: 'Semua link resmi Adam Perxy ada di sini.',
  sections: [
    {
      title: 'Social Media',
      layout: 'pair',
      items: [
        {
          label: 'Instagram',
          description: '@adamperxy',
          icon: instagram,
          variant: 'social',
          href: 'https://www.instagram.com/adamperxy/',
        },
        {
          label: 'TikTok',
          description: '@adamperxy',
          icon: tiktok,
          variant: 'social',
          href: 'https://www.tiktok.com/@adamperxy',
        },
        {
          label: 'YouTube',
          description: '@adamperxy',
          icon: youtube,
          variant: 'social',
          href: 'https://www.youtube.com/@adamperxy',
        },
        {
          label: 'Facebook',
          description: '@adamperxy',
          icon: facebook,
          variant: 'social',
          href: 'https://www.facebook.com/adamperxy.official/',
        },
      ],
    },
    {
      title: 'Top Up Termurah',
      layout: 'pair-from-tablet',
      items: [
        {
          label: 'Shop RBX and Account',
          description: 'di itemku',
          icon: itemku,
          variant: 'highlight',
          href: 'https://www.itemku.com/id/t/shop-rbx-and-account',
        },
        {
          label: 'HayuWeStore',
          description: 'di Eldorado.gg',
          icon: eldorado,
          variant: 'highlight',
          href: 'https://www.eldorado.gg/id/users/HayuWeStore/shop/Currency',
        },
      ],
    },
    {
      title: 'Join Community',
      layout: 'single',
      items: [
        {
          label: 'Discord',
          description: 'Server Adam Perxy',
          icon: discord,
          variant: 'soon',
          // Isi href saat tautan server sudah ada.
          badge: 'Segera',
        },
      ],
    },
    {
      title: 'Support Adam Perxy',
      layout: 'pair-from-tablet',
      items: [
        {
          label: 'Saweria',
          description: '@adamperxy',
          icon: saweria,
          variant: 'plain',
          href: 'https://saweria.co/adamperxy',
        },
        {
          label: 'Buy Me a Coffee',
          description: '@adampermana',
          icon: buymeacoffee,
          variant: 'plain',
          href: 'https://buymeacoffee.com/adampermana',
        },
      ],
    },
  ],
}
