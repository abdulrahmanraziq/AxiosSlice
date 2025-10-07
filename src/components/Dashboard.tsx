import { useEffect, useState, useMemo } from "react";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import { useDispatch } from "react-redux";
import { getUserData } from "../store/DashboardSlice";
import { AppDispatch } from "../store/Store";
import {
  useTable,
  useFilters,
  useSortBy,
  usePagination,
  Column,
} from "react-table";
import React from "react";
import Pagination from "react-bootstrap/Pagination";

// Define the data shape
type User = {
  _id: string;
  firstName: string;
  lastName: string;
  mail: string;
  mobile: string;
  password: string;
  role: string;
  status: boolean;
  createdAt: string;
};

// Default column filter UI
function DefaultColumnFilter({
  column: { filterValue, setFilter },
}: {
  column: {
    filterValue: any;
    setFilter: (value: any) => void;
  };
}) {
  return (
    <Form.Control
      value={filterValue || ""}
      onChange={(e) => setFilter(e.target.value || undefined)}
      placeholder="Search..."
      size="sm"
    />
  );
}

function Dashboard() {
  const columns: Column<User>[] = useMemo(
    () => [
      {
        Header: "#",
        accessor: "_id",
        Cell: ({ row }) => row.index + 1,
        disableFilters: true,
        disableSortBy: true,
      },
      {
        Header: "First Name",
        accessor: "firstName",
      },
      {
        Header: "Last Name",
        accessor: "lastName",
      },
      {
        Header: "Email",
        accessor: "mail",
      },
      {
        Header: "Mobile",
        accessor: "mobile",
      },
      {
        Header: "Password",
        accessor: "password",
        Cell: () => "*".repeat(5),
        disableFilters: true,
        disableSortBy: true,
      },
      {
        Header: "Role",
        accessor: "role",
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: ({ cell }) => (cell.value ? "Active" : "Inactive"),
      },
      {
        Header: "Created At",
        accessor: "createdAt",
        Cell: ({ cell }) => {
          const date = new Date(cell.value);
          return date.toLocaleDateString("en-GB");
        },
      },
    ],
    []
  );

  const defaultColumn = useMemo<Partial<any>>(
    () => ({
      Filter: DefaultColumnFilter,
    }),
    []
  );

  const [data, setData] = useState<any>([]);
  const dispatch = useDispatch<AppDispatch>();

  const getUserDatas = async () => {
    try {
      const resultAction = await dispatch(getUserData());
      if (getUserData?.fulfilled?.match(resultAction)!) {
        setData(resultAction.payload.user);
      }
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    }
  };

  useEffect(() => {
    getUserDatas();
  }, []);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    state: { pageIndex, pageSize },
  } = useTable<User>(
    {
      columns,
      data,
      defaultColumn,
      initialState: { pageIndex: 0, pageSize: 2 },
    },
    useFilters,
    useSortBy,
    usePagination
  );

  const createPagination = () => {
    const items = [];
    const totalPages = pageCount;
    const current = pageIndex + 1;
    const delta = 1;
    let startPage = Math.max(2, current - delta);
    let endPage = Math.min(totalPages - 1, current + delta);
    items.push(
      <Pagination.Item
        key={1}
        onClick={() => gotoPage(0)}
        active={current === 1}
      >
        {1}
      </Pagination.Item>
    );
    if (startPage > 2) {
      items.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
    }

    for (let page = startPage; page <= endPage; page++) {
      items.push(
        <Pagination.Item
          key={page}
          onClick={() => gotoPage(page - 1)}
          active={current === page}
        >
          {page}
        </Pagination.Item>
      );
    }
    if (endPage < totalPages - 1) {
      items.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
    }
    if (totalPages > 1) {
      items.push(
        <Pagination.Item
          key={totalPages}
          onClick={() => gotoPage(totalPages - 1)}
          active={current === totalPages}
        >
          {totalPages}
        </Pagination.Item>
      );
    }

    return items;
  };
  return (
    <section>
      <div className="container">
        <div className="row mb-3">
          <div className="col">
            <h2>User Dashboard</h2>
          </div>
        </div>
        <div className="row">
          <div className="col">
            <Table {...getTableProps()} responsive="md" striped bordered hover>
              <thead>
                {headerGroups.map((headerGroup, i) => (
                  <React.Fragment key={headerGroup.id || i}>
                    <tr
                      {...headerGroup.getHeaderGroupProps()}
                      key={`${headerGroup.id}-headers`}
                    >
                      {headerGroup.headers.map((column: any) => (
                        <th
                          {...column.getHeaderProps(
                            column.getSortByToggleProps()
                          )}
                          key={column.id}
                        >
                          {column.render("Header")}
                          <span>
                            {column.isSorted
                              ? column.isSortedDesc
                                ? " 🔽"
                                : " 🔼"
                              : ""}
                          </span>
                        </th>
                      ))}
                    </tr>
                    <tr key={`${headerGroup.id}-filters`}>
                      {headerGroup.headers.map((column: any) => (
                        <th {...column.getHeaderProps()} key={column.id}>
                          {column.canFilter ? column.render("Filter") : null}
                        </th>
                      ))}
                    </tr>
                  </React.Fragment>
                ))}
              </thead>
              <tbody {...getTableBodyProps()}>
                {page.map((row: any) => {
                  prepareRow(row);
                  return (
                    <tr {...row.getRowProps()} key={row.id}>
                      {row.cells.map((cell: any) => (
                        <td {...cell.getCellProps()} key={cell.column.id}>
                          {cell.render("Cell")}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </Table>

            {/* Pagination Controls */}
            {/* <div className="pagination mt-3 d-flex align-items-center gap-2">
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => gotoPage(0)}
                disabled={!canPreviousPage}
              >
                {"<<"}
              </button>
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => previousPage()}
                disabled={!canPreviousPage}
              >
                {"<"}
              </button>
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => nextPage()}
                disabled={!canNextPage}
              >
                {">"}
              </button>
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => gotoPage(pageCount - 1)}
                disabled={!canNextPage}
              >
                {">>"}
              </button>
              <span>
                Page{" "}
                <strong>
                  {pageIndex + 1} of {pageOptions.length}
                </strong>
              </span>
              <span>
                | Go to page:{" "}
                <input
                  type="number"
                  defaultValue={pageIndex + 1}
                  onChange={(e) => {
                    const page = e.target.value
                      ? Number(e.target.value) - 1
                      : 0;
                    gotoPage(page);
                  }}
                  style={{ width: "60px" }}
                  className="form-control form-control-sm d-inline-block"
                />
              </span>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="form-select form-select-sm d-inline-block"
                style={{ width: "auto" }}
              >
                {[3, 6, 9, 12].map((size) => (
                  <option key={size} value={size}>
                    Show {size}
                  </option>
                ))}
              </select>
            </div> */}

            <div className="d-flex justify-content-center mt-3">
              <Pagination>
                <Pagination.Prev
                  onClick={() => gotoPage(0)}
                  disabled={!canPreviousPage}
                />

                <Pagination.Prev
                  onClick={() => previousPage()}
                  disabled={!canPreviousPage}
                />
                {createPagination()}
                <Pagination.Next
                  onClick={() => nextPage()}
                  disabled={!canNextPage}
                />
                <Pagination.Last
                  onClick={() => gotoPage(pageCount - 1)}
                  disabled={!canNextPage}
                />
              </Pagination>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
