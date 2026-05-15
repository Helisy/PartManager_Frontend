import { useCallback, useMemo, useState, type ReactNode } from "react";
import { LoadingCoverContext } from "../hooks/useLoadingCover";
import { LoadingSpinner } from "./LoadingSpinner";

type LoadingCoverProviderProps = {
  children: ReactNode;
};

export const LoadingCoverProvider: React.FC<LoadingCoverProviderProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | undefined>(undefined);

  const setLoadingCover = useCallback(
    (active: boolean, msg?: string) => {
      setIsLoading(active);
      setMessage(msg);
    },
    []
  );

  const value = useMemo(
    () => ({
      isLoading,
      message,
      setLoadingCover,
    }),
    [isLoading, message, setLoadingCover]
  );

  return (
    <LoadingCoverContext.Provider value={value}>
      {children}
      {isLoading && (
        <div className="absolute w-screen h-screen bg-black/80 top-0 z-49 flex justify-center items-center flex-col gap-8">
            
            <LoadingSpinner size="md"/>
            <div className="text-gray-200 text-lg max-w-1/4 text-center">
                {message}
            </div>
        </div>
      )}
    </LoadingCoverContext.Provider>
  );
};