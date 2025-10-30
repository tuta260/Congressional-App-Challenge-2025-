import React, { useState, useRef } from "react"
import { View, StyleSheet, Text, Platform, Dimensions } from "react-native"
import { WebView } from "react-native-webview"
import Loading from "../components/Loading"
import { useLocalSearchParams } from "expo-router"
import { LinearGradient } from "expo-linear-gradient"

const { width, height } = Dimensions.get("window")
const isIOS = Platform.OS === "ios"

// Updated injection script with better responsive handling
const injectedHideElementsJS = `
  (function() {
    let restrictionsApplied = false;
    
    function restrictYouTubeEmbeds() {
      if (restrictionsApplied) return;
      
      try {
        const youtubeIframes = document.querySelectorAll('iframe[src*="youtube.com"], iframe[src*="youtu.be"]');
        
        youtubeIframes.forEach(function(iframe) {
          try {
            const src = iframe.src;
            if (!src) return;
            
            const url = new URL(src);
            
            url.searchParams.set('modestbranding', '1');
            url.searchParams.set('rel', '0');
            url.searchParams.set('showinfo', '0');
            url.searchParams.set('controls', '1');
            url.searchParams.set('disablekb', '1');
            url.searchParams.set('fs', '0');
            url.searchParams.set('iv_load_policy', '3');
            url.searchParams.set('cc_load_policy', '0');
            url.searchParams.set('playsinline', '1');
            
            const newSrc = url.toString();
            if (iframe.src !== newSrc) {
              iframe.src = newSrc;
            }
          } catch (e) {
            console.log('Error processing iframe:', e);
          }
        });
        
        restrictionsApplied = true;
      } catch (e) {
        console.log('Error in restrictYouTubeEmbeds:', e);
      }
    }
    
    function applyResponsiveStyles() {
      try {
        const existingStyle = document.getElementById('hide-elements-style');
        if (existingStyle) {
          existingStyle.remove();
        }
        
        const style = document.createElement('style');
        style.id = 'hide-elements-style';
        style.innerHTML = \`
          /* Hide navigation elements */
          header, #responsive_navigation, navigation, .menu-main-1, footer, nav, .navbar, .footer, .header, .site-header, .site-footer,
          [class*="header"], [class*="footer"], [class*="nav"], [id*="header"], [id*="footer"], [id*="nav"] {
            display: none !important;
            height: 0 !important;
            overflow: hidden !important;
            visibility: hidden !important;
          }
          
          /* Responsive body styles - KEY FIX */
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            overflow-x: hidden !important;
            box-sizing: border-box !important;
          }
          
          /* Fix for main content containers */
          main, .main, .content, .container, .wrapper, #main, #content {
            width: 100% !important;
            max-width: 100% !important;
            overflow-x: hidden !important;
            box-sizing: border-box !important;
            padding-left: 10px !important;
            padding-right: 10px !important;
          }
          
          /* Fix for wide elements that cause overflow */
          * {
            max-width: 100% !important;
            box-sizing: border-box !important;
          }
          
          /* Specific fixes for common overflow culprits */
          img, video, iframe, embed, object {
            max-width: 100% !important;
            height: auto !important;
            box-sizing: border-box !important;
          }
          
          /* Fix for tables */
          table {
            width: 100% !important;
            max-width: 100% !important;
            table-layout: fixed !important;
            word-wrap: break-word !important;
          }
          
          /* Fix for pre and code blocks */
          pre, code {
            white-space: pre-wrap !important;
            word-wrap: break-word !important;
            overflow-x: auto !important;
            max-width: 100% !important;
          }
          
          /* YouTube restrictions */
          .ytp-chrome-top,
          .ytp-title-link,
          .ytp-title,
          .ytp-watermark,
          .ytp-endscreen-content,
          .ytp-pause-overlay,
          .ytp-impression-link,
          a[href*="youtube.com"],
          a[href*="youtu.be"] {
            display: none !important;
            visibility: hidden !important;
            pointer-events: none !important;
          }
          
          /* Prevent navigation to external links */
          a[href*="youtube.com"],
          a[href*="youtu.be"],
          a[target="_blank"] {
            pointer-events: none !important;
            cursor: default !important;
          }
          
          /* Mobile-specific responsive fixes */
          @media screen and (max-width: 768px) {
            body {
              font-size: 14px !important;
              line-height: 1.4 !important;
            }
            
            .container, .wrapper, .content {
              padding: 5px !important;
              margin: 0 !important;
            }
            
            /* Force responsive behavior on stubborn elements */
            div, section, article {
              max-width: 100% !important;
              overflow-x: hidden !important;
            }
          }
        \`;
        
        if (document.head) {
          document.head.appendChild(style);
        } else if (document.documentElement) {
          document.documentElement.appendChild(style);
        }
      } catch (e) {
        console.log('Error applying styles:', e);
      }
    }
    
    function blockNavigation() {
      try {
        if (window.open) {
          const originalOpen = window.open;
          window.open = function(url, target, features) {
            if (url && (url.includes('youtube.com') || url.includes('youtu.be'))) {
              console.log('YouTube navigation blocked');
              return null;
            }
            return originalOpen.call(this, url, target, features);
          };
        }
        
        document.addEventListener('click', function(e) {
          try {
            const target = e.target.closest('a');
            if (target && (target.href.includes('youtube.com') || target.href.includes('youtu.be'))) {
              e.preventDefault();
              e.stopPropagation();
              console.log('YouTube link click blocked');
              return false;
            }
          } catch (err) {
            console.log('Error in click handler:', err);
          }
        }, true);
      } catch (e) {
        console.log('Error in blockNavigation:', e);
      }
    }
    
    function initialize() {
      try {
        applyResponsiveStyles();
        restrictYouTubeEmbeds();
        blockNavigation();
      } catch (e) {
        console.log('Error in initialize:', e);
      }
    }
    
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initialize);
    } else {
      initialize();
    }
    
    // Multiple attempts to ensure styles are applied
    setTimeout(initialize, 500);
    setTimeout(initialize, 1000);
    setTimeout(initialize, 2000);
    
    return true;
  })();
`

