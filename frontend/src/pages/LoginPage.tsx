import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Container, Box, Paper, Typography } from '@mui/material';
import { useAuth } from '../auth';

const LoginPage: React.FC = () => {
	const { loginWithCredentials } = useAuth();
	const navigate = useNavigate();
	const [userName, setUserName] = useState('');
	const [userPassword, setUserPassword] = useState('');
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		setLoading(true);
		try {
			await loginWithCredentials(userName, userPassword);
			navigate('/');
		} catch (err) {
			setError('Login failed. Check credentials.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<Container maxWidth="sm" sx={{ mt: 8 }}>
			<Paper elevation={3} sx={{ p: 4 }}>
				<Typography variant="h5" sx={{ mb: 2 }}>Login</Typography>
				<Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
					<TextField label="Username" value={userName} onChange={(e) => setUserName(e.target.value)} required />
					<TextField label="Password" type="password" value={userPassword} onChange={(e) => setUserPassword(e.target.value)} required />
					{error && <Typography color="error">{error}</Typography>}
					<Button type="submit" variant="contained" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</Button>
				</Box>
			</Paper>
		</Container>
	);
};

export default LoginPage;