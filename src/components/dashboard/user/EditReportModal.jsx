
"use client";

import { useRef, useState } from "react";
import { Button } from "@heroui/react";
import ProblemStep from "@/components/homePage/reports/ProblemStep";
import LocationEvidenceStep from "@/components/homePage/reports/LocationEvidenceStep";
import { updateReport } from "@/lib/fetchData";

const EditReportModal = ({ report, userId, onClose, onUpdated }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const problemFormRef = useRef(null);
    const locationFormRef = useRef(null);

    const [formData, setFormData] = useState({
        title: report.title || "",
        category: report.category || { id: "", name: "" },
        priority: report.priority || "",
        description: report.description || "",
        division: report.division || { id: "", name: "" },
        district: report.district || { id: "", name: "" },
        upazila: report.upazila || { id: "", name: "" },
        areaWard: report.areaWard || "",
        specificLocation: report.specificLocation || "",
        evidence: (report.evidence || []).map((url, index) => ({
            file: { name: `Evidence ${index + 1}` },
            preview: url,
            url,
            uploading: false,
        })),
    });

    const handleNext = () => {
        const form = problemFormRef.current;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = Object.fromEntries(new FormData(form).entries());

        setFormData((prev) => ({
            ...prev,
            title: data.title,
            priority: data.priority,
            description: data.description,
        }));

        setCurrentStep(2);
    };

    const handleSave = async () => {
        const form = locationFormRef.current;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (formData.evidence.some((image) => image.uploading)) {
            alert("Please wait until all images finish uploading.");
            return;
        }

        if (formData.evidence.some((image) => image.uploadFailed)) {
            alert("Please remove failed images and try again.");
            return;
        }

        try {
            setLoading(true);

            const data = Object.fromEntries(new FormData(form).entries());

            const updatedData = {
                ...formData,
                areaWard: data.areaWard,
                specificLocation: data.specificLocation,
                evidence: formData.evidence.map((image) => image.url),
                userId,
            };

            await updateReport(report._id, updatedData);

            await onUpdated();
            onClose();
        } catch (error) {
            alert(error.message || "Failed to update report");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-7">
                <h2 className="mb-6 text-xl font-semibold text-[#11382B]">
                    Edit Report
                </h2>

                {currentStep === 1 && (
                    <ProblemStep
                        formRef={problemFormRef}
                        formData={formData}
                        setFormData={setFormData}
                    />
                )}

                {currentStep === 2 && (
                    <LocationEvidenceStep
                        formRef={locationFormRef}
                        formData={formData}
                        setFormData={setFormData}
                    />
                )}

                <div className="mt-6 flex justify-between border-t pt-5">
                    <Button
                        variant="bordered"
                        onPress={onClose}
                        isDisabled={loading}
                    >
                        Cancel
                    </Button>

                    {currentStep === 1 ? (
                        <Button
                            onPress={handleNext}
                            className="bg-[#0F6848] text-white"
                        >
                            Next
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            <Button
                                variant="bordered"
                                onPress={() => setCurrentStep(1)}
                            >
                                Back
                            </Button>

                            <Button
                                isLoading={loading}
                                onPress={handleSave}
                                className="bg-[#0F6848] text-white"
                            >
                                Save Changes
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EditReportModal;
