import React, { useMemo, useState } from "react";
import { useFinancialRecords } from "../../contexts/financial-records-context.jsx";
import "./financial-record.css";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper();

const EditableCell = ({ value: initialValue, onChange, editable }) => {
  const [value, setValue] = useState(initialValue);
  const [isEditing, setIsEditing] = useState(false);

  const onBlur = () => {
    setIsEditing(false);
    onChange(value);
  };

  return (
    <div
      onClick={() => editable && setIsEditing(true)}
      style={{ cursor: editable ? "pointer" : "default" }}
    >
      {isEditing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoFocus
          onBlur={onBlur}
          style={{ width: "100%" }}
        />
      ) : (
        <>{typeof value === "string" ? value : value?.toString()}</>
      )}
    </div>
  );
};

const FinancialRecordList = () => {
  const { records, updateRecord, deleteRecord } = useFinancialRecords();

  const handleUpdate = (rowIndex, columnId, value) => {
    const record = records[rowIndex];
    if (!record?._id) return;
    updateRecord(record._id, { ...record, [columnId]: value });
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor("description", {
        header: "Description",
        cell: (info) => (
          <EditableCell
            value={info.getValue()}
            onChange={(val) =>
              handleUpdate(info.row.index, info.column.id, val)
            }
            editable={true}
          />
        ),
      }),
      columnHelper.accessor("amount", {
        header: "Amount",
        cell: (info) => (
          <EditableCell
            value={info.getValue()}
            onChange={(val) =>
              handleUpdate(info.row.index, info.column.id, val)
            }
            editable={true}
          />
        ),
      }),
      columnHelper.accessor("category", {
        header: "Category",
        cell: (info) => (
          <EditableCell
            value={info.getValue()}
            onChange={(val) =>
              handleUpdate(info.row.index, info.column.id, val)
            }
            editable={true}
          />
        ),
      }),
      columnHelper.accessor("paymentMethod", {
        header: "Payment Method",
        cell: (info) => (
          <EditableCell
            value={info.getValue()}
            onChange={(val) =>
              handleUpdate(info.row.index, info.column.id, val)
            }
            editable={true}
          />
        ),
      }),
      columnHelper.accessor("date", {
        header: "Date",
        cell: (info) => (
          <EditableCell
            value={new Date(info.getValue()).toLocaleDateString()}
            editable={false}
          />
        ),
      }),
      columnHelper.display({
        id: "delete",
        header: "Delete",
        cell: (info) => (
          <button
            onClick={() => deleteRecord(info.row.original._id)}
            className="button"
          >
            Delete
          </button>
        ),
      }),
    ],
    [records]
  );

  const table = useReactTable({
    data: records,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FinancialRecordList;
