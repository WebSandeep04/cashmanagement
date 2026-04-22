// import React, { useState, useEffect } from 'react';
// import { View, Text, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
// import { Calendar } from 'react-native-calendars';
// import CurrentDate from './CurrentDate';
// import OpeningBalance from './OpeningBalance';
// import Icon from 'react-native-vector-icons/Ionicons';
// const App = () => {
//   const [selectedDate, setSelectedDate] = useState('');
//   const [cashInData, setCashInData] = useState([]);
//   const [cashOutData, setCashOutData] = useState([]);
//   const [showCalendar, setShowCalendar] = useState(false);
//   const [cashInPage, setCashInPage] = useState(1);
//   const [cashOutPage, setCashOutPage] = useState(1);
//   const [totalCashIn, setTotalCashIn] = useState(0);
//   const [totalOther, setTotalOther] = useState(0);
//   const [totalCashOut, setTotalCashOut] = useState(0);
//   const [totalReturn, setTotalReturn] = useState(0);
//   const [cashinOther, setCashinOther] = useState(0);
//   const [CashoutReturn, setCashoutReturn] = useState(0);
//   const [grandTotal, setGrandTotal] = useState(0);
//   const [openingBalance, setOpeningBalance] = useState(0);
  
//   const rowsPerPage = 5;

//   useEffect(() => {
//     const currentDate = new Date().toISOString().split('T')[0]; // Get current date in 'YYYY-MM-DD' format
//     setSelectedDate(currentDate);
//     fetchData(currentDate);
//   }, []);

//   const fetchData = (date) => {
//     fetch(`http://192.168.1.5:82/pitycash/report-api.php?date=${date}`)
//       .then((response) => response.json())
//       .then((data) => {
//         setCashInData(data.cashin_and_other);
//         setCashOutData(data.cashout_and_return);
//         // Ensure the totals are numbers, fallback to 0 if they are undefined
//         setTotalCashIn(parseFloat(data.total_cashin) || 0);
//         setTotalOther(parseFloat(data.total_other) || 0);
//         setTotalCashOut(parseFloat(data.total_cashout) || 0);
//         setTotalReturn(parseFloat(data.total_returns) || 0);
//         setCashinOther(parseFloat(data.total_returns) || 0);
//         setTotalReturn(parseFloat(data.total_returns) || 0);
//         setCashinOther(parseFloat(data.total_cashin_other) || 0);
//         setCashoutReturn(parseFloat(data.total_returns) || 0);
//         setGrandTotal(parseFloat(data.grand_total) || 0);
//         setOpeningBalance(parseFloat(data.latest_opening_balance) || 0);
//       })
//       .catch((error) => {
//         console.error('Error fetching data:', error);
//       });
//   };
  
//   const handleRefresh = () => {
//     // Reset pagination
//     setCashInPage(1);
//     setCashOutPage(1);
//     // Re-fetch data for the selected date
//     fetchData(selectedDate);
//   };

//   const handleDateChange = (date) => {
//     setSelectedDate(date);
//     fetchData(date);
//     setCashInPage(1);
//     setCashOutPage(1);
//     setShowCalendar(false); // Close calendar after selecting a date
//   };

//   const renderCashInRow = ({ item }) => (
//     <View style={styles.row}>
//       <Text style={styles.rowText}>{item.id}</Text>
//       <Text style={styles.rowText}>{item.name}</Text>
//       <Text style={styles.rowText}>{item.amount}</Text>
//     </View>
//   );

//   const renderCashOutRow = ({ item }) => (
//     <View style={styles.row}>
//       <Text style={styles.rowText}>{item.id}</Text>
//       <Text style={styles.rowText}>{item.name}</Text>
//       <Text style={styles.rowText}>{item.amount}</Text>
//     </View>
//   );

//   const getPaginatedData = (data, page) => {
//     const startIndex = (page - 1) * rowsPerPage;
//     return data.slice(startIndex, startIndex + rowsPerPage);
//   };

  

//   return (
//     <View style={styles.container}>
//       {/* Current Date Section */}
//       <CurrentDate />

//       {/* Calendar Button at Top Right */}
//       <TouchableOpacity
//         style={styles.calendarButton}
//         onPress={() => setShowCalendar(!showCalendar)}
//       >
//         <Text>📅</Text>
//       </TouchableOpacity>

//       {/* Calendar */}
//       {showCalendar && (
//         <Calendar
//           current={selectedDate}
//           onDayPress={(day) => handleDateChange(day.dateString)}
//           markedDates={{ [selectedDate]: { selected: true } }}
//         />
//       )}

// <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh} >
//         <Text style={styles.refreshText} >🔄</Text>
//       </TouchableOpacity>

