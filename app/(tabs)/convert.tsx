import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Alert, TextInput, Modal, Dimensions, Platform,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../../src/theme';
import {
  FORMAT_REGISTRY,
  getFormatByExtension,
  getCompatibleOutputs,
  FormatCategory,
  FileFormat,
} from '../../src/engine/FormatRegistry';
import { useConversionStore } from '../../src/store/conversionStore';

const COMPLETED_COMBINATIONS = new Set<string>([
  'apng→gif',
  'apng→mp4',
  'apng→png',
  'apng→webp',
  'arw→jpg',
  'arw→jpeg',
  'arw→png',
  'arw→tiff',
  'arw→tif',
  'arw→dng',
  'avif→jpg',
  'avif→jpeg',
  'avif→png',
  'avif→webp',
  'avif→gif',
  'bmp→jpg',
  'bmp→jpeg',
  'bmp→png',
  'bmp→webp',
  'bmp→gif',
  'bmp→tiff',
  'bmp→tif',
  'bmp→pdf',
  'bmp→ico',
]);

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

// Map Format Categories to Lucide/Ionicons
const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  [FormatCategory.IMAGE]: 'image-outline',
  [FormatCategory.DOCUMENT]: 'document-text-outline',
  [FormatCategory.AUDIO]: 'musical-notes-outline',
  [FormatCategory.VIDEO]: 'videocam-outline',
  [FormatCategory.ARCHIVE]: 'archive-outline',
  [FormatCategory.EBOOK]: 'book-outline',
  [FormatCategory.DATA]: 'code-slash-outline',
  [FormatCategory.FONT]: 'text-outline',
  [FormatCategory.CAD]: 'construct-outline',
  [FormatCategory.PRESENTATION]: 'easel-outline',
  [FormatCategory.SPREADSHEET]: 'grid-outline',
  [FormatCategory.VECTOR]: 'color-palette-outline',
};

const CATEGORY_NAMES: Record<string, string> = {
  [FormatCategory.IMAGE]: 'Image',
  [FormatCategory.DOCUMENT]: 'Document',
  [FormatCategory.AUDIO]: 'Audio',
  [FormatCategory.VIDEO]: 'Video',
  [FormatCategory.ARCHIVE]: 'Archive',
  [FormatCategory.EBOOK]: 'eBook',
  [FormatCategory.DATA]: 'Data / Code',
  [FormatCategory.FONT]: 'Font',
  [FormatCategory.CAD]: 'CAD',
  [FormatCategory.PRESENTATION]: 'Presentation',
  [FormatCategory.SPREADSHEET]: 'Spreadsheet',
  [FormatCategory.VECTOR]: 'Vector',
};

