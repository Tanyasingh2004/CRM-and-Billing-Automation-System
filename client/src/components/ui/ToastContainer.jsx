import useUIStore from '../../stores/uiStore.js';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

export default function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || Info;
        return (
          <div key={toast.id} className={`toast toast-${toast.type || 'info'}`}>
            <Icon size={18} />
            <span style={{ flex: 1, fontSize: 'var(--font-sm)' }}>{toast.message}</span>
            <button className="btn btn-ghost btn-icon" onClick={() => removeToast(toast.id)} style={{ padding: '2px' }}>
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
