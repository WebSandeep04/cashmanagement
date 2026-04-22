import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const CurrentDate2 = ({ selectedDate }) => {
  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : 'No date selected';

  return (
    <View style={styles.container}>
      <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 2,
    color: '#333',
  },
  dateText: {
    fontSize: 16,
    color: '#555',
    marginVertical: 4,
    textAlign: 'center',
  },
});

export default CurrentDate2;
