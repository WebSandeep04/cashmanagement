import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import RNFS from 'react-native-fs';
import RNPrint from 'react-native-print';

const Downloads = () => {
  const [pdfFiles, setPdfFiles] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPdfFiles = async () => {
    try {
      const path = RNFS.ExternalDirectoryPath + '/Documents';
      const exists = await RNFS.exists(path);
      
      if (exists) {
        const files = await RNFS.readDir(path);
        const pdfs = files.filter(file => file.name.endsWith('.pdf'));
        setPdfFiles(pdfs);
      } else {
        setPdfFiles([]);
      }
    } catch (error) {
      console.error("Error reading files:", error);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPdfFiles();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPdfFiles();
  };

  const handleFileSelect = (filePath) => {
    printPDF(filePath);
  };

  const printPDF = async (filePath) => {
    try {
      await RNPrint.print({ filePath: filePath });
    } catch (error) {
      console.error('Error printing file:', error);
      Alert.alert('Error', 'Failed to print the PDF file.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Document Downloads</Text>
      <Text style={styles.subtitle}>View and print generated reports</Text>

      {pdfFiles.length > 0 ? (
        <FlatList
          data={pdfFiles}
          keyExtractor={(item) => item.path}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#059669"]} />
          }
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.fileCard} onPress={() => handleFileSelect(item.path)}>
              <View style={styles.iconContainer}>
                <Icon name="document-text" size={24} color="#059669" />
              </View>
              <View style={styles.fileInfo}>
                <Text style={styles.fileName}>{item.name}</Text>
                <Text style={styles.fileMeta}>PDF Document • Click to Print</Text>
              </View>
              <Icon name="print-outline" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Icon name="folder-open-outline" size={48} color="#D1D5DB" />
          <Text style={styles.emptyText}>No PDF documents found</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'transparent',
    width: '100%',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  listContent: {
    paddingBottom: 20,
  },
  fileCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#DCFCE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
  },
  fileMeta: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
    color: '#9CA3AF',
    fontWeight: '600',
  },
});

export default Downloads;
