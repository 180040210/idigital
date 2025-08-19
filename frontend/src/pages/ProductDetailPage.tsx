import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchFeedbackByProduct, fetchProductById, postFeedback } from '../api';
import type { Feedback, Product } from '../types';
import { Box, Button, Container, Paper, Rating, TextField, Typography } from '@mui/material';
import { useAuth } from '../auth';

const ProductDetailPage: React.FC = () => {
	const { productId } = useParams();
	const numericId = useMemo(() => Number(productId), [productId]);
	const [product, setProduct] = useState<Product | null>(null);
	const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
	const [newRating, setNewRating] = useState<number | null>(null);
	const [newFeedback, setNewFeedback] = useState('');
	const [submitting, setSubmitting] = useState(false);
	const { token } = useAuth();

	useEffect(() => {
		(async () => {
			if (!Number.isFinite(numericId)) return;
			const [p, f] = await Promise.all([
				fetchProductById(numericId),
				fetchFeedbackByProduct(numericId),
			]);
			setProduct(p);
			setFeedbacks(f);
		})();
	}, [numericId]);

	const handleSubmitFeedback = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!Number.isFinite(numericId) || newRating == null || newFeedback.trim().length === 0) return;
		setSubmitting(true);
		try {
			await postFeedback(numericId, { rating: newRating, feedback: newFeedback });
			const updated = await fetchFeedbackByProduct(numericId);
			setFeedbacks(updated);
			setNewFeedback('');
			setNewRating(null);
		} finally {
			setSubmitting(false);
		}
	};

	if (!product) return <Typography sx={{ mt: 4, textAlign: 'center' }}>Loading...</Typography>;

	return (
		<Container sx={{ mt: 4 }}>
			<Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
				<Box>
					{product.productUrl && (
						<Box component="img" src={product.productUrl} alt={product.productName} sx={{ width: '100%', borderRadius: 1 }} />
					)}
				</Box>
				<Box>
					<Typography variant="h4">{product.productName}</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>{product.category}</Typography>
					<Typography variant="h6">${product.productPrice.toFixed(2)}</Typography>
					<Box sx={{ mt: 3 }}>
						<Typography variant="h6" sx={{ mb: 1 }}>Feedback</Typography>
						{feedbacks.length === 0 ? (
							<Typography color="text.secondary">No feedback yet.</Typography>
						) : (
							<Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
								{feedbacks.map((fb) => (
									<Paper key={fb.feedbackId} sx={{ p: 2 }}>
										<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
											<Rating value={fb.rating} readOnly precision={0.5} />
											<Typography variant="body2" color="text.secondary">Avg: {fb.avgRating?.toFixed?.(1) ?? '-'}</Typography>
										</Box>
										<Typography sx={{ mt: 1 }}>{fb.feedback}</Typography>
									</Paper>
								))}
							</Box>
						)}
					</Box>
					{token && (
						<Box component="form" onSubmit={handleSubmitFeedback} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 3 }}>
							<Typography variant="h6">Add your feedback</Typography>
							<Rating value={newRating} onChange={(_, value) => setNewRating(value)} precision={0.5} />
							<TextField label="Your feedback" multiline minRows={3} value={newFeedback} onChange={(e) => setNewFeedback(e.target.value)} />
							<Button type="submit" variant="contained" disabled={submitting || newRating == null || newFeedback.trim().length === 0}>Submit</Button>
						</Box>
					)}
					{!token && (
						<Typography sx={{ mt: 2 }} color="text.secondary">Login to add feedback.</Typography>
					)}
				</Box>
			</Box>
		</Container>
	);
};

export default ProductDetailPage;