// Updated iOS post-load script with responsive fixes
const iosPostLoadScript = `
  (function() {
    try {
      const youtubeIframes = document.querySelectorAll('iframe[src*="youtube.com"], iframe[src*="youtu.be"]');
      youtubeIframes.forEach(function(iframe) {
        try {
          const src = iframe.src;
          if (src && !src.includes('modestbranding=1')) {
            const url = new URL(src);
            url.searchParams.set('modestbranding', '1');
            url.searchParams.set('rel', '0');
            url.searchParams.set('showinfo', '0');
            url.searchParams.set('fs', '0');
            iframe.src = url.toString();
          }
        } catch (e) {
          console.log('Error processing iframe in post-load:', e);
        }
      });
      
      // Enhanced responsive styles for iOS
      const style = document.createElement('style');
      style.innerHTML = \`
        html, body {
          width: 100% !important;
          max-width: 100% !important;
          overflow-x: hidden !important;
        }
        * {
          max-width: 100% !important;
          box-sizing: border-box !important;
        }
        .ytp-chrome-top,
        .ytp-title-link,
        .ytp-watermark,
        a[href*="youtube.com"],
        a[href*="youtu.be"] {
          display: none !important;
          pointer-events: none !important;
        }
      \`;
      if (document.head) {
        document.head.appendChild(style);
      }
    } catch (e) {
      console.log('Error in iOS post-load script:', e);
    }
    
    return true;
  })();
`

