import Card from "./Card.jsx";

const EnterIncomeAndCalculateTax = ({ 
  incomeEntered, setIncomeEntered, 
  onCalculateTaxClick, 
}) => {

  

  return(
    <Card>

      <h2>Calculate Tax</h2>
      <p>Annual Taxable Income</p>

      <input
        type="number"
        value={incomeEntered}
        placeholder="Enter your income"
        onChange= {(e) => setIncomeEntered(e.target.value)}
      />

      <button 
        onClick={onCalculateTaxClick}
        className={ incomeEntered > 0 ? "active" : "muted"}
      >
        Calculate Tax
      </button>
    </Card>

  );
};

export default EnterIncomeAndCalculateTax;