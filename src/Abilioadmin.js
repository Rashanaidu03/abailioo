// import React, { useState, useEffect } from 'react';
// import { Button, TextField, Container, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem, InputLabel, FormControl, FormControlLabel, Checkbox } from '@mui/material';
// import axios from 'axios';
// import * as XLSX from 'xlsx';

// function Abilioadmin() {
//   const [data, setData] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [serviceFilter, setServiceFilter] = useState('');
//   const [startDate, setStartDate] = useState('');
//   const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');

//   useEffect(() => {
//     if (isLoggedIn) {
//       fetchData();
//     }
//   }, [isLoggedIn]);

//   const fetchData = async () => {
//     try {
//       const response = await axios.get('https://api.abilioit.com/contact');
//       setData(response.data.contacts);
//       setFilteredData(response.data.contacts);
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     }
//   };

//   const handleServiceFilterChange = (event) => {
//     setServiceFilter(event.target.value);
//     filterData(event.target.value, startDate);
//   };

//   const handleDateFilterChange = (event) => {
//     const selectedDate = event.target.value;
//     setStartDate(selectedDate);
//     filterData(serviceFilter, selectedDate);
//   };

//   const filterData = (service, date) => {
//     let filtered = [...data];
//     if (service) {
//       filtered = filtered.filter(item => item.service === service);
//     }
//     if (date) {
//       filtered = filtered.filter(item => new Date(item.createdAt).toISOString().split('T')[0] === date);
//     }
//     setFilteredData(filtered);
//   };

//   const handleChangePage = (direction) => {
//     setPage(prevPage => Math.max(0, Math.min(Math.ceil(filteredData.length / rowsPerPage) - 1, prevPage + direction)));
//   };

//   const handleExportToExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(filteredData);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, 'Contacts');
//     XLSX.writeFile(wb, 'contacts.xlsx');
//   };

//   const handleLogin = (event) => {
//     event.preventDefault();
//     const username = event.target.username.value;
//     const password = event.target.password.value;
//     if (username === 'admin' && password === 'abilioit123') {
//       localStorage.setItem('isLoggedIn', 'true');
//       setIsLoggedIn(true);
//     }
//   };

//   return (
//     <Container maxWidth="lg">
//       {!isLoggedIn ? (
//         <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
//           <Paper style={{ padding: '20px', width: '300px' }}>
//             <h4 style={{ textAlign: 'center' }}>Login</h4>
//             <form onSubmit={handleLogin}>
//               <TextField fullWidth label="Username" name="username" required margin="normal" />
//               <TextField fullWidth label="Password" type="password" name="password" required margin="normal" />
//               <Button type="submit" fullWidth variant="contained" color="primary">Login</Button>
//             </form>
//           </Paper>
//         </div>
//       ) : (
//         <>
//           <Grid container justifyContent="flex-end" style={{ marginBottom: '20px' }}>
//             <Button variant="contained" color="secondary" onClick={() => window.location.href = 'index.html'}>Exit</Button>
//           </Grid>

//           <h4 style={{ textAlign: 'center', marginBottom: '20px' }}>Abilio IT Solutions Entries List</h4>

//           <Grid container spacing={2} justifyContent="center" style={{ marginBottom: '20px' }}>
//             <Grid item>
//               <FormControl variant="outlined">
//                 <InputLabel>Service</InputLabel>
//                 <Select value={serviceFilter} onChange={handleServiceFilterChange} label="Service">
//                   <MenuItem value="">All</MenuItem>
//                   <MenuItem value="Web Development">Web Development</MenuItem>
//                   <MenuItem value="Digital Marketing">Digital Marketing</MenuItem>
//                   <MenuItem value="Application Development">Application Development</MenuItem>
//                 </Select>
//               </FormControl>
//             </Grid>
//             <Grid item>
//               <TextField type="date" value={startDate} onChange={handleDateFilterChange} label="Start Date" InputLabelProps={{ shrink: true }} />
//             </Grid>
//             <Grid item>
//               <Button variant="contained" color="primary" onClick={handleExportToExcel}>Export to Excel</Button>
//             </Grid>
//           </Grid>

