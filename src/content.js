// Study Buddy Content Script
class StudyBuddyContent {
  constructor() {
    this.isActive = false;
    this.overlay = null;
    this.avatar = null;
    
    this.init();
  }
  
  async init() {
    // Wait for page to load
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }
  
  async setup() {
    const { settings } = await chrome.storage.local.get(['settings']);
    const currentDomain = window.location.hostname;
    
    // Check if this is a distracting site
    const isDistracting = settings.categories.distracting.some(site => 
      currentDomain.includes(site)
    );
    
    if (isDistracting) {
      this.createAvatarOverlay();
      this.startMotivationalSystem();
    }
    
    // Listen for messages from popup/background
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sendResponse);
    });
  }
  
  createAvatarOverlay() {
    // Create floating avatar
    this.avatar = document.createElement('div');
    this.avatar.id = 'study-buddy-avatar';
    this.avatar.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 50%;
      z-index: 10000;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      animation: bounce 2s infinite;
    `;
    
    // Add avatar emoji based on mood
    this.updateAvatarDisplay();
    
    // Make it interactive
    this.avatar.addEventListener('click', () => this.showMotivationalMessage());
    this.avatar.addEventListener('mouseenter', () => {
      this.avatar.style.transform = 'scale(1.1)';
    });
    this.avatar.addEventListener('mouseleave', () => {
      this.avatar.style.transform = 'scale(1)';
    });
    
    document.body.appendChild(this.avatar);
    
    // Add CSS animation
    this.addAvatarStyles();
  }
  
  addAvatarStyles() {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
          transform: translateY(0);
        }
        40% {
          transform: translateY(-10px);
        }
        60% {
          transform: translateY(-5px);
        }
      }
      
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
      }
      
      #study-buddy-avatar.concerned {
        animation: shake 1s infinite;
        background: linear-gradient(135deg, #ff7b7b 0%, #ff6b9d 100%);
      }
      
      #study-buddy-tooltip {
        position: fixed;
        background: #333;
        color: white;
        padding: 12px 16px;
        border-radius: 20px;
        font-size: 14px;
        max-width: 250px;
        z-index: 10001;
        opacity: 0;
        transform: translateY(10px);
        transition: all 0.3s ease;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      }
      
      #study-buddy-tooltip.show {
        opacity: 1;
        transform: translateY(0);
      }
      
      #study-buddy-tooltip::after {
        content: '';
        position: absolute;
        bottom: -6px;
        right: 20px;
        width: 0;
        height: 0;
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top: 6px solid #333;
      }
    `;
    document.head.appendChild(style);
  }
  
  async updateAvatarDisplay() {
    const { userData } = await chrome.storage.local.get(['userData']);
    
    const moodEmojis = {
      happy: '😊',
      excited: '🤩',
      content: '😌',
      concerned: '😟',
      encouraging: '💪'
    };
    
    if (this.avatar) {
      this.avatar.textContent = moodEmojis[userData.avatar.mood] || '😊';
      
      if (userData.avatar.mood === 'concerned') {
        this.avatar.classList.add('concerned');
      } else {
        this.avatar.classList.remove('concerned');
      }
    }
  }
  
  startMotivationalSystem() {
    let timeOnPage = 0;
    const interval = setInterval(async () => {
      timeOnPage += 30; // 30 seconds
      
      // Show gentle reminders at intervals
      if (timeOnPage === 300) { // 5 minutes
        this.showMotivationalTooltip("Hey! Your study buddy is here! 👋");
      } else if (timeOnPage === 900) { // 15 minutes
        this.showMotivationalTooltip("You've got this! Maybe time for a study session? 📚");
      } else if (timeOnPage === 1800) { // 30 minutes
        this.showMotivationalTooltip("Your avatar believes in your potential! 🌟");
        this.makeAvatarShake();
      }
      
      // Update avatar mood to be more concerned over time
      if (timeOnPage > 600) {
        await this.updateAvatarMood('concerned');
      }
      
    }, 30000); // Check every 30 seconds
    
    // Clean up on page unload
    window.addEventListener('beforeunload', () => {
      clearInterval(interval);
    });
  }
  
  showMotivationalMessage() {
    const messages = [
      "You're amazing! Ready to tackle some learning goals? 🎯",
      "Your future self will thank you for studying now! ✨",
      "I believe in you! Let's make today productive! 💪",
      "Knowledge is power! What would you like to learn today? 🧠",
      "Every expert was once a beginner. You've got this! 🌟"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    this.showMotivationalTooltip(randomMessage);
  }
  
  showMotivationalTooltip(message) {
    // Remove existing tooltip
    const existing = document.getElementById('study-buddy-tooltip');
    if (existing) existing.remove();
    
    // Create new tooltip
    const tooltip = document.createElement('div');
    tooltip.id = 'study-buddy-tooltip';
    tooltip.textContent = message;
    
    // Position above avatar
    const avatarRect = this.avatar.getBoundingClientRect();
    tooltip.style.cssText = `
      position: fixed;
      bottom: ${window.innerHeight - avatarRect.top + 20}px;
      right: 20px;
      background: #333;
      color: white;
      padding: 12px 16px;
      border-radius: 20px;
      font-size: 14px;
      max-width: 250px;
      z-index: 10001;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s ease;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(tooltip);
    
    // Show animation
    setTimeout(() => {
      tooltip.classList.add('show');
    }, 100);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      tooltip.style.opacity = '0';
      tooltip.style.transform = 'translateY(10px)';
      setTimeout(() => tooltip.remove(), 300);
    }, 5000);
  }
  
  makeAvatarShake() {
    if (this.avatar) {
      this.avatar.style.animation = 'shake 0.5s ease-in-out 3';
      setTimeout(() => {
        this.avatar.style.animation = 'bounce 2s infinite';
      }, 1500);
    }
  }
  
  async updateAvatarMood(mood) {
    const { userData } = await chrome.storage.local.get(['userData']);
    userData.avatar.mood = mood;
    await chrome.storage.local.set({ userData });
    await this.updateAvatarDisplay();
  }
  
  handleMessage(message, sendResponse) {
    switch (message.action) {
      case 'showEncouragement':
        this.showMotivationalMessage();
        break;
      case 'updateAvatar':
        this.updateAvatarDisplay();
        break;
      case 'hideAvatar':
        if (this.avatar) {
          this.avatar.style.display = 'none';
        }
        break;
      case 'showAvatar':
        if (this.avatar) {
          this.avatar.style.display = 'flex';
        }
        break;
    }
    
    sendResponse({ success: true });
  }
}

// Initialize content script
const studyBuddyContent = new StudyBuddyContent();