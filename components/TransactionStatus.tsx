'use client';

import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/solid';

interface TransactionStatusProps {
  variant: 'pending' | 'confirmed' | 'failed';
  txHash?: string;
}

export function TransactionStatus({ variant, txHash }: TransactionStatusProps) {
  const config = {
    pending: {
      icon: ClockIcon,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/30',
      title: 'Transaction Pending',
      message: 'Please wait while your transaction is being processed on BSC...',
    },
    confirmed: {
      icon: CheckCircleIcon,
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/30',
      title: 'Transaction Confirmed',
      message: 'Your transaction has been successfully confirmed on BSC!',
    },
    failed: {
      icon: XCircleIcon,
      color: 'text-error',
      bgColor: 'bg-error/10',
      borderColor: 'border-error/30',
      title: 'Transaction Failed',
      message: 'Your transaction failed. Please try again.',
    },
  };

  const { icon: Icon, color, bgColor, borderColor, title, message } = config[variant];

  return (
    <div className={`${bgColor} border ${borderColor} rounded-lg p-4`}>
      <div className="flex items-start space-x-3">
        <Icon className={`h-6 w-6 ${color} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <h4 className={`text-sm font-semibold ${color} mb-1`}>{title}</h4>
          <p className="text-xs text-gray-400">{message}</p>
          {txHash && (
            <a
              href={`https://bscscan.com/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs ${color} hover:underline mt-2 inline-block`}
            >
              View on BSCScan →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