// Enhanced Android post-load script
const androidPostLoadScript = `
  (function() {
    function applyAggressiveRestrictions() {
      try {
        const style = document.createElement('style');
        style.innerHTML = \`
          header, #responsive_navigation, navigation, .menu-main-1, footer, nav, .navbar, .footer, .header, .site-header, .site-footer,
          [class*="header"], [class*="footer"], [class*="nav"], [id*="header"], [id*="footer"], [id*="nav"] {
            display: none !important;
            height: 0 !important;
            overflow: hidden !important;
            visibility: hidden !important;
          }
          
          /* Enhanced responsive fixes for Android */
          html, body {
            width: 100% !important;
            max-width: 100% !important;
            overflow-x: hidden !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          
          * {
            max-width: 100% !important;
            box-sizing: border-box !important;
          }
          
          main, .main, .content, .container {
            width: 100% !important;
            max-width: 100% !important;
            overflow-x: hidden !important;
            padding: 0 8px !important;
          }
          
          /* AGGRESSIVE YouTube restrictions */
          .ytp-chrome-top,
          .ytp-chrome-top *,
          .ytp-title-link,
          .ytp-title,
          .ytp-title-text,
          .ytp-watermark,
          .ytp-endscreen-content,
          .ytp-pause-overlay,
          .ytp-impression-link,
          a[href*="youtube.com"],
          a[href*="youtu.be"],
          [onclick*="youtube"],
          [onclick*="youtu.be"] {
            display: none !important;
            visibility: hidden !important;
            pointer-events: none !important;
            position: absolute !important;
            left: -9999px !important;
            opacity: 0 !important;
          }
        \`;
        document.head.appendChild(style);
        
        const youtubeIframes = document.querySelectorAll('iframe[src*="youtube.com"], iframe[src*="youtu.be"]');
        youtubeIframes.forEach(function(iframe) {
          const src = iframe.src;
          if (!src.includes('modestbranding=1')) {
            const url = new URL(src);
            url.searchParams.set('modestbranding', '1');
            url.searchParams.set('rel', '0');
            url.searchParams.set('showinfo', '0');
            url.searchParams.set('disablekb', '1');
            url.searchParams.set('fs', '0');
            url.searchParams.set('iv_load_policy', '3');
            iframe.src = url.toString();
          }
        });
      } catch (e) {
        console.log('Error in aggressive restrictions:', e);
      }
    }
    
    applyAggressiveRestrictions();
    setTimeout(applyAggressiveRestrictions, 1000);
    setTimeout(applyAggressiveRestrictions, 2000);
    setTimeout(applyAggressiveRestrictions, 4000);
  })();
  true;
`

