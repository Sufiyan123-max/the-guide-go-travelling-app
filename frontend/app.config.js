module.exports = {
  expo: {
    name: "Tourism App",
    slug: "FirstApp",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    plugins: [
      "expo-video",
      "expo-audio"
    ],
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.ecommerce717ae.app",
      googleServicesFile: "./GoogleService-Info.plist"
    },
    android: {
      config: {
        googleMaps: {
          apiKey: "AIzaSyDdIriSwDafxF_IudsJtC5_cGgk67xhfYo"
        }
      },
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      },
      googleServicesFile: "./google-services.json",
      package: "com.ecommerce717ae.app"
    },
    web: {
      favicon: "./assets/favicon.png"
    },
    scheme: "ecommerce717ae",
    extra: {
      firebaseApiKey: "your_firebase_api_key_here",
      firebaseAuthDomain: "your_firebase_auth_domain_here",
      firebaseProjectId: "your_firebase_project_id_here",
      firebaseStorageBucket: "your_firebase_storage_bucket_here",
      firebaseMessagingSenderId: "your_firebase_messaging_sender_id_here",
      firebaseAppId: "your_firebase_app_id_here",
      googleMapsApiKey: "AIzaSyDdIriSwDafxF_IudsJtC5_cGgk67xhfYo",
      apiBaseUrl: "http://192.168.1.5:3000",
      backendUrl: "http://192.168.1.5:3000",
    },
  },
}; 