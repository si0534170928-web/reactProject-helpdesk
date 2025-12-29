import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Box, TextField, MenuItem } from "@mui/material";
import { createNewUser } from "../store/UserSlice";
import type { AppDispatch } from "../store/store";
import type { CreateUserAdmin } from "../types/types";
import MyButton from "./MyButton";

interface AddUserFormProps {
    onSuccess?: () => void;
}

const AddUserForm = ({ onSuccess }: AddUserFormProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateUserAdmin>();

    const onSubmit = async (data: CreateUserAdmin) => {
        const result = await dispatch(createNewUser(data));
        if (createNewUser.fulfilled.match(result)) {
            reset();
            if (onSuccess) onSuccess(); 
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField label="User Name" {...register("name", { required: "Required" })} error={!!errors.name} />
            <TextField label="Email" type="email" {...register("email", { required: "Required" })} error={!!errors.email} />
            <TextField label="Password" type="password" {...register("password", { required: "Required" })} error={!!errors.password} />
            <TextField select label="Role" defaultValue="agent" {...register("role", { required: true })}>
                <MenuItem value="agent">Agent</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
        ///0555
            </TextField>
            <MyButton type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Create User</MyButton>
        </Box>
    );
};

export default AddUserForm;