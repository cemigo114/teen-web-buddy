# 📚 Study Buddy - Your Learning Companion

A fun, teen-friendly Chrome extension that gamifies learning and helps build better browsing habits with an adorable avatar companion!

## ✨ Features

### 🎮 Gamification & Rewards
- **XP & Leveling System** - Earn experience points for productive browsing
- **Achievement Badges** - Unlock cool achievements for study streaks and goals
- **Daily Streak Tracking** - Build momentum with consecutive study days
- **Progress Visualization** - Beautiful animated progress circles and bars

### 👾 Avatar Companion
- **Customizable Avatar** - Choose styles, accessories, and moods
- **Personality System** - Your avatar reacts to your browsing habits
- **Interactive Responses** - Click your avatar for motivational messages
- **Mood-Based Animations** - Avatar emotions change based on productivity

### 🎯 Smart Productivity Tools
- **Focus Mode** - Enhanced concentration with avatar encouragement
- **Website Categorization** - Automatic classification of productive vs distracting sites
- **Gentle Reminders** - Friendly nudges without being annoying
- **Daily Goal Setting** - Customizable study time targets

### 📊 Analytics & Insights
- **Time Tracking** - Monitor productive, distracting, and neutral browsing
- **Daily/Weekly Stats** - Comprehensive usage analytics
- **Goal Progress** - Visual tracking of daily study targets
- **Site Analysis** - See which websites you spend time on

## 🚀 Installation

### Method 1: Load as Developer Extension (Recommended for Testing)

1. **Download the Extension**
   ```bash
   git clone <repository-url>
   cd study-buddy-extension
   ```

2. **Create Icons** (Required)
   ```bash
   python3 create_simple_icons.py
   ```
   Then convert the SVG files to PNG:
   - Open each `.svg` file in your browser
   - Right-click → "Save as" or use an online SVG to PNG converter
   - Save as: `icon16.png`, `icon32.png`, `icon48.png`, `icon128.png` in the `icons/` folder

3. **Load in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right corner)
   - Click "Load unpacked"
   - Select the `study-buddy-extension` folder
   - The Study Buddy extension should now appear!

### Method 2: Install from Chrome Web Store
*Coming soon! Extension will be published to the Chrome Web Store.*

## 🎨 How to Use

### Getting Started
1. **First Launch** - Your avatar will introduce itself and set up your profile
2. **Customize Avatar** - Click the "Customize Avatar" button in the popup to personalize your companion
3. **Set Goals** - Configure your daily study time goal in settings
4. **Browse Productively** - Visit learning sites to earn XP and level up!

### Avatar Interactions
- **Click your avatar** in the popup for motivational messages
- **Watch mood changes** - Your avatar's emotion reflects your browsing patterns
- **Unlock customizations** - Level up to unlock new outfits and accessories

### Focus Mode
- Click "Focus Mode" in the popup to activate enhanced concentration
- Your avatar becomes more determined and provides focused encouragement
- Distracting site reminders become more frequent

### Achievements System
Unlock achievements by:
- 🕐 **First Hour** - Study for your first hour
- 🔥 **Streak Master** - Maintain daily study streaks
- 🌅 **Early Bird** - Study before 9 AM
- 🎯 **Focus Master** - Use focus mode regularly
- And many more!

## ⚙️ Customization

### Website Categories
Customize which sites are considered:
- **📚 Productive** - Learning platforms, documentation, educational content
- **📱 Distracting** - Social media, entertainment, time-wasting sites
- **⚖️ Neutral** - Search engines, email, utility sites

### Avatar Personalities
Choose from different personality types:
- **Encouraging & Supportive** - Gentle motivation and positive reinforcement
- **Playful & Fun** - Energetic and exciting interactions
- **Focused & Serious** - Direct, goal-oriented guidance
- **Balanced & Adaptive** - Adjusts to your current needs

