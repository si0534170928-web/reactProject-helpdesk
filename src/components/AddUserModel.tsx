import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, Box } from "@mui/material";
import AddUserForm from "./addUserForm";
import MyButton from "./MyButton";

const AddUserModal = () => {
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    return (
        <Box>
            <MyButton variant="contained" color="primary" onClick={handleOpen}>
                + Add New System User
            </MyButton>

            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
                <DialogTitle>Add New User</DialogTitle>
                <DialogContent>
                    <AddUserForm onSuccess={handleClose} />
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default AddUserModal;