import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const HeaderIcons = ({ onCalendarPress, onPrintPress }) => {
  return (
    <View style={styles.headerIconsContainer}>
      {/* Calendar Icon */}
      <TouchableOpacity onPress={onCalendarPress}>
        <Icon name="calendar-outline" size={25} color="black" style={styles.icon} />
      </TouchableOpacity>

      {/* Print Icon */}
      <TouchableOpacity onPress={onPrintPress}>
        <Icon name="print-outline" size={25} color="black" style={styles.icon} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  headerIconsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 30,
    marginTop:5,
  },
  icon: {
    marginHorizontal: 10,
  },
});

export default HeaderIcons;
