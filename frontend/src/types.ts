export type Role = {
	roleName: string;
	roleDescription: string;
};

export type User = {
	userName: string;
	userFirstName?: string;
	userLastName?: string;
	role?: Role[];
};

export type JwtRequest = {
	userName: string;
	userPassword: string;
};

export type JwtResponse = {
	user: User;
	jwtToken: string;
};

export type Feedback = {
	feedbackId: number;
	rating: number;
	feedback: string;
	avgRating: number;
};

export type Seller = {
	[id: string]: unknown;
};

export type Product = {
	productId: number;
	productName: string;
	productPrice: number;
	category: string;
	seller?: Seller;
	productUrl?: string;
	feedbacks?: Feedback[];
};