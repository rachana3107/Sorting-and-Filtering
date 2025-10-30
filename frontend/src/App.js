import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CSVLink } from 'react-csv';
import { TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem, FormControl, InputLabel, Box, Typography, Pagination } from '@mui/material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

function App() {
  const [products, setProducts] = useState([]);

  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [limit] = useState(10);

  const fetchProducts = async () => {
    const params = {
      search,
      startDate: startDate ? startDate.toISOString() : '',
      endDate: endDate ? endDate.toISOString() : '',
      sortBy,
      sortOrder,
      page,
      limit,
    };
    const res = await axios.get('http://localhost:5000/api/products', { params });
    setProducts(res.data.products);
    setPages(res.data.pages);
  };

  useEffect(() => {
    fetchProducts();
  }, [page, search, startDate, endDate, sortBy, sortOrder, fetchProducts]);

  const handleReset = () => {
    setSearch('');
    setStartDate(null);
    setEndDate(null);
    setSortBy('');
    setSortOrder('asc');
    setPage(1);
  };

  const csvData = products.map(p => ({
    Name: p.name,
    Category: p.category,
    Price: p.price,
    CreatedAt: new Date(p.createdAt).toLocaleDateString(),
  }));

  return (
    <Box className="app-container">
      <Typography variant="h4" gutterBottom sx={{ color: '#333', fontWeight: 'bold' }}>Product List</Typography>
      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
        <TextField label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <DatePicker selected={startDate} onChange={setStartDate} placeholderText="Start Date" />
        <DatePicker selected={endDate} onChange={setEndDate} placeholderText="End Date" />
        <FormControl>
          <InputLabel>Sort By</InputLabel>
          <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="price">Price</MenuItem>
            <MenuItem value="createdAt">Date</MenuItem>
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel>Order</InputLabel>
          <Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <MenuItem value="asc">Asc</MenuItem>
            <MenuItem value="desc">Desc</MenuItem>
          </Select>
        </FormControl>
        <Button variant="outlined" onClick={handleReset}>Reset</Button>
        <CSVLink data={csvData} filename="products.csv">
          <Button variant="contained">Export CSV</Button>
        </CSVLink>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p._id}>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell>${p.price}</TableCell>
                <TableCell>{new Date(p.createdAt).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Pagination count={pages} page={page} onChange={(e, p) => setPage(p)} sx={{ mt: 2 }} />
    </Box>
  );
}

export default App;
