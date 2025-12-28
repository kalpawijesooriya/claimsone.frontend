import { AuthProvider, useAuth } from './contexts/AuthContext'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { View, Text, ActivityIndicator } from 'react-native-web'
import Login from './components/Login'
import Layout from './components/Layout'
import Home from './components/Home'
import RegionManagement from './components/Administration/RegionManagement'
import BranchManagement from './components/Administration/BranchManagement'
import UserManagement from './components/Administration/UserManagement'
import AppManagement from './components/Administration/AppManagement'
import AccessLog from './components/Administration/AccessLog'
import UnlockUsers from './components/Administration/UnlockUsers'
import RatioOnsiteEstimation from './components/Administration/Reports/RatioOnsiteEstimation'
import MissingImagesReport from './components/Administration/Reports/MissingImagesReport'
import OutstandingSAReport from './components/Administration/Reports/OutstandingSAReport'
import PhotoAvailabilityReport from './components/Administration/Reports/PhotoAvailabilityReport'
import SiteVisitMonitoringReport from './components/Administration/Reports/SiteVisitMonitoringReport'
import InvestigationMonitoringReport from './components/Administration/Reports/InvestigationMonitoringReport'
import ARIPhotoAvailabilityReport from './components/Administration/Reports/ARIPhotoAvailabilityReport'
import { styles } from './App.styles'

function AppContent() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066cc" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    )
  }

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          
          {/* Administration Routes */}
          <Route path="admin">
            <Route path="region-management" element={<RegionManagement />} />
            <Route path="branch-management" element={<BranchManagement />} />
            <Route path="user-management" element={<UserManagement />} />
            <Route path="app-management" element={<AppManagement />} />
            <Route path="access-log" element={<AccessLog />} />
            <Route path="unlock-users" element={<UnlockUsers />} />
            
            {/* Reports Routes */}
            <Route path="reports">
              <Route path="ratio-onsite-estimation" element={<RatioOnsiteEstimation />} />
              <Route path="missing-images" element={<MissingImagesReport />} />
              <Route path="outstanding-sa" element={<OutstandingSAReport />} />
              <Route path="photo-availability" element={<PhotoAvailabilityReport />} />
              <Route path="site-visit-monitoring" element={<SiteVisitMonitoringReport />} />
              <Route path="investigation-monitoring" element={<InvestigationMonitoringReport />} />
              <Route path="ari-photo-availability" element={<ARIPhotoAvailabilityReport />} />
            </Route>
          </Route>
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
