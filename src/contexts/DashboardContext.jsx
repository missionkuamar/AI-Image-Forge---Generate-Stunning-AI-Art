import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateAdvancedChartData, generateMockPosts, generateMockActivities } from '../utils/dataGenerator';

const DashboardContext = createContext();

const initialState = {
  chartData: [],
  scheduledPosts: [],
  activities: [],
  stats: {
    totalFollowers: 28450,
    engagementRate: 4.8,
    scheduledCount: 0,
    totalReach: 124500,
    instagramFollowers: 15234,
    youtubeSubscribers: 13216,
    weeklyGrowth: 12.5,
    monthlyGrowth: 28.4
  },
  filters: {
    platform: 'all',
    dateRange: '7d',
    activityType: 'all'
  },
  loading: false,
  theme: 'light'
};

function dashboardReducer(state, action) {
  switch (action.type) {
    case 'SET_CHART_DATA':
      return { ...state, chartData: action.payload };
    case 'SET_SCHEDULED_POSTS':
      return { ...state, scheduledPosts: action.payload, stats: { ...state.stats, scheduledCount: action.payload?.length } };
    case 'SET_ACTIVITIES':
      return { ...state, activities: action.payload };
    case 'ADD_POST':
      return { ...state, scheduledPosts: [action.payload, ...state.scheduledPosts], stats: { ...state.stats, scheduledCount: state.scheduledPosts.length + 1 } };
    case 'DELETE_POST':
      return { ...state, scheduledPosts: state.scheduledPosts.filter(p => p.id !== action.payload), stats: { ...state.stats, scheduledCount: state.scheduledPosts.length - 1 } };
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'UPDATE_STATS':
      return { ...state, stats: { ...state.stats, ...action.payload } };
    default:
      return state;
  }
}

export function DashboardProvider({ children }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);
  const { storedValue: savedPosts, setValue: setSavedPosts } = useLocalStorage('dashboard_posts', generateMockPosts());
  const { storedValue: savedActivities, setValue: setSavedActivities } = useLocalStorage('dashboard_activities', generateMockActivities());
  const { storedValue: savedTheme } = useLocalStorage('dashboard_theme', 'light');

  useEffect(() => {
    dispatch({ type: 'SET_CHART_DATA', payload: generateAdvancedChartData() });
    dispatch({ type: 'SET_SCHEDULED_POSTS', payload: savedPosts });
    dispatch({ type: 'SET_ACTIVITIES', payload: savedActivities });
    if (savedTheme) dispatch({ type: 'TOGGLE_THEME' });
  }, []);

  useEffect(() => {
    if (savedPosts) setSavedPosts(state.scheduledPosts);
  }, [state.scheduledPosts]);

  useEffect(() => {
    if (savedActivities) setSavedActivities(state.activities);
  }, [state.activities]);

  const addPost = (post) => {
    const newPost = { ...post, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() };
    dispatch({ type: 'ADD_POST', payload: newPost });
    const newActivity = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'post_scheduled',
      platform: post.platform,
      timestamp: new Date().toISOString(),
      message: `New post scheduled for ${post.platform === 'instagram' ? 'Instagram' : 'YouTube'}`,
      count: 1
    };
    dispatch({ type: 'SET_ACTIVITIES', payload: [newActivity, ...state.activities] });
  };

  const deletePost = (postId) => {
    dispatch({ type: 'DELETE_POST', payload: postId });
  };

  const updateFilters = (filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('dashboard_theme', JSON.stringify(newTheme));
    document.documentElement.classList.toggle('dark');
  };

  return (
    <DashboardContext.Provider value={{
      state,
      dispatch,
      addPost,
      deletePost,
      updateFilters,
      toggleTheme
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}