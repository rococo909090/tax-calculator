import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx';
import SelectOneFinancialYearOption from './components/SelectOneFinancialYearOption.jsx';
import TaxRatesTablesDisplay from './components/TaxRatesTablesDisplay.jsx';
import EnterIncomeAndCalculateTax from './components/EnterIncomeAndCalculateTax.jsx';
import ResultAfterClickCalculateTaxButton from './components/ResultAfterClickCalculateTaxButton.jsx';


const App = () => {

  const [userYear, setUserYear] = useState("2025-26");
  const [userIncome, setUserIncome] = useState(0);
  const [userResult, setUserResult] = useState(false);

  const handle2023_24Click = () => {setUserYear("2023-24"), setUserResult(false)};
  const handle2024_25Click = () => {setUserYear("2024-25"), setUserResult(false)};
  const handle2025_26Click = () => {setUserYear("2025-26"), setUserResult(false)};

  const handleCalculateTaxClick = () => {setUserResult(true)};  

  

  return(
    <>
      <Header />

      <SelectOneFinancialYearOption
        on2023_24Click={handle2023_24Click}
        on2024_25Click={handle2024_25Click}
        on2025_26Click={handle2025_26Click}
        yearSelected={userYear}
      />

      <div className="selected-year-display">

        <TaxRatesTablesDisplay
          yearSelected={userYear}
        />

        <EnterIncomeAndCalculateTax 
          incomeEntered = {userIncome}
          setIncomeEntered = {setUserIncome}
          onCalculateTaxClick = {handleCalculateTaxClick}
        />

      </div>

      <ResultAfterClickCalculateTaxButton
        yearSelected = {userYear}
        incomeEntered = {userIncome}
        resultToDisplay = {userResult}
      />
    
    </>
    

  );
};

export default App
