import axios from 'axios';

// La URL base de tu API (ajusta el puerto si es necesario)
const API_URL = 'http://localhost:3000/api/departments'; 


export const getDepartments = async (params = {}) => {
    try {
    
        return await axios.get(API_URL, { params });
    } catch (error) {
        console.error("Error en getDepartments:", error);
        throw error;
    }
};


export const createDepartment = async (departmentData) => {
    try {
        return await axios.post(API_URL, departmentData);
    } catch (error) {
        console.error("Error en createDepartment:", error);
        throw error;
    }
};


export const deleteDepartment = async (id) => {
    try {
        return await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
        console.error("Error en deleteDepartment:", error);
        throw error;
    }
};


export const updateDepartment = async (id, departmentData) => {
    try {
        return await axios.put(`${API_URL}/${id}`, departmentData);
    } catch (error) {
        console.error("Error en updateDepartment:", error);
        throw error;
    }
};