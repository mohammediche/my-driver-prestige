import React from "react";
import { X, CheckCircle, XCircle } from "lucide-react";
import { usePopup } from "../context/PopupContext";
export function Popup() {
    const { isOpen, type, message, hidePopup } = usePopup();
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
                onClick={hidePopup}
            />
            <div className="relative bg-[#1a1a1a] rounded-xl p-6 max-w-sm w-full shadow-lg transform transition-all animate-fadeIn">
                <button
                    onClick={hidePopup}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>
                <div className="flex flex-col items-center text-center gap-4">
                    {type === "success" ? (
                        <CheckCircle className="w-12 h-12 text-[#d1ff1a]" />
                    ) : (
                        <XCircle className="w-12 h-12 text-red-500" />
                    )}
                    <p className="text-white text-lg font-medium">{message}</p>
                    <button
                        onClick={hidePopup}
                        className="mt-2 px-6 py-2 bg-[#d1ff1a] text-black rounded-lg hover:bg-[#b8e617] transition-colors"
                    >
                        Fermer
                    </button>
                </div>
            </div>
        </div>
    );
}
