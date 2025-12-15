import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Login from "./components/Login";
import Signup from "./components/Signup";
import UserDashboard from "./components/user/UserDashboard";
import { ToastContainer } from "react-toastify";
import Context from "./utils/Context";
import Problems from "./components/Problems";
import CodeEditor from "./components/CodeEditor";
import AddProblem from "./components/admin/AddProblem";
import HomePage from "./components/Homepage";

function App() {
  const [sessionLoading, setSessionLoading] = useState(true);
  const [session, setSession] = useState(null);
const API_URL = import.meta.env.VITE_API_URL;
  useEffect(() => {
    getSession();
  }, []);

  const getSession = async () => {
    try {
      setSessionLoading(true);
      const { data } = await axios.get(
        `${API_URL}/api/auth/session`,
        { withCredentials: true }
      );
      setSession(data);
    } catch (err) {
      setSession(null);
    } finally {
      setSessionLoading(false);
    }
  };

  return (
    <Context.Provider
      value={{ session, setSession, sessionLoading, setSessionLoading }}
    >
      <BrowserRouter>
        <Routes>
           <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected User Dashboard */}
          <Route path="/user/dashboard" element={<UserDashboard />}  />
          <Route path="/problems" element ={<Problems />} />
           <Route path="/problems/:id" element ={<CodeEditor />} />

           <Route path="/admin/add-problem" element={<AddProblem />} />
        </Routes>
      </BrowserRouter>

      <ToastContainer position="top-right" autoClose={1500} />
    </Context.Provider>
  );
}

export default App;
