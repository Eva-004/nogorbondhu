"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";

const ResolutionForm = ({ onSubmit, loading }) => {
    const [description, setDescription] = useState("");
    const [proofFiles, setProofFiles] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            description,
            proofFiles,
        });
    };

    const removeImage = (index) => {
        setProofFiles(proofFiles.filter((_, i) => i !== index));
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-gray-200 bg-white p-5"
        >
            <h2 className="mb-4 text-lg font-semibold text-gray-800">
                Resolution Information
            </h2>

            <label className="mb-2 block text-sm font-medium text-gray-700">
                Resolution Description
            </label>

            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe how the problem was solved..."
                rows={4}
                required
                className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-green-600"
            />

            <label className="mb-2 mt-5 block text-sm font-medium text-gray-700">
                Upload Proof Photos
            </label>

            <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-gray-300 p-6 hover:border-green-600">
                <Upload size={24} className="mb-2 text-gray-400" />

                <span className="text-sm text-gray-600">
                    Click to upload proof photos
                </span>

                <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) =>
                        setProofFiles((prev) => [
                            ...prev,
                            ...Array.from(e.target.files),
                        ])
                    }
                    className="hidden"
                />
            </label>

            {proofFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                    {proofFiles.map((file, index) => (
                        <div
                            key={`${file.name}-${index}`}
                            className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                        >
                            <span className="truncate text-sm text-gray-600">
                                {file.name}
                            </span>

                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="text-red-500"
                            >
                                <X size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="mt-5 w-full rounded-lg bg-green-700 px-4 py-3 text-sm font-medium text-white hover:bg-green-800 disabled:opacity-50"
            >
                {loading ? "Submitting..." : "Mark as Resolved"}
            </button>
        </form>
    );
};

export default ResolutionForm;