//           <TableContainer component={Paper}>
//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell>S.No</TableCell>
//                   <TableCell>Name</TableCell>
//                   <TableCell>Email</TableCell>
//                   <TableCell>Phone</TableCell>
//                   <TableCell>Business Name</TableCell>
//                   <TableCell>City</TableCell>
//                   <TableCell>Service</TableCell>
//                   <TableCell>Message</TableCell>
//                   <TableCell>Resolved</TableCell>
//                   <TableCell>Created Date</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {filteredData.length === 0 ? (
//                   <TableRow>
//                     <TableCell colSpan={10} align="center">No data available</TableCell>
//                   </TableRow>
//                 ) : (
//                   filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => (
//                     <TableRow key={index}>
//                       <TableCell>{row.id}</TableCell>
//                       <TableCell>{row.name}</TableCell>
//                       <TableCell>{row.email}</TableCell>
//                       <TableCell>{row.phone}</TableCell>
//                       <TableCell>{row.businessName}</TableCell>
//                       <TableCell>{row.city}</TableCell>
//                       <TableCell>{row.service}</TableCell>
//                       <TableCell>{row.message}</TableCell>
//                       <TableCell>{row.isResolved ? 'Yes' : 'No'}</TableCell>
//                       <TableCell>{new Date(row.createdAt).toLocaleDateString()}</TableCell>
//                     </TableRow>
//                   ))
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           <Grid container justifyContent="center" style={{ marginTop: '20px' }}>
//             <Grid item>
//               <Button variant="contained" color="primary" onClick={() => handleChangePage(-1)} disabled={page === 0}>Previous</Button>
//             </Grid>
//             <Grid item>
//               <Button variant="contained" color="primary" onClick={() => handleChangePage(1)} disabled={page >= Math.ceil(filteredData.length / rowsPerPage) - 1}>Next</Button>
//             </Grid>
//           </Grid>
//         </>
//       )}
//     </Container>
//   );
// }

// export default Abilioadmin;


import React, { useState, useEffect } from 'react';
import { Button, TextField, Container, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem, InputLabel, FormControl, FormControlLabel, Checkbox } from '@mui/material';
import { ArrowForward, ArrowBack, ExitToApp } from '@mui/icons-material';
import axios from 'axios';
import * as XLSX from 'xlsx';

import { useNavigate } from 'react-router-dom';

