
"use client";

import { useMemo, useState } from "react";
import bd from "bd-geojson";

const LocationSelector = ({
    location,
    onChange,
    targetLevel,
    onTargetLevelChange,
}) => {
    const [divisionId, setDivisionId] = useState("");
    const [districtId, setDistrictId] = useState("");

    const divisions = bd.getDivisions();

    const districts = useMemo(
        () => divisionId ? bd.getDistrictsByDivision(divisionId) : [],
        [divisionId]
    );

    const upazilas = useMemo(
        () => districtId ? bd.getUpazilasByDistrict(districtId) : [],
        [districtId]
    );

    const handleChange = (field, value) => {
        onChange({
            ...location,
            [field]: value,
        });
    };

    const handleDivisionChange = (id) => {
        setDivisionId(id);
        setDistrictId("");

        const division = divisions.find(item => String(item.id) === id);

        onChange({
            ...location,
            division: division?.name || "",
            district: "",
            upazila: "",
        });
    };

    const handleDistrictChange = (id) => {
        setDistrictId(id);

        const district = districts.find(item => String(item.id) === id);

        onChange({
            ...location,
            district: district?.name || "",
            upazila: "",
        });
    };

    const showField = (field) => {
        const levels = [
            "area",
            "locality",
            "upazila",
            "district",
            "division",
        ];

        return targetLevel === "nationwide" ||
            levels.indexOf(field) >= levels.indexOf(targetLevel);
    };

    return (
        <div className="space-y-4">
            <div>
                <label className="mb-2 block text-sm font-medium text-[#11382B]">
                    Target Audience
                </label>

                <select
                    value={targetLevel}
                    onChange={(e) => onTargetLevelChange(e.target.value)}
                    className="w-full rounded-lg border border-[#9BD3B6] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0F6848]"
                >
                    <option value="area">Specific Area</option>
                    <option value="locality">Locality</option>
                    <option value="upazila">Upazila</option>
                    <option value="district">District</option>
                    <option value="division">Division</option>
                    <option value="nationwide">Nationwide</option>
                </select>
            </div>

            {targetLevel !== "nationwide" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {showField("division") && (
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#11382B]">
                                Division
                            </label>

                            <select
                                value={divisionId}
                                onChange={(e) => handleDivisionChange(e.target.value)}
                                className="w-full rounded-lg border border-[#9BD3B6] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0F6848]"
                            >
                                <option value="">Select Division</option>

                                {divisions.map(item => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {showField("district") && (
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#11382B]">
                                District
                            </label>

                            <select
                                value={districtId}
                                onChange={(e) => handleDistrictChange(e.target.value)}
                                disabled={!divisionId}
                                className="w-full rounded-lg border border-[#9BD3B6] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0F6848] disabled:bg-gray-100"
                            >
                                <option value="">Select District</option>

                                {districts.map(item => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {showField("upazila") && (
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#11382B]">
                                Upazila / Thana
                            </label>

                            <select
                                value={location.upazila}
                                onChange={(e) => handleChange("upazila", e.target.value)}
                                disabled={!districtId}
                                className="w-full rounded-lg border border-[#9BD3B6] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#0F6848] disabled:bg-gray-100"
                            >
                                <option value="">Select Upazila</option>

                                {upazilas.map(item => (
                                    <option key={item.id} value={item.name}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {showField("locality") && (
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#11382B]">
                                Locality
                            </label>

                            <input
                                type="text"
                                placeholder="e.g. Bagbari"
                                value={location.locality}
                                onChange={(e) => handleChange("locality", e.target.value)}
                                className="w-full rounded-lg border border-[#9BD3B6] px-3 py-2.5 text-sm outline-none focus:border-[#0F6848]"
                            />
                        </div>
                    )}

                    {showField("area") && (
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#11382B]">
                                Specific Area / Neighborhood
                            </label>

                            <input
                                type="text"
                                placeholder="e.g. Shamimabad"
                                value={location.area}
                                onChange={(e) => handleChange("area", e.target.value)}
                                className="w-full rounded-lg border border-[#9BD3B6] px-3 py-2.5 text-sm outline-none focus:border-[#0F6848]"
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default LocationSelector;
