import api from '../api/axiosInstance';

export const getDepartments = (filtro) => {
    const filtrosLimpios = Object.fromEntries(
        Object.entries(filtro).filter(([_, value]) => value !== '')
    );
    return api.get('/departments', {
        params: filtrosLimpios 
    });

};

export const getDepartmentById = (id) => api.get(`/departments/${id}`);
export const createDepartment = (departmentData) => api.post('/departments', departmentData);
export const updateDepartment = (id, departmentData) => api.put(`/departments/${id}`, departmentData);
export const deleteDepartment = (id) => api.delete(`/departments/${id}`);
