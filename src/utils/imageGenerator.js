// src/utils/imageGenerator.js
export const generateMockImages = (prompt, count = 4) => {
  const images = [];
  
  const imageDatabase = [
    {
      url: "https://picsum.photos/id/104/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/106/600/600",
      style: "flower"
    },
    {
      url: "https://picsum.photos/id/107/600/600",
      style: "grass"
    },
    {
      url: "https://picsum.photos/id/116/600/600",
      style: "mountain"
    },
    {
      url: "https://picsum.photos/id/119/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/12/600/600",
      style: "river"
    },
    {
      url: "https://picsum.photos/id/120/600/600",
      style: "fruit"
    },
    {
      url: "https://picsum.photos/id/123/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/124/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/127/600/600",
      style: "flower"
    },
    {
      url: "https://picsum.photos/id/13/600/600",
      style: "mountain"
    },
    {
      url: "https://picsum.photos/id/132/600/600",
      style: "car"
    },
    {
      url: "https://picsum.photos/id/133/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/135/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/136/600/600",
      style: "train"
    },
    {
      url: "https://picsum.photos/id/141/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/145/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/15/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/155/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/16/600/600",
      style: "lake"
    },
    {
      url: "https://picsum.photos/id/169/600/600",
      style: "sunset"
    },
    {
      url: "https://picsum.photos/id/17/600/600",
      style: "road"
    },
    {
      url: "https://picsum.photos/id/175/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/18/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/182/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/19/600/600",
      style: "ocean"
    },
    {
      url: "https://picsum.photos/id/20/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/21/600/600",
      style: "waterfall"
    },
    {
      url: "https://picsum.photos/id/22/600/600",
      style: "bird"
    },
    {
      url: "https://picsum.photos/id/23/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/24/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/25/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/26/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/27/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/28/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/29/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/3/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/30/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/31/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/32/600/600",
      style: "mountain"
    },
    {
      url: "https://picsum.photos/id/33/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/34/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/35/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/36/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/37/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/38/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/39/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/4/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/40/600/600",
      style: "water"
    },
    {
      url: "https://picsum.photos/id/41/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/42/600/600",
      style: "piano"
    },
    {
      url: "https://picsum.photos/id/43/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/44/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/45/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/46/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/47/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/48/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/5/600/600",
      style: "lake"
    },
    {
      url: "https://picsum.photos/id/50/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/55/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/56/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/57/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/58/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/59/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/6/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/60/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/61/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/62/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/63/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/64/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/65/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/66/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/67/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/68/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/69/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/7/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/71/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/72/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/73/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/74/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/75/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/76/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/77/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/78/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/79/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/8/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/80/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/81/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/82/600/600",
      style: "car"
    },
    {
      url: "https://picsum.photos/id/83/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/84/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/85/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/86/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/87/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/88/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/89/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/9/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/90/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/91/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/92/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/93/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/94/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/95/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/96/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/97/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/98/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/99/600/600",
      style: "nature"
    }
  ];

  const styles = ['dreamy', 'vibrant', 'cinematic', 'artistic', 'surreal', 'ethereal', 'mystical', 'fantasy'];
  
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * imageDatabase.length);
    const style = styles[Math.floor(Math.random() * styles.length)];
    const imageUrl = imageDatabase[randomIndex].url;
    
    images.push({
      id: `${Date.now()}-${i}-${Math.random().toString(36).substr(2, 9)}`,
      url: imageUrl,
      prompt: prompt,
      style: style,
      timestamp: new Date().toISOString()
    });
  }
  
  return images;
};

export const getWelcomeImages = () => {
  const welcomePrompts = [
    "a mystical forest with glowing mushrooms",
    "cyberpunk city at night with neon lights",
    "watercolor painting of a mountain lake",
    "surreal dreamscape with floating islands"
  ];
  
  const welcomeUrls = [
    "https://picsum.photos/id/104/600/600",
    "https://picsum.photos/id/106/600/600",
    "https://picsum.photos/id/116/600/600",
    "https://picsum.photos/id/119/600/600"
  ];
  
  const welcomeImages = [];
  
  for (let i = 0; i < welcomePrompts.length; i++) {
    welcomeImages.push({
      id: `welcome-${i}-${Date.now()}`,
      url: welcomeUrls[i],
      prompt: welcomePrompts[i],
      style: ['dreamy', 'vibrant', 'cinematic', 'surreal'][i],
      timestamp: new Date().toISOString()
    });
  }
  
  return welcomeImages;
};