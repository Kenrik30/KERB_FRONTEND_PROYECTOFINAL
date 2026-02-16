import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Container, Typography, Button, Table, TableBody,
    TableCell, TableContainer, TableHead, TableRow, Paper,
    IconButton, Box, CircularProgress, Stack
} from '@mui/material';
import {
    Delete as DeleteIcon,
    Add as AddIcon,
    Refresh as RefreshIcon
} from '@mui/icons-material';

// Importamos los servicios
import { getDepartments, deleteDepartment } from '../../services/departmentServices';

const DepartmentsPage = () => {
    const navigate = useNavigate();

    // Estados
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    // Cargar datos al montar el componente
    const fetchDepartments = async () => {
        try {
            setLoading(true);
            const response = await getDepartments();
            // Verificamos si la respuesta es un array (depende de tu backend)
            setDepartments(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error("Error al cargar departamentos:", error);
            alert("No se pudo conectar con el servidor.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este registro?")) {
            try {
                await deleteDepartment(id);
                fetchDepartments(); // Recargar lista
            } catch (error) {
                alert("Error al eliminar el registro.");
            }
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    return (
        <Container maxWidth="lg" sx={{ mt: 8, mb: 4 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: '300' }}>
                        Explorando El Salvador
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        Listado de Departamentos
                    </Typography>
                </Box>
                
                <Stack direction="row" spacing={2}>
                    <Button 
                        variant="outlined" 
                        startIcon={<RefreshIcon />} 
                        onClick={fetchDepartments}
                        color="inherit"
                    >
                        Actualizar
                    </Button>
                    <Button 
                        variant="contained" 
                        startIcon={<AddIcon />} 
                        onClick={() => navigate('/departments/nuevo')}
                        sx={{ bgcolor: 'black', '&:hover': { bgcolor: '#333' } }}
                    >
                        Nuevo Departamento
                    </Button>
                </Stack>
            </Stack>

            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #ddd' }}>
                <Table>
                    <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Nombre</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Descripción</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={3} align="center" sx={{ py: 5 }}>
                                    <CircularProgress color="inherit" size={30} />
                                    <Typography variant="body2" sx={{ mt: 2 }}>Cargando datos...</Typography>
                                </TableCell>
                            </TableRow>
                        ) : departments.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={3} align="center" sx={{ py: 5 }}>
                                    No hay departamentos registrados.
                                </TableCell>
                            </TableRow>
                        ) : (
                            departments.map((dept) => (
                                <TableRow key={dept._id} hover>
                                    <TableCell sx={{ fontWeight: '500' }}>{dept.nombre}</TableCell>
                                    <TableCell>{dept.descripcion || 'Sin descripción'}</TableCell>
                                    <TableCell align="center">
                                        <IconButton 
                                            color="error" 
                                            onClick={() => handleDelete(dept._id)}
                                            size="small"
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default DepartmentsPage;