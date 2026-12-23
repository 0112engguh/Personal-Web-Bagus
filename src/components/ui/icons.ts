import type { ComponentType } from 'react';
import SiBootstrap from '@icons-pack/react-simple-icons/icons/SiBootstrap';
import SiClaude from '@icons-pack/react-simple-icons/icons/SiClaude';
import SiCss from '@icons-pack/react-simple-icons/icons/SiCss';
import SiFigma from '@icons-pack/react-simple-icons/icons/SiFigma';
import SiGit from '@icons-pack/react-simple-icons/icons/SiGit';
import SiGithub from '@icons-pack/react-simple-icons/icons/SiGithub';
import SiHtml5 from '@icons-pack/react-simple-icons/icons/SiHtml5';
import SiInstagram from '@icons-pack/react-simple-icons/icons/SiInstagram';
import SiJavascript from '@icons-pack/react-simple-icons/icons/SiJavascript';
import SiLaravel from '@icons-pack/react-simple-icons/icons/SiLaravel';
import SiMysql from '@icons-pack/react-simple-icons/icons/SiMysql';
import SiNextdotjs from '@icons-pack/react-simple-icons/icons/SiNextdotjs';
import SiOpencode from '@icons-pack/react-simple-icons/icons/SiOpencode';
import SiPhp from '@icons-pack/react-simple-icons/icons/SiPhp';
import SiReact from '@icons-pack/react-simple-icons/icons/SiReact';
import SiTailwindcss from '@icons-pack/react-simple-icons/icons/SiTailwindcss';
import SiVuedotjs from '@icons-pack/react-simple-icons/icons/SiVuedotjs';
import { VscVscode } from 'react-icons/vsc';
import { FaLinkedinIn } from 'react-icons/fa6';

type IconComponent = ComponentType<{
  className?: string;
  size?: number | string;
}>;

export const skillIcons: Record<string, IconComponent> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  vue: SiVuedotjs,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  laravel: SiLaravel,
  php: SiPhp,
  mysql: SiMysql,
  git: SiGit,
  vscode: VscVscode,
  figma: SiFigma,
  claude: SiClaude,
  opencode: SiOpencode,
};

export const skillColors: Record<string, string> = {
  react: '#61DAFB',
  nextjs: 'rgb(var(--color-accent))',
  vue: '#4FC08D',
  javascript: '#F7DF1E',
  html5: '#E34F26',
  css3: '#663399',
  tailwind: '#06B6D4',
  bootstrap: '#7952B3',
  laravel: '#FF2D20',
  php: '#777BB4',
  mysql: '#4479A1',
  git: '#F03C2E',
  vscode: '#007ACC',
  figma: '#F24E1E',
  claude: '#D97757',
  opencode: 'rgb(var(--color-accent))',
};

export const socialIcons: Record<string, IconComponent> = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  instagram: SiInstagram,
};
