import { createContext, useContext } from "react";

type LoadingCoverContextType = {
  isLoading: boolean;
  message?: string;
  setLoadingCover: (active: boolean, message?: string) => void;
};

export const LoadingCoverContext = createContext<LoadingCoverContextType | undefined>(
  undefined
);

export const useLoadingCover = () => {
  const context = useContext(LoadingCoverContext);
  if (!context) {
    throw new Error(
      "useLoadingCover must be used within a LoadingCoverProvider"
    );
  }
  return context;
};