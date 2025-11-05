# 🌟 Astro Journal App

A beautiful and intuitive mobile journal application that combines daily horoscopes with personal journaling. Built with React Native, this app allows users to explore their zodiac sign's daily horoscope and maintain a personal journal with offline support.

## 📱 Features

### Core Features
- **Daily Horoscopes**: View personalized horoscopes for all 12 zodiac signs
- **Journal Entries**: Write and save daily journal entries
- **Zodiac Selection**: Easy toggle between different zodiac signs
- **Offline Support**: All journal entries are stored locally using AsyncStorage
- **Previous Entries**: View and browse through your journal history
- **Auto-save**: Journal entries are automatically associated with the current date

### User Experience
- Clean, modern UI with smooth animations
- Pull-to-refresh on home screen
- Responsive design for all screen sizes
- Error handling with user-friendly messages
- Loading states for better UX

## 🏗️ Architecture

### Folder Structure
```
AstroJournal/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ZodiacSelector.tsx
│   │   ├── HoroscopeCard.tsx
│   │   └── JournalEntryCard.tsx
│   ├── screens/             # Screen components
│   │   ├── HomeScreen.tsx
│   │   └── JournalScreen.tsx
│   ├── services/            # Business logic & API calls
│   │   ├── horoscopeService.ts
│   │   └── journalService.ts
│   ├── store/               # State management
│   │   └── AppContext.tsx
│   ├── utils/               # Utilities & constants
│   │   ├── types.ts
│   │   ├── constants.ts
│   │   └── dateUtils.ts
│   └── hooks/               # Custom hooks (future use)
├── App.tsx                  # Root component
└── package.json
```

### Technology Stack
- **React Native 0.74.5**: Core framework
- **React Navigation 6**: Navigation between screens
- **AsyncStorage**: Local data persistence
- **Context API**: State management
- **TypeScript**: Type safety

## 🚀 Getting Started

### Prerequisites
- Node.js (>=18)
- React Native development environment set up
- iOS Simulator (for Mac) or Android Emulator
- Xcode (for iOS) or Android Studio (for Android)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AstroJournal/AstroJournal
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS dependencies** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Start Metro Bundler**
```bash
npm start
   # or
yarn start
```

5. **Run the app**

   For iOS:
   ```bash
   npm run ios
   # or
   yarn ios
   ```

   For Android:
```bash
npm run android
   # or
yarn android
```

## 📖 Usage Guide

### Home Screen
1. **View Today's Horoscope**: The app displays today's horoscope for your selected zodiac sign
2. **Change Zodiac Sign**: Tap on the zodiac sign selector to choose from all 12 signs
3. **Refresh Horoscope**: Pull down on the screen to refresh the horoscope
4. **Write Journal**: Tap the "Write Journal" button to navigate to the journal screen

### Journal Screen
1. **Write Entry**: Type your thoughts in the text input area
2. **Save Entry**: Tap "Save Entry" to persist your journal entry
3. **View History**: Scroll down to see your previous journal entries (last 10 entries)
4. **Auto-save**: Each day's entry is automatically saved and can be edited later

## 🌐 API Integration

