import React, { useEffect, useState } from 'react';
import { fetchAllProducts } from '../api';
import type { Product } from '../types';
import { Box, Card, CardActionArea, CardContent, CardMedia, CircularProgress, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ProductListPage: React.FC = () => {
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const navigate = useNavigate();

	useEffect(() => {
		(async () => {
			try {
				const data = await fetchAllProducts();
				setProducts(data);
			} catch (err) {
				setError('Failed to load products');
			} finally {
				setLoading(false);
			}
		})();
	}, []);

	if (loading) {
		return (
			<Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
				<CircularProgress />
			</Box>
		);
	}

	if (error) {
		return <Typography color="error" sx={{ mt: 8, textAlign: 'center' }}>{error}</Typography>;
	}

	return (
		<Container sx={{ mt: 4 }}>
			<Box
				sx={{
					display: 'grid',
					gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
					gap: 2,
				}}
			>
				{products.map((p) => (
					<Card key={p.productId}>
						<CardActionArea onClick={() => navigate(`/products/${p.productId}`)}>
							{p.productUrl && (
								<CardMedia component="img" height="180" image={p.productUrl} alt={p.productName} />
							)}
							<CardContent>
								<Typography variant="h6">{p.productName}</Typography>
								<Typography variant="body2" color="text.secondary">{p.category}</Typography>
								<Typography variant="subtitle1" sx={{ mt: 1 }}>${p.productPrice.toFixed(2)}</Typography>
							</CardContent>
						</CardActionArea>
					</Card>
				))}
			</Box>
		</Container>
	);
};

export default ProductListPage;