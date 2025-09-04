// Study Buddy Background Service Worker
class StudyBuddyCore {
  constructor() {
    this.currentTab = null;
    this.startTime = null;
    this.sessionData = {};
    
    this.init();
  }
  
  async init() {
    // Initialize storage
    const data = await chrome.storage.local.get(['userData', 'settings']);
    if (!data.userData) {
      await this.initializeUserData();
    }
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Start session tracking
    this.startSessionTracking();
  }
  
  async initializeUserData() {
    const initialData = {
      level: 1,
      xp: 0,
      totalStudyTime: 0,
      streak: 0,
      lastActiveDate: new Date().toDateString(),
      achievements: [],
      avatar: {
        style: 'friendly',
        outfit: 'casual',
        accessory: 'none',
        mood: 'happy'
      },
      stats: {
        productiveTime: 0,
        distractingTime: 0,
        neutralTime: 0,
        sitesVisited: {},
        dailyGoal: 120 // minutes
      }
    };
    
    const initialSettings = {
      reminderInterval: 30, // minutes
      enableNotifications: true,
      strictMode: false,
      categories: {
        productive: ['github.com', 'stackoverflow.com', 'coursera.org', 'khanacademy.org', 'duolingo.com'],
        distracting: ['youtube.com', 'tiktok.com', 'instagram.com', 'twitter.com', 'reddit.com'],
        neutral: ['google.com', 'wikipedia.org']
      }
    };
    
    await chrome.storage.local.set({
      userData: initialData,
      settings: initialSettings
    });
  }
  
