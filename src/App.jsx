import { Route, Routes } from "react-router-dom";
import AdminPage from "./components/pages/admin";
import HomePage from "./components/pages/home";
import LoginPage from "./components/pages/login";
import Test from "./components/test";


export default function App() {
  
  return (
    <div className="w-full h-screen bg-primary text-secondary">
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/admin/*" element={<AdminPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/test" element={<Test/>}/>
        

      </Routes>
      
    </div>

      
   
  );
}