### Notification Settings
- Customize reminder frequency (5-120 minutes)
- Enable/disable notifications
- Choose strict mode for blocking distracting sites

## 🔧 Technical Details

### Architecture
- **Manifest V3** - Latest Chrome extension standard
- **Service Worker** - Background time tracking and data management
- **Content Scripts** - On-page avatar interactions and site monitoring
- **Storage API** - Local data persistence for user progress

### Files Structure
```
study-buddy-extension/
├── manifest.json          # Extension configuration
├── src/
│   ├── background.js       # Service worker (main logic)
│   ├── content.js          # Content script (page interactions)
│   ├── popup.html          # Extension popup interface
│   ├── popup.css           # Popup styling
│   ├── popup.js            # Popup functionality
│   └── options.html        # Settings page
├── icons/                  # Extension icons
├── assets/                 # Additional resources
└── README.md              # This file
```

### Data Storage
All data is stored locally using Chrome's storage API:
- User progress and stats
- Avatar customizations
- Settings and preferences
- Achievement progress
- Daily/weekly analytics

## 🎯 Target Audience

**Primary Users**: Teenagers (13-18) who want to:
- Build better study habits
- Make learning more engaging and fun
- Track their productive time
- Stay motivated with gamification
- Have a friendly digital companion

**Design Principles**:
- Large, clear text and buttons (18-19px fonts)
- Bright, energetic color schemes
- Quick interactions with immediate feedback
- Non-patronizing, peer-friendly language
- Visual progress indicators and animations

## 🛠️ Development

### Prerequisites
- Chrome browser
- Basic knowledge of HTML/CSS/JavaScript
- Python 3 (for icon generation)

### Local Development
1. Make changes to the source files
2. Reload the extension in `chrome://extensions/`
3. Test functionality in browser
4. Check console for errors

### Adding Features
- **New Achievements**: Add to `background.js` achievement system
- **Avatar Customizations**: Extend avatar options in `popup.js`
- **Website Categories**: Update default categories in `background.js`
- **UI Elements**: Modify `popup.html` and `popup.css`

## 🤝 Contributing

We welcome contributions from the community!

### Areas for Contribution
- **New Avatar Styles** - Design additional avatar appearances
- **Achievement Ideas** - Suggest new badges and rewards
- **Website Categories** - Help categorize educational vs distracting sites
- **Motivational Messages** - Add encouraging phrases for the avatar
- **UI/UX Improvements** - Enhance the teen-friendly design

### How to Contribute
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 Roadmap

### Version 1.1 (Coming Soon)
- [ ] Social sharing of achievements
- [ ] Study group features
- [ ] More avatar customization options
- [ ] Weekly challenges and competitions
- [ ] Integration with calendar apps

### Version 1.2 (Future)
- [ ] AI-powered study recommendations
- [ ] Pomodoro timer integration
- [ ] Study music playlist integration
- [ ] Parent/teacher dashboard
- [ ] Cross-device synchronization

## 🐛 Troubleshooting

### Common Issues

**Extension not loading:**
- Ensure you have PNG icons in the icons/ folder
- Check Developer mode is enabled in chrome://extensions/
- Verify manifest.json has no syntax errors

**Avatar not appearing:**
- Check if the site is in the distracting category
- Verify content script permissions in manifest
- Look for console errors in Developer Tools

**Data not saving:**
- Ensure storage permissions are granted
- Check browser storage isn't full
- Verify no conflicts with other extensions

### Getting Help
1. Check the browser console for error messages
2. Verify all files are present and correctly named
3. Ensure Chrome is updated to latest version
4. Try reloading the extension

## 📄 License

MIT License - feel free to use, modify, and distribute!

## 🙏 Acknowledgments

- Built with modern Chrome Extension APIs
- Designed with teen user research and feedback
- Inspired by gamification best practices
- Icons created with SVG and web standards

---

**Happy Learning with Study Buddy! 📚✨**

*Made with ❤️ for students who want to make studying more fun and engaging.*