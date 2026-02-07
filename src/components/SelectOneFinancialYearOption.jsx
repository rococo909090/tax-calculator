import Card from "./Card.jsx";


const SelectOneFinancialYearOption = ({ 
  yearSelected,
  on2023_24Click, on2024_25Click, on2025_26Click   

}) => {

  return(

    <Card>
      <h2>Select Financial Year</h2>

      <button
        onClick= {on2023_24Click}
        className={yearSelected === "2023-24" ? "active" : "muted"}
      >
        FY 2023-24
      </button>

      <button
        onClick= {on2024_25Click}
        className={yearSelected === "2024-25" ? "active" : "muted"}
      >
        FY 2024-25
      </button>

      <button
        onClick= {on2025_26Click}
        className={yearSelected === "2025-26" ? "active" : "muted"}
      >
        FY 2025-26
      </button>

    </Card>
    
  );
};

export default SelectOneFinancialYearOption;