const GenericWebView = () => {
  const { url } = useLocalSearchParams()
  const webViewRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [loadTimeout, setLoadTimeout] = useState(null)

  const handleError = (syntheticEvent) => {
    const { nativeEvent } = syntheticEvent
    setError(nativeEvent.description)
    setLoading(false)
    if (loadTimeout) {
      clearTimeout(loadTimeout)
    }
  }

  const reloadWebView = () => {
    setError(null)
    setLoading(true)
    if (loadTimeout) {
      clearTimeout(loadTimeout)
    }
    webViewRef.current?.reload()
  }

  const handleLoadStart = () => {
    setLoading(true)
    setError(null)

    const timeout = setTimeout(() => {
      if (loading) {
        console.log("Load timeout reached, stopping loading")
        setLoading(false)
        webViewRef.current?.stopLoading()
      }
    }, 15000)

    setLoadTimeout(timeout)
  }

  const handleLoadEnd = () => {
    setLoading(false)
    if (loadTimeout) {
      clearTimeout(loadTimeout)
      setLoadTimeout(null)
    }

    // Apply responsive fixes after load
    setTimeout(() => {
      if (Platform.OS === "ios") {
        webViewRef.current?.injectJavaScript(iosPostLoadScript)
      } else {
        webViewRef.current?.injectJavaScript(androidPostLoadScript)
      }
    }, 500)

    // Additional responsive fix injection
    setTimeout(() => {
      const responsiveFix = `
        (function() {
          const viewport = document.querySelector('meta[name="viewport"]');
          if (!viewport) {
            const meta = document.createElement('meta');
            meta.name = 'viewport';
            meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
            document.head.appendChild(meta);
          }
        })();
        true;
      `
      webViewRef.current?.injectJavaScript(responsiveFix)
    }, 1000)
  }

  const handleMessage = (event) => {
    console.log("WebView message:", event.nativeEvent.data)
  }

  const handleNavigationStateChange = (navState) => {
    const { url: currentUrl, loading: navLoading } = navState

    if (!navLoading && loadTimeout) {
      clearTimeout(loadTimeout)
      setLoadTimeout(null)
      setLoading(false)
    }

    if (
      currentUrl &&
      (currentUrl.includes("youtube.com") || currentUrl.includes("youtu.be")) &&
      !currentUrl.includes("/embed/") &&
      Platform.OS === "android"
    ) {
      webViewRef.current?.stopLoading()
      return false
    }

    return true
  }

  const handleShouldStartLoadWithRequest = (request) => {
    const { url: requestUrl } = request

    if (!requestUrl || requestUrl === url || requestUrl.includes("/embed/")) {
      return true
    }

    if (requestUrl.includes("youtube.com") || requestUrl.includes("youtu.be")) {
      console.log("Blocked YouTube navigation:", requestUrl)
      return Platform.OS === "android"
    }

    return true
  }

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={url && typeof url === "string" ? { uri: url } : undefined}
        style={styles.webView}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        onHttpError={handleError}
        onMessage={handleMessage}
        onNavigationStateChange={handleNavigationStateChange}
        onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={false}
        androidHardwareAccelerationDisabled={false}
        renderToHardwareTextureAndroid={true}
        mixedContentMode="compatibility"
        useWebKit={true}
        injectedJavaScript={injectedHideElementsJS}
        injectedJavaScriptBeforeContentLoaded={Platform.OS === "ios" ? undefined : injectedHideElementsJS}
        onContentProcessDidTerminate={() => webViewRef.current?.reload()}
        allowsInlineMediaPlaybook={true}
        mediaPlaybackRequiresUserAction={false}
        // Enhanced iOS optimizations for responsive behavior
        {...(Platform.OS === "ios" && {
          scrollEnabled: true,
          bounces: false,
          automaticallyAdjustContentInsets: false,
          contentInsetAdjustmentBehavior: "never",
          decelerationRate: "normal",
          // Add viewport meta tag handling
          scalesPageToFit: false,
        })}
        // Enhanced Android optimizations
        {...(Platform.OS === "android" && {
          scalesPageToFit: false,
          textZoom: 100,
        })}
      />

      {/* Updated Loading Overlay with better responsive design */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <LinearGradient
            colors={["rgba(248, 250, 255, 0.98)", "rgba(240, 244, 255, 0.98)"]}
            style={styles.loadingGradient}
          >
            <View style={styles.loadingDecorations}>
              <View style={[styles.decorativeCircle, styles.circle1]} />
              <View style={[styles.decorativeCircle, styles.circle2]} />
              <View style={[styles.decorativeCircle, styles.circle3]} />
            </View>

            <View style={styles.loadingContent}>
              <Loading message="Loading your learning adventure... 🚀" size={Math.min(width * 0.3, 120)} />

              <View style={styles.progressContainer}>
                <Text style={styles.progressText}>Getting everything ready for you!</Text>
                <View style={styles.progressBar}>
                  <LinearGradient
                    colors={["#6366F1", "#8B5CF6"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.progressFill}
                  />
                </View>
              </View>
            </View>

            <View style={styles.tipContainer}>
              <Text style={styles.tipEmoji}>💡</Text>
              <Text style={styles.tipText}>
                While you wait, remember: every penny saved is a step towards your dreams!
              </Text>
            </View>
          </LinearGradient>
        </View>
      )}

      {/* Error Overlay */}
      {error && (
        <View style={styles.errorOverlay}>
          <LinearGradient
            colors={["rgba(255, 255, 255, 0.98)", "rgba(254, 242, 242, 0.98)"]}
            style={styles.errorGradient}
          >
            <View style={styles.errorContent}>
              <Text style={styles.errorEmoji}>😔</Text>
              <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
              <Text style={styles.errorText}>{error}</Text>
              <View style={styles.retryButton}>
                <LinearGradient colors={["#EF4444", "#DC2626"]} style={styles.retryGradient}>
                  <Text style={styles.retryText} onPress={reloadWebView}>
                    Try Again 🔄
                  </Text>
                </LinearGradient>
              </View>
            </View>
          </LinearGradient>
        </View>
      )}
    </View>
  )
}

