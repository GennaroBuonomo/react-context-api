import { createContext, useState, useContext } from "react";

const BudgetContext = createContext(); 

const BudgetProvider = ({children}) => {

  const [ budgetMode, setyBudgetMode ] = useState(false);
}