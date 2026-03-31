import React, { useEffect } from 'react';
import { Text, Modal, TouchableOpacity, StyleSheet, Pressable, View } from 'react-native';
import Animated, { 
  FadeIn, 
  FadeOut, 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withTiming,
  withSequence,
  Easing,
  withDelay
} from 'react-native-reanimated';

interface ResultModalProps {
  visible: boolean;
  result: string | null;
  onClose: () => void;
}

function GlowBar({ style }: { style?: any }) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 1000 }),
        withTiming(0.3, { duration: 1000 })
      ),
      -1,
      true
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return <Animated.View style={[styles.glowBar, style, animatedStyle]} />;
}

export function ResultModal({ visible, result, onClose }: ResultModalProps) {
  const scale = useSharedValue(0.8);
  const resultOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      scale.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.back(1.5)) });
      resultOpacity.value = withDelay(200, withTiming(1, { duration: 400 }));
    } else {
      scale.value = 0.8;
      resultOpacity.value = 0;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const resultStyle = useAnimatedStyle(() => ({
    opacity: resultOpacity.value,
  }));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View 
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(150)}
          style={[styles.modalContent, containerStyle]}
        >
          <View style={styles.glowContainer}>
            <GlowBar style={styles.glowBarTop} />
            <GlowBar style={styles.glowBarBottom} />
          </View>

          <Text style={styles.label}>Your choice is</Text>
          
          <Animated.View style={[styles.resultContainer, resultStyle]}>
            <View style={styles.resultHighlight} />
            <Text style={styles.resultText}>{result}</Text>
          </Animated.View>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.8}
          >
            <Text style={styles.closeButtonText}>Got it</Text>
          </TouchableOpacity>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#121212',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '85%',
    maxWidth: 340,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    overflow: 'hidden',
  },
  glowContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 80,
    overflow: 'hidden',
  },
  glowBar: {
    position: 'absolute',
    height: 2,
    left: '10%',
    right: '10%',
    backgroundColor: '#6366F1',
    borderRadius: 1,
  },
  glowBarTop: {
    top: 20,
  },
  glowBarBottom: {
    bottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  resultContainer: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 24,
    marginBottom: 28,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2D2D4A',
    position: 'relative',
    overflow: 'hidden',
  },
  resultHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#6366F1',
  },
  resultText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: '#6366F1',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 48,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
