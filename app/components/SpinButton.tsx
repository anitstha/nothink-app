import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withTiming, 
  Easing,
  cancelAnimation
} from 'react-native-reanimated';

interface SpinButtonProps {
  onSpin: () => void;
  disabled: boolean;
  isSpinning: boolean;
}

function SpinnerRings() {
  const rotation1 = useSharedValue(0);
  const rotation2 = useSharedValue(0);
  const rotation3 = useSharedValue(0);

  React.useEffect(() => {
    rotation1.value = withRepeat(withTiming(360, { duration: 1000, easing: Easing.linear }), -1, false);
    rotation2.value = withRepeat(withTiming(-360, { duration: 750, easing: Easing.linear }), -1, false);
    rotation3.value = withRepeat(withTiming(360, { duration: 500, easing: Easing.linear }), -1, false);
    
    return () => {
      cancelAnimation(rotation1);
      cancelAnimation(rotation2);
      cancelAnimation(rotation3);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const style1 = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation1.value}deg` }] }));
  const style2 = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation2.value}deg` }] }));
  const style3 = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation3.value}deg` }] }));

  return (
    <View style={styles.spinnerContainer}>
      <Animated.View style={[styles.ring, styles.ring1, style1]} />
      <Animated.View style={[styles.ring, styles.ring2, style2]} />
      <Animated.View style={[styles.ring, styles.ring3, style3]} />
    </View>
  );
}

export function SpinButton({ onSpin, disabled, isSpinning }: SpinButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!disabled && !isSpinning) {
      scale.value = withTiming(0.92, { duration: 100 });
    }
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 150 });
  };

  return (
    <TouchableOpacity
      onPress={onSpin}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || isSpinning}
      activeOpacity={1}
    >
      <Animated.View style={[
        styles.button, 
        disabled && styles.buttonDisabled, 
        isSpinning && styles.buttonSpinning,
        animatedStyle
      ]}>
        <View style={styles.buttonInner}>
          <View style={styles.iconContainer}>
            {isSpinning ? (
              <SpinnerRings />
            ) : (
              <View style={styles.diceIcon}>
                <Text style={styles.diceText}>🎲</Text>
              </View>
            )}
          </View>
          <Text style={styles.buttonText}>
            {isSpinning ? '' : 'SPIN'}
          </Text>
        </View>
        <View style={styles.buttonShine} />
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 24,
    borderRadius: 28,
    overflow: 'hidden',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonSpinning: {
    backgroundColor: '#4F46E5',
  },
  buttonInner: {
    backgroundColor: '#6366F1',
    paddingVertical: 20,
    paddingHorizontal: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  iconContainer: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  diceIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  diceText: {
    fontSize: 28,
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 3,
  },
  spinnerContainer: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderRadius: 100,
    borderColor: 'transparent',
    borderTopColor: '#fff',
  },
  ring1: {
    width: 34,
    height: 34,
    borderWidth: 2.5,
  },
  ring2: {
    width: 24,
    height: 24,
    borderWidth: 2,
  },
  ring3: {
    width: 14,
    height: 14,
    borderWidth: 1.5,
  },
});
