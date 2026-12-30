import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest, getAuthToken, clearAuth } from '../../lib/api';
import {
    ArrowUpRight,
    CheckCircle2,
    CreditCard,
    LayoutDashboard,
    LogOut,
    Menu,
    RefreshCw,
    Search,
    ShieldCheck,
    UserCheck,
    Users,
    Wallet,
    X,
} from 'lucide-react';
import './AdminDashboardPage.css';

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 2,
    }).format(Number(value || 0));

const getInitials = (name) =>
    String(name || 'U')
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase() || 'U';

const StatusPill = ({ status }) => {
    const normalized = String(status || 'pending').toLowerCase();
    const cls =
        normalized === 'approved' || normalized === 'completed' || normalized === 'active'
            ? 'admin-status-approved'
            : normalized === 'pending'
              ? 'admin-status-pending'
              : 'admin-status-default';

    return <span className={`admin-status-pill ${cls}`}>{status || 'pending'}</span>;
};

const AdminDashboardPage = () => {
    const navigate = useNavigate();
    const [dashboard, setDashboard] = useState({
        pending_deposits: 0,
        pending_transfers: 0,
        pending_cards: 0,
        total_users: 0,
        total_balance: 0,
        admin_name: 'Admin',
    });
    const [requests, setRequests] = useState({
        deposits: [],
        cards: [],
        transfers: [],
        users: [],
    });
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('overview');
    const [searchQuery, setSearchQuery] = useState('');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const loadData = async (isRefresh = false) => {
        if (isRefresh) setRefreshing(true);
        try {
            const [summary, deposits, cards, transfers, users] = await Promise.all([
                apiRequest('admin-dashboard'),
                apiRequest('admin-deposit-requests', { method: 'GET' }),
                apiRequest('admin-card-requests', { method: 'GET' }),
                apiRequest('admin-transfer-requests', { method: 'GET' }),
                apiRequest('admin-users', { method: 'GET' }),
            ]);

            setDashboard((prev) => summary.dashboard || prev);
            setRequests({
                deposits: deposits.requests || [],
                cards: cards.cards || [],
                transfers: transfers.transactions || [],
                users: users.users || [],
            });
        } catch (err) {
            setError(err.message || 'Unable to load admin dashboard.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        if (getAuthToken()) {
            loadData();
        } else {
            setLoading(false);
        }
    }, []);

    const handleApprove = async (action, id) => {
        try {
            setMessage('');
            setError('');
            const result = await apiRequest(action, { method: 'POST', body: { id } });
            setMessage(result.message || 'Action completed.');
            await loadData(true);
        } catch (err) {
            setError(err.message || 'Action failed.');
        }
    };

    const handleBalanceUpdate = async (userId) => {
        const amount = window.prompt(
            'Enter amount to add or subtract from this user balance (e.g. 200 or -200):'
        );
        if (amount === null || amount === '') return;

        const parsed = Number(amount);
        if (!Number.isFinite(parsed) || parsed === 0) {
            setError('Please enter a valid non-zero number.');
            return;
        }

        const direction = parsed > 0 ? 'credit' : 'debit';

        try {
            setMessage('');
            setError('');
            const result = await apiRequest('admin-update-balance', {
                method: 'POST',
                body: { user_id: userId, amount: Math.abs(parsed), direction },
            });
            setMessage(result.message || 'Balance updated.');
            await loadData(true);
        } catch (err) {
            setError(err.message || 'Balance update failed.');
        }
    };

    const handleLogout = () => {
        clearAuth();
        navigate('/sign-in');
    };

    const filteredRequests = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return requests;

        const match = (item, fields) =>
            fields.some((f) => String(item[f] || '').toLowerCase().includes(q));

        return {
            deposits: requests.deposits.filter((i) =>
                match(i, ['first_name', 'username', 'payment_method', 'status'])
            ),
            cards: requests.cards.filter((i) =>
                match(i, ['first_name', 'username', 'card_type', 'card_level', 'status'])
            ),
            transfers: requests.transfers.filter((i) =>
                match(i, ['first_name', 'username', 'transaction_type', 'status'])
            ),
            users: requests.users.filter((i) =>
                match(i, ['first_name', 'username', 'email', 'account_number'])
            ),
        };
    }, [requests, searchQuery]);

    const pendingKycCount = useMemo(
        () => requests.users.filter((u) => !Number(u.kyc_verified)).length,
        [requests.users]
    );

    const navItems = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard, count: null },
        { id: 'kyc', label: 'KYC Approvals', icon: UserCheck, count: pendingKycCount },
        { id: 'deposits', label: 'Deposits', icon: Wallet, count: dashboard.pending_deposits },
        { id: 'transfers', label: 'Transfers', icon: ArrowUpRight, count: dashboard.pending_transfers },
        { id: 'cards', label: 'Cards', icon: CreditCard, count: dashboard.pending_cards },
        { id: 'users', label: 'Users', icon: Users, count: dashboard.total_users },
    ];

    const renderRows = (items, type, limit = null) => {
        if (!Array.isArray(items) || items.length === 0) {
            return (
                <tr>
                    <td colSpan="6" className="text-center py-4 text-muted">
                        No {type} found
                    </td>
                </tr>
            );
        }

        const list = limit ? items.slice(0, limit) : items;

        return list.map((item) => {
            const displayName = item.first_name || item.username || item.email || 'User';

            if (type === 'deposits') {
                return (
                    <tr key={item.id}>
                        <td>
                            <div className="d-flex align-items-center gap-2">
                                <span className="admin-avatar">{getInitials(displayName)}</span>
                                <span className="fw-semibold text-dark">{displayName}</span>
                            </div>
                        </td>
                        <td className="fw-semibold text-dark">{formatCurrency(item.amount)}</td>
                        <td>{item.payment_method}</td>
                        <td>
                            <StatusPill status={item.status} />
                        </td>
                        <td className="text-muted">{new Date(item.created_at).toLocaleDateString()}</td>
                        <td className="text-end">
                            <button
                                className="admin-btn-approve"
                                onClick={() => handleApprove('admin-approve-deposit', item.id)}
                            >
                                <CheckCircle2 size={14} /> Approve
                            </button>
                        </td>
                    </tr>
                );
            }

            if (type === 'kyc') {
                const isVerified = Boolean(Number(item.kyc_verified));
                return (
                    <tr key={item.id}>
                        <td>
                            <div className="d-flex align-items-center gap-2">
                                <span className="admin-avatar">{getInitials(displayName)}</span>
                                <span className="fw-semibold text-dark">{displayName}</span>
                            </div>
                        </td>
                        <td className="text-muted">{item.email}</td>
                        <td className="text-muted">{item.account_number || 'N/A'}</td>
                        <td>
                            <StatusPill status={isVerified ? 'approved' : 'pending'} />
                        </td>
                        <td className="text-muted">{item.country || 'N/A'}</td>
                        <td className="text-end">
                            {isVerified ? (
                                <span className="text-success fw-semibold" style={{ fontSize: '0.8rem' }}>
                                    Verified
                                </span>
                            ) : (
                                <button
                                    className="admin-btn-approve"
                                    onClick={() => handleApprove('admin-approve-kyc', item.id)}
                                >
                                    <CheckCircle2 size={14} /> Approve KYC
                                </button>
                            )}
                        </td>
                    </tr>
                );
            }

            if (type === 'cards') {
                return (
                    <tr key={item.id}>
                        <td>
                            <div className="d-flex align-items-center gap-2">
                                <span className="admin-avatar">{getInitials(displayName)}</span>
                                <span className="fw-semibold text-dark">{displayName}</span>
                            </div>
                        </td>
                        <td className="fw-medium">{item.card_type}</td>
                        <td>{item.card_level}</td>
                        <td>
                            <StatusPill status={item.status} />
                        </td>
                        <td className="text-muted">{new Date(item.created_at).toLocaleDateString()}</td>
                        <td className="text-end">
                            <button
                                className="admin-btn-approve"
                                onClick={() => handleApprove('admin-approve-card', item.id)}
                            >
                                <CheckCircle2 size={14} /> Approve
                            </button>
                        </td>
                    </tr>
                );
            }

            if (type === 'transfers') {
                return (
                    <tr key={item.id}>
                        <td>
                            <div className="d-flex align-items-center gap-2">
                                <span className="admin-avatar">{getInitials(displayName)}</span>
                                <span className="fw-semibold text-dark">{displayName}</span>
                            </div>
                        </td>
                        <td className="fw-semibold text-dark">{formatCurrency(item.amount)}</td>
                        <td>{item.transaction_type}</td>
                        <td>
                            <StatusPill status={item.status} />
                        </td>
                        <td className="text-muted">{new Date(item.created_at).toLocaleDateString()}</td>
                        <td className="text-end">
                            <button
                                className="admin-btn-approve"
                                onClick={() => handleApprove('admin-approve-transfer', item.id)}
                            >
                                <CheckCircle2 size={14} /> Approve
                            </button>
                        </td>
                    </tr>
                );
            }

            return (
                <tr key={item.id}>
                    <td>
                        <div className="d-flex align-items-center gap-2">
                            <span className="admin-avatar">{getInitials(displayName)}</span>
                            <span className="fw-semibold text-dark">{displayName}</span>
                        </div>
                    </td>
                    <td className="text-muted">{item.email}</td>
                    <td className="fw-semibold text-dark">{formatCurrency(item.balance)}</td>
                    <td>
                        <span
                            className={`admin-status-pill ${
                                item.is_admin ? 'admin-status-approved' : 'admin-status-default'
                            }`}
                        >
                            {item.is_admin ? 'Admin' : 'User'}
                        </span>
                    </td>
                    <td className="text-muted">{item.account_number || 'N/A'}</td>
                    <td className="text-end">
                        <button
                            className="btn btn-sm btn-outline-primary rounded-3 fw-medium"
                            onClick={() => handleBalanceUpdate(item.id)}
                        >
                            Adjust balance
                        </button>
                    </td>
                </tr>
            );
        });
    };

    const renderTableCard = (title, items, type, headers, limit = null) => (
        <div className="admin-card h-100">
            <div className="admin-card-header">
                <div className="d-flex align-items-center gap-2">
                    <h6 className="mb-0 fw-bold text-dark">{title}</h6>
                    <span className="badge rounded-pill bg-light text-secondary border">
                        {items.length}
                    </span>
                </div>
                {limit && items.length > limit && (
                    <button
                        type="button"
                        className="btn btn-link btn-sm text-decoration-none p-0 fw-semibold"
                        onClick={() => setActiveTab(type)}
                    >
                        View all
                    </button>
                )}
            </div>
            <div className="table-responsive">
                <table className="table admin-table align-middle">
                    <thead>
                        <tr>
                            {headers.map((h, idx) => (
                                <th key={h} className={idx === headers.length - 1 ? 'text-end' : ''}>
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>{renderRows(items, type, limit)}</tbody>
                </table>
            </div>
        </div>
    );

    const kpiCards = [
        {
            id: 'deposits',
            label: 'Pending Deposits',
            value: dashboard.pending_deposits,
            icon: Wallet,
            iconBg: '#eff6ff',
            iconColor: '#2563eb',
        },
        {
            id: 'transfers',
            label: 'Pending Transfers',
            value: dashboard.pending_transfers,
            icon: ArrowUpRight,
            iconBg: '#ecfdf5',
            iconColor: '#059669',
        },
        {
            id: 'kyc',
            label: 'Pending KYC',
            value: pendingKycCount,
            icon: UserCheck,
            iconBg: '#fffbeb',
            iconColor: '#d97706',
        },
        {
            id: 'cards',
            label: 'Card Requests',
            value: dashboard.pending_cards,
            icon: CreditCard,
            iconBg: '#f0f9ff',
            iconColor: '#0284c7',
        },
    ];

    return (
        <div className="admin-shell d-flex">
            {/* Mobile Overlay */}
            <div
                className={`admin-sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
                onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar */}
            <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="admin-brand d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2">
                        <div className="admin-brand-icon">
                            <ShieldCheck size={20} />
                        </div>
                        <div>
                            <div className="fw-bold text-white" style={{ fontSize: '0.95rem', lineHeight: 1.2 }}>
                                White Park Capitals
                            </div>
                            <div className="text-secondary" style={{ fontSize: '0.72rem' }}>
                                Admin Console
                            </div>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="btn btn-link text-light d-lg-none p-1"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close sidebar"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="admin-nav-label">Management</div>
                <nav className="flex-grow-1 overflow-auto">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                className={`admin-nav-btn ${activeTab === item.id ? 'active' : ''}`}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    setSidebarOpen(false);
                                }}
                            >
                                <span className="d-flex align-items-center gap-2">
                                    <Icon size={17} />
                                    {item.label}
                                </span>
                                {item.count !== null && (
                                    <span className="admin-nav-badge">{item.count}</span>
                                )}
                            </button>
                        );
                    })}
                </nav>

                <div className="p-3 border-top border-secondary border-opacity-25">
                    <div className="d-flex align-items-center justify-content-between mb-2 px-1">
                        <div className="d-flex align-items-center gap-2">
                            <span className="admin-avatar">{getInitials(dashboard.admin_name)}</span>
                            <div>
                                <div className="text-white fw-semibold" style={{ fontSize: '0.82rem' }}>
                                    {dashboard.admin_name}
                                </div>
                                <div className="text-secondary" style={{ fontSize: '0.7rem' }}>
                                    Administrator
                                </div>
                            </div>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="btn btn-outline-light btn-sm w-100 d-flex align-items-center justify-content-center gap-2 rounded-3 mt-2"
                    >
                        <LogOut size={14} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-grow-1 d-flex flex-column" style={{ minWidth: 0 }}>
                {/* Topbar */}
                <header className="admin-topbar px-3 px-md-4 py-3 d-flex align-items-center justify-content-between gap-3">
                    <div className="d-flex align-items-center gap-3">
                        <button
                            type="button"
                            className="btn btn-light d-lg-none border p-2 rounded-3"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Open sidebar"
                        >
                            <Menu size={18} />
                        </button>
                        <div>
                            <h5 className="mb-0 fw-bold text-dark text-capitalize">
                                {activeTab === 'overview' ? 'Dashboard Overview' : `${activeTab} Management`}
                            </h5>
                            <span className="text-muted d-none d-sm-inline" style={{ fontSize: '0.78rem' }}>
                                {dashboard.total_users} total users · {formatCurrency(dashboard.total_balance)} platform balance
                            </span>
                        </div>
                    </div>

                    <div className="d-flex align-items-center gap-2 flex-grow-1 justify-content-end">
                        <div className="admin-search-box d-none d-md-block">
                            <Search size={15} className="admin-search-icon" />
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search users, requests..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button
                            type="button"
                            className="btn btn-light border rounded-3 d-flex align-items-center gap-2 px-3"
                            style={{ height: '38px', fontSize: '0.82rem' }}
                            onClick={() => loadData(true)}
                            disabled={refreshing}
                        >
                            <RefreshCw size={15} className={refreshing ? 'spin' : ''} />
                            <span className="d-none d-sm-inline">Refresh</span>
                        </button>
                    </div>
                </header>

                {/* Body */}
                <main className="p-3 p-md-4 flex-grow-1">
                    {message && (
                        <div className="alert alert-success border-0 shadow-sm rounded-3 mb-3">
                            {message}
                        </div>
                    )}
                    {error && (
                        <div className="alert alert-danger border-0 shadow-sm rounded-3 mb-3">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div
                            className="d-flex justify-content-center align-items-center py-5"
                            style={{ minHeight: '55vh' }}
                        >
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            {activeTab === 'overview' && (
                                <>
                                    {/* KPI Row */}
                                    <div className="row g-3 mb-4">
                                        {kpiCards.map((card) => {
                                            const Icon = card.icon;
                                            return (
                                                <div key={card.id} className="col-sm-6 col-xl-3">
                                                    <div
                                                        className="admin-kpi-card h-100"
                                                        onClick={() => setActiveTab(card.id)}
                                                    >
                                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                                            <span
                                                                className="text-muted fw-semibold"
                                                                style={{ fontSize: '0.82rem' }}
                                                            >
                                                                {card.label}
                                                            </span>
                                                            <div
                                                                className="admin-kpi-icon"
                                                                style={{
                                                                    backgroundColor: card.iconBg,
                                                                    color: card.iconColor,
                                                                }}
                                                            >
                                                                <Icon size={20} />
                                                            </div>
                                                        </div>
                                                        <div className="admin-kpi-value">{card.value}</div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Overview Tables */}
                                    <div className="row g-4 mb-4">
                                        <div className="col-xl-6">
                                            {renderTableCard(
                                                'Pending Deposits',
                                                filteredRequests.deposits,
                                                'deposits',
                                                ['User', 'Amount', 'Method', 'Status', 'Date', 'Action'],
                                                5
                                            )}
                                        </div>
                                        <div className="col-xl-6">
                                            {renderTableCard(
                                                'Pending Transfers',
                                                filteredRequests.transfers,
                                                'transfers',
                                                ['User', 'Amount', 'Type', 'Status', 'Date', 'Action'],
                                                5
                                            )}
                                        </div>
                                        <div className="col-xl-6">
                                            {renderTableCard(
                                                'KYC Approvals',
                                                filteredRequests.users,
                                                'kyc',
                                                ['User', 'Email', 'Account', 'KYC Status', 'Country', 'Action'],
                                                5
                                            )}
                                        </div>
                                        <div className="col-xl-6">
                                            {renderTableCard(
                                                'Card Requests',
                                                filteredRequests.cards,
                                                'cards',
                                                ['User', 'Type', 'Level', 'Status', 'Date', 'Action'],
                                                5
                                            )}
                                        </div>
                                        <div className="col-12">
                                            {renderTableCard(
                                                'User Management',
                                                filteredRequests.users,
                                                'users',
                                                ['User', 'Email', 'Balance', 'Role', 'Account', 'Action'],
                                                5
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeTab === 'deposits' &&
                                renderTableCard('All Deposit Requests', filteredRequests.deposits, 'deposits', [
                                    'User',
                                    'Amount',
                                    'Method',
                                    'Status',
                                    'Date',
                                    'Action',
                                ])}

                            {activeTab === 'transfers' &&
                                renderTableCard('All Transfer Requests', filteredRequests.transfers, 'transfers', [
                                    'User',
                                    'Amount',
                                    'Type',
                                    'Status',
                                    'Date',
                                    'Action',
                                ])}

                            {activeTab === 'kyc' &&
                                renderTableCard('KYC Verification Requests', filteredRequests.users, 'kyc', [
                                    'User',
                                    'Email',
                                    'Account',
                                    'KYC Status',
                                    'Country',
                                    'Action',
                                ])}

                            {activeTab === 'cards' &&
                                renderTableCard('All Card Requests', filteredRequests.cards, 'cards', [
                                    'User',
                                    'Type',
                                    'Level',
                                    'Status',
                                    'Date',
                                    'Action',
                                ])}

                            {activeTab === 'users' &&
                                renderTableCard('All Users', filteredRequests.users, 'users', [
                                    'User',
                                    'Email',
                                    'Balance',
                                    'Role',
                                    'Account',
                                    'Action',
                                ])}
                        </>
                    )}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboardPage;
