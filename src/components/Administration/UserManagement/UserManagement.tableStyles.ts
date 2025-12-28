import { TableStyles } from 'react-data-table-component'

export const customTableStyles: TableStyles = {
  header: {
    style: {
      display: 'none' as const,
    },
  },
  headRow: {
    style: {
      backgroundColor: '#3d5266',
      borderBottomWidth: '1px',
      borderBottomColor: '#2c3e50',
      borderBottomStyle: 'solid' as const,
      minHeight: '48px',
    },
  },
  headCells: {
    style: {
      color: '#ffffff',
      fontSize: '14px',
      fontWeight: '600' as const,
      paddingLeft: '12px',
      paddingRight: '12px',
      borderRightWidth: '1px',
      borderRightColor: '#2c3e50',
      borderRightStyle: 'solid' as const,
      '&:last-of-type': {
        borderRightWidth: '0',
      },
    },
  },
  rows: {
    style: {
      minHeight: '48px',
      '&:nth-of-type(even)': {
        backgroundColor: '#f9f9f9',
      },
    },
  },
  cells: {
    style: {
      fontSize: '12px',
      color: '#333',
      paddingLeft: '12px',
      paddingRight: '12px',
      borderRightWidth: '1px',
      borderRightColor: '#e0e0e0',
      borderRightStyle: 'solid' as const,
      '&:last-of-type': {
        borderRightWidth: '0',
      },
    },
  },
  pagination: {
    style: {
      borderTopWidth: '1px',
      borderTopColor: '#e0e0e0',
      borderTopStyle: 'solid' as const,
      backgroundColor: '#ffffff',
      minHeight: '56px',
      fontSize: '14px',
    },
    pageButtonsStyle: {
      borderRadius: '4px',
      height: '36px',
      minWidth: '36px',
      padding: '6px 12px',
      margin: '0 2px',
      cursor: 'pointer',
      transition: '0.3s',
      color: '#333',
      fill: '#333',
      backgroundColor: '#f0f0f0',
      borderWidth: '1px',
      borderColor: '#ccc',
      borderStyle: 'solid' as const,
      '&:disabled': {
        cursor: 'not-allowed',
        color: '#999',
        fill: '#999',
        backgroundColor: '#e0e0e0',
        borderColor: '#d0d0d0',
      },
      '&:hover:not(:disabled)': {
        backgroundColor: '#e0e0e0',
      },
      '&.rdt_Pagination_button:not(:disabled):active': {
        backgroundColor: '#f39c12',
        color: '#ffffff',
        fill: '#ffffff',
        borderColor: '#f39c12',
      },
    },
  },
}