The app uses the [Aztro API](https://aztro.sameerkumar.website) to fetch horoscope data:
- **Endpoint**: `https://aztro.sameerkumar.website`
- **Method**: POST
- **Parameters**: `sign` (zodiac sign) and `day` (today/tomorrow/yesterday)

The API returns:
- Daily horoscope description
- Mood, lucky number, lucky time, color
- Compatibility information
- Date range

## 💾 Data Persistence

All journal entries are stored locally using `@react-native-async-storage/async-storage`:
- **Storage Key**: `@AstroJournal:journalEntries`
- **Format**: JSON array of journal entries
- **Data Structure**: Each entry contains:
  - `id`: Unique identifier
  - `date`: Date string (YYYY-MM-DD)
  - `content`: Journal text content
  - `zodiacSign`: Associated zodiac sign
  - `createdAt`: Timestamp

## 🎨 Design System

### Color Palette
- **Primary**: #6B46C1 (Purple)
- **Secondary**: #F59E0B (Amber)
- **Background**: #F9FAFB (Light Gray)
- **Card**: #FFFFFF (White)
- **Text**: #1F2937 (Dark Gray)
- **Text Secondary**: #6B7280 (Medium Gray)

### Typography
- **Title**: 32px, Bold
- **Heading**: 24px, Bold
- **Body**: 16px, Regular
- **Caption**: 14px, Regular

## 🔮 Future Enhancements

### Short-term (Next Sprint)
1. **Push Notifications**: Remind users to journal daily using Expo notifications
2. **Dark Mode**: Implement theme switching for better user experience
3. **Search Functionality**: Search through journal entries by keywords or dates
4. **Export Feature**: Export journal entries as PDF or text files
5. **Mood Tracking**: Add mood tags/emojis to journal entries

### Medium-term (Next Quarter)
1. **User Authentication**: Cloud sync across devices
2. **Multiple Journals**: Support for different types of journals (gratitude, dreams, etc.)
3. **Rich Text Editor**: Formatting options (bold, italic, lists)
4. **Image Support**: Attach photos to journal entries
5. **Analytics Dashboard**: Visualize journaling patterns and streaks
6. **Social Sharing**: Share horoscopes and journal insights (anonymized)

### Long-term (Roadmap)
1. **AI Insights**: Personalized insights based on journal entries and horoscopes
2. **Community Features**: Share experiences with other users (optional)
3. **Premium Features**: Advanced astrology features, compatibility matching
4. **Voice Journaling**: Dictate journal entries using speech-to-text
5. **Widget Support**: iOS and Android home screen widgets
6. **Apple Watch/Android Wear**: Quick journal entry creation from wearables
7. **Multiple Languages**: Internationalization support
8. **Backup & Restore**: Cloud backup integration (iCloud, Google Drive)

## 📊 UX Flow & Product Insights

### User Journey
1. **First Launch**: User selects their zodiac sign → Horoscope loads → User explores app
2. **Daily Usage**: User opens app → Views horoscope → Writes journal entry → Saves
3. **Engagement**: User checks previous entries → Reflects on past thoughts → Continues journaling

### Growth Strategy

#### User Acquisition
- **App Store Optimization**: Optimize for keywords like "horoscope", "journal", "zodiac", "astrology"
- **Social Media**: Share daily horoscopes on Instagram/TikTok to drive downloads
- **Influencer Partnerships**: Collaborate with astrology influencers
- **Referral Program**: Incentivize users to share the app

#### Retention
- **Streak Tracking**: Gamify journaling with daily streaks
- **Reminders**: Push notifications to encourage daily journaling
- **Personalized Content**: Show relevant horoscopes based on user's journal sentiment
- **Achievements**: Unlock badges for consistent journaling

#### Monetization
- **Freemium Model**: Basic features free, premium features paid
- **Premium Features**: 
  - Advanced horoscope insights
  - Unlimited journal entries
  - Cloud sync
  - Ad-free experience
  - Priority support
- **In-app Purchases**: One-time purchases for specific features

### Product Metrics to Track
- **Daily Active Users (DAU)**
- **Journal Entry Frequency**: Average entries per user per week
- **Session Duration**: Time spent in app
- **Feature Adoption**: Percentage of users using each feature
- **Retention Rate**: D1, D7, D30 retention
- **Churn Rate**: Users who stop using the app

### Competitive Advantages
1. **Combined Functionality**: Unique combination of horoscopes + journaling
2. **Offline-first**: Works without internet connection
3. **Privacy-focused**: All data stored locally by default
4. **Beautiful UI**: Modern, intuitive design
5. **Fast Performance**: Optimized for smooth user experience

## 🐛 Troubleshooting

### Common Issues

**Metro bundler not starting**
- Clear cache: `npm start -- --reset-cache`
- Delete `node_modules` and reinstall

**iOS build fails**
- Run `cd ios && pod install && cd ..`
- Clean build folder in Xcode

**Android build fails**
- Clean gradle: `cd android && ./gradlew clean && cd ..`
- Check Android SDK version compatibility

**Horoscope not loading**
- Check internet connection
- Verify API endpoint is accessible
- Check console for error messages

## 🤝 Contributing

This is a project submission. For contributions:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is a submission for educational purposes.

## 🙏 Acknowledgments

- [Aztro API](https://aztro.sameerkumar.website) for horoscope data
- React Native community for excellent tools and documentation

## 📧 Contact

For questions or feedback, please open an issue in the repository.

---

**Built with ❤️ using React Native**
