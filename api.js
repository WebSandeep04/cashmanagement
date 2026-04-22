const BASE_URL = 'https://darkgrey-armadillo-505308.hostingersite.com/sanjaypettycash/pitycash/';

export const API_URLS = {
  LOGIN: `${BASE_URL}login.php`,
  UPDATE_PASSWORD: `${BASE_URL}update_password.php`,
  FETCH_USERS: `${BASE_URL}fetch_users.php`,
  USER_API: `${BASE_URL}user-api.php`,

  // Cash In
  CASH_IN_API: `${BASE_URL}cashIn-api.php`,
  OTHER_IN_API: `${BASE_URL}otherIn-api.php`,
  SEARCH_OTHER_2: `${BASE_URL}search_other2.php`,
  FETCH_OPENING_BAL: `${BASE_URL}fetch_opening_bal.php`,
  CASH_IN_FETCH: `${BASE_URL}cashInfetch-api2.php`,
  CASH_IN_BILL_SUM: `${BASE_URL}cashinbillsum.php`,
  CASH_IN_OTHER_SUM: `${BASE_URL}cashinothersum.php`,
  BILL_OTHER_OPENING_BAL: `${BASE_URL}bill_other_openingbal.php`,

  // Cash Out
  RETURN_IN_API: `${BASE_URL}retunIn-api.php`, // note: 'retun' is intentionally misspelled as per codebase
  CASH_OUT_API: `${BASE_URL}cashout-api.php`,
  SEARCH_CASHOUT_2: `${BASE_URL}search_cashout2.php`,
  CASH_OUT_FETCH: `${BASE_URL}cashoutfetch-api2.php`,
  CASH_OUT_BILL_SUM: `${BASE_URL}cashoutbillsum.php`,
  CASH_IN_RETURN_SUM: `${BASE_URL}cashinreturnsum.php`,
  BILL_RETURNS: `${BASE_URL}bill_returns.php`,

  // Reports & Logs
  REPORT_API: `${BASE_URL}report-api.php`,
  FETCH_LOGS: `${BASE_URL}fetchLog.php`,

  // View Bill Endpoints (Generic Lists)
  VIEW_BILL: {
    CASH_IN: `${BASE_URL}fetchbillforcurrentdate.php`,
    OTHER: `${BASE_URL}fetchotherforcurrentdate.php`,
    CASH_OUT: `${BASE_URL}fetchcashoutforcurrentdate.php`,
    RETURNS: `${BASE_URL}fetchreturnsforcurrentdate.php`,
  },

  // User specific
  FETCH_CASHIN_ACC_TO_USERID: `${BASE_URL}fetchcashin_acctouserid.php`,
  FETCH_BILL_FOR_USER: `${BASE_URL}fetchbillfortheuser.php`,
};

/**
 * Generic GET request
 */
export const get = async (url) => {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return { ok: response.ok, status: response.status, data };
  } catch (error) {
    console.error(`GET Error (${url}):`, error);
    return { ok: false, error };
  }
};

/**
 * Generic POST request
 */
export const post = async (url, body) => {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    return { ok: response.ok, status: response.status, data };
  } catch (error) {
    console.error(`POST Error (${url}):`, error);
    return { ok: false, error };
  }
};

/**
 * Consolidated API Service
 */
const api = {
  // Generic methods
  get,
  post,

  // Auth & Users
  login: (email, password) => post(API_URLS.LOGIN, { email, password }),
  updatePassword: (id, password) => post(API_URLS.UPDATE_PASSWORD, { id, password }),
  fetchUsers: () => get(API_URLS.FETCH_USERS),
  createUser: (name, email, password) => post(API_URLS.USER_API, { name, email, password }),

  // Cash In Transactions
  addCashIn: (payload) => post(API_URLS.CASH_IN_API, payload),
  addOtherIn: (payload) => post(API_URLS.OTHER_IN_API, payload),
  fetchCashInItems: (date) => get(`${API_URLS.CASH_IN_FETCH}${date ? `?date=${date}` : ""}`),
  fetchOpeningBalance: () => get(API_URLS.FETCH_OPENING_BAL),

  // Cash Out Transactions
  addReturnIn: (payload) => post(API_URLS.RETURN_IN_API, payload),
  addCashOut: (payload) => post(API_URLS.CASH_OUT_API, payload),
  fetchCashOutItems: (date) => get(`${API_URLS.CASH_OUT_FETCH}${date ? `?date=${date}` : ""}`),

  // Suggestions
  fetchSuggestions: (apiUrl, query) => get(`${apiUrl}?query=${query}`),

  // Reports
  fetchReport: (date) => get(`${API_URLS.REPORT_API}?date=${date}`),

  // Logs
  fetchLogs: () => get(API_URLS.FETCH_LOGS),

  // User Specific
  fetchCashInByUserId: (userId) => get(`${API_URLS.FETCH_CASHIN_ACC_TO_USERID}?user_id=${userId}`),
  fetchBillsByUserId: (userId) => get(`${API_URLS.FETCH_BILL_FOR_USER}?user_id=${userId}`),
};

export default api;