function Abilioadmin() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [serviceFilter, setServiceFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
const navigate=useNavigate()
  useEffect(() => {
    if (isLoggedIn) {
      fetchData();
    }
  }, [isLoggedIn]);

  const fetchData = async () => {
    try {
      const response = await axios.get('https://api.abilioit.com/contact');
      setData(response.data.contacts);
      setFilteredData(response.data.contacts);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleServiceFilterChange = (event) => {
    setServiceFilter(event.target.value);
    filterData(event.target.value, startDate);
  };

  const handleDateFilterChange = (event) => {
    const selectedDate = event.target.value;
    setStartDate(selectedDate);
    filterData(serviceFilter, selectedDate);
  };

  const filterData = (service, date) => {
    let filtered = [...data];
    if (service) {
      filtered = filtered.filter(item => item.service === service);
    }
    if (date) {
      filtered = filtered.filter(item => new Date(item.createdAt).toISOString().split('T')[0] === date);
    }
    setFilteredData(filtered);
  };

  const handleChangePage = (direction) => {
    setPage(prevPage => Math.max(0, Math.min(Math.ceil(filteredData.length / rowsPerPage) - 1, prevPage + direction)));
  };

  const handleExportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Contacts');
    XLSX.writeFile(wb, 'contacts.xlsx');
  };

  const handleLogin = (event) => {
    event.preventDefault();
    const username = event.target.username.value;
    const password = event.target.password.value;
    if (username === 'admin' && password === 'abilioit123') {
      localStorage.setItem('isLoggedIn', 'true');
      setIsLoggedIn(true);
    }
  };

  return (
    <Container maxWidth="lg">
      {!isLoggedIn ? (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <Paper style={{ padding: '20px', width: '300px' }}>
            <h4 style={{ textAlign: 'center' }}>Login</h4>
            <form onSubmit={handleLogin}>
              <TextField fullWidth label="Username" name="username" required margin="normal" />
              <TextField fullWidth label="Password" type="password" name="password" required margin="normal" />
              <Button type="submit" fullWidth variant="contained" color="primary">Login</Button>
            </form>
          </Paper>
        </div>
      ) : (
        <>
          {/* Exit Button */}
         

          <h4 style={{ textAlign: 'center', marginBottom: '20px' }}>Abilio IT Solutions Entries List</h4>

          {/* Filter and Export */}
          <Grid container spacing={2} justifyContent="center" style={{ marginBottom: '20px' }}>
            <Grid item size={2}>
              <FormControl variant="outlined" size='small' fullWidth>
                <InputLabel>Service</InputLabel>
                <Select value={serviceFilter} onChange={handleServiceFilterChange} label="Service">
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="Web Development">Web Development</MenuItem>
                  <MenuItem value="Digital Marketing">Digital Marketing</MenuItem>
                  <MenuItem value="Application Development">Application Development</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item >
              <TextField type="date" size='small' value={startDate} onChange={handleDateFilterChange} label="Start Date" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item>
              <Button variant="contained" color="primary" onClick={handleExportToExcel} style={{ padding: '10px 20px' }}>Export to Excel</Button>
            </Grid>
          </Grid>
          <Grid container justifyContent="flex-end" style={{ marginBottom: '20px' }}>
            <Button 
              variant="contained" 
              color="secondary" 
              startIcon={<ExitToApp />} 
              onClick={() =>navigate('/') } 
              style={{ borderRadius: '50px', padding: '10px 20px' }}
            >
              Exit
            </Button>
          </Grid>

          {/* Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>S.No</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Business Name</TableCell>
                  <TableCell>City</TableCell>
                  <TableCell>Service</TableCell>
                  <TableCell>Message</TableCell>
                  <TableCell>Resolved</TableCell>
                  <TableCell>Created Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} align="center">No data available</TableCell>
                  </TableRow>
                ) : (
                  filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => (
                    <TableRow key={index}>
                      <TableCell>{row.id}</TableCell>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>{row.email}</TableCell>
                      <TableCell>{row.phone}</TableCell>
                      <TableCell>{row.businessName}</TableCell>
                      <TableCell>{row.city}</TableCell>
                      <TableCell>{row.service}</TableCell>
                      <TableCell>{row.message}</TableCell>
                      <TableCell>{row.isResolved ? 'Yes' : 'No'}</TableCell>
                      <TableCell>{new Date(row.createdAt).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination Buttons */}
          <Grid container justifyContent="center" style={{ marginTop: '20px',gap:10,marginBottom:'20px'}}>
            <Grid item>
              <Button 
                variant="contained" 
                color="primary" 
                onClick={() => handleChangePage(-1)} 
                disabled={page === 0} 
                startIcon={<ArrowBack />}
                style={{ padding: '8px 16px' }}
              >
                Previous
              </Button>
            </Grid>
            <Grid item>
              <Button 
                variant="contained" 
                color="primary" 
                onClick={() => handleChangePage(1)} 
                disabled={page >= Math.ceil(filteredData.length / rowsPerPage) - 1} 
                endIcon={<ArrowForward />}
                style={{ padding: '8px 16px' }}
              >
                Next
              </Button>
            </Grid>
          </Grid>
        </>
      )}
    </Container>
  );
}

export default Abilioadmin;
