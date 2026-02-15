import { Platform, StyleSheet, View, ActivityIndicator, Text } from "react-native";
import { WebView } from "react-native-webview";
import { getApiUrl } from "@/lib/query-client";
import { useState } from "react";

export default function TabOneScreen() {
  const [loading, setLoading] = useState(true);

  if (Platform.OS === "web") {
    const gameUrl = getApiUrl();
    return (
      <View style={styles.container}>
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#7c5ce7" />
            <Text style={styles.loadingText}>게임 로딩 중...</Text>
          </View>
        )}
        <iframe
          src={gameUrl}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: "none",
            backgroundColor: "#0d0d1a",
          }}
          onLoad={() => setLoading(false)}
          allow="fullscreen"
        />
      </View>
    );
  }

  const gameUrl = getApiUrl();
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: gameUrl }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsInlineMediaPlayback={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d1a",
  },
  webview: {
    flex: 1,
    backgroundColor: "#0d0d1a",
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0d0d1a",
    zIndex: 10,
  },
  loadingText: {
    color: "#ffffff",
    marginTop: 16,
    fontSize: 16,
  },
});
