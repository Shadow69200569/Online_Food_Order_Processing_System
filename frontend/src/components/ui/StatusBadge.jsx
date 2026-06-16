import React from 'react';

const statusStyles = {
  PLACED: {
    bg: 'bg-surface-container-low',
    text: 'text-on-primary-fixed-variant',
    border: 'border-outline-variant',
    label: 'Placed'
  },
  PAYMENT_PROCESSING: {
    bg: 'bg-tertiary-container/10',
    text: 'text-on-tertiary-container',
    border: 'border-tertiary/20',
    label: 'Processing Payment'
  },
  PAYMENT_SUCCESS: {
    bg: 'bg-secondary-container/20',
    text: 'text-on-secondary-container',
    border: 'border-secondary/20',
    label: 'Payment Success'
  },
  PAYMENT_FAILED: {
    bg: 'bg-error-container',
    text: 'text-on-error-container',
    border: 'border-error/20',
    label: 'Payment Failed'
  },
  KITCHEN_PREPARATION: {
    bg: 'bg-tertiary-fixed/30',
    text: 'text-on-tertiary-fixed-variant',
    border: 'border-tertiary-fixed-dim/20',
    label: 'Preparing'
  },
  FOOD_READY: {
    bg: 'bg-secondary-fixed/20',
    text: 'text-on-secondary-fixed-variant',
    border: 'border-secondary-fixed-dim/30',
    label: 'Food Ready'
  },
  OUT_FOR_DELIVERY: {
    bg: 'bg-tertiary-fixed/20',
    text: 'text-on-tertiary-fixed-variant',
    border: 'border-tertiary-fixed-dim/30',
    label: 'Out for Delivery'
  },
  DELIVERED: {
    bg: 'bg-secondary-container/35',
    text: 'text-on-secondary-container',
    border: 'border-secondary/35',
    label: 'Delivered'
  },
  CANCELLED: {
    bg: 'bg-error-container',
    text: 'text-on-error-container',
    border: 'border-error/30',
    label: 'Cancelled'
  }
};

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || {
    bg: 'bg-surface-container-low',
    text: 'text-on-surface-variant',
    border: 'border-outline-variant',
    label: status
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
      {style.label}
    </span>
  );
}
