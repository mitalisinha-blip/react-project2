import axios from "axios";
import { User } from "../context/AuthContext";
// import { Products } from "../context/AuthContext";

const API_URL = "http://localhost:3001"

export interface Product {
    id: string,
    name: string,
    price: number
}

// Login User
// This function sends a GET request to /users with the UserName and password as query parameters.
// If it finds a matching user (like in a fake JSON database), it returns that user.
// Otherwise, it returns null.

export const login = async (
    UserName: string,
    password: string
): Promise<User | null> => {
    try {
        const response = await axios.get<User[]>(`${API_URL}/users`, {
            params: { UserName, password }
        });
        return response.data[0] || null
    } catch (error) {
        console.log("Login Failed: ", error);
        return null;
    }
}

// Fetch Products

export const getProducts = async (): Promise<Product[] | null> => {
    try {
        const resp = await axios.get<Product[]>(`${API_URL}/product`);
        return resp.data;
    } catch (error) {
        console.log("Fetching data from: ", error);
        return null;
    }
}

// Delete products

export const deleteProducts = async (id: string): Promise<void> => {
    try {
        const resp = await axios.delete(`${API_URL}/product/${id}`);

    } catch (error) {
        console.log("Failed to delete products: ", error);
    }
}




