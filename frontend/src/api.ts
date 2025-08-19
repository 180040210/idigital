import axios from 'axios';
import type { JwtRequest, JwtResponse, Product, Feedback } from './types';

const apiBaseUrl = import.meta.env.VITE_API_URL as string;

export const api = axios.create({
	baseURL: apiBaseUrl,
});

api.interceptors.request.use((config) => {
	const token = localStorage.getItem('jwtToken');
	if (token) {
		config.headers = config.headers ?? {};
		(config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
	}
	return config;
});

export async function login(credentials: JwtRequest): Promise<JwtResponse> {
	const { data } = await api.post<JwtResponse>('/authenticate', credentials);
	return data;
}

export async function fetchAllProducts(): Promise<Product[]> {
	const { data } = await api.get<Product[]>('/allproducts');
	return data;
}

export async function fetchProductById(productId: number): Promise<Product> {
	const { data } = await api.get<Product>(`/getproduct/${productId}`);
	return data;
}

export async function fetchFeedbackByProduct(productId: number): Promise<Feedback[]> {
	const { data } = await api.get<Feedback[]>(`/feedback/${productId}`);
	return data;
}

export async function postFeedback(productId: number, payload: Pick<Feedback, 'rating' | 'feedback'>): Promise<void> {
	await api.post(`/givefeedback/${productId}`, payload);
}