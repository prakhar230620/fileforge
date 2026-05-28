import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch,
  Linking, Alert, Modal, Clipboard, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as FS from '../../src/utils/fs';
import Theme from '../../src/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface SettingRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
}

function SettingRow({ icon, iconColor, title, subtitle, onPress, rightElement }: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress && !rightElement}
    >
      <View style={[styles.settingIcon, { backgroundColor: iconColor + '18' }]}>
        <Ionicons name={icon} size={18} color={iconColor} />
      </View>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      <View style={styles.settingRight}>
        {rightElement ?? (onPress && <Ionicons name="chevron-forward" size={16} color={Theme.colors.textMuted} />)}
      </View>
    </TouchableOpacity>
  );
}

function SectionHeader({ title }: { title: string }) {
  return <Text style={styles.sectionHeader}>{title}</Text>;
}

export default function SettingsScreen() {
  const [autoDelete, setAutoDelete] = useState(true);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleClearCache = async () => {
    Alert.alert('Clear Cache', 'Delete all temporary converted files from cache?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear', style: 'destructive', onPress: async () => {
          try {
            const convertedDir = FS.documentDirectory + 'converted/';
            await FS.deleteAsync(convertedDir, { idempotent: true });
            await FS.makeDirectoryAsync(convertedDir, { intermediates: true });
            Alert.alert('Done', 'Cache cleared successfully.');
          } catch {
            Alert.alert('Error', 'Failed to clear cache.');
          }
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: Theme.colors.background }}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Privacy & Security */}
        <SectionHeader title="Privacy & Security" />
        <View style={styles.section}>
          <SettingRow
            icon="trash-outline"
            iconColor={Theme.colors.warning}
            title="Auto-Delete Temp Files"
            subtitle="Remove source files from cache after export"
            rightElement={
              <Switch
                value={autoDelete}
                onValueChange={setAutoDelete}
                trackColor={{ false: Theme.colors.border, true: Theme.colors.primary }}
                thumbColor="#fff"
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow
            icon="shield-checkmark"
            iconColor={Theme.colors.success}
            title="Zero Network Policy"
            subtitle="App has no internet permission. All files stay local."
          />
        </View>

        {/* Storage */}
        <SectionHeader title="Storage" />
        <View style={styles.section}>
          <SettingRow
            icon="refresh"
            iconColor={Theme.colors.error}
            title="Clear Cache"
            subtitle="Delete temporary files from cache"
            onPress={handleClearCache}
          />
        </View>

        {/* Legal & About */}
        <SectionHeader title="Legal & About" />
        <View style={styles.section}>
          <SettingRow
            icon="shield-half-outline"
            iconColor={Theme.colors.success}
            title="Privacy Policy"
            subtitle="Read our offline-first data protection guidelines"
            onPress={() => setShowPrivacy(true)}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="document-text-outline"
            iconColor={Theme.colors.info}
            title="Terms & Conditions"
            subtitle="Read our offline usage and licensing terms"
            onPress={() => setShowTerms(true)}
          />
          <View style={styles.divider} />
          <SettingRow
            icon="information-circle-outline"
            iconColor={Theme.colors.primary}
            title="FileForge"
            subtitle="Version 1.0.0 · Build 1"
          />
        </View>

        {/* Privacy notice */}
        <View style={styles.privacyNotice}>
          <Ionicons name="lock-closed" size={16} color={Theme.colors.success} />
          <Text style={styles.privacyText}>
            FileForge processes all files 100% locally on your device. No file data, metadata, or personal information is ever transmitted to any server or third party.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* ─── PRIVACY POLICY MODAL ─── */}
      <Modal visible={showPrivacy} animationType="slide" transparent={true} onRequestClose={() => setShowPrivacy(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderTitleRow}>
                <Ionicons name="shield-half-outline" size={24} color={Theme.colors.success} />
                <Text style={styles.modalTitle}>Privacy Policy</Text>
              </View>
              <TouchableOpacity style={styles.closeModalBtn} onPress={() => setShowPrivacy(false)}>
                <Ionicons name="close" size={22} color="#0F172A" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              <Text style={styles.modalSectionHeader}>1. 100% Offline Promise</Text>
              <Text style={styles.modalText}>
                FileForge is designed as a privacy-first utility. All file conversions, optimizations, OCR text extractions, and merging operations occur entirely on your local device. We do not maintain, operate, or connect to any cloud servers.
              </Text>

              <Text style={styles.modalSectionHeader}>2. No Data Collection</Text>
              <Text style={styles.modalText}>
                We do not collect, store, track, or share any of your personal details, input files, output files, conversion history, or usage statistics. Your files never leave your device.
              </Text>

              <Text style={styles.modalSectionHeader}>3. Device Permissions</Text>
              <Text style={styles.modalText}>
                The app requests access to your file storage/documents directory solely to load the files you explicitly choose to convert and to save your converted results locally. No background indexing or silent collection takes place.
              </Text>

              <Text style={styles.modalSectionHeader}>4. Third-Party Libraries</Text>
              <Text style={styles.modalText}>
                All standard conversion sub-engines and utilities (e.g., image parsing, Mammoth Word processing, SheetJS spreadsheet parsing) run completely offline in our local javascript runtime. No remote APIs or cloud converters are utilized.
              </Text>

              <Text style={styles.modalSectionHeader}>5. Updates & Security</Text>
              <Text style={styles.modalText}>
                Any updates to this application will preserve this strict zero-network privacy standard. If you have questions about our local security implementation, please contact our support team.
              </Text>
              <View style={{ height: 30 }} />
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ─── TERMS & CONDITIONS MODAL ─── */}
      <Modal visible={showTerms} animationType="slide" transparent={true} onRequestClose={() => setShowTerms(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderTitleRow}>
                <Ionicons name="document-text-outline" size={24} color={Theme.colors.info} />
                <Text style={styles.modalTitle}>Terms & Conditions</Text>
              </View>
              <TouchableOpacity style={styles.closeModalBtn} onPress={() => setShowTerms(false)}>
                <Ionicons name="close" size={22} color="#0F172A" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              <Text style={styles.modalSectionHeader}>1. Acceptance of Terms</Text>
              <Text style={styles.modalText}>
                By installing and using FileForge, you agree to these Terms & Conditions. If you do not agree, please uninstall the app.
              </Text>

              <Text style={styles.modalSectionHeader}>2. Usage License</Text>
              <Text style={styles.modalText}>
                FileForge grants you a personal, non-transferable, non-exclusive license to use the app for individual or business file conversions entirely offline.
              </Text>

              <Text style={styles.modalSectionHeader}>3. Disclaimer of Liability</Text>
              <Text style={styles.modalText}>
                FileForge is provided "as is" without warranties of any kind. Since all processing runs locally on your own hardware, the speed and success of conversions depend on your device's memory and CPU. We are not responsible for any local data loss or corruption.
              </Text>

              <Text style={styles.modalSectionHeader}>4. Local File Responsibility</Text>
              <Text style={styles.modalText}>
                You retain full ownership and responsibility for all files processed through this app. Please ensure you keep backups of critical documents before converting them.
              </Text>

              <Text style={styles.modalSectionHeader}>5. Modifications</Text>
              <Text style={styles.modalText}>
                We reserve the right to modify these terms at any time. Your continued offline use of the app signifies your acceptance of any updated terms.
              </Text>
              <View style={{ height: 30 }} />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background },
  scroll: { padding: 16 },

  sectionHeader: {
    fontSize: 12, fontWeight: '700', color: Theme.colors.textMuted,
    textTransform: 'uppercase', letterSpacing: 1.2,
    marginBottom: 8, marginTop: 20, paddingLeft: 4,
  },
  section: {
    backgroundColor: Theme.colors.surface,
    borderRadius: 18, overflow: 'hidden',
    borderWidth: 1, borderColor: Theme.colors.border,
  },
  settingRow: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    padding: 15,
  },
  settingIcon: {
    width: 38, height: 38, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  settingText: { flex: 1 },
  settingTitle: { fontSize: 15, fontWeight: '600', color: Theme.colors.textPrimary },
  settingSubtitle: { fontSize: 12, color: Theme.colors.textMuted, marginTop: 2 },
  settingRight: {},
  divider: { height: 1, backgroundColor: Theme.colors.divider, marginLeft: 66 },

  privacyNotice: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    backgroundColor: 'rgba(16,185,129,0.07)',
    borderRadius: 14, padding: 14, marginTop: 20,
    borderWidth: 1, borderColor: 'rgba(16,185,129,0.18)',
  },
  privacyText: { flex: 1, fontSize: 12, color: Theme.colors.textSecondary, lineHeight: 18 },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: SCREEN_HEIGHT * 0.85,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    marginBottom: 16,
  },
  modalHeaderTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  closeModalBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalScroll: {
    paddingRight: 4,
  },
  modalSectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 18,
    marginBottom: 6,
  },
  modalText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 19,
    fontWeight: '400',
  },
});
