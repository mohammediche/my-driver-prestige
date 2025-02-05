import React, { useState, createContext, useContext } from "react";
interface PopupContextType {
    isOpen: boolean;
    type: "success" | "error";
    message: string;
    showPopup: (type: "success" | "error", message: string) => void;
    hidePopup: () => void;
}
const PopupContext = createContext<PopupContextType | undefined>(undefined);
export function PopupProvider({ children }: { children: React.ReactNode }) {
    const [popupState, setPopupState] = useState<PopupContextType>({
        isOpen: false,
        type: "success" as const,
        message: "",
        showPopup: () => {},
        hidePopup: () => {},
    });
    const showPopup = (type: "success" | "error", message: string) => {
        setPopupState((prev) => ({
            ...prev,
            isOpen: true,
            type,
            message,
        }));
    };
    const hidePopup = () => {
        setPopupState((prev) => ({
            ...prev,
            isOpen: false,
        }));
    };
    return (
        <PopupContext.Provider
            value={{
                ...popupState,
                showPopup,
                hidePopup,
            }}
        >
            {children}
        </PopupContext.Provider>
    );
}
export function usePopup() {
    const context = useContext(PopupContext);
    if (context === undefined) {
        throw new Error("usePopup must be used within a PopupProvider");
    }
    return context;
}
