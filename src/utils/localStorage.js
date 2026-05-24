// src/utils/localStorage.js
const STORAGE_KEY = 'ai_image_gallery';

export const saveImages = (images) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(images));
  } catch (error) {
    console.error('Failed to save images to localStorage:', error);
  }
};

export const loadImages = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Failed to load images from localStorage:', error);
    return null;
  }
};

export const clearImages = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear images from localStorage:', error);
  }
};