import { minMaxTaxRateBaseTaxAmount } from "../data/minMaxTaxRateBaseTaxAmount.js";
import Card from "./Card.jsx";


const ResultAfterClickCalculateTaxButton = ({ 
    incomeEntered, 
    yearSelected,
    resultToDisplay,
}) => {

    // function to calculate tax amount
    const calculateTax = () => {
    const brackets = minMaxTaxRateBaseTaxAmount[yearSelected];
    const income = Number(incomeEntered);
  
    for (const bracket of brackets) {
        if (income <= bracket.max) {
        return bracket.baseTax + (income - bracket.min) * bracket.rate;
        }
    }
    return 0;
    };

    if (!resultToDisplay) return null;

    return (
        <Card>
            <h2>Result</h2>
            <p>Financial Year: {yearSelected}</p>
            <p>Income Entered by user: {incomeEntered}</p>
            <p>Tax amount: {calculateTax()}</p>
        </Card>

    );
};

export default ResultAfterClickCalculateTaxButton;