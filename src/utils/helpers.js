/**
 * Format time in seconds to MM:SS format
 */
// export const formatTime = (seconds) => {
//   if (isNaN(seconds)) return '0:00';
//   const mins = Math.floor(seconds / 60);
//   const secs = Math.floor(seconds % 60);
//   return `${mins}:${secs.toString().padStart(2, '0')}`;
// };

/**
 * Calculate progress percentage from current time and duration
 */
// export const calculateProgress = (currentTime, duration) => {
//   if (!duration || duration === 0) return 0;
//   return (currentTime / duration) * 100;
// };

/**
 * Debounce function for search inputs
 */
// export const debounce = (func, delay) => {
//   let timeoutId;
//   return (...args) => {
//     clearTimeout(timeoutId);
//     timeoutId = setTimeout(() => func.apply(null, args), delay);
//   };
// };

/**
 * Generate random gradient for album placeholders
 */
// export const getRandomGradient = () => {
//   const gradients = [
//     'from-purple-500 to-pink-500',
//     'from-blue-500 to-cyan-500',
//     'from-emerald-500 to-teal-500',
//     'from-orange-500 to-red-500',
//     'from-indigo-500 to-purple-500',
//   ];
//   return gradients[Math.floor(Math.random() * gradients.length)];
// };

export const formatTime = (seconds) => {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const calculateProgress = (currentTime, duration) => {
  if (!duration || duration === 0) return 0;
  return (currentTime / duration) * 100;
};

export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

export const getRandomGradient = () => {
  const gradients = [
    'from-purple-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-emerald-500 to-teal-500',
    'from-orange-500 to-red-500',
    'from-indigo-500 to-purple-500',
  ];
  return gradients[Math.floor(Math.random() * gradients.length)];
};