import React,{useState} from "react";
import { ScrollView, StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import HeaderSection from "../components/HeaderSection";  // Import HeaderSection component
import InputSection from "../components/InputSection";    // Import InputSection component
import ItemSection from "../components/ItemSection";      // Import ItemSection component
import StarModal from "./StarModal";
import BillSection from "./BillSection";
import OtherSection from "./OtherSection";
import CashInTotalSection from "./CashInTotalSection";
import OpeningBalance from "./OpeningBalance";
import { API_URLS } from "../api";

const CashOut = ({onHandleGetTotal}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const navigation = useNavigation();

  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };
  const handleRefresh = () => {
    setRefreshTrigger((prev) => prev + 1);
  };
  return (
    <ScrollView style={styles.container}>
 
      <HeaderSection title="CASH OUT" showOpeningBalance={false}/>

  
      <InputSection apiUrl={API_URLS.RETURN_IN_API} onEntryAdded={handleRefresh}
      // suggestionApiUrl={API_URLS.SEARCH_CASHOUT_2}
      defaultName="Return/Sales"
      useSuggestions={false}
      btntext={"-"}
      />
             <StarModal 
  isVisible={modalVisible}
  onClose={() => setModalVisible(false)}
  apiUrl={API_URLS.CASH_OUT_API}
  suggestionsApiUrl={API_URLS.SEARCH_CASHOUT_2}
  onEntryAdded={handleRefresh}
  refreshTrigger={refreshTrigger}
  useDefaultType={false}
/>
      <TouchableOpacity
          style={[styles.button, styles.starButton, styles.buttonRight]}
          onPress={toggleModal}
        >
          <Text style={styles.buttonText}>★</Text>
        </TouchableOpacity>
        <OpeningBalance apiUrl={API_URLS.FETCH_OPENING_BAL} showOpening={false} title={"Return/Sales"}/>

      <ItemSection apiUrl={API_URLS.CASH_OUT_FETCH} refreshTrigger={refreshTrigger} onRefresh={handleRefresh}/>


      <TouchableOpacity
  onPress={() =>
    navigation.navigate("ViewBill", {
      apiUrl: API_URLS.VIEW_BILL.CASH_OUT,
    })
  }
>
      <BillSection apiUrl={API_URLS.CASH_OUT_BILL_SUM} refreshTrigger={refreshTrigger} title='Expences'/>
      </TouchableOpacity>
      <TouchableOpacity
  onPress={() =>
    navigation.navigate("ViewBill", {
      apiUrl: API_URLS.VIEW_BILL.RETURNS,
    })
  }
>
      <OtherSection apiUrl={API_URLS.CASH_IN_RETURN_SUM} refreshTrigger={refreshTrigger} title='Return'/>
      </TouchableOpacity>
      <CashInTotalSection apiUrl={API_URLS.BILL_RETURNS} refreshTrigger={refreshTrigger} onHandleGetTotal={onHandleGetTotal}/>
   

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: "transparent",
    width: "100%",
  },
  button: {
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  starButton: {
    backgroundColor: '#10B981',
    width:"100%",
  },
});

export default CashOut;
