import { StyleSheet } from 'react-native-web'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
  },
  card: {
    backgroundColor: 'white',
    padding: 40,
    borderRadius: 12,
    width: '100%',
    maxWidth: 400,
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  title: {
    color: '#333',
    marginBottom: 32,
    textAlign: 'center',
    fontSize: 32,
    fontWeight: 'bold',
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 8,
    color: '#555',
    fontWeight: '500',
    fontSize: 15,
  },
  input: {
    width: '100%',
    padding: 12,
    borderWidth: 2,
    borderColor: '#e1e8ed',
    borderRadius: 8,
    fontSize: 16,
    outlineStyle: 'none',
  },
  errorContainer: {
    backgroundColor: '#fee',
    padding: 12,
    borderRadius: 6,
    marginBottom: 16,
  },
  errorText: {
    color: '#c33',
    fontSize: 14,
  },
  button: {
    width: '100%',
    padding: 14,
    backgroundColor: '#667eea',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  demoSection: {
    marginTop: 32,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#e1e8ed',
    alignItems: 'center',
  },
  demoText: {
    color: '#666',
    fontSize: 14,
    marginBottom: 12,
  },
  demoButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
  },
  demoButtonText: {
    color: '#333',
    fontSize: 14,
  },
})
