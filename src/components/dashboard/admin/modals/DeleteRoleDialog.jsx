
"use client";

import { useState } from "react";
import { AlertDialog, Button } from "@heroui/react";
import { FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";

const DeleteRoleDialog = ({ role, onDeleted }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        try {
            setLoading(true);

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/roles/${role._id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to delete role");
            }

            toast.success("Role deleted successfully");
            setIsOpen(false);
            onDeleted();

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AlertDialog isOpen={isOpen} onOpenChange={setIsOpen}>
            <Button
                isIconOnly
                size="sm"
                variant="light"
                aria-label={`Delete ${role.name}`}
                onPress={() => setIsOpen(true)}
                className="text-red-500 hover:bg-red-50"
            >
                <FiTrash2 size={17} />
            </Button>

            <AlertDialog.Backdrop isKeyboardDismissDisabled={false}>
                <AlertDialog.Container placement="center">
                    <AlertDialog.Dialog className="max-w-[400px]">
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>
                                Delete Role?
                            </AlertDialog.Heading>
                        </AlertDialog.Header>

                        <AlertDialog.Body>
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-[#0F6848]">
                                {role.name}
                            </span>
                            ? This action cannot be undone.
                        </AlertDialog.Body>

                        <AlertDialog.Footer>
                            <Button
                                slot="close"
                                variant="secondary"
                                isDisabled={loading}
                            >
                                Cancel
                            </Button>

                            <Button
                                onPress={handleDelete}
                                isDisabled={loading}
                                className="bg-red-600 text-white hover:bg-red-700"
                            >
                                {loading ? "Deleting..." : "Delete Role"}
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
};

export default DeleteRoleDialog;
