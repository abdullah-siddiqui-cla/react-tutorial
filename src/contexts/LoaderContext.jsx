import { createContext } from "react";

const LoaderContext = createContext();

export const LoaderProvider = ({ loading, setLoading, children }) => {
  return (
    <LoaderContext.Provider value={{ loading, setLoading }}>
      {children}
    </LoaderContext.Provider>
  );
};

export default LoaderContext;
