import { Button, type ButtonProps } from "@mui/material";

interface MyButtonProps extends ButtonProps {
    children: React.ReactNode;
}

const MyButton: React.FC<MyButtonProps> = ({ children, ...props }) => {
    return (
        <Button
            {...props}
            variant="contained"
            sx={{
                mb: 2,
                background: 'linear-gradient(45deg, #1976D2 30%, #42A5F5 90%)',
                borderRadius: '50px',
                padding: '10px 28px',
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.25)',
                transition: 'all 0.3s ease',
                '&:hover': {
                    background: 'linear-gradient(45deg, #1565C0 30%, #1E88E5 90%)',
                    boxShadow: '0 6px 16px rgba(25, 118, 210, 0.35)',
                    transform: 'translateY(-1px)',
                },
                ...props.sx
            }}
        >
            {children}
        </Button>
    );
};

export default MyButton;