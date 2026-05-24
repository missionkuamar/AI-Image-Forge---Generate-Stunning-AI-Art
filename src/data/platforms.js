export const SOCIAL_PLATFORMS = [
  { id: 'instagram', name: 'Instagram', icon: '📸', color: 'from-pink-500 to-purple-500', bgColor: 'bg-gradient-to-r from-pink-500/20 to-purple-500/20', supports: ['image', 'video', 'carousel', 'story', 'reel'] },
  { id: 'youtube', name: 'YouTube', icon: '🎥', color: 'from-red-500 to-red-700', bgColor: 'bg-gradient-to-r from-red-500/20 to-red-700/20', supports: ['video', 'short', 'post'] },
  { id: 'facebook', name: 'Facebook', icon: '👍', color: 'from-blue-600 to-blue-800', bgColor: 'bg-gradient-to-r from-blue-600/20 to-blue-800/20', supports: ['image', 'video', 'carousel', 'story', 'link'] },
  { id: 'twitter', name: 'Twitter/X', icon: '🐦', color: 'from-sky-500 to-blue-500', bgColor: 'bg-gradient-to-r from-sky-500/20 to-blue-500/20', supports: ['text', 'image', 'video', 'poll'] },
  { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'from-blue-700 to-blue-900', bgColor: 'bg-gradient-to-r from-blue-700/20 to-blue-900/20', supports: ['image', 'video', 'document', 'article'] },
  { id: 'tiktok', name: 'TikTok', icon: '🎵', color: 'from-black to-gray-800', bgColor: 'bg-gradient-to-r from-black/20 to-gray-800/20', supports: ['video', 'live'] },
  { id: 'pinterest', name: 'Pinterest', icon: '📌', color: 'from-red-600 to-red-800', bgColor: 'bg-gradient-to-r from-red-600/20 to-red-800/20', supports: ['image', 'video', 'story'] },
  { id: 'snapchat', name: 'Snapchat', icon: '👻', color: 'from-yellow-400 to-yellow-600', bgColor: 'bg-gradient-to-r from-yellow-400/20 to-yellow-600/20', supports: ['image', 'video', 'story'] },
  { id: 'telegram', name: 'Telegram', icon: '✈️', color: 'from-cyan-500 to-blue-500', bgColor: 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20', supports: ['text', 'image', 'video', 'file'] },
  { id: 'whatsapp', name: 'WhatsApp', icon: '💬', color: 'from-green-500 to-green-700', bgColor: 'bg-gradient-to-r from-green-500/20 to-green-700/20', supports: ['text', 'image', 'video', 'document'] },
  { id: 'discord', name: 'Discord', icon: '🎮', color: 'from-indigo-500 to-purple-500', bgColor: 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20', supports: ['text', 'image', 'video', 'embed'] },
  { id: 'twitch', name: 'Twitch', icon: '🎬', color: 'from-purple-600 to-purple-800', bgColor: 'bg-gradient-to-r from-purple-600/20 to-purple-800/20', supports: ['video', 'clip', 'stream'] }
];

export const MEDIA_TYPES = [
  { id: 'text', name: 'Text Only', icon: '📝', acceptedFormats: ['text/plain'] },
  { id: 'image', name: 'Image', icon: '🖼️', acceptedFormats: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'] },
  { id: 'video', name: 'Video', icon: '🎬', acceptedFormats: ['video/mp4', 'video/mov', 'video/webm'] },
  { id: 'carousel', name: 'Carousel', icon: '🔄', acceptedFormats: ['image/jpeg', 'image/png'] },
  { id: 'story', name: 'Story', icon: '📖', acceptedFormats: ['image/jpeg', 'image/png', 'video/mp4'] },
  { id: 'reel', name: 'Reel/Short', icon: '⚡', acceptedFormats: ['video/mp4'] },
  { id: 'poll', name: 'Poll', icon: '📊', acceptedFormats: ['text/plain'] },
  { id: 'article', name: 'Article', icon: '📰', acceptedFormats: ['text/html'] },
  { id: 'document', name: 'Document', icon: '📄', acceptedFormats: ['application/pdf', 'application/msword'] },
  { id: 'link', name: 'Link', icon: '🔗', acceptedFormats: ['text/plain'] }
];