//       {/* Main Content Layout */}
//       <View style={styles.mainContent}>
//         {/* Cash In Section (Left Half) */}
//         <View style={styles.leftSection}>
//   {/* Cash In Table */}
//   <View style={styles.tableContainer}>
//     <FlatList
//       data={getPaginatedData(cashInData, cashInPage)}
//       renderItem={renderCashInRow}
//       keyExtractor={(item) => item.id}
//     />
//     {cashInPage * rowsPerPage < cashInData.length && (
//       <Button
//         title="View More"
//         onPress={() => setCashInPage(cashInPage + 1)}
//       />
//     )}
//   </View>
//   {/* Cards */}
//   <View style={styles.cardsContainer}>
//   <View style={[styles.card, { flex: 1, marginRight: 10 }]}>
//     <Text style={styles.cardTitle}>Cash In: {totalCashIn.toFixed(2)}</Text>
//   </View>
//   <View style={[styles.card, { flex: 1, marginRight: 10 }]}>
//     <Text style={styles.cardTitle}>Total Other: {totalOther.toFixed(2)}</Text>
//   </View>
//   <View style={[styles.card, { flex: 1 }]}>
//     <Text style={styles.cardTitle}>Cash In + Other :{(openingBalance + totalCashIn + totalOther).toFixed(2)}</Text>
//   </View>
// </View>
// </View>
//         {/* Cash Out Section (Right Half) */}
//         <View style={styles.rightSection}>
//   {/* Cash Out Table */}
//   <View style={styles.tableContainer}>
//     <FlatList
//       data={getPaginatedData(cashOutData, cashOutPage)}
//       renderItem={renderCashOutRow}
//       keyExtractor={(item) => item.id}
//     />
//     {cashOutPage * rowsPerPage < cashOutData.length && (
//       <Button
//         title="View More"
//         onPress={() => setCashOutPage(cashOutPage + 1)}
//       />
//     )}
//   </View>
//   {/* Cards */}
//   <View style={styles.cardsContainer}>
//     <View style={[styles.card, { flex: 1, marginRight: 10 }]}>
//       <Text style={styles.cardTitle}>Total Cash Out: {totalCashOut.toFixed(2)}</Text>
//     </View>
//     <View style={[styles.card, { flex: 1, marginRight: 10 }]}>
//       <Text style={styles.cardTitle}>Total Return: {totalReturn.toFixed(2)}</Text>
//     </View>
//     <View style={[styles.card, { flex: 1 }]}>
//     <Text style={styles.cardTitle}>Cash In + Other: {(totalCashOut + totalReturn).toFixed(2)}</Text>
//   </View>
//   </View>
// </View>
//       </View>
//       {/* Footer */}
//       <View style={styles.footer}>
//         <Text style={styles.cardTitle}>Grand Total: {grandTotal.toFixed(2)}</Text>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'flex-start', // Align items at the top
//     backgroundColor: '#f5f5f5', // Light background for the whole screen
//   },
//   calendarButton: {
//     position: 'absolute',
//     top: 2,
//     right: 50,
//     backgroundColor: '#fff',
//     padding: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   mainContent: {
//     flexDirection: 'row', // Two-column layout (Cash In on left, Cash Out on right)
//     marginTop:5,
//     justifyContent: 'space-between',
//     flex:1,
//   },
//   leftSection: {
//     width: '50%', // Left half for Cash In
//     paddingRight: 10,
//   },
//   rightSection: {
//     width: '50%', // Right half for Cash Out
//     paddingLeft: 10,
//   },
//   tableContainer: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 5,
//     overflow: 'hidden',
//     backgroundColor: '#fff', // White background for the table
//     marginBottom: 10,
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingVertical: 8,
//     paddingHorizontal: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   rowText: {
//     fontSize: 14,
//     color: '#333', // Dark text for rows
//     flex: 1,
//     textAlign: 'center',
//   },
//   rowHeader: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#fff',
//     backgroundColor: '#4CAF50', // Header background color
//     padding: 10,
//   },
//   cardsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 8,
//     position: 'absolute', // Makes it sticky at the bottom
//     bottom: 0, // Place above the footer
//     left: 0,
//     right: 0,
//     paddingHorizontal: 10, // Add padding for alignment
//   },
//   card: {
//     width: '48%', // Two cards
//     padding: 8,
//     backgroundColor: '#fff', // White background for the cards
//     marginBottom: 5,
//     borderRadius: 5,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowRadius: 5,
//     elevation: 2,
//   },
//   cardTitle: {
//     fontSize: 10,
//     textAlign: 'center',
//   },
//   footer: {
//     width: '100%', // Two cards
//     padding: 8,
//     backgroundColor: '#fff', // White background for the cards
//     marginBottom: 5,
//     borderRadius: 5,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowRadius: 5,
//     elevation: 2,
//   },
//   refreshButton: {
//   position: 'absolute',
//   top:12,
//   left:20,
//   },
// });

// export default App;