export default function ConvertScreen() {
  const router = useRouter();
  const { category, reset } = useLocalSearchParams<{ category?: string; reset?: string }>();
  const { startConversion, status } = useConversionStore();

  const [selectedFiles, setSelectedFiles] = useState<Array<{
    uri: string; name: string; size: number; format: FileFormat; targetFormat?: FileFormat | null;
  }>>([]);
  const [selectedOutput, setSelectedOutput] = useState<FileFormat | null>(null);
  const [activeFileIndex, setActiveFileIndex] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModalCategory, setActiveModalCategory] = useState<FormatCategory | null>(null);

  const isConverting = status === 'converting';

  const canConvert = useMemo(() => {
    return selectedFiles.length > 0 && selectedFiles.every(file => !!file.targetFormat);
  }, [selectedFiles]);

  // Clear selected files and reset filter restrictions
  const clearFile = useCallback(() => {
    setSelectedFiles([]);
    setSelectedOutput(null);
    setActiveFileIndex(null);
    setSearch('');
    // Remove the sticky search category filter parameter to unlock picker
    router.setParams({ category: undefined, reset: undefined });
  }, [router]);

  const removeFileAt = useCallback((index: number) => {
    setSelectedFiles(prev => {
      const updated = [...prev];
      updated.splice(index, 1);
      if (updated.length === 0) {
        setSelectedOutput(null);
        setActiveFileIndex(null);
      }
      return updated;
    });
  }, []);

  const pickFile = useCallback(async () => {
    try {
      // Set type filter based on URL category search parameter
      let pickerType = '*/*';
      if (category === FormatCategory.IMAGE) pickerType = 'image/*';
      else if (category === FormatCategory.AUDIO) pickerType = 'audio/*';
      else if (category === FormatCategory.VIDEO) pickerType = 'video/*';

      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        multiple: true,
        type: pickerType,
      });

      if (result.canceled) return;
      
      const newFiles: Array<{ uri: string; name: string; size: number; format: FileFormat; targetFormat?: FileFormat | null }> = [];
      
      for (const asset of result.assets) {
        const ext = asset.name.split('.').pop()?.toLowerCase() ?? '';
        const fmt = getFormatByExtension(ext);
        
        if (!fmt) {
          Alert.alert('Unsupported Format', `The file "${asset.name}" uses an unsupported extension ".${ext}".`);
          continue;
        }

        const isCompatible = !selectedOutput || getCompatibleOutputs(fmt.id).some(o => o.id === selectedOutput.id);

        newFiles.push({
          uri: asset.uri,
          name: asset.name,
          size: asset.size ?? 0,
          format: fmt,
          targetFormat: isCompatible ? selectedOutput : null,
        });
      }

      if (newFiles.length === 0) return;

      setSelectedFiles(prev => [...prev, ...newFiles]);
      setSearch('');
    } catch (e) {
      Alert.alert('Error', 'Failed to pick files.');
    }
  }, [category, selectedOutput]);

  // Reset trigger when navigating from Home CTA or category cards
  useEffect(() => {
    if (reset === 'true') {
      // Flush any sticky states
      setSelectedFiles([]);
      setSelectedOutput(null);
      setActiveFileIndex(null);
      setSearch('');
      // Clean param to avoid loop
      router.setParams({ reset: undefined });
      // Trigger picker with slight delay to ensure UI has laid out
      const t = setTimeout(() => {
        pickFile();
      }, 100);
      return () => clearTimeout(t);
    }
  }, [reset, pickFile, router]);

  const handleConvert = useCallback(async () => {
    if (selectedFiles.length === 0) return;

    // Check if ALL files have a targetFormat selected
    const missingFormat = selectedFiles.some(file => !file.targetFormat);
    if (missingFormat) {
      Alert.alert('Select Format', 'Please select an output format for all files.');
      return;
    }

    if (status === 'converting') return;

    const filesToConvert = selectedFiles.map(file => ({
      uri: file.uri,
      name: file.name,
      size: file.size,
      format: file.format,
      targetFormat: file.targetFormat!.id
    }));

    // Route to native/JS progress workflow
    router.push('/convert/progress');
    await startConversion(filesToConvert, selectedOutput?.id || filesToConvert[0].targetFormat);
  }, [selectedFiles, selectedOutput, status, startConversion, router]);

  const convertIndividualFile = useCallback(async (index: number) => {
    const file = selectedFiles[index];
    if (!file) return;
    if (!file.targetFormat) {
      Alert.alert('Select Format', `Please select an output format for "${file.name}".`);
      return;
    }
    if (status === 'converting') return;

    const filesToConvert = [{
      uri: file.uri,
      name: file.name,
      size: file.size,
      format: file.format,
      targetFormat: file.targetFormat.id
    }];

    router.push('/convert/progress');
    await startConversion(filesToConvert, file.targetFormat.id);
  }, [selectedFiles, status, startConversion, router]);

  const isCustomized = useMemo(() => {
    if (selectedFiles.length <= 1) return false;
    const firstTarget = selectedFiles[0]?.targetFormat?.id;
    if (!firstTarget) return false;
    return selectedFiles.some(f => f.targetFormat?.id !== firstTarget);
  }, [selectedFiles]);

  // Group all formats by category for browsing in the modal
  const allGroupedFormats = useMemo(() => {
    const groups: Record<FormatCategory, FileFormat[]> = {
      [FormatCategory.IMAGE]: [],
      [FormatCategory.DOCUMENT]: [],
      [FormatCategory.AUDIO]: [],
      [FormatCategory.VIDEO]: [],
      [FormatCategory.ARCHIVE]: [],
      [FormatCategory.EBOOK]: [],
      [FormatCategory.DATA]: [],
      [FormatCategory.FONT]: [],
      [FormatCategory.CAD]: [],
      [FormatCategory.PRESENTATION]: [],
      [FormatCategory.SPREADSHEET]: [],
      [FormatCategory.VECTOR]: [],
    };

    Object.values(FORMAT_REGISTRY).forEach((fmt) => {
      groups[fmt.category].push(fmt);
    });

    // Sort formats alphabetically
    Object.keys(groups).forEach((cat) => {
      groups[cat as FormatCategory].sort((a, b) => a.extension.localeCompare(b.extension));
    });

    return groups;
  }, []);

  // Categories available for selection in the modal
  const availableCategories = useMemo(() => {
    return [
      FormatCategory.IMAGE,
      FormatCategory.DOCUMENT,
      FormatCategory.PRESENTATION,
      FormatCategory.SPREADSHEET,
      FormatCategory.CAD,
      FormatCategory.VECTOR,
      FormatCategory.AUDIO,
      FormatCategory.VIDEO,
      FormatCategory.ARCHIVE,
      FormatCategory.EBOOK,
      FormatCategory.DATA,
      FormatCategory.FONT,
    ];
  }, []);

  // Set of compatible output format IDs for the currently selected file
  const compatibleOutputIds = useMemo(() => {
    if (selectedFiles.length === 0) return new Set<string>();
    
    // If configuring a specific file, get outputs compatible with THAT file's format
    if (activeFileIndex !== null && selectedFiles[activeFileIndex]) {
      const list = getCompatibleOutputs(selectedFiles[activeFileIndex].format.id);
      return new Set(list.map((fmt) => fmt.id));
    }
    
    // Otherwise, default to outputs compatible with the first file's format
    const list = getCompatibleOutputs(selectedFiles[0].format.id);
    return new Set(list.map((fmt) => fmt.id));
  }, [selectedFiles, activeFileIndex]);

  // Automatically select the first category in the modal when opened
  const openFormatModal = () => {
    setActiveFileIndex(null);
    if (availableCategories.length > 0) {
      if (selectedFiles.length > 0) {
        // Auto-select active file category when opening modal
        setActiveModalCategory(selectedFiles[0].format.category);
      } else {
        setActiveModalCategory(availableCategories[0]);
      }
    }
    setIsModalOpen(true);
  };

  const openFormatModalForFile = (idx: number) => {
    setActiveFileIndex(idx);
    const file = selectedFiles[idx];
    if (file) {
      setActiveModalCategory(file.format.category);
    }
    setIsModalOpen(true);
  };

  // Filtered formats based on the active category & search query (searches globally if a query is typed)
  const filteredFormats = useMemo(() => {
    if (search !== '') {
      return Object.values(FORMAT_REGISTRY).filter((fmt) => {
        return fmt.extension.toLowerCase().includes(search.toLowerCase()) ||
          fmt.name.toLowerCase().includes(search.toLowerCase());
      }).sort((a, b) => a.extension.localeCompare(b.extension));
    }

    if (!activeModalCategory || !allGroupedFormats[activeModalCategory]) return [];
    return allGroupedFormats[activeModalCategory]!;
  }, [activeModalCategory, allGroupedFormats, search]);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Brand Header */}
        <View style={styles.brandContainer}>
          <View style={styles.brandIconWrapper}>
            <Ionicons name="swap-horizontal" size={20} color="#E03E3E" />
          </View>
          <Text style={styles.brandTitle}>
            file<Text style={styles.brandTitleBold}>forge</Text>
          </Text>
        </View>

        <Text style={styles.screenSubtitle}>
          Convert your files to any format. 100% offline & secure.
        </Text>

        {/* ─── Main Conversion Workspace ─── */}
        {selectedFiles.length > 0 ? (
          /* ─── Selected Files List (FileForge style) ─── */
          <View style={styles.batchCard}>
            <View style={styles.batchCardHeader}>
              <View style={styles.batchCardHeaderLeft}>
                <Ionicons name="documents-outline" size={18} color="#E03E3E" style={{ marginRight: 6 }} />
                <Text style={styles.batchCardTitle}>Selected Files ({selectedFiles.length})</Text>
              </View>
              <TouchableOpacity onPress={clearFile} style={styles.clearBatchBtn}>
                <Text style={styles.clearBatchBtnText}>Remove All</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.batchFilesList}>
               {selectedFiles.map((file, idx) => (
                <View key={`${file.uri}_${idx}`} style={styles.batchFileRow}>
                  <View style={styles.batchFileRowLeft}>
                    <View style={styles.batchFileIconBg}>
                      <Ionicons
                        name={CATEGORY_ICONS[file.format.category] || 'document'}
                        size={14}
                        color="#475569"
                      />
                    </View>
                    <View style={styles.batchFileMeta}>
                      <Text style={styles.batchFileName} numberOfLines={1}>{file.name}</Text>
                      <Text style={styles.batchFileSize}>{formatFileSize(file.size)}</Text>
                    </View>
                  </View>

                  {/* Individual Format Selector */}
                  <TouchableOpacity
                    style={styles.fileRowDropdown}
                    onPress={() => openFormatModalForFile(idx)}
                    activeOpacity={0.8}
                  >
                    <Text style={[
                      styles.fileRowDropdownText,
                      !file.targetFormat && styles.fileRowDropdownPlaceholder
                    ]}>
                      {file.targetFormat ? file.targetFormat.extension.toUpperCase() : 'Select'}
                    </Text>
                    <Ionicons
                      name="chevron-down"
                      size={10}
                      color={file.targetFormat ? "#0F172A" : "#E03E3E"}
                    />
                  </TouchableOpacity>

                  {/* Individual Convert Button */}
                  <TouchableOpacity
                    style={styles.batchFileConvertBtn}
                    onPress={() => convertIndividualFile(idx)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="play-outline" size={14} color="#E03E3E" />
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => removeFileAt(idx)} style={styles.batchFileRemoveBtn}>
                    <Ionicons name="trash-outline" size={14} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View style={styles.batchFooterSeparator} />

            <View style={styles.batchControls}>
              <View style={styles.batchConvertSelector}>
                <Text style={styles.toText}>Convert all to</Text>
                <TouchableOpacity
                  style={[
                    styles.rowDropdown,
                    isCustomized && { opacity: 0.5 }
                  ]}
                  onPress={openFormatModal}
                  disabled={isCustomized}
                  activeOpacity={0.85}
                >
                  <Text style={[
                    styles.rowDropdownText,
                    isCustomized ? { color: '#94A3B8' } : (!selectedOutput && styles.rowDropdownPlaceholder)
                  ]}>
                    {isCustomized ? 'MIXED' : (selectedOutput ? selectedOutput.extension.toUpperCase() : 'select')}
                  </Text>
                  <Ionicons
                    name="chevron-down"
                    size={12}
                    color={isCustomized ? "#94A3B8" : (selectedOutput ? "#0F172A" : "#E03E3E")}
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.addMoreFilesBtn} onPress={pickFile} activeOpacity={0.85}>
                <Ionicons name="add" size={16} color="#E03E3E" style={{ marginRight: 2 }} />
                <Text style={styles.addMoreFilesText}>Add Files</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          /* ─── Select File Dropzone (FileForge Style) ─── */
          <View style={styles.centralContainer}>
            <View style={styles.watermarkContainer}>
              <Ionicons name="cloud-upload-outline" size={64} color="rgba(224, 62, 62, 0.04)" />
            </View>
            <Text style={styles.centralTitle}>File Converter</Text>
            <Text style={styles.centralDesc}>
              {category
                ? `Convert your ${CATEGORY_NAMES[category].toLowerCase()} files offline instantly.`
                : 'Convert your audio, video, image, document, ebook, or archive files offline instantly.'}
            </Text>

            <TouchableOpacity style={styles.selectFileBtn} onPress={pickFile} activeOpacity={0.85}>
              <Ionicons name="document-text-outline" size={20} color="#FFFFFF" />
              <Text style={styles.selectFileBtnText}>
                {category ? `Select ${CATEGORY_NAMES[category]}` : 'Select Files'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Clear Filters alert if restricted by home category card */}
        {category && selectedFiles.length > 0 && (
          <View style={styles.filterAlert}>
            <Ionicons name="funnel-outline" size={12} color="#A1A1AA" />
            <Text style={styles.filterAlertText}>Filtered by {CATEGORY_NAMES[category]}</Text>
            <TouchableOpacity onPress={clearFile} style={styles.clearFilterLink}>
              <Text style={styles.clearFilterLinkText}>Clear Filter</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ─── Conversion Trigger Button ─── */}
        {selectedFiles.length > 0 && (
          <TouchableOpacity
            style={[
              styles.convertBtnLarge,
              (!canConvert || isConverting) && styles.convertBtnLargeDisabled
            ]}
            onPress={handleConvert}
            disabled={!canConvert || isConverting}
            activeOpacity={0.85}
          >
            <Text style={styles.convertBtnLargeText}>
              {isConverting ? 'Processing...' : 'Convert'}
            </Text>
            {!isConverting && <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />}
          </TouchableOpacity>
        )}

        <View style={{ height: 60 }} />
      </ScrollView>

      {/* ─── FILEFORGE FORMAT SELECTOR MODAL ─── */}
      <Modal
        visible={isModalOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Format</Text>
              <TouchableOpacity onPress={() => setIsModalOpen(false)} style={styles.closeModalBtn}>
                <Ionicons name="close" size={22} color="#475569" />
              </TouchableOpacity>
            </View>

            {/* Modal Search Bar */}
            <View style={styles.modalSearchContainer}>
              <Ionicons name="search" size={16} color="#475569" style={{ marginRight: 6 }} />
              <TextInput
                style={styles.modalSearchInput}
                placeholder="Search formats…"
                placeholderTextColor="#94A3B8"
                value={search}
                onChangeText={setSearch}
              />
              {search !== '' && (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Ionicons name="close-circle" size={16} color="#475569" />
                </TouchableOpacity>
              )}
            </View>

            {/* Modal Main Body (Category Left, Formats Right) */}
            <View style={styles.modalBody}>
              {/* Left Column: Category Selection */}
              <View style={styles.categoryColumn}>
                <ScrollView showsVerticalScrollIndicator={false}>
                  {availableCategories.map((cat) => {
                    const isActive = activeModalCategory === cat;
                    return (
                      <TouchableOpacity
                        key={cat}
                        style={[styles.categoryTab, isActive && styles.categoryTabActive]}
                        onPress={() => {
                          setActiveModalCategory(cat);
                          setSearch(''); // Clear search when switching tabs
                        }}
                        activeOpacity={0.8}
                      >
                        <Text style={[styles.categoryTabText, isActive && styles.categoryTabTextActive]}>
                          {CATEGORY_NAMES[cat] || cat}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>

              {/* Right Column: Formats Grid */}
              <View style={styles.formatsColumn}>
                <ScrollView contentContainerStyle={styles.formatsScroll} showsVerticalScrollIndicator={false}>
                  {filteredFormats.length > 0 ? (
                    <View style={styles.formatsGrid}>
                      {filteredFormats.map((fmt) => {
                        const isSelected = activeFileIndex !== null
                          ? selectedFiles[activeFileIndex]?.targetFormat?.id === fmt.id
                          : selectedOutput?.id === fmt.id;
                        const isCompatible = selectedFiles.length === 0 || compatibleOutputIds.has(fmt.id) || fmt.id === 'zip';

                        return (
                          <TouchableOpacity
                            key={fmt.id}
                            style={[
                              styles.formatTile,
                              isSelected && styles.formatTileActive,
                            ]}
                            onPress={() => {
                              if (!isCompatible) {
                                const sourceFormatName = activeFileIndex !== null
                                  ? selectedFiles[activeFileIndex]?.format.extension.toUpperCase()
                                  : selectedFiles[0]?.format.extension.toUpperCase();
                                Alert.alert(
                                  'Incompatible Format',
                                  `You cannot convert a ${sourceFormatName} file to ${fmt.extension.toUpperCase()}.\n\nPlease select a compatible output format.`
                                );
                                return;
                              }
                              
                              if (activeFileIndex !== null) {
                                setSelectedFiles(prev => {
                                  const updated = [...prev];
                                  updated[activeFileIndex] = {
                                    ...updated[activeFileIndex],
                                    targetFormat: fmt
                                  };
                                  return updated;
                                });
                              } else {
                                setSelectedOutput(fmt);
                                setSelectedFiles(prev => prev.map(file => {
                                  // Update file's targetFormat if it is compatible
                                  const isComp = getCompatibleOutputs(file.format.id).some(o => o.id === fmt.id) || fmt.id === 'zip';
                                  return {
                                    ...file,
                                    targetFormat: isComp ? fmt : file.targetFormat
                                  };
                                }));
                              }
                              setActiveFileIndex(null);
                              setIsModalOpen(false);
                            }}
                            activeOpacity={isCompatible ? 0.8 : 1}
                          >
                            <Text style={[
                              styles.formatTileText,
                              isSelected && styles.formatTileTextActive,
                            ]}>
                              {fmt.extension.toUpperCase()}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  ) : (
                    <View style={styles.noFormatsContainer}>
                      <Text style={styles.noFormatsText}>No compatible formats</Text>
                    </View>
                  )}
                </ScrollView>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background },
  scroll: { padding: 20 },

  // Brand Header
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
    marginBottom: 6,
  },
  brandIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(224, 62, 62, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(224, 62, 62, 0.2)',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '400',
    color: '#0F172A',
    letterSpacing: -0.5,
  },
  brandTitleBold: {
    fontWeight: '800',
    color: '#E03E3E',
  },
  screenSubtitle: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 28,
    fontWeight: '400',
    lineHeight: 18,
  },

  // Central Card Dropzone (Select File state)
  centralContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 48,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  watermarkContainer: {
    marginBottom: 12,
    opacity: 0.8,
  },
  centralTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  centralDesc: {
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
    maxWidth: '85%',
  },
  selectFileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E03E3E',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 8,
    borderWidth: 1,
    borderColor: '#EF4444',
    shadowColor: '#E03E3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  selectFileBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // File selected row card (FileForge Style)
  fileRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  fileRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  fileRowIconBg: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  fileRowMeta: {
    flex: 1,
  },
  fileRowName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  fileRowSize: {
    fontSize: 11,
    color: '#475569',
    marginTop: 2,
  },
  fileRowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginRight: 10,
  },
  toText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '600',
  },
  rowDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
  },
  rowDropdownText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  rowDropdownPlaceholder: {
    color: '#E03E3E',
  },
  fileRowCloseBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  // Filter alert
  filterAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 6,
  },
  filterAlertText: { fontSize: 11, color: '#475569', flex: 1 },
  clearFilterLink: {},
  clearFilterLinkText: { fontSize: 11, color: '#0F172A', fontWeight: '600', textDecorationLine: 'underline' },

  // Large Action Button
  convertBtnLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E03E3E',
    borderRadius: 12,
    paddingVertical: 15,
    gap: 8,
    borderWidth: 1,
    borderColor: '#EF4444',
    width: '100%',
    shadowColor: '#E03E3E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
    marginTop: 8,
  },
  convertBtnLargeDisabled: {
    backgroundColor: '#CBD5E1',
    borderColor: '#E2E8F0',
    shadowOpacity: 0,
    elevation: 0,
  },
  convertBtnLargeText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // Modal styling (Light-mode Website styled)
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)', // Translucent dark slate overlay
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF', // Pure White
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: SCREEN_HEIGHT * 0.70,
    borderWidth: 1,
    borderColor: '#E2E8F0', // slate-200
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 14,
  },
  modalTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', flex: 1 },
  closeModalBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9', // slate-100
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC', // slate-50
    marginHorizontal: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0', // slate-200
    marginBottom: 16,
  },
  modalSearchInput: { flex: 1, color: '#0F172A', fontSize: 13, padding: 0 },

  modalBody: {
    flex: 1,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  categoryColumn: {
    width: '35%',
    backgroundColor: '#F1F5F9', // slate-100
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
    paddingVertical: 8,
  },
  categoryTab: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.02)',
  },
  categoryTabActive: {
    backgroundColor: '#FFFFFF', // White blends into formats column
  },
  categoryTabText: {
    fontSize: 12,
    color: '#475569', // slate-600
    fontWeight: '600', // Semi-bold for inactive
  },
  categoryTabTextActive: {
    color: '#E03E3E', // crimson brand color
    fontWeight: 'bold', // Bold for active
  },
  formatsColumn: {
    width: '65%',
    backgroundColor: '#FFFFFF',
  },
  formatsScroll: { padding: 16 },
  formatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  formatTile: {
    width: '30%',
    margin: '1.5%',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0', // slate-200
    backgroundColor: '#F8FAFC', // slate-50
    alignItems: 'center',
    justifyContent: 'center',
  },
  formatTileActive: {
    borderColor: '#E03E3E',
    backgroundColor: 'rgba(224, 62, 62, 0.08)',
  },
  formatTileDisabled: {
    backgroundColor: '#F1F5F9',
    borderColor: '#CBD5E1',
    opacity: 0.9,
  },
  formatTileText: {
    fontSize: 12,
    fontWeight: 'bold', // 100% compatible bold
    color: '#0F172A', // Slate 900 — high contrast bold
  },
  formatTileTextActive: {
    color: '#E03E3E',
    fontWeight: 'bold',
  },
  formatTileTextDisabled: {
    color: '#94A3B8', // Slate 400 — readable disabled text
    fontWeight: 'bold',
  },
  noFormatsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  noFormatsText: {
    fontSize: 12,
    color: '#94A3B8',
  },

  // Batch Cards
  batchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    marginBottom: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  batchCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  batchCardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  batchCardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  clearBatchBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: '#FFF5F5',
  },
  clearBatchBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EF4444',
  },
  batchFilesList: {
    maxHeight: 180,
    marginBottom: 12,
  },
  batchFileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    marginBottom: 8,
  },
  batchFileRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  batchFileIconBg: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  batchFileMeta: {
    flex: 1,
  },
  batchFileName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
  },
  batchFileSize: {
    fontSize: 10,
    color: '#475569',
    marginTop: 1,
  },
  batchFileRemoveBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  batchFileConvertBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  batchFooterSeparator: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },
  batchControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  batchConvertSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addMoreFilesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(224, 62, 62, 0.2)',
    backgroundColor: 'rgba(224, 62, 62, 0.04)',
  },
  addMoreFilesText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#E03E3E',
  },
  fileRowDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
    marginRight: 8,
  },
  fileRowDropdownText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F172A',
  },
  fileRowDropdownPlaceholder: {
    color: '#E03E3E',
  },
});
