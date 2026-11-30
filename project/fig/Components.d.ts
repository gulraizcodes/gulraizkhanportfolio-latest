// Components.d.ts — the complete catalog of the 2 component(s) in
// Components.bundle.js. READ THIS FILE BEFORE USING THE BUNDLE: component
// names are derived from Figma layer names (sanitized to PascalCase,
// deduplicated) and may differ from what the design calls them — the
// "figma layer" comment above each interface maps them back.
// After the bundle <script> loads, every component is a window global
// (e.g. window.Frame21) and usable directly in JSX.
import * as React from 'react';

// figma layer: "Frame 21" (node 7:242)
export interface Frame21Props {
  className?: string;
  style?: React.CSSProperties;
}

// figma layer: "Social Icons" (node 56:11035)
export interface SocialIconsProps {
  className?: string;
  style?: React.CSSProperties;
  platform?: "apple" | "clubhouse" | "discord" | "dribbble" | "facebook" | "figma" | "github" | "google" | "instagram" | "linkedin" | "medium" | "pinterest" | "reddit" | "signal" | "snapchat" | "spotify" | "telegram" | "tiktok" | "tumblr" | "twitch" | "vk" | "youtube" | "x (twitter)" | "threads" | "whatsapp" | "messenger";
  color?: "negative" | "original";
}

declare const Frame21: React.FC<Frame21Props>;
declare const SocialIcons: React.FC<SocialIconsProps>;
declare global {
  interface Window {
    Frame21: React.FC<Frame21Props>;
    SocialIcons: React.FC<SocialIconsProps>;
  }
}