  setupEventListeners() {
    // Tab activation
    chrome.tabs.onActivated.addListener((activeInfo) => {
      this.handleTabChange(activeInfo.tabId);
    });
    
    // Tab updates
    chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
      if (changeInfo.status === 'complete' && tab.url) {
        this.handleTabChange(tabId, tab.url);
      }
    });
    
    // Window focus changes
    chrome.windows.onFocusChanged.addListener((windowId) => {
      if (windowId === chrome.windows.WINDOW_ID_NONE) {
        this.handleWindowBlur();
      } else {
        this.handleWindowFocus();
      }
    });
    
    // Alarms for reminders
    chrome.alarms.onAlarm.addListener((alarm) => {
      if (alarm.name === 'studyReminder') {
        this.sendFriendlyReminder();
      }
    });
  }
  
  async handleTabChange(tabId, url = null) {
    // Save current session data
    if (this.currentTab && this.startTime) {
      await this.saveSessionTime();
    }
    
    // Get tab info if URL not provided
    if (!url) {
      try {
        const tab = await chrome.tabs.get(tabId);
        url = tab.url;
      } catch (error) {
        return;
      }
    }
    
    // Start new session
    this.currentTab = { id: tabId, url };
    this.startTime = Date.now();
    
    // Update avatar mood based on site category
    await this.updateAvatarMood(url);
    
    // Set reminder alarm
    await this.setReminderAlarm();
  }
  
  async saveSessionTime() {
    if (!this.currentTab || !this.startTime) return;
    
    const timeSpent = Date.now() - this.startTime;
    const minutes = Math.round(timeSpent / 60000);
    
    if (minutes < 1) return; // Ignore very short sessions
    
    const domain = new URL(this.currentTab.url).hostname;
    const category = await this.categorizeWebsite(domain);
    
    // Update user data
    const { userData } = await chrome.storage.local.get(['userData']);
    
    userData.stats.sitesVisited[domain] = (userData.stats.sitesVisited[domain] || 0) + minutes;
    userData.stats[`${category}Time`] += minutes;
    
    if (category === 'productive') {
      userData.totalStudyTime += minutes;
      userData.xp += minutes * 2; // 2 XP per productive minute
      await this.checkLevelUp(userData);
      await this.checkAchievements(userData);
    } else if (category === 'distracting') {
      userData.xp = Math.max(0, userData.xp - Math.floor(minutes / 2)); // Lose XP for distractions
    }
    
    await chrome.storage.local.set({ userData });
    
    // Update badge
    await this.updateBadge();
  }
  
  async categorizeWebsite(domain) {
    const { settings } = await chrome.storage.local.get(['settings']);
    
    if (settings.categories.productive.some(site => domain.includes(site))) {
      return 'productive';
    }
    if (settings.categories.distracting.some(site => domain.includes(site))) {
      return 'distracting';
    }
    return 'neutral';
  }
  
  async updateAvatarMood(url) {
    const domain = new URL(url).hostname;
    const category = await this.categorizeWebsite(domain);
    
    const { userData } = await chrome.storage.local.get(['userData']);
    
    const moodMap = {
      productive: 'excited',
      neutral: 'content',
      distracting: 'concerned'
    };
    
    userData.avatar.mood = moodMap[category];
    await chrome.storage.local.set({ userData });
  }
  
  async checkLevelUp(userData) {
    const xpToLevel = userData.level * 100;
    if (userData.xp >= xpToLevel) {
      userData.level++;
      userData.xp -= xpToLevel;
      
      // Send level up notification
      await this.sendNotification({
        title: '🎉 Level Up!',
        message: `Awesome! You've reached level ${userData.level}! Your avatar is proud of you!`,
        iconUrl: 'icons/icon48.png'
      });
      
      // Unlock new avatar customizations
      await this.unlockAvatarItems(userData.level);
    }
  }
  
  async checkAchievements(userData) {
    const achievements = [
      {
        id: 'first_hour',
        title: '🕐 First Hour',
        description: 'Studied for your first hour!',
        condition: () => userData.totalStudyTime >= 60,
        xpReward: 50
      },
      {
        id: 'streak_3',
        title: '🔥 On Fire',
        description: '3-day study streak!',
        condition: () => userData.streak >= 3,
        xpReward: 100
      },
      {
        id: 'early_bird',
        title: '🌅 Early Bird',
        description: 'Studied before 9 AM!',
        condition: () => new Date().getHours() < 9,
        xpReward: 25
      }
    ];
    
    for (const achievement of achievements) {
      if (!userData.achievements.includes(achievement.id) && achievement.condition()) {
        userData.achievements.push(achievement.id);
        userData.xp += achievement.xpReward;
        
        await this.sendNotification({
          title: `🏆 Achievement Unlocked!`,
          message: `${achievement.title}: ${achievement.description}`,
          iconUrl: 'icons/icon48.png'
        });
      }
    }
  }
  
  async sendFriendlyReminder() {
    const { userData, settings } = await chrome.storage.local.get(['userData', 'settings']);
    
    if (!settings.enableNotifications) return;
    
    const currentDomain = this.currentTab ? new URL(this.currentTab.url).hostname : '';
    const category = await this.categorizeWebsite(currentDomain);
    
    if (category === 'distracting') {
      const messages = [
        `Hey! Your avatar notices you've been here for a while. Maybe time for a study break? 📚`,
        `Your study buddy is getting a bit worried! How about we tackle some learning goals? 🎯`,
        `Time flies when you're having fun! But your avatar thinks you're capable of amazing things! ✨`
      ];
      
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      
      await this.sendNotification({
        title: '💡 Friendly Reminder',
        message: randomMessage,
        iconUrl: 'icons/icon48.png'
      });
    }
  }
  
  async sendNotification(options) {
    const { settings } = await chrome.storage.local.get(['settings']);
    if (settings.enableNotifications) {
      await chrome.notifications.create(options);
    }
  }
  
  async setReminderAlarm() {
    const { settings } = await chrome.storage.local.get(['settings']);
    chrome.alarms.clear('studyReminder');
    chrome.alarms.create('studyReminder', {
      delayInMinutes: settings.reminderInterval
    });
  }
  
  async updateBadge() {
    const { userData } = await chrome.storage.local.get(['userData']);
    const todayStudyTime = Math.floor(userData.totalStudyTime % 1440); // Reset daily
    
    chrome.action.setBadgeText({
      text: todayStudyTime > 0 ? todayStudyTime.toString() : ''
    });
    
    chrome.action.setBadgeBackgroundColor({
      color: todayStudyTime >= userData.stats.dailyGoal ? '#4CAF50' : '#FF9800'
    });
  }
  
  handleWindowBlur() {
    if (this.currentTab && this.startTime) {
      this.saveSessionTime();
      this.currentTab = null;
      this.startTime = null;
    }
  }
  
  async handleWindowFocus() {
    try {
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (activeTab) {
        this.handleTabChange(activeTab.id, activeTab.url);
      }
    } catch (error) {
      console.error('Error handling window focus:', error);
    }
  }
  
  startSessionTracking() {
    // Initial setup for current tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        this.handleTabChange(tabs[0].id, tabs[0].url);
      }
    });
  }
  
  async unlockAvatarItems(level) {
    const unlockables = {
      2: ['outfit_scholar', 'accessory_glasses'],
      3: ['outfit_ninja', 'accessory_headphones'],
      5: ['outfit_wizard', 'accessory_crown'],
      10: ['outfit_superhero', 'accessory_cape']
    };
    
    if (unlockables[level]) {
      const { userData } = await chrome.storage.local.get(['userData']);
      userData.unlockedItems = [...(userData.unlockedItems || []), ...unlockables[level]];
      await chrome.storage.local.set({ userData });
    }
  }
}

// Initialize Study Buddy
const studyBuddy = new StudyBuddyCore();