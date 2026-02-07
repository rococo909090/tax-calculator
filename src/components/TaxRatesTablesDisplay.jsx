import Card from "./Card.jsx";
import { taxRatesTables } from "../data/taxRatesTables.js";

const TaxRatesTablesDisplay = ({ 
  yearSelected,
  


}) => {

const displayIndividualTaxRatesTable = taxRatesTables[yearSelected].map ( (row, index) => (

  <div className="tax_table_row" key={index}>
    <h2>{row.range}</h2>
    <h2>{row.rate}</h2>
  </div>
))


  return(

    <Card>

        <h2>Tax Rates - FY {yearSelected}</h2>

        <div className="tax_rates_table_headings">
          <h2>Taxable Income</h2>
          <h2>Tax Rate</h2>
        </div>

        {displayIndividualTaxRatesTable}

    </Card>


  );
};

export default TaxRatesTablesDisplay;