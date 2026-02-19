import { Route, Routes } from "react-router-dom";
import AdminPage from "./components/pages/admin";
import HomePage from "./components/pages/home";
import LoginPage from "./components/pages/login";


export default function App() {
  
  return (
    <div className="w-full h-screen bg-red-900">
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/admin/*" element={<AdminPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
      </Routes>
      
    </div>

      
   
  );
}


