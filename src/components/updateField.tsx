import { Box, Chip, CircularProgress, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPriorities, fetchStatuses } from "../store/MetaDataSlice";
import { fetchAgents } from "../store/UserSlice";
import type { AppDispatch, RootState } from "../store/store";
import type { TicketUpdate, User } from "../types/types";

interface UpdateFieldProps {
    field: 'status' | 'priority' | 'agent';
    control: any;
    onSubmit: (data: TicketUpdate) => void;
    currentValue?: number | string | null;
}
type MetadataOption = { id: number | string; name: string };
const UpdateField = (props: UpdateFieldProps) => {
    const dispatch = useDispatch<AppDispatch>();

    const { statuses, priorities, loadingStatuses, loadingPriorities } =
        useSelector((state: RootState) => state.metadata);
    
    const { agents, loading: loadingAgents } = useSelector((state: RootState) => state.agents);

    const isLoading = props.field === 'status' ? loadingStatuses : props.field === 'priority' ? loadingPriorities : loadingAgents;
    
    const options = props.field === 'status' ? statuses : props.field === 'priority' ? priorities : agents;
    
    useEffect(() => {
        if (props.field === 'status') {
            dispatch(fetchStatuses());
        } else if (props.field === 'priority') {
            dispatch(fetchPriorities());
        } else if (props.field === 'agent') {
            dispatch(fetchAgents());
        }
    }, [props.field, dispatch]);

    if (isLoading) return <CircularProgress />;

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="h6">Update {props.field}</Typography>
            <Controller
                name={props.field === 'status' ? 'status_id' : props.field === 'priority' ? 'priority_id' : 'assigned_to'}
                control={props.control}
                render={({ field: { onChange, value }, fieldState }) => (
                    <Box>
                        <FormControl error={!!fieldState.error}>
                            <FormLabel>
                                {props.field === 'status' ? 'SELECT STATUS' : props.field === 'priority' ? 'SELECT PRIORITY' : 'SELECT AGENT'}
                            </FormLabel>
                            <RadioGroup value={value?.toString() || ''} onChange={onChange}>
                                {options.map((opt:MetadataOption|User) => {
                                    const isCurrent = props.currentValue !== undefined && 
                                                    props.currentValue !== null && 
                                                    opt.id.toString() === props.currentValue.toString();
                                    const labelText = ('username' in opt ? opt.username : opt.name) as string;
                                                    return (
                                        <Box key={opt.id} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <FormControlLabel
                                                value={opt.id.toString()}
                                                control={<Radio />}
                                                label={labelText}
                                            />
                                            {isCurrent && (
                                                <Chip 
                                                    label="Current" 
                                                    size="small" 
                                                    color="primary" 
                                                    variant="outlined"
                                                />
                                            )}
                                        </Box>
                                    );
                                })}
                            </RadioGroup>
                            {fieldState.error && (
                                <Typography variant="caption" color="error">
                                    {fieldState.error.message}
                                </Typography>
                            )}
                        </FormControl>
                    </Box>
                )}
            />
        </Box>
    );
};

export default UpdateField;