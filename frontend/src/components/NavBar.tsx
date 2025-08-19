import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../auth';

const NavBar: React.FC = () => {
	const { user, logout } = useAuth();

	return (
		<AppBar position="static">
			<Toolbar>
				<Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
					Product Reviews
				</Typography>
				<Box sx={{ display: 'flex', gap: 1 }}>
					<Button color="inherit" component={RouterLink} to="/">Products</Button>
					{user ? (
						<Button color="inherit" onClick={logout}>Logout</Button>
					) : (
						<Button color="inherit" component={RouterLink} to="/login">Login</Button>
					)}
				</Box>
			</Toolbar>
		</AppBar>
	);
};

export default NavBar;