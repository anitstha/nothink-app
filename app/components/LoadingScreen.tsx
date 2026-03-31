import React, { useEffect } from 'react';
import { Text, StyleSheet, SafeAreaView, View, StatusBar } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withTiming, 
  Easing,
  FadeIn,
  FadeInDown
} from 'react-native-reanimated';

function LoadingSpinner() {
  const rotation = useSharedValue(0);
  
  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 1200, easing: Easing.linear }),
      -1,
      false
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View style={[styles.spinner, animatedStyle]}>
      <Text style={styles.spinnerDot}>🎲</Text>
    </Animated.View>
  );
}

export function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F0F" />
      <Animated.View entering={FadeIn.duration(500)} style={styles.content}>
        <Animated.View entering={FadeInDown.delay(200).duration(600)}>
          <Text style={styles.title}>NoThink</Text>
        </Animated.View>
        
        <View style={styles.spinnerContainer}>
          <LoadingSpinner />
        </View>
        
        <Animated.Text entering={FadeInDown.delay(600).duration(500)} style={styles.tagline}>
          Making decisions easy
        </Animated.Text>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -1,
  },
  spinnerContainer: {
    marginVertical: 40,
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinner: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerDot: {
    fontSize: 48,
  },
  tagline: {
    fontSize: 16,
    color: '#6366F1',
    fontWeight: '500',
  },
});
