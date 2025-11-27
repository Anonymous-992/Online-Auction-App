import toast from 'react-hot-toast';
import { CheckCircle, XCircle, AlertCircle, Info, Gavel, Sparkles } from 'lucide-react';

// Enhanced toast styles with modern design
const baseToastStyle = {
  borderRadius: '12px',
  padding: '16px 20px',
  fontSize: '14px',
  fontWeight: '500',
  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
};

// Custom toast functions with enhanced styling
export const showSuccess = (message) => {
  toast.success(message, {
    icon: '🎉',
    style: {
      ...baseToastStyle,
      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      color: '#fff',
    },
    duration: 4000,
  });
};

export const showError = (message) => {
  toast.error(message, {
    icon: '💥',
    style: {
      ...baseToastStyle,
      background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
      color: '#fff',
    },
    duration: 5000,
  });
};

export const showInfo = (message) => {
  toast(message, {
    icon: '💡',
    style: {
      ...baseToastStyle,
      background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
      color: '#fff',
    },
    duration: 4000,
  });
};

export const showWarning = (message) => {
  toast(message, {
    icon: '⚡',
    style: {
      ...baseToastStyle,
      background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      color: '#fff',
    },
    duration: 4000,
  });
};

export const showLoading = (message) => {
  return toast.loading(message, {
    style: {
      background: '#6B7280',
      color: '#fff',
    },
  });
};

export const dismissToast = (toastId) => {
  toast.dismiss(toastId);
};

export const dismissAllToasts = () => {
  toast.dismiss();
};

// Special auction-themed toasts
export const showAuctionCreated = (message = "Auction created successfully! 🎊") => {
  toast.success(message, {
    icon: '🔨',
    style: {
      ...baseToastStyle,
      background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
      color: '#fff',
    },
    duration: 5000,
  });
};

export const showBidPlaced = (message = "Bid placed successfully! 💰") => {
  toast.success(message, {
    icon: '🏆',
    style: {
      ...baseToastStyle,
      background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      color: '#fff',
    },
    duration: 4000,
  });
};

export const showBidWon = (message = "Congratulations! You won the auction! 🎉") => {
  toast.success(message, {
    icon: '👑',
    style: {
      ...baseToastStyle,
      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      color: '#fff',
    },
    duration: 6000,
  });
};

export const showAuctionEnding = (message = "Auction ending soon! ⏰") => {
  toast(message, {
    icon: '⚡',
    style: {
      ...baseToastStyle,
      background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
      color: '#fff',
    },
    duration: 4000,
  });
};
