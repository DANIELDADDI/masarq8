// src/components/Toast.jsx
import { useState, useCallback } from 'react';
import { Snackbar, Alert } from '@mui/material';

export const useToast = () => {
      const [open, setOpen] = useState(false);
      const [message, setMessage] = useState('');
      const [severity, setSeverity] = useState('success'); // success, error, warning, info

      const showToast = useCallback((msg, type = 'success') => {
            setMessage(msg);
            setSeverity(type);
            setOpen(true);
      }, []);

      const showSuccess = useCallback((msg) => {
            showToast(msg, 'success');
      }, [showToast]);

      const showError = useCallback((msg) => {
            showToast(msg, 'error');
      }, [showToast]);

      const showWarning = useCallback((msg) => {
            showToast(msg, 'warning');
      }, [showToast]);

      const showInfo = useCallback((msg) => {
            showToast(msg, 'info');
      }, [showToast]);

      const handleClose = useCallback(() => {
            setOpen(false);
      }, []);

      const ToastComponent = () => (
            <Snackbar
                  open={open}
                  autoHideDuration={4000}
                  onClose={handleClose}
                  anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                  <Alert
                        onClose={handleClose}
                        severity={severity}
                        sx={{
                              width: '100%',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                              fontSize: '0.95rem'
                        }}
                  >
                        {message}
                  </Alert>
            </Snackbar>
      );

      return {
            showToast,
            showSuccess,
            showError,
            showWarning,
            showInfo,
            ToastComponent
      };
};

export default useToast;
