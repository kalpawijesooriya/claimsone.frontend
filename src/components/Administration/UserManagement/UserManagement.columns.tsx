import { TableColumn } from 'react-data-table-component'
import { TouchableOpacity, Text } from 'react-native-web'
import { styles } from './UserManagement.styles'

interface User {
  id: number
  toCode: string
  username: string
  firstName: string
  lastName: string
  email: string
  userRole: string
  branch: string
}

export const userTableColumns: TableColumn<User>[] = [
  {
    name: 'TO Code',
    selector: (row: User) => row.toCode,
    sortable: true,
    width: '110px',
  },
  {
    name: 'Username',
    selector: (row: User) => row.username,
    sortable: true,
    width: '130px',
  },
  {
    name: 'First Name',
    selector: (row: User) => row.firstName,
    sortable: true,
    width: '150px',
  },
  {
    name: 'Last Name',
    selector: (row: User) => row.lastName,
    sortable: true,
    width: '130px',
  },
  {
    name: 'Email',
    selector: (row: User) => row.email,
    sortable: true,
    width: '240px',
  },
  {
    name: 'User Role',
    selector: (row: User) => row.userRole,
    sortable: true,
    width: '110px',
  },
  {
    name: 'Branch',
    selector: (row: User) => row.branch,
    sortable: true,
    width: '160px',
  },
  {
    name: 'Options',
    cell: () => (
      <TouchableOpacity style={styles.actionButton}>
        <Text style={styles.actionIcon}>🔓</Text>
      </TouchableOpacity>
    ),
    width: '90px',
    center: true,
  },
]
