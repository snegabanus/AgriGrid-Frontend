/**
 * AgriGrid Navigation & Routing Component Logic
 */

const AgriGridApp = {
    // 1. Menu Definitions
    menus: {
        user: [
            { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-th-large', link: '#dashboard' },
            { id: 'monitoring', label: 'Energy Monitoring', icon: 'fas fa-solar-panel', link: '#monitoring' },
            { id: 'sharing', label: 'Energy Sharing', icon: 'fas fa-share-alt', link: '#sharing' },
            { id: 'transactions', label: 'Transactions', icon: 'fas fa-exchange-alt', link: '#transactions' },
            { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-line', link: '#analytics' },
            { id: 'profile', label: 'Profile', icon: 'fas fa-user-circle', link: '#profile' },
            { id: 'logout', label: 'Logout', icon: 'fas fa-sign-out-alt', link: '#logout' }
        ],
        admin: [
            { id: 'admin-dashboard', label: 'Admin Dashboard', icon: 'fas fa-shield-alt', link: '#admin-dashboard' },
            { id: 'users', label: 'Users Management', icon: 'fas fa-users', link: '#users' },
            { id: 'energy-monitoring', label: 'Global Monitoring', icon: 'fas fa-solar-panel', link: '#energy-monitoring' },
            { id: 'all-transactions', label: 'Global Transactions', icon: 'fas fa-file-invoice-dollar', link: '#all-transactions' },
            { id: 'reports', label: 'System Reports', icon: 'fas fa-file-alt', link: '#reports' },
            { id: 'settings', label: 'System Settings', icon: 'fas fa-cog', link: '#settings' },
            { id: 'logout', label: 'Logout', icon: 'fas fa-sign-out-alt', link: '#logout' }
        ]
    },

    // 2. Page Templates (Mock Content)
    pages: {
        dashboard: `
            <h2>Farmer Dashboard</h2>
            <div class="row mt-4">
                <div class="col-md-3"><div class="ag-card"><h5>Total Generated</h5><h3>1.2k kWh</h3></div></div>
                <div class="col-md-3"><div class="ag-card"><h5>Savings</h5><h3>$450.00</h3></div></div>
            </div>
            <div class="ag-card mt-4"><h5>Recent Activity</h5><p>No new updates today.</p></div>
        `,
        monitoring: `<h2>Energy Monitoring</h2><div class="ag-card"><p>Live sensor telemetry data will appear here.</p></div>`,
        sharing: `<h2>Energy Sharing</h2><div class="ag-card"><p>Marketplace listings for surplus energy.</p></div>`,
        'admin-dashboard': `<h2>Admin Overview</h2><div class="ag-card"><p>Global system status and health.</p></div>`,
        users: `<h2>User Management</h2><div class="ag-card"><p>Manage all registered farmers here.</p></div>`,
        // ... more page content
    },

    // 3. Component Rendering
    init(mode = 'user') {
        this.renderSidebar(mode);
        this.setupEvents();
        this.handleRouting();
    },

    renderSidebar(mode) {
        const sidebarNav = document.getElementById('sidebar-nav');
        if (!sidebarNav) return;

        const menuItems = this.menus[mode];
        sidebarNav.innerHTML = menuItems.map(item => `
            <div class="nav-item">
                <a href="${item.link}" class="nav-link" id="nav-${item.id}" aria-label="${item.label}">
                    <i class="${item.icon}"></i>
                    <span>${item.label}</span>
                </a>
            </div>
        `).join('');
    },

    setupEvents() {
        // Toggle Sidebar
        const toggle = document.querySelector('.mobile-toggle');
        const sidebar = document.querySelector('.ag-sidebar');
        const overlay = document.querySelector('.sidebar-overlay');

        const toggleHandler = () => {
            sidebar.classList.toggle('show');
            overlay.classList.toggle('show');
        };

        if (toggle) toggle.addEventListener('click', toggleHandler);
        if (overlay) overlay.addEventListener('click', toggleHandler);

        // Routing
        window.addEventListener('hashchange', () => this.handleRouting());
    },

    handleRouting() {
        const hash = window.location.hash.substring(1) || 'dashboard';
        const contentArea = document.getElementById('content-area');
        const pageTitle = document.getElementById('current-page-title');

        // Update Active State
        document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
        const activeLink = document.getElementById(`nav-${hash}`);
        if (activeLink) {
            activeLink.classList.add('active');
            if (pageTitle) pageTitle.innerText = activeLink.querySelector('span').innerText;
        }

        // Render Page Content
        if (contentArea) {
            contentArea.innerHTML = this.pages[hash] || `<h2>404</h2><p>Page not found</p>`;
            this.postRender(hash);
        }

        // Close mobile sidebar on navigation
        document.querySelector('.ag-sidebar').classList.remove('show');
        document.querySelector('.sidebar-overlay').classList.remove('show');
    },

    postRender(hash) {
        if (hash === 'dashboard' || hash === 'analytics') {
            const chartId = hash === 'dashboard' ? 'dashboardChart' : 'analyticsChart';
            const ctx = document.getElementById(chartId);
            if (ctx) {
                new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                        datasets: [{
                            label: 'Energy (kWh)',
                            data: [65, 59, 80, 81, 56, 95],
                            borderColor: '#2e7d32',
                            tension: 0.4,
                            fill: true,
                            backgroundColor: 'rgba(46, 125, 50, 0.1)'
                        }]
                    },
                    options: { responsive: true, plugins: { legend: { display: false } } }
                });
            }
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Detect mode based on body data attribute or URL
    const mode = document.body.getAttribute('data-mode') || 'user';
    AgriGridApp.init(mode);
});
