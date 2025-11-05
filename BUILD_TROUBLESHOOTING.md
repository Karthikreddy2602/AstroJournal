# Build Troubleshooting Guide

## iOS Build Error Code 65

If you're encountering build error code 65, follow these steps:

### Step 1: Clean Build Folders
```bash
cd ios
rm -rf build
rm -rf ~/Library/Developer/Xcode/DerivedData/AstroJournal-*
cd ..
```

### Step 2: Reinstall Pods
```bash
cd ios
export LANG=en_US.UTF-8
pod install
cd ..
```

### Step 3: Clear Metro Cache
```bash
npm start -- --reset-cache
```

### Step 4: Try Building Again
```bash
npm run ios
```

### Step 5: Get Detailed Build Errors

If the error persists, get more detailed error messages:

**Option A: Build with Xcode**
1. Open `ios/AstroJournal.xcworkspace` in Xcode
2. Select your target device/simulator
3. Build the project (Cmd+B)
4. Check the build log for specific errors

**Option B: Build with Verbose Output**
```bash
cd ios
xcodebuild -workspace AstroJournal.xcworkspace \
  -scheme AstroJournal \
  -configuration Debug \
  -destination 'platform=iOS Simulator,name=iPhone 15 Pro' \
  clean build 2>&1 | tee build.log
```
Then check `build.log` for detailed errors.

### Common Issues & Solutions

#### Issue: "Module not found" errors
**Solution**: Make sure all dependencies are installed:
```bash
npm install
cd ios && pod install && cd ..
```

#### Issue: TypeScript errors
**Solution**: Check for TypeScript errors:
```bash
npx tsc --noEmit
```

#### Issue: CocoaPods encoding errors
**Solution**: Set UTF-8 encoding:
```bash
export LANG=en_US.UTF-8
cd ios && pod install && cd ..
```

#### Issue: Metro bundler issues
**Solution**: Reset Metro cache:
```bash
npm start -- --reset-cache
```

#### Issue: Xcode version compatibility
**Solution**: Ensure you're using a compatible Xcode version:
- React Native 0.74 requires Xcode 14.3 or later
- Check: `xcodebuild -version`

### Alternative: Build for Simulator

If building for a physical device fails, try building for simulator:
```bash
# Using a specific device ID (recommended)
npm run ios

# Or let React Native pick automatically
npm run ios:simulator

# Or specify simulator name
npx react-native run-ios --simulator="iPhone 15 Pro"
```

### Check Dependencies

Verify all required packages are installed:
```bash
npm list @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage
```

### Still Having Issues?

1. Check React Native version compatibility
2. Update Xcode to the latest version
3. Check Node.js version (requires >=18)
4. Try creating a fresh React Native project and compare configurations

