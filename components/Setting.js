import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Switch, 
  Image, 
  Alert, 
  Dimensions,
  TextInput,
  Modal
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import CurrentDate from './CurrentDate';

// Sub-components
import CreateUser from './CreateUser';
import ViewUsers from './ViewUsers';
import Downloads from './Downloads';
import Logs from './Logs';

const { width } = Dimensions.get('window');
const isMobile = width < 768;

const Setting = () => {
  const navigation = useNavigation();
  const [activeSection, setActiveSection] = useState('account');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);

  const menuItems = [
    { id: 'account', label: 'Account', icon: 'person-outline' },
    { id: 'security', label: 'Security', icon: 'shield-checkmark-outline' },
    { id: 'viewUsers', label: 'Manage Users', icon: 'people-outline' },
    { id: 'createUser', label: 'Add User', icon: 'person-add-outline' },
    { id: 'logs', label: 'Activity Logs', icon: 'list-outline' },
    { id: 'downloads', label: 'Reports', icon: 'download-outline' },
    { id: 'preferences', label: 'Preferences', icon: 'options-outline' },
  ];

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to exit?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: async () => {
          await AsyncStorage.removeItem("userToken");
          navigation.replace("Login");
      }}
    ]);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'account':
        return (
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={styles.card}>
              <View style={styles.profileSection}>
                <View style={styles.avatarWrapper}>
                  <Image 
                    source={{ uri: 'https://ui-avatars.com/api/?name=Admin&background=059669&color=fff' }} 
                    style={styles.avatar} 
                  />
                  <TouchableOpacity style={styles.editAvatarBtn}>
                    <Icon name="camera" size={16} color="#fff" />
                  </TouchableOpacity>
                </View>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>Admin User</Text>
                  <Text style={styles.profileEmail}>admin@triserv360.com</Text>
                  <View style={styles.badge}><Text style={styles.badgeText}>Super Admin</Text></View>
                </View>
              </View>
              <View style={styles.settingsGroup}>
                <Text style={styles.groupLabel}>PERSONAL INFORMATION</Text>
                <TouchableOpacity style={styles.settingRow}>
                  <View>
                    <Text style={styles.settingTitle}>Full Name</Text>
                    <Text style={styles.settingValue}>Admin User</Text>
                  </View>
                  <Icon name="chevron-forward" size={18} color="#D1D5DB" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.settingRow}>
                  <View>
                    <Text style={styles.settingTitle}>Email Address</Text>
                    <Text style={styles.settingValue}>admin@triserv360.com</Text>
                  </View>
                  <Icon name="chevron-forward" size={18} color="#D1D5DB" />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        );
      case 'security':
        return (
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={styles.card}>
              <Text style={styles.groupLabel}>SECURITY SETTINGS</Text>
              <TouchableOpacity style={styles.settingRow} onPress={() => setPasswordModalVisible(true)}>
                <View>
                  <Text style={styles.settingTitle}>Change Password</Text>
                  <Text style={styles.settingDesc}>Update your account password</Text>
                </View>
                <Icon name="lock-closed-outline" size={20} color="#059669" />
              </TouchableOpacity>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingTitle}>Two-Factor Authentication</Text>
                  <Text style={styles.settingDesc}>Secure your account with 2FA</Text>
                </View>
                <Switch value={false} trackColor={{ false: "#E5E7EB", true: "#059669" }} />
              </View>
            </View>
          </ScrollView>
        );
      case 'preferences':
        return (
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <View style={styles.card}>
              <Text style={styles.groupLabel}>APP PREFERENCES</Text>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingTitle}>Dark Mode</Text>
                  <Text style={styles.settingDesc}>Switch to dark theme</Text>
                </View>
                <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ false: "#E5E7EB", true: "#059669" }} />
              </View>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingTitle}>Push Notifications</Text>
                  <Text style={styles.settingDesc}>Receive alerts for transactions</Text>
                </View>
                <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: "#E5E7EB", true: "#059669" }} />
              </View>
            </View>
          </ScrollView>
        );
      case 'viewUsers': return <ViewUsers />;
      case 'createUser': return <CreateUser />;
      case 'logs': return <Logs />;
      case 'downloads': return <Downloads />;
      default: return null;
    }
  };

  return (
    <View style={styles.container}>
      <CurrentDate onRefresh={() => Alert.alert("Success", "System settings refreshed.")} onSearch={null} />
      
      <View style={styles.main}>
        <View style={isMobile ? styles.topTabs : styles.sidebar}>
          <ScrollView horizontal={isMobile} showsHorizontalScrollIndicator={false} contentContainerStyle={isMobile ? styles.topTabsContent : styles.sidebarContent}>
            {menuItems.map((item) => (
              <TouchableOpacity key={item.id} style={[styles.menuItem, activeSection === item.id && styles.activeMenuItem]} onPress={() => setActiveSection(item.id)}>
                <Icon name={item.icon} size={20} color={activeSection === item.id ? "#fff" : "#6B7280"} />
                {!isMobile && <Text style={[styles.menuLabel, activeSection === item.id && styles.activeMenuLabel]}>{item.label}</Text>}
              </TouchableOpacity>
            ))}
            {isMobile && (
              <TouchableOpacity style={[styles.menuItem, { backgroundColor: '#FEE2E2' }]} onPress={handleLogout}>
                <Icon name="log-out-outline" size={20} color="#EF4444" />
                <Text style={[styles.menuLabel, { color: '#EF4444' }]}>Logout</Text>
              </TouchableOpacity>
            )}
            
            {!isMobile && (
              <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Icon name="log-out-outline" size={20} color="#EF4444" />
                <Text style={styles.logoutLabel}>Logout</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>

        <View style={styles.contentArea}>
          {renderContent()}
        </View>
      </View>

      <Modal animationType="fade" transparent={true} visible={passwordModalVisible} onRequestClose={() => setPasswordModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Change Password</Text>
            <View style={styles.modalInputGroup}>
              <Text style={styles.modalLabel}>NEW PASSWORD</Text>
              <TextInput style={styles.modalInput} secureTextEntry placeholder="••••••••" placeholderTextColor="#9CA3AF" />
            </View>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setPasswordModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={() => { setPasswordModalVisible(false); Alert.alert("Success", "Password updated successfully"); }}>
                <Text style={styles.saveBtnText}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  main: {
    flex: 1,
    flexDirection: isMobile ? 'column' : 'row',
  },
  sidebar: {
    width: 200,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
    paddingVertical: 12,
  },
  sidebarContent: {
    paddingHorizontal: 12,
    flexGrow: 1,
  },
  topTabs: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  topTabsContent: {
    padding: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 4,
    marginRight: isMobile ? 8 : 0,
    minWidth: isMobile ? 110 : 'auto',
  },
  activeMenuItem: {
    backgroundColor: '#059669',
  },
  menuLabel: {
    marginLeft: 12,
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  activeMenuLabel: {
    color: '#fff',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginTop: 'auto',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 16,
  },
  logoutLabel: {
    marginLeft: 12,
    fontSize: 13,
    fontWeight: '700',
    color: '#EF4444',
  },
  contentArea: {
    flex: 1,
    padding: isMobile ? 12 : 20,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  avatarWrapper: {
    position: 'relative',
  },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#059669',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  profileInfo: {
    marginLeft: 15,
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  profileEmail: {
    fontSize: 13,
    color: '#6B7280',
  },
  badge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  badgeText: {
    color: '#059669',
    fontSize: 9,
    fontWeight: '800',
  },
  groupLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#9CA3AF',
    letterSpacing: 1,
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },
  settingValue: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  settingDesc: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalInputGroup: {
    marginBottom: 20,
  },
  modalLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#374151',
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
    fontSize: 15,
  },
  modalActions: {
    flexDirection: 'row',
  },
  saveBtn: {
    flex: 1.5,
    backgroundColor: '#059669',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 10,
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: '#4B5563',
    fontWeight: '700',
  },
});

export default Setting;
