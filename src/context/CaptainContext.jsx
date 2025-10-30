import React, { createContext, useState } from "react";

export const CaptainDataContext = createContext(null);
// export const useCaptain = () => {
//   const context = React.useContext(CaptainDataContext);
//   if (context === undefined) {
//     throw new Error("useCaptain must be used within a CaptainContextProvider");
//   }
//   return context;
// };
const CaptainContext = ({ children }) => {
  const [captain, setCaptain] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateCaptain = (captain) => {
    setCaptain(captain);
  };
  const value = {
    captain,
    setCaptain,
    isLoading,
    setIsLoading,
    error,
    setError,
    updateCaptain,
  };
  return (
    <div>
      <CaptainDataContext.Provider value={value}>
        {children}
      </CaptainDataContext.Provider>
    </div>
  );
};

export default CaptainContext;
