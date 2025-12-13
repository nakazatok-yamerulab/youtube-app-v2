"use strict";
import { useState, useEffect } from "react";
import { X, Save, Clock } from "lucide-react";

interface DetoxSettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DetoxSettingsModal({ isOpen, onClose }: DetoxSettingsModalProps) {
    const [enabled, setEnabled] = useState(false);
    const [startTime, setStartTime] = useState("23:00");
    const [endTime, setEndTime] = useState("07:00");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            fetch("/api/settings")
                .then((res) => res.json())
                .then((data) => {
                    if (data.id) {
                        setEnabled(data.enabled);
                        setStartTime(data.startTime || "23:00");
                        setEndTime(data.endTime || "07:00");
                    }
                })
                .catch((err) => console.error(err));
        }
    }, [isOpen]);

    const handleSave = async () => {
        setLoading(true);
        try {
            await fetch("/api/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ enabled, startTime, endTime }),
            });
            onClose();
        } catch (error) {
            console.error(error);
            alert("Failed to save settings");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                        <Clock className="w-6 h-6 text-indigo-600" />
                        <h2 className="text-xl font-bold text-gray-800">Digital Detox</h2>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Main Toggle */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                            <p className="font-semibold text-gray-900">Enable Detox Mode</p>
                            <p className="text-sm text-gray-500">Block access during set hours</p>
                        </div>
                        <button
                            onClick={() => setEnabled(!enabled)}
                            className={`w-12 h-6 rounded-full transition-colors relative ${enabled ? "bg-indigo-600" : "bg-gray-300"
                                }`}
                        >
                            <div
                                className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${enabled ? "translate-x-6" : "translate-x-0"
                                    }`}
                            />
                        </button>
                    </div>

                    {/* Time Settings */}
                    <div className={`space-y-4 transition-opacity ${enabled ? "opacity-100" : "opacity-50 pointer-events-none"}`}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Start Time (Sleep)</label>
                            <input
                                type="time"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">End Time (Wake up)</label>
                            <input
                                type="time"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow transition-transform active:scale-95 flex justify-center items-center gap-2"
                    >
                        {loading ? "Saving..." : <><Save className="w-4 h-4" /> Save Settings</>}
                    </button>
                </div>
            </div>
        </div>
    );
}
