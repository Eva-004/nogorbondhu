
"use client";

import React, { useEffect, useState } from "react";
import { Table, Chip } from "@heroui/react";
import AddRoleModal from "@/components/dashboard/admin/modals/AddRoleModal";
import EditRoleModal from "@/components/dashboard/admin/modals/EditRoleModal";
import DeleteRoleDialog from "@/components/dashboard/admin/modals/DeleteRoleDialog";

const RoleAndPermission = () => {
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRoles = async () => {
        try {
            setLoading(true);

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/roles`,
                { cache: "no-store" }
            );

            if (!res.ok) {
                throw new Error("Failed to fetch roles");
            }

            const data = await res.json();
            setRoles(data);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoles();
    }, []);

    const filteredRoles = roles.filter(
        (role) => role.slug !== "admin"
    );

    return (
        <div className="space-y-6 w-11/12 mx-auto py-4">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[#11382B]">
                        Roles & Permissions
                    </h1>

                    <p className="mt-1 text-sm text-[#557065]">
                        Manage roles and control their dashboard permissions.
                    </p>
                </div>

                <AddRoleModal onCreated={fetchRoles}/>
            </div>

            <div className="rounded-xl border border-[#D5EADF] bg-white p-4 shadow-sm sm:p-6">

                <div className="mb-5">
                    <h2 className="text-lg font-bold text-[#11382B]">
                        All Roles
                    </h2>

                    <p className="mt-1 text-sm text-[#557065]">
                        View and manage roles available in NagarBondhu.
                    </p>
                </div>

                <Table>
                    <Table.ScrollContainer>
                        <Table.Content
                            aria-label="Roles and permissions"
                            className="min-w-[700px]"
                        >
                            <Table.Header>
                                <Table.Column isRowHeader>
                                    Name
                                </Table.Column>

                                <Table.Column>
                                    Permissions
                                </Table.Column>

                                <Table.Column>
                                    Actions
                                </Table.Column>
                            </Table.Header>

                            <Table.Body>
                                {loading ? (
                                    <Table.Row>
                                        <Table.Cell colSpan={3}>
                                            <div className="py-10 text-center text-sm text-[#81958A]">
                                                Loading roles...
                                            </div>
                                        </Table.Cell>
                                    </Table.Row>
                                ) : filteredRoles.length > 0 ? (
                                    filteredRoles.map((role) => (
                                        <Table.Row key={role._id}>

                                            <Table.Cell>
                                                <p className="font-semibold text-[#2C4E40]">
                                                    {role.name}
                                                </p>
                                            </Table.Cell>

                                            <Table.Cell>
                                                <div className="flex max-w-[500px] flex-wrap gap-1.5">

                                                    {role.permissions.slice(0, 3).map((permission) => (
                                                        <Chip
                                                            key={permission.href}
                                                            size="sm"
                                                            variant="flat"
                                                            className="bg-[#DDF2E4] text-[#0F6848]"
                                                        >
                                                            {permission.label}
                                                        </Chip>
                                                    ))}

                                                    {role.permissions.length > 3 && (
                                                        <Chip
                                                            size="sm"
                                                            variant="flat"
                                                            className="bg-[#F1F5F3] text-[#557065]"
                                                        >
                                                            +{role.permissions.length - 3} more
                                                        </Chip>
                                                    )}

                                                </div>
                                            </Table.Cell>

                                            <Table.Cell>
                                                <div className="flex items-center gap-1">

                                                    <EditRoleModal
                                                        role={role}
                                                        onUpdated={fetchRoles}
                                                    />

                                                    <DeleteRoleDialog
                                                        role={role}
                                                        onDeleted={fetchRoles}
                                                    />

                                                </div>
                                            </Table.Cell>

                                        </Table.Row>
                                    ))
                                ) : (
                                    <Table.Row>
                                        <Table.Cell colSpan={3}>
                                            <div className="py-10 text-center text-sm text-[#81958A]">
                                                No roles found.
                                            </div>
                                        </Table.Cell>
                                    </Table.Row>
                                )}
                            </Table.Body>
                        </Table.Content>
                    </Table.ScrollContainer>
                </Table>
            </div>
        </div>
    );
};

export default RoleAndPermission;
