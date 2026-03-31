import React, { useState, useEffect } from 'react';
import { Text, StyleSheet, SafeAreaView, Alert, KeyboardAvoidingView, Platform, StatusBar, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { OptionInput } from './components/OptionInput';
import { OptionList } from './components/OptionList';
import { SpinButton } from './components/SpinButton';
import { ResultModal } from './components/ResultModal';
import { LoadingScreen } from './components/LoadingScreen';
import { pickRandom } from './utils/randomPicker';

const STORAGE_KEY = '@nothink_options';

export default function Index() {
  const [options, setOptions] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadOptions();
  }, []);

  useEffect(() => {
    saveOptions();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);

  const loadOptions = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setOptions(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load options:', error);
    }
  };

  const saveOptions = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(options));
    } catch (error) {
      console.error('Failed to save options:', error);
    }
  };

  const addOption = (text: string) => {
    setOptions([...options, text]);
  };

  const deleteOption = (index: number) => {
    const newOptions = [...options];
    newOptions.splice(index, 1);
    setOptions(newOptions);
  };

  const handleSpin = () => {
    if (options.length === 0) {
      Alert.alert('No Options', 'Please add at least one option before spinning.');
      return;
    }

    setIsSpinning(true);

    setTimeout(() => {
      const selected = pickRandom(options);
      setResult(selected);
      setModalVisible(true);
      setIsSpinning(false);
    }, 1500);
  };

  const closeModal = () => {
    setModalVisible(false);
    setResult(null);
  };

  if (isLoading) {
    return <LoadingScreen onFinish={() => setIsLoading(false)} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F0F" />
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.header}>
          <Text style={styles.title}>NoThink</Text>
          <Text style={styles.subtitle}>Let the universe decide</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(600)}>
          <OptionInput onAdd={addOption} />
        </Animated.View>

        <View style={styles.listContainer}>
          <Animated.View entering={FadeInUp.delay(300).duration(600)} style={styles.listHeader}>
            <Text style={styles.listTitle}>Your Options</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{options.length}</Text>
            </View>
          </Animated.View>
          <OptionList options={options} onDelete={deleteOption} />
        </View>

        <SpinButton onSpin={handleSpin} disabled={options.length === 0} isSpinning={isSpinning} />
      </KeyboardAvoidingView>

      <ResultModal visible={modalVisible} result={result} onClose={closeModal} />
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
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 15,
    color: '#6366F1',
    fontWeight: '500',
    marginTop: 4,
  },
  listContainer: {
    flex: 1,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#A5A5A5',
  },
  badge: {
    backgroundColor: '#6366F1',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginLeft: 10,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});
