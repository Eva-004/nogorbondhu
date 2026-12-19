
"use client";

import { AlertDialog, Button } from "@heroui/react";

const DeleteAnnouncementModal = ({
    announcement,
    onConfirm,
    isDeleting = false,
}) => {
    return (
        <AlertDialog>
            <Button variant="danger">
                Delete
            </Button>

            <AlertDialog.Backdrop>
                <AlertDialog.Container>
                    <AlertDialog.Dialog className="sm:max-w-[400px]">
                        <AlertDialog.CloseTrigger />

                        <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>
                                Delete announcement?
                            </AlertDialog.Heading>
                        </AlertDialog.Header>

                        <AlertDialog.Body>
                            <p>
                                Are you sure you want to permanently delete{" "}
                                <strong>{announcement?.title}</strong>?
                                This action cannot be undone.
                            </p>
                        </AlertDialog.Body>

                        <AlertDialog.Footer>
                            <Button
                                slot="close"
                                variant="tertiary"
                                isDisabled={isDeleting}
                            >
                                Cancel
                            </Button>

                            <Button
                                slot="close"
                                variant="danger"
                                isDisabled={isDeleting}
                                onPress={onConfirm}
                            >
                                {isDeleting ? "Deleting..." : "Delete Announcement"}
                            </Button>
                        </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </AlertDialog>
    );
};

export default DeleteAnnouncementModal;
