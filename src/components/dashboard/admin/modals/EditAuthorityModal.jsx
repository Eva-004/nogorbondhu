"use client";

import { Modal, Button, TextField, Label, Input, Surface } from "@heroui/react";
import { useEffect, useState } from "react";
import { HiOutlinePencilSquare } from "react-icons/hi2";
import { toast } from "react-toastify";
import bd from "bd-geojson";

export default function EditAuthorityModal({ authority, onUpdated }) {
    const [isOpen, setIsOpen] = useState(false);

    const [departments, setDepartments] = useState([]);
    const [selectedDepartmentIds, setSelectedDepartmentIds] = useState([]);

    const [divisions, setDivisions] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);

    const [authorityName, setAuthorityName] = useState("");
    const [authorityType, setAuthorityType] = useState("");
    const [coverageLevel, setCoverageLevel] = useState("");
    const [selectedDivision, setSelectedDivision] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [selectedUpazila, setSelectedUpazila] = useState("");
    const [status, setStatus] = useState("active");

    useEffect(() => {
        setDivisions(bd.getDivisions());

        fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/departments`)
            .then((res) => res.json())
            .then((data) => setDepartments(data));
    }, []);

    useEffect(() => {
        if (!isOpen || !authority) return;

        const coverage = authority.coverage || {};

        setAuthorityName(authority.authorityName || "");
        setAuthorityType(authority.authorityType || "");
        setSelectedDepartmentIds(authority.departmentIds || []);

        setCoverageLevel(coverage.level || "");
        setSelectedDivision(coverage.divisionId || "");
        setSelectedDistrict(coverage.districtId || "");
        setSelectedUpazila(coverage.upazilaId || "");
        setStatus(authority.status || "active");

        if (coverage.divisionId) {
            setDistricts(bd.getDistrictsByDivision(coverage.divisionId));
        } else {
            setDistricts([]);
        }

        if (coverage.districtId) {
            setUpazilas(bd.getUpazilasByDistrict(coverage.districtId));
        } else {
            setUpazilas([]);
        }
    }, [isOpen, authority]);

    const handleDivisionChange = (e) => {
        const divisionId = e.target.value;

        setSelectedDivision(divisionId);
        setSelectedDistrict("");
        setSelectedUpazila("");
        setDistricts([]);
        setUpazilas([]);

        if (divisionId) {
            setDistricts(bd.getDistrictsByDivision(divisionId));
        }
    };

    const handleDistrictChange = (e) => {
        const districtId = e.target.value;

        setSelectedDistrict(districtId);
        setSelectedUpazila("");
        setUpazilas([]);

        if (districtId) {
            setUpazilas(bd.getUpazilasByDistrict(districtId));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedDepartmentIds.length) {
            toast.error("Please select at least one department");
            return;
        }

        const authorityData = {
            authorityName,
            authorityType,
            departmentIds: selectedDepartmentIds,
            coverage: {
                level: coverageLevel,
                divisionId: selectedDivision || null,
                districtId: selectedDistrict || null,
                upazilaId: selectedUpazila || null,
            },
            status,
            updatedAt: new Date(),
        };

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_SERVER_URL}/authorities/${authority._id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(authorityData),
            }
        );

        const data = await res.json();

        if (!res.ok) {
            toast.error(data.message || "Failed to update authority");
            return;
        }

        toast.success("Authority updated successfully!");
        setIsOpen(false);
        onUpdated();
    };

    return (
        <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
            <Modal.Trigger>
                <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#0F6848] bg-[#EBF7F0] hover:bg-[#d9efe2] rounded-lg transition-all">
                    <HiOutlinePencilSquare className="w-4 h-4" />
                    Edit
                </button>
            </Modal.Trigger>

            <Modal.Backdrop className="bg-black/40 backdrop-blur-sm">
                <Modal.Container placement="center">
                    <Modal.Dialog className="sm:max-w-lg bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                        <Modal.CloseTrigger className="text-gray-400 hover:text-gray-600" />

                        <Modal.Header className="bg-[#EBF7F0]/60 p-6 border-b border-gray-100">
                            <Modal.Icon className="bg-[#EBF7F0] text-[#0F6848] p-3 rounded-xl border border-[#0F6848]/10 inline-flex">
                                <HiOutlinePencilSquare className="w-6 h-6" />
                            </Modal.Icon>

                            <Modal.Heading className="text-xl font-bold text-[#11382B] mt-2">
                                Edit Authority
                            </Modal.Heading>

                            <p className="mt-1 text-xs text-gray-600">
                                Update authority information and assigned departments.
                            </p>
                        </Modal.Header>

                        <Modal.Body className="p-6">
                            <Surface variant="default">
                                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                    <TextField name="authorityName">
                                        <Label isRequired>Authority Name</Label>
                                        <Input
                                            value={authorityName}
                                            onChange={(e) => setAuthorityName(e.target.value)}
                                            placeholder="e.g. Sylhet City Corporation"
                                            required
                                            className="w-full px-3.5 py-2 text-sm border rounded-lg"
                                        />
                                    </TextField>

                                    <div>
                                        <Label isRequired>Authority Type</Label>
                                        <select
                                            value={authorityType}
                                            onChange={(e) => setAuthorityType(e.target.value)}
                                            required
                                            className="w-full px-3.5 py-2 text-sm border rounded-lg bg-white"
                                        >
                                            <option value="">Select Authority Type</option>
                                            <option value="City corporation">City Corporation</option>
                                            <option value="Upazila">Upazila</option>
                                            <option value="Government Agency">Government Agency</option>
                                        </select>
                                    </div>

                                    <div>
                                        <Label isRequired>Departments</Label>
                                        <div className="space-y-2 rounded-lg border p-3 max-h-40 overflow-y-auto">
                                            {departments.map((department) => (
                                                <label
                                                    key={department._id}
                                                    className="flex items-center gap-2 text-sm text-gray-700"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedDepartmentIds.includes(department._id)}
                                                        onChange={(e) => {
                                                            setSelectedDepartmentIds((prev) =>
                                                                e.target.checked
                                                                    ? [...prev, department._id]
                                                                    : prev.filter((id) => id !== department._id)
                                                            );
                                                        }}
                                                    />
                                                    {department.departmentName}
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <Label isRequired>Division</Label>
                                            <select
                                                value={selectedDivision}
                                                onChange={handleDivisionChange}
                                                required
                                                className="w-full rounded-lg border px-3 py-2.5"
                                            >
                                                <option value="">Select Division</option>
                                                {divisions.map((division) => (
                                                    <option key={division.id} value={division.id}>
                                                        {division.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <Label isRequired>Coverage Level</Label>
                                            <select
                                                value={coverageLevel}
                                                onChange={(e) => {
                                                    setCoverageLevel(e.target.value);
                                                    setSelectedDistrict("");
                                                    setSelectedUpazila("");
                                                    setDistricts([]);
                                                    setUpazilas([]);
                                                }}
                                                required
                                                className="w-full rounded-lg border px-3 py-2.5"
                                            >
                                                <option value="">Select Level</option>
                                                <option value="division">Division</option>
                                                <option value="district">District</option>
                                                <option value="city-corporation">City Corporation</option>
                                                <option value="upazila">Upazila</option>
                                            </select>
                                        </div>

                                        {(coverageLevel === "district" || coverageLevel === "upazila") && (
                                            <div>
                                                <Label isRequired>District</Label>
                                                <select
                                                    value={selectedDistrict}
                                                    onChange={handleDistrictChange}
                                                    required
                                                    className="w-full rounded-lg border px-3 py-2.5"
                                                >
                                                    <option value="">Select District</option>
                                                    {districts.map((district) => (
                                                        <option key={district.id} value={district.id}>
                                                            {district.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        )}

                                        {coverageLevel === "upazila" && (
                                            <div>
                                                <Label isRequired>Upazila</Label>
                                                <select
                                                    value={selectedUpazila}
                                                    onChange={(e) => setSelectedUpazila(e.target.value)}
                                                    required
                                                    className="w-full rounded-lg border px-3 py-2.5"
                                                >
                                                    <option value="">Select Upazila</option>
                                                    {upazilas.map((upazila) => (
                                                        <option key={upazila.id} value={upazila.id}>
                                                            {upazila.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <Label>Status</Label>
                                        <select
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value)}
                                            className="w-full px-3.5 py-2 text-sm border rounded-lg bg-white"
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </select>
                                    </div>

                                    <Modal.Footer className="px-6 py-4 bg-gray-50/50 border-t flex justify-end gap-3 -mx-6 -mb-6 mt-2">
                                        <Button slot="close">Cancel</Button>
                                        <Button
                                            type="submit"
                                            className="px-5 py-2 text-white bg-[#0F6848] hover:bg-[#0b5037] rounded-lg"
                                        >
                                            Update
                                        </Button>
                                    </Modal.Footer>
                                </form>
                            </Surface>
                        </Modal.Body>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}