import {
	Button,
	Card,
	Container,
	styled,
	TextField,
	Typography,
	InputAdornment,
	IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

export const FormTextField = styled(TextField)(() => ({
	width: "100%",
	marginBottom: "1rem",
}));

export const FormButton = styled(Button)(() => ({
	width: "100%",
}));

export const FormTitle = styled(Typography)(() => ({
	fontSize: "1.5rem",
	fontWeight: "bold",
	marginBottom: ".5rem",
	textAlign: "center",
}));

export const FormCard = styled(Card)(({ variant }) => ({
	width: variant === "register" ? "720px" : "360px",
	position: "relative",
	zIndex: 1,
	padding: "34px",
}));

export const FormContainer = styled(Container)(() => ({
	minHeight: "100vh",
	// maxHeight: "200vh",
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
}));

export const StyledImg = styled("img")(({ theme }) => ({
	width: 100,
	height: 100,
	borderRadius: "50%",
	objectFit: "contain",
	border: `2px solid ${theme.palette.primary.main}`,
	boxShadow: theme.shadows[2],
	marginBottom: ".5rem",
}));

export const PasswordTextField = styled(({ ...props }) => {
	const [showPassword, setShowPassword] = useState(false);

	const handleClickShowPassword = () => {
		setShowPassword(!showPassword);
	};

	const handleMouseDownPassword = (event) => {
		event.preventDefault();
	};

	return (
		<TextField
			{...props}
			type={showPassword ? "text" : "password"}
			slotProps={{
				input: {
					endAdornment: (
						<InputAdornment position="end">
							<IconButton
								aria-label="toggle password visibility"
								onClick={handleClickShowPassword}
								onMouseDown={handleMouseDownPassword}
								edge="end">
								{showPassword ? <VisibilityOff /> : <Visibility />}
							</IconButton>
						</InputAdornment>
					),
				},
			}}
			width="100%"
			marginBottom="1rem"
		/>
	);
})(() => ({
	width: "100%",
	marginBottom: "1rem",
}));
