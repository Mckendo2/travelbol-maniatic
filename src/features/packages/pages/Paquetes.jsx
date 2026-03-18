import { useState } from 'react';
import {
  Container, Typography, Grid, Box, TextField,
  FormControl, InputLabel, Select, MenuItem,
  Slider, Chip, Button, Pagination, Paper,
  InputAdornment, Drawer, IconButton, useTheme,
  useMediaQuery
} from '@mui/material';
import { motion } from 'framer-motion';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import SortIcon from '@mui/icons-material/Sort';
import PaqueteCard from '../components/PaqueteCard.jsx';
import { paquetes } from '../../../data/paquetes.js';

const Paquetes = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Estados para filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [sortBy, setSortBy] = useState('recomendado');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // Mantienes tu paginación original

  // Categorías únicas
  const categorias = ['todos', ...new Set(paquetes.map(p => p.categoria))];

  // Filtrar paquetes
  const paquetesFiltrados = paquetes.filter(paquete => {
    const matchesSearch = paquete.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paquete.destino.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paquete.descripcion.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'todos' || paquete.categoria === selectedCategory;
    const matchesPrice = paquete.precio >= priceRange[0] && paquete.precio <= priceRange[1];

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Ordenar paquetes
  const paquetesOrdenados = [...paquetesFiltrados].sort((a, b) => {
    switch (sortBy) {
      case 'precio-asc':
        return a.precio - b.precio;
      case 'precio-desc':
        return b.precio - a.precio;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  // Paginación
  const totalPages = Math.ceil(paquetesOrdenados.length / itemsPerPage);
  const paquetesPaginados = paquetesOrdenados.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const renderFiltros = () => (
    <Box sx={{ p: isMobile ? 2 : 0 }}>
      {isMobile && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Filtros</Typography>
          <IconButton onClick={() => setMobileFilterOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}

      {/* Búsqueda */}
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Buscar destinos o tours..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      {/* Categorías */}
      <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
        Categorías
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {categorias.map((cat) => (
          <Chip
            key={cat}
            label={cat === 'todos' ? 'Todos' : cat}
            onClick={() => setSelectedCategory(cat)}
            color={selectedCategory === cat ? 'primary' : 'default'}
            variant={selectedCategory === cat ? 'filled' : 'outlined'}
            sx={{
              textTransform: 'capitalize',
              '&:hover': { transform: 'scale(1.05)' },
              transition: 'transform 0.2s'
            }}
          />
        ))}
      </Box>

      {/* Ordenar por */}
      <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
        Ordenar por
      </Typography>
      <FormControl fullWidth variant="outlined" size="small" sx={{ mb: 3 }}>
        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          startAdornment={
            <InputAdornment position="start">
              <SortIcon />
            </InputAdornment>
          }
        >
          <MenuItem value="recomendado">Recomendados</MenuItem>
          <MenuItem value="rating">Mejor Calificados</MenuItem>
          <MenuItem value="precio-asc">Precio: Menor a Mayor</MenuItem>
          <MenuItem value="precio-desc">Precio: Mayor a Menor</MenuItem>
        </Select>
      </FormControl>

      {/* Botón limpiar filtros */}
      <Button
        fullWidth
        variant="outlined"
        onClick={() => {
          setSearchTerm('');
          setSelectedCategory('todos');
          setPriceRange([0, 2000]);
          setSortBy('recomendado');
        }}
      >
        Limpiar Filtros
      </Button>
    </Box>
  );

  return (
    <Box sx={{
      py: { xs: 4, md: 6 },
      backgroundColor: '#F8FAFC',
      minHeight: '100vh'
    }}>
      <Container maxWidth="xl">
        {/* Título de la página */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h2"
            align="center"
            sx={{
              color: '#1E293B',
              mb: 1,
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            Nuestros Paquetes
          </Typography>
          <Typography
            variant="h5"
            align="center"
            sx={{
              color: '#64748B',
              mb: 4,
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.2rem' }
            }}
          >
            {paquetesOrdenados.length} experiencias únicas te esperan
          </Typography>
        </motion.div>

        {/* Botón filtros móvil */}
        {isMobile && (
          <Box sx={{ mb: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setMobileFilterOpen(true)}
              sx={{ py: 1.5 }}
            >
              Mostrar Filtros
            </Button>
          </Box>
        )}

        <Grid container spacing={3}>
          {/* Sidebar de filtros (solo desktop) */}
          {!isMobile && (
            <Grid item md={3}>
              <Paper sx={{ p: 3, position: 'sticky', top: 80 }}>
                {renderFiltros()}
              </Paper>
            </Grid>
          )}

          {/* Grid de paquetes */}
          <Grid item xs={12} md={9}>
            {/* Resultados encontrados */}
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Mostrando {paquetesPaginados.length} de {paquetesOrdenados.length} paquetes
              </Typography>
            </Box>

            {/* CAMBIO IMPORTANTE: CSS Grid en lugar de Grid de MUI */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                marginBottom: '1.5rem'
              }}
            >
              {paquetesPaginados.map((paquete, index) => (
                <Box
                  key={paquete.id}
                  sx={{
                    height: '100%',
                    width: '100%',
                    display: 'flex'
                  }}
                >
                  <PaqueteCard paquete={paquete} index={index} />
                </Box>
              ))}
            </Box>

            {/* Mensaje si no hay resultados */}
            {paquetesPaginados.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h5" color="text.secondary" gutterBottom>
                  No encontramos paquetes con esos filtros
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('todos');
                    setPriceRange([0, 2000]);
                  }}
                  sx={{ mt: 2 }}
                >
                  Limpiar Filtros
                </Button>
              </Box>
            )}

            {/* Paginación - se mantiene igual */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(e, page) => setCurrentPage(page)}
                  color="primary"
                  size={isMobile ? 'medium' : 'large'}
                  showFirstButton
                  showLastButton
                />
              </Box>
            )}
          </Grid>
        </Grid>

        {/* Drawer para filtros en móvil */}
        <Drawer
          anchor="left"
          open={mobileFilterOpen}
          onClose={() => setMobileFilterOpen(false)}
        >
          <Box sx={{ width: 280 }}>
            {renderFiltros()}
          </Box>
        </Drawer>
      </Container>
    </Box>
  );
};

export default Paquetes;