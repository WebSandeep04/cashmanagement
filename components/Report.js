import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Button } from 'react-native';
import { Calendar } from 'react-native-calendars';
import CurrentDate from './CurrentDate';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import api from '../api';
import Icon from 'react-native-vector-icons/Ionicons';

const Report = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [cashInData, setCashInData] = useState([]);
  const [cashOutData, setCashOutData] = useState([]);
  const [showCalendar, setShowCalendar] = useState(false);
  const [cashInPage, setCashInPage] = useState(1);
  const [cashOutPage, setCashOutPage] = useState(1);
  const [totalCashIn, setTotalCashIn] = useState(0);
  const [totalOther, setTotalOther] = useState(0);
  const [totalCashOut, setTotalCashOut] = useState(0);
  const [totalReturn, setTotalReturn] = useState(0);
  const [openingBalance, setOpeningBalance] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);

  const rowsPerPage = 5;

  useEffect(() => {
    const currentDate = new Date().toISOString().split('T')[0];
    setSelectedDate(currentDate);
    fetchData(currentDate);
  }, []);

  const fetchData = async (date) => {
    try {
      const { ok, data } = await api.fetchReport(date);
      if (ok) {
        setCashInData(data.cashin_and_other);
        setCashOutData(data.cashout_and_return);
        setTotalCashIn(parseFloat(data.total_cashin) || 0);
        setTotalOther(parseFloat(data.total_other) || 0);
        setTotalCashOut(parseFloat(data.total_cashout) || 0);
        setTotalReturn(parseFloat(data.total_returns) || 0);
        setGrandTotal(parseFloat(data.grand_total) || 0);
        setOpeningBalance(parseFloat(data.latest_opening_balance) || 0);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleRefresh = () => {
    setCashInPage(1);
    setCashOutPage(1);
    fetchData(selectedDate);
  };

  const handlePrint = async () => {
    try {
      const { ok, data } = await api.fetchReport(selectedDate);
      if (!ok || !data) {
        alert("No data found for the selected date.");
        return;
      }

      const tableHTML = `
        <html>
          <head>
            <style>
              body { font-family: 'Helvetica', sans-serif; padding: 40px; color: #1f2937; }
              .header { text-align: center; margin-bottom: 40px; }
              .title { font-size: 24px; font-weight: bold; color: #059669; margin-bottom: 8px; }
              .date { color: #6b7280; font-size: 14px; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th { background-color: #059669; color: white; text-align: left; padding: 12px; font-size: 12px; text-transform: uppercase; }
              td { padding: 12px; border-bottom: 1px solid #e5e7eb; font-size: 14px; }
              .total-row { background-color: #f9fafb; font-weight: bold; }
              .grand-total { color: #059669; font-size: 18px; }
            </style>
          </head>
          <body>
            <div class="header">
              <div class="title">PETTY CASH REPORT</div>
              <div class="date">${selectedDate}</div>
            </div>
            <table>
              <tr><th>Category</th><th>Amount</th></tr>
              <tr><td>Opening Balance</td><td>Rs ${data.latest_opening_balance}</td></tr>
              <tr><td>Total Cash In</td><td>Rs ${data.total_cashin}</td></tr>
              <tr><td>Total Other</td><td>Rs ${data.total_other}</td></tr>
              <tr class="total-row"><td>Total Inflow</td><td>Rs ${data.total_cashin_other}</td></tr>
              <tr><td>Total Cash Out</td><td>Rs ${data.total_cashout}</td></tr>
              <tr><td>Total Return</td><td>Rs ${data.total_returns}</td></tr>
              <tr class="total-row"><td>Total Outflow</td><td>Rs ${data.total_cashout_returns}</td></tr>
              <tr class="total-row grand-total"><td>GRAND TOTAL</td><td>Rs ${data.grand_total}</td></tr>
            </table>
          </body>
        </html>
      `;

      const pdfOptions = {
        html: tableHTML,
        fileName: `Report_${selectedDate}`,
        directory: 'Documents',
      };
      const pdf = await RNHTMLtoPDF.convert(pdfOptions);
      if (pdf.filePath) alert(`PDF saved to ${pdf.filePath}`);
    } catch (error) {
      alert(`Failed: ${error.message}`);
    }
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    fetchData(date);
    setCashInPage(1);
    setCashOutPage(1);
    setShowCalendar(false);
  };

  const handlePreviousDate = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    const prevDate = newDate.toISOString().split('T')[0];
    setSelectedDate(prevDate);
    fetchData(prevDate);
  };

  const handleNextDate = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    const nextDate = newDate.toISOString().split('T')[0];
    setSelectedDate(nextDate);
    fetchData(nextDate);
  };

  const renderRow = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.rowId}>#{item.id}</Text>
      <Text style={styles.rowName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.rowAmount}>Rs {item.amount}</Text>
    </View>
  );

  const getPaginatedData = (data, page) => data.slice(0, page * rowsPerPage);

  return (
    <View style={styles.container}>
      <CurrentDate onRefresh={handleRefresh} onSearch={null} />
      
      {showCalendar && (
        <View style={styles.calendarWrapper}>
          <Calendar
            current={selectedDate}
            onDayPress={(day) => handleDateChange(day.dateString)}
            markedDates={{ [selectedDate]: { selected: true, selectedColor: '#059669' } }}
            theme={{
              todayTextColor: '#059669',
              selectedDayBackgroundColor: '#059669',
              arrowColor: '#059669',
            }}
          />
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.columns}>
          {/* Left Column: Cash In */}
          <View style={styles.column}>
            <View style={[styles.sectionHeader, { backgroundColor: '#DCFCE7' }]}>
              <Icon name="arrow-down-circle" size={16} color="#059669" />
              <Text style={[styles.sectionTitle, { color: '#059669' }]}>CASH IN</Text>
            </View>
            
            <View style={styles.tableCard}>
              <View style={styles.tableHeader}>
                <Text style={styles.headerLabel}>NAME</Text>
                <Text style={styles.headerLabel}>AMT</Text>
              </View>
              <FlatList
                data={getPaginatedData(cashInData, cashInPage)}
                renderItem={renderRow}
                keyExtractor={(item) => `${item.source}-${item.id}`}
                showsVerticalScrollIndicator={false}
              />
              {cashInPage * rowsPerPage < cashInData.length && (
                <TouchableOpacity onPress={() => setCashInPage(prev => prev + 1)} style={styles.moreBtn}>
                  <Text style={styles.moreBtnText}>More</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Opening: Rs {openingBalance.toFixed(0)}</Text>
              <Text style={styles.summaryLabel}>Total In: Rs {totalCashIn.toFixed(0)}</Text>
              <Text style={styles.summaryValue}>NET: Rs {(openingBalance + totalCashIn + totalOther).toFixed(0)}</Text>
            </View>
          </View>

          {/* Right Column: Cash Out */}
          <View style={styles.column}>
            <View style={[styles.sectionHeader, { backgroundColor: '#FEE2E2' }]}>
              <Icon name="arrow-up-circle" size={16} color="#DC2626" />
              <Text style={[styles.sectionTitle, { color: '#DC2626' }]}>CASH OUT</Text>
            </View>

            <View style={styles.tableCard}>
              <View style={styles.tableHeader}>
                <Text style={styles.headerLabel}>NAME</Text>
                <Text style={styles.headerLabel}>AMT</Text>
              </View>
              <FlatList
                data={getPaginatedData(cashOutData, cashOutPage)}
                renderItem={renderRow}
                keyExtractor={(item) => `${item.source}-${item.id}`}
                showsVerticalScrollIndicator={false}
              />
              {cashOutPage * rowsPerPage < cashOutData.length && (
                <TouchableOpacity onPress={() => setCashOutPage(prev => prev + 1)} style={styles.moreBtn}>
                  <Text style={styles.moreBtnText}>More</Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Out: Rs {totalCashOut.toFixed(0)}</Text>
              <Text style={styles.summaryLabel}>Return: Rs {totalReturn.toFixed(0)}</Text>
              <Text style={[styles.summaryValue, { color: '#DC2626' }]}>NET: Rs {(totalCashOut + totalReturn).toFixed(0)}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.grandTotalBanner}>
        <Text style={styles.grandTotalLabel}>GRAND TOTAL</Text>
        <Text style={styles.grandTotalValue}>Rs {grandTotal.toFixed(2)}</Text>
      </View>

      <View style={styles.actionToolbar}>
        <TouchableOpacity style={styles.iconBtn} onPress={handlePreviousDate}>
          <Icon name="chevron-back" size={24} color="#6B7280" />
        </TouchableOpacity>
        
        <View style={styles.centerActions}>
          <TouchableOpacity style={styles.actionCircle} onPress={handleRefresh}>
            <Icon name="refresh" size={20} color="#059669" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCircle} onPress={() => setShowCalendar(!showCalendar)}>
            <Icon name="calendar" size={20} color="#059669" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCircle} onPress={handlePrint}>
            <Icon name="print" size={20} color="#059669" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.iconBtn} onPress={handleNextDate}>
          <Icon name="chevron-forward" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },
  calendarWrapper: {
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 16,
    padding: 8,
    elevation: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 12,
  },
  columns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  column: {
    width: '48%',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 12,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 6,
    letterSpacing: 0.5,
  },
  tableCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 8,
    minHeight: 220,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    marginBottom: 4,
  },
  headerLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#9CA3AF',
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  rowId: {
    fontSize: 9,
    color: '#9CA3AF',
    width: 24,
  },
  rowName: {
    fontSize: 11,
    color: '#374151',
    fontWeight: '600',
    flex: 1,
  },
  rowAmount: {
    fontSize: 11,
    fontWeight: '700',
    color: '#111827',
  },
  moreBtn: {
    paddingVertical: 6,
    alignItems: 'center',
  },
  moreBtnText: {
    fontSize: 10,
    color: '#059669',
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginTop: 8,
    elevation: 1,
  },
  summaryLabel: {
    fontSize: 10,
    color: '#6B7280',
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: '800',
    color: '#059669',
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 4,
  },
  grandTotalBanner: {
    backgroundColor: '#059669',
    margin: 12,
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  grandTotalLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  grandTotalValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    marginTop: 4,
  },
  actionToolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 8,
  },
  centerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconBtn: {
    padding: 8,
  },
});

export default Report;
