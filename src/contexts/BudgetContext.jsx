import { createContext, useState, useContext } from "react";

const BudgetContext = createContext(); 

const BudgetProvider = ({children}) => {

  const [ budgetMode, setyBudgetMode ] = useState(false);

  const toggleBudgetMode = () => {
    setyBudgetMode(!budgetMode);
  };

  return(<BudgetContext.Provider value={{budgetMode, toggleBudgetMode}}>
    {children}
  </BudgetContext.Provider>)
};

const useBudget = () => {
  const context = useContext(BudgetContext);
  return context;
};

export{ BudgetProvider, useBudget }