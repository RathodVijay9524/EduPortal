import { useState, useCallback } from 'react';
import ConfirmationModal from '../components/modals/ConfirmationModal';

export interface UseConfirmationOptions {
  title?: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'success' | 'info';
}

export interface ConfirmationState {
  isOpen: boolean;
  message: string;
  options: UseConfirmationOptions;
  onConfirm: (() => void) | null;
}

const useConfirmation = () => {
  const [state, setState] = useState<ConfirmationState>({
    isOpen: false,
    message: '',
    options: {},
    onConfirm: null,
  });

  const [isLoading, setIsLoading] = useState(false);

  const confirm = useCallback((
    message: string,
    onConfirm: () => void | Promise<void>,
    options: UseConfirmationOptions = {}
  ) => {
    setState({
      isOpen: true,
      message,
      options,
      onConfirm: async () => {
        setIsLoading(true);
        try {
          await onConfirm();
          close();
        } catch (error) {
          console.error('Confirmation action failed:', error);
          // Don't close modal on error - let the calling component handle it
        } finally {
          setIsLoading(false);
        }
      },
    });
  }, []);

  const close = useCallback(() => {
    setState({
      isOpen: false,
      message: '',
      options: {},
      onConfirm: null,
    });
    setIsLoading(false);
  }, []);

  const ConfirmationModalComponent = useCallback(() => (
    <ConfirmationModal
      isOpen={state.isOpen}
      onClose={close}
      onConfirm={state.onConfirm || (() => {})}
      message={state.message}
      title={state.options.title}
      confirmText={state.options.confirmText}
      cancelText={state.options.cancelText}
      type={state.options.type}
      isLoading={isLoading}
    />
  ), [state, close, isLoading]);

  return {
    confirm,
    close,
    ConfirmationModal: ConfirmationModalComponent,
  };
};

export default useConfirmation;