// Updated styles with better responsive handling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  webView: {
    flex: 1,
    backgroundColor: "#fff",
    // Ensure WebView doesn't cause overflow
    width: '100%',
    maxWidth: '100%',
  },

  // Loading Overlay Styles - Updated for better responsiveness
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  loadingGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Math.max(20, width * 0.05), // Responsive padding
  },
  loadingDecorations: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decorativeCircle: {
    position: "absolute",
    borderRadius: 1000,
    opacity: 0.1,
  },
  circle1: {
    width: Math.min(width * 0.8, 300),
    height: Math.min(width * 0.8, 300),
    backgroundColor: "#6366F1",
    top: -Math.min(width * 0.4, 150),
    right: -Math.min(width * 0.4, 150),
  },
  circle2: {
    width: Math.min(width * 0.6, 200),
    height: Math.min(width * 0.6, 200),
    backgroundColor: "#F59E0B",
    bottom: -Math.min(width * 0.3, 100),
    left: -Math.min(width * 0.3, 100),
  },
  circle3: {
    width: Math.min(width * 0.4, 150),
    height: Math.min(width * 0.4, 150),
    backgroundColor: "#8B5CF6",
    top: height * 0.2,
    left: Math.min(width * 0.7, width - 75),
  },
  loadingContent: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
    maxWidth: '90%', // Prevent overflow
  },
  progressContainer: {
    marginTop: 32,
    alignItems: "center",
    width: "100%",
    maxWidth: Math.min(280, width * 0.8), // Responsive max width
  },
  progressText: {
    fontSize: Math.max(12, Math.min(14, width * 0.035)), // Responsive font size
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 12,
    textAlign: "center",
  },
  progressBar: {
    width: "100%",
    height: 6,
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    width: "70%",
    borderRadius: 3,
  },
  tipContainer: {
    position: "absolute",
    bottom: isIOS ? 60 : 40,
    left: Math.max(20, width * 0.05), // Responsive margins
    right: Math.max(20, width * 0.05),
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 16,
    padding: Math.max(12, width * 0.04), // Responsive padding
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tipEmoji: {
    fontSize: Math.max(16, Math.min(20, width * 0.05)), // Responsive emoji size
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    fontSize: Math.max(11, Math.min(13, width * 0.032)), // Responsive font size
    color: "#4B5563",
    lineHeight: Math.max(16, Math.min(18, width * 0.045)), // Responsive line height
    fontWeight: "500",
  },

  // Error Overlay Styles - Updated for responsiveness
  errorOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  errorGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Math.max(20, width * 0.05),
  },
  errorContent: {
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 20,
    padding: Math.max(24, width * 0.08), // Responsive padding
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    maxWidth: Math.min(320, width * 0.9), // Responsive max width
    width: "100%",
  },
  errorEmoji: {
    fontSize: Math.max(36, Math.min(48, width * 0.12)), // Responsive emoji size
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: Math.max(16, Math.min(20, width * 0.05)), // Responsive font size
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 8,
    textAlign: "center",
  },
  errorText: {
    color: "#6B7280",
    fontSize: Math.max(12, Math.min(14, width * 0.035)), // Responsive font size
    textAlign: "center",
    marginBottom: 24,
    lineHeight: Math.max(16, Math.min(20, width * 0.05)), // Responsive line height
  },
  retryButton: {
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  retryGradient: {
    paddingHorizontal: Math.max(20, width * 0.06), // Responsive padding
    paddingVertical: 12,
  },
  retryText: {
    color: "white",
    fontSize: Math.max(14, Math.min(16, width * 0.04)), // Responsive font size
    fontWeight: "600",
    textAlign: "center",
  },
})

export default GenericWebView