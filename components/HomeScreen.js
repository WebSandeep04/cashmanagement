import React, { useState } from "react";
import { StyleSheet, View, Text, Button } from "react-native";
import CashIn from "./CashIn";
import CashOut from "./CashOut";
import GrandTotal from "./GrandTotal";
import CurrentDate from "./CurrentDate";

const HomeScreen = () => {

  const [cashInTotal, setCashInTotal] = useState(0);
  const [cashOutTotal, setCashOutTotal] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);
  const [filteredData, setFilteredData] = useState([]);

  const handleCashInTotal = (total) => {
    setCashInTotal(total);
  };

  const handleCashOutTotal = (total) => {
    setCashOutTotal(total);
  };

  const handleRefresh = () => {
    setRefreshKey((prevKey) => prevKey + 1);
    setCashInTotal(0);
    setCashOutTotal(0);
  };

  const handleSearch = (data) => {
    setFilteredData(data); // Update the data for ItemSection based on search result
  };

  const grandTotal = cashInTotal - cashOutTotal;

  return (
    <View style={styles.container}>
      <CurrentDate showIcons={false} key={refreshKey} onRefresh={handleRefresh} onSearch={handleSearch} />

      <View style={styles.topSection}>
        <View style={styles.halfScreen}>
          <CashIn onHandleGetTotal={handleCashInTotal} key={`cashin-${refreshKey}`} data={filteredData} />
        </View>
        <View style={styles.halfScreen}>
          <CashOut onHandleGetTotal={handleCashOutTotal} key={`cashout-${refreshKey}`} data={filteredData} />
        </View>

      </View>


      <View style={styles.bottomSection}>
        <GrandTotal total={grandTotal} showButtons={false} key={`grandtotal-${refreshKey}`} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0FDF4",

  },
  topSection: {
    flex: 1,
    flexDirection: "row",
    marginTop: 8,
  },
  bottomSection: {
    flex: 0.17,
    justifyContent: "center",
    alignItems: "center",
  },
  halfScreen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default HomeScreen;
