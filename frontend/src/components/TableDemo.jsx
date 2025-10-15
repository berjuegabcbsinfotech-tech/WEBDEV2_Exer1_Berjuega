import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination } from "@mui/material";

export default function TableDemo() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setrowsPerPage] = React.useState(5);

  const row = [
    { name: "Bench", role: "Champion" },
    { name: "Kurt", role: "5th Runner-up" },
    { name: "Nash", role: "4th Runner-up" },
    { name: "Angelo", role: "1st Runner-up" },
    { name: "Alain", role: "3rd Runner-up" },
    { name: "Laurence", role: "2nd Runner-up" },
  ];

  // Sorts the rows alphabetically by name
  const sortedName = row.sort((a, b) => a.name.localeCompare(b.name));

  const handleChangePage = (e, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setrowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  // This is where we created the table
  return (
    <Paper>
      <TableContainer>
        <Table>
          {/* Table header */}
          <TableHead>
            <TableRow sx={{ bgcolor: "blue.main" }}>
              <TableCell>Name</TableCell>
              <TableCell>Role</TableCell>
            </TableRow>
          </TableHead>

          {/* Table body */}
          <TableBody>
            {sortedName
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, i) => (
                <TableRow key={i}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.role}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination controls */}
      <TablePagination
        component="div"
        count={row.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Rows per page" // Added clarity for users
      />
    </Paper>
  );
}
