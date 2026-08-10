import { Routes, Route } from "react-router-dom";
import HomePage from "./assets/pages/HomePage";
import StudentTablePage from './assets/pages/StudentTablePage';
import StudentDetailsPage from './assets/pages/StudentDetailsPage.tsx';
import Layout from "./assets/layout/Layout";
import ReportPage from "./assets/pages/ReportPage.tsx";

function App() {
  return (

    <Routes>
      <Route path="/" element={<Layout/>}> 
        <Route index element={<HomePage/>}/>
        <Route path="/students/table" element={<StudentTablePage/>} />
        <Route path="/students/:id" element={<StudentDetailsPage/>} />
        <Route path="/reports" element={<ReportPage />} />
      </Route>
    </Routes>
  );
}

export default App
