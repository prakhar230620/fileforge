import React, { useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Dimensions, Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../../src/theme';
import { FormatCategory } from '../../src/engine/FormatRegistry';

const { width } = Dimensions.get('window');

interface CategoryItem {
  id: FormatCategory;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  bgColor: string;
  count: string;
  description: string;
}

const CATEGORIES: CategoryItem[] = [
  { id: FormatCategory.IMAGE,        label: 'Images',        icon: 'image',           color: '#3B82F6', bgColor: 'rgba(59, 130, 246, 0.08)', count: '17 formats', description: 'JPG, PNG, WEBP, HEIC…' },
  { id: FormatCategory.DOCUMENT,     label: 'Documents',     icon: 'document-text',   color: '#E03E3E', bgColor: 'rgba(224, 62, 62, 0.08)',  count: '17 formats', description: 'PDF, DOCX, PPTX, XLSX…' },
  { id: FormatCategory.AUDIO,        label: 'Audio',         icon: 'musical-notes',   color: '#F97316', bgColor: 'rgba(249, 115, 22, 0.08)',  count: '12 formats', description: 'MP3, FLAC, WAV, AAC…' },
  { id: FormatCategory.VIDEO,        label: 'Video',         icon: 'videocam',        color: '#10B981', bgColor: 'rgba(16, 185, 129, 0.08)', count: '17 formats', description: 'MP4, MKV, MOV, WEBM…' },
  { id: FormatCategory.ARCHIVE,      label: 'Archives',      icon: 'archive',         color: '#F59E0B', bgColor: 'rgba(245, 158, 11, 0.08)',  count: '17 formats', description: 'ZIP, TAR, 7Z, RAR…' },
  { id: FormatCategory.EBOOK,        label: 'eBooks',        icon: 'book',            color: '#EC4899', bgColor: 'rgba(236, 72, 153, 0.08)',  count: '17 formats', description: 'EPUB, MOBI, AZW…' },
  { id: FormatCategory.DATA,         label: 'Data',          icon: 'code-slash',      color: '#2563EB', bgColor: 'rgba(37, 99, 235, 0.08)',  count: '5 formats',  description: 'JSON, XML, CSV, YAML…' },
  { id: FormatCategory.FONT,         label: 'Fonts',         icon: 'text',            color: '#8B5CF6', bgColor: 'rgba(139, 92, 246, 0.08)', count: '5 formats',  description: 'TTF, OTF, WOFF2…' },
  { id: FormatCategory.CAD,          label: 'CAD',           icon: 'construct',       color: '#6366F1', bgColor: 'rgba(99, 102, 241, 0.08)',  count: '2 formats',  description: 'DWG, DXF' },
  { id: FormatCategory.PRESENTATION, label: 'Presentation',  icon: 'easel',           color: '#EC4899', bgColor: 'rgba(236, 72, 153, 0.08)',  count: '11 formats', description: 'PPTX, Keynote, ODP…' },
  { id: FormatCategory.SPREADSHEET,  label: 'Spreadsheets',  icon: 'grid',            color: '#10B981', bgColor: 'rgba(16, 185, 129, 0.08)', count: '7 formats',  description: 'XLSX, XLS, CSV, ODS…' },
  { id: FormatCategory.VECTOR,       label: 'Vectors',       icon: 'brush',           color: '#F59E0B', bgColor: 'rgba(245, 158, 11, 0.08)',  count: '12 formats', description: 'SVG, AI, CDR, EPS…' },
];

function CategoryCard({ item, index, onPress }: { item: CategoryItem; index: number; onPress: () => void }) {
  const anim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: 1,
      delay: index * 60,
      useNativeDriver: true,
      damping: 18,
      stiffness: 180,
    }).start();
  }, []);

  const handlePressIn = () => Animated.spring(scaleAnim, { toValue: 0.96, useNativeDriver: true, damping: 20, stiffness: 300 }).start();
  const handlePressOut = () => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, damping: 15, stiffness: 200 }).start();

  return (
    <Animated.View style={[
      styles.cardWrapper,
      { opacity: anim, transform: [{ scale: Animated.multiply(scaleAnim, anim.interpolate({ inputRange: [0,1], outputRange: [0.9,1] })) }] }
    ]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={styles.card}
      >
        <View style={[styles.cardIconBg, { backgroundColor: item.bgColor }]}>
          <Ionicons name={item.icon} size={22} color={item.color} />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardLabel}>{item.label}</Text>
          <Text style={styles.cardCount}>{item.count}</Text>
          <Text style={styles.cardDesc} numberOfLines={1}>{item.description}</Text>
        </View>
        <View style={styles.cardArrow}>
          <Ionicons name="chevron-forward" size={14} color="#94A3B8" />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Header */}
        <Animated.View style={[styles.heroBlock, { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0,1], outputRange: [-15, 0] }) }] }]}>
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <Ionicons name="swap-horizontal" size={20} color="#E03E3E" />
            </View>
            <Text style={styles.brandName}>
              file<Text style={styles.brandNameBold}>forge</Text>
            </Text>
          </View>

          {/* Central Hero Banner (FileForge Style) */}
          <View style={styles.heroBanner}>
            <Text style={styles.heroTitle}>Convert Any File</Text>
            <Text style={styles.heroSub}>
              Convert your files locally & offline. We support 200+ formats of images, documents, audio, video, ebooks, and archives — 100% private.
            </Text>

            <TouchableOpacity
              style={styles.ctaButtonLarge}
              onPress={() => router.push({
                pathname: '/(tabs)/convert',
                params: { reset: 'true' },
              })}
              activeOpacity={0.85}
            >
              <Ionicons name="cloud-upload-outline" size={20} color="#FFFFFF" />
              <Text style={styles.ctaButtonLargeText}>Select File</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Stats bar */}
        <View style={styles.statsBar}>
          {[['200+', 'Formats'], ['12', 'Categories'], ['∞', 'Size Limit'], ['100%', 'Private']].map(([val, lbl]) => (
            <View key={lbl} style={styles.statItem}>
              <Text style={styles.statVal}>{val}</Text>
              <Text style={styles.statLbl}>{lbl}</Text>
            </View>
          ))}
        </View>

        {/* Section header */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Supported Formats</Text>
          <Text style={styles.sectionSub}>Select category to convert</Text>
        </View>

        {/* Category list */}
        <View style={styles.grid}>
          {CATEGORIES.map((item, i) => (
            <CategoryCard
              key={item.id}
              item={item}
              index={i}
              onPress={() => router.push({
                pathname: '/(tabs)/convert',
                params: { category: item.id, reset: 'true' },
              })}
            />
          ))}
        </View>

        {/* Privacy badge */}
        <View style={styles.privacyBadge}>
          <Ionicons name="shield-checkmark" size={16} color="#10B981" />
          <Text style={styles.privacyText}>
            All conversions are processed locally on your phone. Zero files or tracking data ever leave your device.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' }, // Soft off-white Slate 50
  scroll: { padding: 16, paddingBottom: 40 },

  // Hero Block
  heroBlock: { marginBottom: 20 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  brandIcon: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(224, 62, 62, 0.12)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(224, 62, 62, 0.2)',
  },
  brandName: {
    fontSize: 20, fontWeight: '400', color: '#0F172A',
    letterSpacing: -0.5,
  },
  brandNameBold: {
    fontWeight: '800', color: '#E03E3E',
  },

  // Central Hero Card (Website Homepage style)
  heroBanner: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0', // Slate 200
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A', // Dark Slate
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  heroSub: {
    fontSize: 13,
    color: '#475569', // Slate 600
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
    maxWidth: '90%',
  },
  ctaButtonLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E03E3E', // FileForge Crimson Red
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    gap: 8,
    borderWidth: 1,
    borderColor: '#EF4444',
    shadowColor: '#E03E3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  ctaButtonLargeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },

  // Stats bar
  statsBar: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: 14, padding: 14, marginBottom: 24,
    borderWidth: 1, borderColor: '#E2E8F0',
  },
  statItem: { alignItems: 'center' },
  statVal: { fontSize: 16, fontWeight: '800', color: '#E03E3E' },
  statLbl: { fontSize: 11, color: '#475569', marginTop: 2, fontWeight: '600' },

  // Section titles
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  sectionSub: { fontSize: 11, color: '#94A3B8' },

  // Category cards grid
  grid: { gap: 8 },
  cardWrapper: {
    marginBottom: 4,
  },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12, padding: 12,
    borderWidth: 1, borderColor: '#E2E8F0',
  },
  cardIconBg: {
    width: 42, height: 42, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  cardContent: { flex: 1 },
  cardLabel: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  cardCount: { fontSize: 11, color: '#E03E3E', fontWeight: '700', marginTop: 1 },
  cardDesc: { fontSize: 11, color: '#94A3B8', marginTop: 1 },
  cardArrow: { paddingLeft: 4 },

  // Privacy badge
  privacyBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: 'rgba(16,185,129,0.06)',
    borderRadius: 12, padding: 12, marginTop: 20,
    borderWidth: 1, borderColor: 'rgba(16,185,129,0.15)',
  },
  privacyText: { flex: 1, fontSize: 11, color: '#475569', lineHeight: 16 },
});
