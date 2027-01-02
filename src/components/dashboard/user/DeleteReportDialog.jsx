
"use client";

import { AlertDialog, Button } from "@heroui/react";
import { FiAlertTriangle } from "react-icons/fi";

const DeleteReportDialog = ({
    isOpen,
    loading,
    onClose,
    onConfirm,
}) => {
    return (
        <AlertDialog
            isOpen={isOpen}
            onOpenChange={(open) => {
                if (!open && !loading) onClose();
            }}
        >
            <AlertDialog.Backdrop isDismissable={!loading}>
                <AlertDialog.Container>
                    <AlertDialog.Dialog>
                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger">
                                <FiAlertTriangle />
                            </AlertDialog.Icon>

                            <AlertDialog.Heading>
                                Delete Report?
                            </AlertDialog.Heading>
                        </AlertDialog.Header>

                        <AlertDialog.Body>
                            Are you sure you want to delete this report?
                            This action cannot be undone.
                        </AlertDialog.Body>

                        <AlertDialog.Footer>
                            <Button
                                slot="close"
                                variant="tertiary"
                                isDisabled={loading}
                            >
                                Cancel
                            </Button>

                            <Button
                                variant="danger"
                                isLoading={loading}
                                onPress={onConfirm}
                            >
                                Delete
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
};

export default DeleteReportDialog;
