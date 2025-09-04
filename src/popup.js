// Study Buddy Popup Script
class StudyBuddyPopup {
  constructor() {
    this.userData = null;
    this.settings = null;
    
    this.init();
  }
  
  async init() {
    await this.loadData();
    this.setupEventListeners();
    this.updateUI();
    this.startRealTimeUpdates();
  }
  
  async loadData() {
    const data = await chrome.storage.local.get(['userData', 'settings']);
    this.userData = data.userData || {};
    this.settings = data.settings || {};
  }
  
  setupEventListeners() {
    // Avatar customization
    document.getElementById('customizeAvatarBtn').addEventListener('click', () => {
      this.showAvatarCustomization();
    });
    
    document.getElementById('closeCustomization').addEventListener('click', () => {
      this.hideAvatarCustomization();
    });
    
    document.getElementById('saveAvatarBtn').addEventListener('click', () => {
      this.saveAvatarCustomization();
    });
    
    // Avatar option buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectOption(btn);
      });
    });
    
    // Focus mode
    document.getElementById('focusModeBtn').addEventListener('click', () => {
      this.toggleFocusMode();
    });
    
    // Main avatar click
    document.getElementById('avatarDisplay').addEventListener('click', () => {
      this.avatarInteraction();
    });
    
    // Footer buttons
    document.getElementById('statsBtn').addEventListener('click', () => {
      this.showDetailedStats();
    });
    
    document.getElementById('settingsBtn').addEventListener('click', () => {
      this.openSettings();
    });
    
    document.getElementById('helpBtn').addEventListener('click', () => {
      this.showHelp();
    });
  }
  
  async updateUI() {
    await this.loadData();
    
    // Update greeting based on time of day
    this.updateGreeting();
    
    // Update avatar display
    this.updateAvatarDisplay();
    
    // Update level and XP
    this.updateLevelDisplay();
    
    // Update stats
    this.updateStatsDisplay();
    
    // Update progress circle
    this.updateProgressCircle();
    
    // Update achievements
    this.updateAchievements();
  }
  
  updateGreeting() {
    const hour = new Date().getHours();
    const greetings = {
      morning: ['Rise and shine!', 'Good morning, champion!', 'Ready to conquer today?'],
      afternoon: ['Keep it up!', 'Afternoon warrior!', 'You\'re doing great!'],
      evening: ['Evening scholar!', 'Almost there!', 'Finish strong!']
    };
    
    let timeOfDay = 'morning';
    if (hour >= 12 && hour < 18) timeOfDay = 'afternoon';
    if (hour >= 18) timeOfDay = 'evening';
    
    const greetingsList = greetings[timeOfDay];
    const randomGreeting = greetingsList[Math.floor(Math.random() * greetingsList.length)];
    
    document.getElementById('greeting').textContent = randomGreeting;
  }
  
  updateAvatarDisplay() {
    const avatarElement = document.getElementById('avatarDisplay');
    const moodElement = document.getElementById('avatarMood');
    
    // Avatar emoji combinations
    const avatarStyles = {
      friendly: { base: '😊', accessories: { glasses: '🤓', headphones: '😊🎧', crown: '😊👑' } },
      cool: { base: '😎', accessories: { glasses: '😎', headphones: '😎🎧', crown: '😎👑' } },
      nerdy: { base: '🤓', accessories: { glasses: '🤓', headphones: '🤓🎧', crown: '🤓👑' } },
      excited: { base: '🤩', accessories: { glasses: '🤩👓', headphones: '🤩🎧', crown: '🤩👑' } }
    };
    
    const moodEmojis = {
      happy: '😊',
      excited: '🤩',
      content: '😌',
      concerned: '😟',
      determined: '😤'
    };
    
    const currentStyle = this.userData.avatar?.style || 'friendly';
    const currentAccessory = this.userData.avatar?.accessory || 'none';
    const currentMood = this.userData.avatar?.mood || 'happy';
    
    // Set avatar display
    if (currentAccessory !== 'none' && avatarStyles[currentStyle].accessories[currentAccessory]) {
      avatarElement.textContent = avatarStyles[currentStyle].accessories[currentAccessory];
    } else {
      avatarElement.textContent = moodEmojis[currentMood] || avatarStyles[currentStyle].base;
    }
    
    // Set mood display
    moodElement.textContent = currentMood.charAt(0).toUpperCase() + currentMood.slice(1);
    
    // Add mood-based animations
    avatarElement.className = 'avatar-main';
    if (currentMood === 'excited') {
      avatarElement.style.animation = 'gentle-bounce 1s ease-in-out infinite';
    } else if (currentMood === 'concerned') {
      avatarElement.style.animation = 'gentle-bounce 2s ease-in-out infinite';
    }
  }
  
  updateLevelDisplay() {
    const level = this.userData.level || 1;
    const currentXP = this.userData.xp || 0;
    const maxXP = level * 100;
    
    document.getElementById('userLevel').textContent = level;
    document.getElementById('currentXP').textContent = currentXP;
    document.getElementById('maxXP').textContent = maxXP;
    
    // Update XP bar
    const xpPercentage = (currentXP / maxXP) * 100;
    document.getElementById('xpFill').style.width = `${xpPercentage}%`;
  }
  
  updateStatsDisplay() {
    const stats = this.userData.stats || {};
    
    // Study time
    const productiveMinutes = stats.productiveTime || 0;
    const hours = Math.floor(productiveMinutes / 60);
    const minutes = productiveMinutes % 60;
    const timeText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
    document.getElementById('productiveTime').textContent = timeText;
    
    // Streak
    document.getElementById('streakCount').textContent = this.userData.streak || 0;
    
    // Goal progress
    const dailyGoal = stats.dailyGoal || 120;
    const todayTime = this.getTodayStudyTime();
    const goalPercentage = Math.min(100, Math.round((todayTime / dailyGoal) * 100));
    document.getElementById('goalProgress').textContent = `${goalPercentage}%`;
  }
  
  updateProgressCircle() {
    const todayTime = this.getTodayStudyTime();
    const dailyGoal = this.userData.stats?.dailyGoal || 120;
    const percentage = Math.min(100, (todayTime / dailyGoal) * 100);
    
    // Update circle
    const circle = document.getElementById('progressCircle');
    const circumference = 2 * Math.PI * 50; // radius = 50
    const offset = circumference - (percentage / 100) * circumference;
    circle.style.strokeDashoffset = offset;
    
    // Update time display
    const hours = Math.floor(todayTime / 60);
    const minutes = todayTime % 60;
    const timeText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
    document.getElementById('todayTime').textContent = timeText;
  }
  
  getTodayStudyTime() {
    // This would normally calculate from today's sessions
    // For now, return a portion of total study time
    const totalMinutes = this.userData.totalStudyTime || 0;
    return Math.min(totalMinutes, 180); // Cap at 3 hours for demo
  }
  
  updateAchievements() {
    const achievements = this.userData.achievements || [];
    const achievementsList = document.getElementById('achievementsList');
    
    const achievementData = {
      first_hour: { icon: '🕐', title: 'First Hour', desc: 'Studied for your first hour!', xp: 50 },
      streak_3: { icon: '🔥', title: 'On Fire', desc: '3-day study streak!', xp: 100 },
      early_bird: { icon: '🌅', title: 'Early Bird', desc: 'Studied before 9 AM!', xp: 25 },
      night_owl: { icon: '🦉', title: 'Night Owl', desc: 'Late night study session!', xp: 25 },
      focus_master: { icon: '🎯', title: 'Focus Master', desc: 'Used focus mode 10 times!', xp: 75 }
    };
    
    // Clear existing achievements
    achievementsList.innerHTML = '';
    
    if (achievements.length === 0) {
      achievementsList.innerHTML = '<div style="text-align: center; color: #666; font-size: 14px; padding: 20px;">Complete your first study session to earn achievements!</div>';
      return;
    }
    
    // Show recent achievements (last 3)
    const recentAchievements = achievements.slice(-3).reverse();
    
    recentAchievements.forEach(achievementId => {
      const data = achievementData[achievementId];
      if (data) {
        const achievementElement = document.createElement('div');
        achievementElement.className = 'achievement-item fade-in';
        achievementElement.innerHTML = `
          <div class="achievement-icon">${data.icon}</div>
          <div class="achievement-content">
            <div class="achievement-title">${data.title}</div>
            <div class="achievement-desc">${data.desc}</div>
          </div>
          <div class="achievement-xp">+${data.xp} XP</div>
        `;
        achievementsList.appendChild(achievementElement);
      }
    });
  }
  
  showAvatarCustomization() {
    document.getElementById('avatarCustomization').style.display = 'block';
    this.updateAvatarPreview();
  }
  
  hideAvatarCustomization() {
    document.getElementById('avatarCustomization').style.display = 'none';
  }
  
  selectOption(button) {
    // Remove active class from siblings
    const siblings = button.parentElement.querySelectorAll('.option-btn');
    siblings.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    // Update preview
    this.updateAvatarPreview();
  }
  
  updateAvatarPreview() {
    const preview = document.getElementById('avatarPreview');
    
    // Get selected options
    const selectedStyle = document.querySelector('.option-btn[data-type="style"].active')?.dataset.value || 'friendly';
    const selectedAccessory = document.querySelector('.option-btn[data-type="accessory"].active')?.dataset.value || 'none';
    const selectedMood = document.querySelector('.option-btn[data-type="mood"].active')?.dataset.value || 'happy';
    
    // Update preview based on selections
    const avatarStyles = {
      friendly: '😊',
      cool: '😎',
      nerdy: '🤓',
      excited: '🤩'
    };
    
    const moodEmojis = {
      happy: '😊',
      excited: '🤩',
      content: '😌',
      determined: '😤'
    };
    
    let displayEmoji = moodEmojis[selectedMood] || avatarStyles[selectedStyle];
    
    // Add accessory emoji if selected
    if (selectedAccessory !== 'none') {
      const accessories = {
        glasses: '👓',
        headphones: '🎧',
        crown: '👑'
      };
      displayEmoji = `${displayEmoji}${accessories[selectedAccessory] || ''}`;
    }
    
    preview.textContent = displayEmoji;
  }
  
  async saveAvatarCustomization() {
    const selectedStyle = document.querySelector('.option-btn[data-type="style"].active')?.dataset.value || 'friendly';
    const selectedAccessory = document.querySelector('.option-btn[data-type="accessory"].active')?.dataset.value || 'none';
    const selectedMood = document.querySelector('.option-btn[data-type="mood"].active')?.dataset.value || 'happy';
    
    // Update user data
    this.userData.avatar = {
      style: selectedStyle,
      accessory: selectedAccessory,
      mood: selectedMood
    };
    
    // Save to storage
    await chrome.storage.local.set({ userData: this.userData });
    
    // Update main UI
    this.updateAvatarDisplay();
    
    // Hide customization panel
    this.hideAvatarCustomization();
    
    // Send message to content script to update avatar
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'updateAvatar' });
      }
    });
    
    // Show success message
    this.showToast('Avatar updated! 🎨');
  }
  
  async toggleFocusMode() {
    const button = document.getElementById('focusModeBtn');
    const isActive = button.classList.contains('active');
    
    if (!isActive) {
      // Enable focus mode
      button.classList.add('active');
      button.innerHTML = '<span class="btn-icon">⏰</span><span class="btn-text">Focus Active</span>';
      button.style.background = 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)';
      
      // Start focus session
      this.startFocusSession();
      this.showToast('Focus mode activated! 🎯');
    } else {
      // Disable focus mode
      button.classList.remove('active');
      button.innerHTML = '<span class="btn-icon">🎯</span><span class="btn-text">Focus Mode</span>';
      button.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
      
      this.showToast('Focus mode deactivated! 👍');
    }
  }
  
  startFocusSession() {
    // This would implement focus mode functionality
    // For now, just update avatar mood
    if (this.userData.avatar) {
      this.userData.avatar.mood = 'determined';
      chrome.storage.local.set({ userData: this.userData });
      this.updateAvatarDisplay();
    }
  }
  
  avatarInteraction() {
    const messages = [
      "You're doing amazing! Keep it up! 🌟",
      "Ready to learn something new today? 📚",
      "I believe in you! Let's crush those goals! 💪",
      "Knowledge is your superpower! 🦸‍♂️",
      "Every minute of studying counts! ⏰"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    this.showToast(randomMessage);
    
    // Add XP for interacting with avatar
    this.userData.xp = (this.userData.xp || 0) + 1;
    chrome.storage.local.set({ userData: this.userData });
    this.updateLevelDisplay();
  }
  
  showDetailedStats() {
    // This would open a detailed stats view
    this.showToast('Detailed stats coming soon! 📊');
  }
  
  openSettings() {
    chrome.runtime.openOptionsPage();
  }
  
  showHelp() {
    const helpMessage = `
      🎯 Study Buddy Help:
      
      • Click your avatar for motivation!
      • Customize your avatar as you level up
      • Use Focus Mode for better concentration
      • Earn XP by studying on productive sites
      • Build streaks by studying daily
      • Unlock achievements and new avatar items!
    `;
    alert(helpMessage);
  }
  
  showToast(message) {
    // Simple toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #333;
      color: white;
      padding: 12px 20px;
      border-radius: 25px;
      font-size: 14px;
      z-index: 1000;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => toast.style.opacity = '1', 100);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
  
  startRealTimeUpdates() {
    // Update UI every 30 seconds
    setInterval(() => {
      this.updateUI();
    }, 30000);
  }
}

// Initialize popup when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new StudyBuddyPopup();
});