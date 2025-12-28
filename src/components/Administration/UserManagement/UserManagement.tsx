import { useState, useEffect, useMemo } from 'react'
import { View, Text, TouchableOpacity, TextInput } from 'react-native-web'
import DataTable from 'react-data-table-component'
import { styles } from './UserManagement.styles'
import { customTableStyles } from './UserManagement.tableStyles'
import { userTableColumns } from './UserManagement.columns'
import CustomPagination from './CustomPagination'
import { adminService, Role } from '../../../services/admin.service'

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

function UserManagement() {
  const [users, setUsers] = useState<User[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [userTypeFilter, setUserTypeFilter] = useState('All')
  const [roles, setRoles] = useState<Role[]>([])
  const [isLoadingRoles, setIsLoadingRoles] = useState(true)

  // Fetch roles
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setIsLoadingRoles(true)
        const rolesData = await adminService.getRoles()
        console.log(rolesData);
        setRoles(rolesData.filter(role => !role.isDisabled))
      } catch (error) {
        console.error('Failed to fetch roles:', error)
      } finally {
        setIsLoadingRoles(false)
      }
    }

    fetchRoles()
  }, [])

  // Mock data - replace with actual API call
  useEffect(() => {

    const mockUsers: User[] = [
      { id: 1, toCode: 'SEC7436', username: 'N.G.K', firstName: 'Bandara', lastName: '', email: 'A@srilankainsurance.com', userRole: 'Engineer', branch: 'ANURADRHAPURA' },
      { id: 2, toCode: 'SEC7310', username: 'W.A', firstName: 'Dammika', lastName: 'Gunawardane', email: 'A@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO NORTH' },
      { id: 3, toCode: 'SEC7307', username: 'N.', firstName: 'Nandasiri', lastName: '', email: 'A@srilankainsurance.com', userRole: 'Engineer', branch: 'NEGOMBO' },
      { id: 4, toCode: 'SEC7309', username: 'W.M.N.', firstName: 'Wijesekara', lastName: '', email: 'A@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO SOUTH' },
      { id: 5, toCode: 'SEC7437', username: 'R.M.A.K.', firstName: 'Rajapaksha', lastName: '', email: 'A@srilankainsurance.com', userRole: 'Engineer', branch: 'KURUNEGALA' },
      { id: 6, toCode: 'SEC7308', username: 'Sujeewa', firstName: 'Nishantha', lastName: '', email: 'A@srilankainsurance.com', userRole: 'Engineer', branch: 'GAMPAHA' },
      { id: 7, toCode: 'SEC7371', username: 'W.S.H.', firstName: 'De Silva', lastName: '', email: 'sanathe@srilankainsurance.com', userRole: 'Engineer', branch: 'KANDY' },
      { id: 8, toCode: 'SEC7312', username: 'Manura', firstName: 'Chinthana', lastName: '', email: 'chinthanar@srilankainsurance.com', userRole: 'Engineer', branch: 'KIRIBATHGODA' },
      { id: 9, toCode: 'SEC7065', username: 'Sanath', firstName: 'Dharmasena', lastName: '', email: '7065@srilankainsurance.com', userRole: 'Engineer', branch: 'RATMALANA' },
      { id: 10, toCode: 'SEC7069', username: 'Silva', firstName: 'Rohan De Silva', lastName: '', email: '7069@srilankainsurance.com', userRole: 'Engineer', branch: 'KIRIBATHGODA' },
      { id: 11, toCode: 'SEC7070', username: 'John', firstName: 'John', lastName: 'Doe', email: 'john@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 12, toCode: 'SEC7071', username: 'Jane', firstName: 'Jane', lastName: 'Smith', email: 'jane@srilankainsurance.com', userRole: 'Engineer', branch: 'KANDY' },
      { id: 13, toCode: 'SEC7072', username: 'Peter', firstName: 'Peter', lastName: 'Parker', email: 'peter@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 14, toCode: 'SEC7073', username: 'Mary', firstName: 'Mary', lastName: 'Jane', email: 'mary@srilankainsurance.com', userRole: 'Engineer', branch: 'GALLE' },
      { id: 15, toCode: 'SEC7074', username: 'Bruce', firstName: 'Bruce', lastName: 'Wayne', email: 'bruce@srilankainsurance.com', userRole: 'Engineer', branch: 'MATARA' },
      { id: 16, toCode: 'SEC7075', username: 'Clark', firstName: 'Clark', lastName: 'Kent', email: 'clark@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 17, toCode: 'SEC7076', username: 'Diana', firstName: 'Diana', lastName: 'Prince', email: 'diana@srilankainsurance.com', userRole: 'Engineer', branch: 'KANDY' },
      { id: 18, toCode: 'SEC7077', username: 'Barry', firstName: 'Barry', lastName: 'Allen', email: 'barry@srilankainsurance.com', userRole: 'Engineer', branch: 'GAMPAHA' },
      { id: 19, toCode: 'SEC7078', username: 'Arthur', firstName: 'Arthur', lastName: 'Curry', email: 'arthur@srilankainsurance.com', userRole: 'Engineer', branch: 'NEGOMBO' },
      { id: 20, toCode: 'SEC7079', username: 'Victor', firstName: 'Victor', lastName: 'Stone', email: 'victor@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 21, toCode: 'SEC7080', username: 'Hal', firstName: 'Hal', lastName: 'Jordan', email: 'hal@srilankainsurance.com', userRole: 'Engineer', branch: 'KURUNEGALA' },
      { id: 22, toCode: 'SEC7081', username: 'Oliver', firstName: 'Oliver', lastName: 'Queen', email: 'oliver@srilankainsurance.com', userRole: 'Engineer', branch: 'RATMALANA' },
      { id: 23, toCode: 'SEC7082', username: 'Ray', firstName: 'Ray', lastName: 'Palmer', email: 'ray@srilankainsurance.com', userRole: 'Engineer', branch: 'KANDY' },
      { id: 24, toCode: 'SEC7083', username: 'Sara', firstName: 'Sara', lastName: 'Lance', email: 'sara@srilankainsurance.com', userRole: 'Engineer', branch: 'GALLE' },
      { id: 25, toCode: 'SEC7084', username: 'Kara', firstName: 'Kara', lastName: 'Danvers', email: 'kara@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 26, toCode: 'SEC7085', username: 'Wally', firstName: 'Wally', lastName: 'West', email: 'wally@srilankainsurance.com', userRole: 'Engineer', branch: 'KIRIBATHGODA' },
      { id: 27, toCode: 'SEC7086', username: 'Dick', firstName: 'Dick', lastName: 'Grayson', email: 'dick@srilankainsurance.com', userRole: 'Engineer', branch: 'NEGOMBO' },
      { id: 28, toCode: 'SEC7087', username: 'Barbara', firstName: 'Barbara', lastName: 'Gordon', email: 'barbara@srilankainsurance.com', userRole: 'Engineer', branch: 'GAMPAHA' },
      { id: 29, toCode: 'SEC7088', username: 'Tim', firstName: 'Tim', lastName: 'Drake', email: 'tim@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 30, toCode: 'SEC7089', username: 'Jason', firstName: 'Jason', lastName: 'Todd', email: 'jason@srilankainsurance.com', userRole: 'Engineer', branch: 'KANDY' },
      { id: 31, toCode: 'SEC7090', username: 'Damian', firstName: 'Damian', lastName: 'Wayne', email: 'damian@srilankainsurance.com', userRole: 'Engineer', branch: 'KURUNEGALA' },
      { id: 32, toCode: 'SEC7091', username: 'Stephanie', firstName: 'Stephanie', lastName: 'Brown', email: 'stephanie@srilankainsurance.com', userRole: 'Engineer', branch: 'RATMALANA' },
      { id: 33, toCode: 'SEC7092', username: 'Cassandra', firstName: 'Cassandra', lastName: 'Cain', email: 'cassandra@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 34, toCode: 'SEC7093', username: 'Kate', firstName: 'Kate', lastName: 'Kane', email: 'kate@srilankainsurance.com', userRole: 'Engineer', branch: 'GALLE' },
      { id: 35, toCode: 'SEC7094', username: 'Selina', firstName: 'Selina', lastName: 'Kyle', email: 'selina@srilankainsurance.com', userRole: 'Engineer', branch: 'MATARA' },
      { id: 36, toCode: 'SEC7095', username: 'Helena', firstName: 'Helena', lastName: 'Bertinelli', email: 'helena@srilankainsurance.com', userRole: 'Engineer', branch: 'NEGOMBO' },
      { id: 37, toCode: 'SEC7096', username: 'Dinah', firstName: 'Dinah', lastName: 'Lance', email: 'dinah@srilankainsurance.com', userRole: 'Engineer', branch: 'KANDY' },
      { id: 38, toCode: 'SEC7097', username: 'Zatanna', firstName: 'Zatanna', lastName: 'Zatara', email: 'zatanna@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 39, toCode: 'SEC7098', username: 'Shazam', firstName: 'Billy', lastName: 'Batson', email: 'billy@srilankainsurance.com', userRole: 'Engineer', branch: 'GAMPAHA' },
      { id: 40, toCode: 'SEC7099', username: 'Hawkgirl', firstName: 'Shayera', lastName: 'Hol', email: 'shayera@srilankainsurance.com', userRole: 'Engineer', branch: 'KIRIBATHGODA' },
      { id: 41, toCode: 'SEC7100', username: 'Martian', firstName: 'John', lastName: 'Jonzz', email: 'john.j@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 42, toCode: 'SEC7101', username: 'Constantine', firstName: 'John', lastName: 'Constantine', email: 'john.c@srilankainsurance.com', userRole: 'Engineer', branch: 'RATMALANA' },
      { id: 43, toCode: 'SEC7102', username: 'Raven', firstName: 'Rachel', lastName: 'Roth', email: 'rachel@srilankainsurance.com', userRole: 'Engineer', branch: 'KANDY' },
      { id: 44, toCode: 'SEC7103', username: 'Starfire', firstName: 'Koriand', lastName: 'r', email: 'koriand@srilankainsurance.com', userRole: 'Engineer', branch: 'NEGOMBO' },
      { id: 45, toCode: 'SEC7104', username: 'Beast Boy', firstName: 'Garfield', lastName: 'Logan', email: 'garfield@srilankainsurance.com', userRole: 'Engineer', branch: 'GALLE' },
      { id: 46, toCode: 'SEC7105', username: 'Cyborg', firstName: 'Victor', lastName: 'Stone', email: 'victor2@srilankainsurance.com', userRole: 'Engineer', branch: 'COLOMBO' },
      { id: 47, toCode: 'SEC7106', username: 'Nightwing', firstName: 'Dick', lastName: 'Grayson', email: 'dick2@srilankainsurance.com', userRole: 'Engineer', branch: 'KURUNEGALA' },
      { id: 48, toCode: 'SEC7107', username: 'Red Hood', firstName: 'Jason', lastName: 'Todd', email: 'jason2@srilankainsurance.com', userRole: 'Engineer', branch: 'MATARA' },
      { id: 49, toCode: 'SEC7108', username: 'Red Robin', firstName: 'Tim', lastName: 'Drake', email: 'tim2@srilankainsurance.com', userRole: 'Engineer', branch: 'GAMPAHA' },
      { id: 50, toCode: 'SEC7109', username: 'Robin', firstName: 'Damian', lastName: 'Wayne', email: 'damian2@srilankainsurance.com', userRole: 'Engineer', branch: 'KANDY' },
    ]
    setUsers(mockUsers)
  }, [])

  // Filter users based on search and user type
  const filteredUsers = useMemo(() => {
    let filtered = users

    if (searchQuery) {
      filtered = filtered.filter(user =>
        user.toCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.branch.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (userTypeFilter !== 'All') {
      filtered = filtered.filter(user => user.userRole === userTypeFilter)
    }

    return filtered
  }, [searchQuery, userTypeFilter, users])

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.titleIcon}>☰</Text>
          <Text style={styles.title}>User Management</Text>
        </View>
        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createButtonText}>Create User</Text>
        </TouchableOpacity>
      </View>

      {/* Filters */}
      <View style={styles.filtersRow}>
        <View style={styles.searchContainer}>
          <Text style={styles.label}>Search</Text>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder=""
          />
        </View>

        <View style={styles.userTypeContainer}>
          <Text style={styles.label}>User Type:</Text>
          <select
            value={userTypeFilter}
            onChange={(e) => setUserTypeFilter(e.target.value)}
            style={styles.selectUserType as React.CSSProperties}
            disabled={isLoadingRoles}
          >
            <option value="All">All</option>
            {roles.map((role) => (
              <option key={role.value} value={role.label}>
                {role.label}
              </option>
            ))}
          </select>
        </View>
      </View>

      {/* Data Table */}
      <View style={styles.tableContainer}>
        <DataTable
          columns={userTableColumns}
          data={filteredUsers}
          pagination
          paginationPerPage={10}
          paginationRowsPerPageOptions={[10, 25, 50, 100]}
          paginationComponent={CustomPagination}
          customStyles={customTableStyles}
          highlightOnHover
          pointerOnHover
          responsive
        />
      </View>

      {/* Bottom Create User Button */}
      <TouchableOpacity style={styles.bottomCreateButton}>
        <Text style={styles.createButtonText}>Create User</Text>
      </TouchableOpacity>
    </View>
  )
}

export default UserManagement