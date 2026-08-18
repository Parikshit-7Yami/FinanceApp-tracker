import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Dashbord from './pages/dashbord';
import Auth from './pages/auth';
import { FinancialRecordsProvider } from './contexts/financial-records-context';

function App() {
  return (
    <>
      <BrowserRouter basename="/FinanceApp-tracker">
        <div className="app-container">
          <Routes>
            <Route path="/" element={
              <FinancialRecordsProvider>
                <Dashbord />
              </FinancialRecordsProvider>} 
              />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;



