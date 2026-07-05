export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatNumber = (num) => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
};

export const formatDate = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatDateTime = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const formatRelativeDate = (date) => {
  if (!date) return '—';
  const now = new Date();
  const d = new Date(date);
  const diff = now - d;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 30) return formatDate(date);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Just now';
};

export const formatPercentage = (value) => {
  return `${Math.round(value * 10) / 10}%`;
};

export const getInitials = (firstName, lastName) => {
  return `${(firstName || '')[0] || ''}${(lastName || '')[0] || ''}`.toUpperCase();
};

export const getAvatarColor = (name) => {
  const colors = [
    '#171717', '#262626', '#404040', '#525252'
  ];
  let hash = 0;
  for (let i = 0; i < (name || '').length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export const getStatusBadgeClass = (status) => {
  const map = {
    active: 'badge-success', trialing: 'badge-info', paid: 'badge-success',
    sent: 'badge-info', draft: 'badge-neutral', overdue: 'badge-error',
    past_due: 'badge-error', canceled: 'badge-neutral', paused: 'badge-warning',
    void: 'badge-neutral', expired: 'badge-neutral', refunded: 'badge-warning',
    lead: 'badge-info', prospect: 'badge-primary', customer: 'badge-success',
    churned: 'badge-error', closed_won: 'badge-success', closed_lost: 'badge-error',
    qualified: 'badge-primary', demo: 'badge-warning', proposal: 'badge-info',
    negotiation: 'badge-warning', accepted: 'badge-success', rejected: 'badge-error',
    viewed: 'badge-info',
  };
  return map[status] || 'badge-neutral';
};

export const getStageLabel = (stage) => {
  const labels = {
    lead: 'Lead', qualified: 'Qualified', demo: 'Demo',
    proposal: 'Proposal', negotiation: 'Negotiation',
    closed_won: 'Closed Won', closed_lost: 'Closed Lost',
  };
  return labels[stage] || stage;
};
