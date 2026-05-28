import React from 'react';
import {
  View, Text, FlatList, StyleSheet, TouchableOpacity, Alert,
} from 'react-native';
import * as Sharing from 'expo-sharing';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../../src/theme';
import { useConversionStore, ActiveJob } from '../../src/store/conversionStore';

function formatSize(bytes: number): string {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function timeAgo(ms: number): string {
  const diff = Date.now() - ms;
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

const STATUS_ICON: Record<string, keyof typeof Ionicons.glyphMap> = {
  done:  'checkmark-circle',
  error: 'close-circle',
  converting: 'hourglass',
};
const STATUS_COLOR: Record<string, string> = {
  done:  Theme.colors.success,
  error: Theme.colors.error,
  converting: Theme.colors.warning,
};

function HistoryItem({ item }: { item: ActiveJob }) {
  const status = item.error ? 'error' : item.result ? 'done' : 'converting';

  const handleShare = async () => {
    if (!item.result?.outputPath) return;
    const available = await Sharing.isAvailableAsync();
    if (!available) { Alert.alert('Sharing not available'); return; }
    await Sharing.shareAsync(item.result.outputPath);
  };

  return (
    <View style={styles.item}>
      <View style={styles.itemLeft}>
        <View style={[styles.statusDot, { backgroundColor: STATUS_COLOR[status] + '20' }]}>
          <Ionicons name={STATUS_ICON[status]} size={18} color={STATUS_COLOR[status]} />
        </View>
      </View>

      <View style={styles.itemCenter}>
        <Text style={styles.itemName} numberOfLines={1}>{item.inputName}</Text>
        <View style={styles.itemBadges}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.inputFormat.toUpperCase()}</Text>
          </View>
          <Ionicons name="arrow-forward" size={10} color={Theme.colors.textMuted} />
          <View style={[styles.badge, { backgroundColor: 'rgba(224, 62, 62, 0.08)', borderColor: 'rgba(224, 62, 62, 0.15)' }]}>
            <Text style={[styles.badgeText, { color: Theme.colors.accent }]}>
              {item.outputFormat.toUpperCase()}
            </Text>
          </View>
          {item.result && (
            <Text style={styles.sizeText}>{formatSize(item.result.outputSize)}</Text>
          )}
        </View>
      </View>

      <View style={styles.itemRight}>
        {item.result && (
          <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
            <Ionicons name="share-outline" size={18} color={Theme.colors.accent} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

export default function HistoryScreen() {
  const { history, clearHistory } = useConversionStore();

  const handleClear = () => {
    Alert.alert('Clear History', 'Remove all conversion history?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearHistory },
    ]);
  };

  if (history.length === 0) {
    return (
      <View style={[styles.container, styles.empty]}>
        <Ionicons name="time-outline" size={64} color={Theme.colors.textMuted} />
        <Text style={styles.emptyTitle}>No Conversions Yet</Text>
        <Text style={styles.emptySubtitle}>Your conversion history will appear here</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        keyExtractor={i => i.id}
        renderItem={({ item }) => <HistoryItem item={item} />}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderText}>{history.length} conversion{history.length !== 1 ? 's' : ''}</Text>
            <TouchableOpacity onPress={handleClear}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          </View>
        }
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background },
  list: { padding: 16, paddingBottom: 40 },
  empty: { alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: Theme.colors.textPrimary },
  emptySubtitle: { fontSize: 14, color: Theme.colors.textMuted, textAlign: 'center' },

  listHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 14,
  },
  listHeaderText: { fontSize: 14, color: Theme.colors.textMuted, fontWeight: '600' },
  clearText: { fontSize: 14, color: Theme.colors.error, fontWeight: '600' },

  item: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Theme.colors.surface,
    borderRadius: 16, padding: 14,
    borderWidth: 1, borderColor: Theme.colors.border,
  },
  itemLeft: {},
  statusDot: {
    width: 38, height: 38, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  itemCenter: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: '600', color: Theme.colors.textPrimary, marginBottom: 6 },
  itemBadges: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  badge: {
    borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1, borderColor: Theme.colors.border,
  },
  badgeText: { fontSize: 10, fontWeight: '700', color: Theme.colors.textMuted },
  sizeText: { fontSize: 11, color: Theme.colors.textMuted },
  itemRight: {},
  shareBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(224, 62, 62, 0.08)',
    alignItems: 'center', justifyContent: 'center',
  },
  separator: { height: 8 },
});
