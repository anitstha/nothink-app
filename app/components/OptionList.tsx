import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import Animated, { FadeInDown, FadeInRight, Layout } from 'react-native-reanimated';

interface OptionListProps {
  options: string[];
  onDelete: (index: number) => void;
}

export function OptionList({ options, onDelete }: OptionListProps) {
  const handleDelete = (index: number) => {
    Alert.alert(
      'Delete Option',
      `Remove "${options[index]}" from the list?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(index) },
      ]
    );
  };

  const renderItem = ({ item, index }: { item: string; index: number }) => (
    <Animated.View
      entering={FadeInRight.delay(index * 80).duration(400)}
      layout={Layout.springify()}
      style={styles.optionItem}
    >
      <View style={styles.optionNumber}>
        <Text style={styles.optionNumberText}>{index + 1}</Text>
      </View>
      <Text style={styles.optionText} numberOfLines={2}>{item}</Text>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(index)}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );

  if (options.length === 0) {
    return (
      <Animated.View entering={FadeInDown.duration(500)} style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>🎯</Text>
        <Text style={styles.emptyText}>No options yet</Text>
        <Text style={styles.emptySubtext}>Add some options to start deciding!</Text>
      </Animated.View>
    );
  }

  return (
    <FlatList
      data={options}
      renderItem={renderItem}
      keyExtractor={(item, index) => index.toString()}
      style={styles.list}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 10,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  optionNumber: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: '#2D2D2D',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  optionNumberText: {
    color: '#6366F1',
    fontSize: 14,
    fontWeight: '700',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: '#E5E5E5',
    fontWeight: '500',
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  deleteText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 22,
    color: '#E5E5E5',
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 15,
    color: '#6B6B6B',
  },
});
