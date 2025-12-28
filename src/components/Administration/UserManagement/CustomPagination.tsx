import { PaginationComponentProps } from 'react-data-table-component'
import { TouchableOpacity, Text, View } from 'react-native-web'

function CustomPagination({
  currentPage,
  rowsPerPage,
  rowCount,
  onChangePage,
  onChangeRowsPerPage,
}: PaginationComponentProps) {
  const totalPages = Math.ceil(rowCount / rowsPerPage)

  const handlePageChange = (page: number) => {
    onChangePage(page, rowCount)
  }

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= maxVisible; i++) {
          pages.push(i)
        }
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pages.push(i)
        }
      }
    }
    
    return pages
  }

  const paginationStyle = {
    display: 'flex',
    flexDirection: 'row' as const,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 12px',
    borderTop: '1px solid #e0e0e0',
    backgroundColor: '#ffffff',
  }

  const buttonStyle = (isActive: boolean, isDisabled: boolean) => ({
    padding: '4px 8px',
    margin: '0 2px',
    borderRadius: '3px',
    border: '1px solid #ccc',
    backgroundColor: isActive ? '#f39c12' : isDisabled ? '#e0e0e0' : '#f0f0f0',
    color: isActive ? '#ffffff' : isDisabled ? '#999' : '#333',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    minWidth: '28px',
    textAlign: 'center' as const,
    fontSize: '12px',
    height: '28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  })

  const leftSection = {
    display: 'flex',
    flexDirection: 'row' as const,
    alignItems: 'center',
    gap: '8px',
  }

  const selectStyle = {
    padding: '4px',
    borderRadius: '3px',
    border: '1px solid #ccc',
    fontSize: '12px',
    outline: 'none',
    height: '28px',
  }

  return (
    <div style={paginationStyle}>
      <div style={leftSection}>
        <span style={{ fontSize: '12px' }}>Rows per page:</span>
        <select
          value={rowsPerPage}
          onChange={(e) => onChangeRowsPerPage(Number(e.target.value), currentPage)}
          style={selectStyle}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
        <span style={{ fontSize: '12px', marginLeft: '12px' }}>
          Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, rowCount)} of {rowCount} entries
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '4px' }}>
        <button
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
          style={buttonStyle(false, currentPage === 1)}
        >
          First
        </button>
        
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          style={buttonStyle(false, currentPage === 1)}
        >
          Previous
        </button>

        {getPageNumbers().map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            style={buttonStyle(currentPage === page, false)}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={buttonStyle(false, currentPage === totalPages)}
        >
          Next
        </button>

        <button
          onClick={() => handlePageChange(totalPages)}
          disabled={currentPage === totalPages}
          style={buttonStyle(false, currentPage === totalPages)}
        >
          Last
        </button>
      </div>
    </div>
  )
}

export default CustomPagination
