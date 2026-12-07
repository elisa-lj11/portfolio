// src/data/links.js
// The one place Elisa's links live. Rendered in the footer of every page by
// PageTemplate, which is why they are no longer duplicated on the Who Am I page.

// Social media icons sourced from https://www.cleanpng.com/
import linkedInIconUrl from '../assets/images/who-am-i/linkedin-logo.webp';
import gitHubIconUrl from '../assets/images/who-am-i/github-logo.webp';
import resumeIconUrl from '../assets/images/who-am-i/resume-icon.webp';
import emailIconUrl from '../assets/images/who-am-i/email-icon.webp';
import soundCloudIconUrl from '../assets/images/who-am-i/soundcloud-logo.webp';
import spotifyIconUrl from '../assets/images/who-am-i/spotify-logo.webp';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/elisa-lupin/';
export const GITHUB_URL = 'https://github.com/elisa-lj11';
export const RESUME_URL = 'https://drive.google.com/file/d/1yRedX4BKhU3c8ZpC5FHdRXyVhrszH0rw/view?usp=sharing';
export const EMAIL_LINK = 'mailto:elisa.lupinj@gmail.com';
export const SOUNDCLOUD_URL = 'https://soundcloud.com/djbudgiebeats';
export const SPOTIFY_URL = 'https://open.spotify.com/user/5eakug67hyf80pi6igg30qmcg?si=0c3213f09cad4704';

// `external` controls target/rel: a mailto should not open a blank tab.
const LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: LINKEDIN_URL, icon: linkedInIconUrl, external: true },
  { id: 'github', label: 'GitHub', href: GITHUB_URL, icon: gitHubIconUrl, external: true },
  { id: 'resume', label: 'Resume', href: RESUME_URL, icon: resumeIconUrl, external: true },
  { id: 'email', label: 'Email', href: EMAIL_LINK, icon: emailIconUrl, external: false },
  { id: 'soundcloud', label: 'SoundCloud', href: SOUNDCLOUD_URL, icon: soundCloudIconUrl, external: true },
  { id: 'spotify', label: 'Spotify Playlists', href: SPOTIFY_URL, icon: spotifyIconUrl, external: true },
];

export default LINKS;
