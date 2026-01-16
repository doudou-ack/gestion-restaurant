// ==================== CONFIGURATION ====================
const CONFIG = {
    API_BASE: 'https://jsonplaceholder.typicode.com',
    ITEMS_PER_PAGE: 10,
    DEFAULT_LANG: 'fr'
};

// ==================== IMAGE LIBRARY ====================
const IMAGES = {
    hero: {
        home: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600',
        login: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600',
        menu: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400',
        orders: 'https://images.unsplash.com/photo-1556742059-5d0e9fdd9a90?w=1400',
        customers: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400',
        staff: 'https://images.unsplash.com/photo-1543007631-283050bb3e8c?w=1400'
    },
    features: {
        menu: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
        orders: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
        customers: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
        staff: 'https://images.unsplash.com/photo-1543007631-283050bb3e8c?w=800'
    },
    stats: {
        orders: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600',
        revenue: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600',
        customers: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600',
        dishes: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600'
    },
    dishes: {
        starters: [
            'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
            'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
            'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400',
            'https://images.unsplash.com/photo-1598511757337-fe2cafc31ba0?w=400',
            'https://images.unsplash.com/photo-1559058789-672da06263d8?w=400'
        ],
        mains: [
            'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
            'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
            'https://images.unsplash.com/photo-1558030006-450675393462?w=400',
            'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
            'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
            'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400',
            'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400'
        ],
        desserts: [
            'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
            'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
            'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
            'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400',
            'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400'
        ],
        drinks: [
            'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400',
            'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
            'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400',
            'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400'
        ]
    }
};

const DISH_NAMES = {
    starters: ['Salade César', 'Soupe à l\'oignon', 'Bruschetta', 'Rouleaux printemps', 'Carpaccio'],
    mains: ['Pizza Margherita', 'Burger Premium', 'Steak grillé', 'Pâtes Carbonara', 'Saumon', 'Poulet rôti', 'Buddha Bowl'],
    desserts: ['Tarte citron', 'Glace artisanale', 'Tiramisu', 'Fondant chocolat', 'Mousse chocolat'],
    drinks: ['Mojito', 'Espresso', 'Jus d\'orange', 'Smoothie tropical']
};

function getDishImage(category, id) {
    const images = IMAGES.dishes[category] || IMAGES.dishes.mains;
    return images[id % images.length];
}

function getDishName(category, id) {
    const names = DISH_NAMES[category] || DISH_NAMES.mains;
    return names[id % names.length];
}

// ==================== AUTH ====================
class Auth {
    constructor() {
        this.user = this.loadUser();
    }

    loadUser() {
        try {
            const stored = sessionStorage.getItem('resto_auth');
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    }

    login(username, password) {
        if (username === 'admin' && password === 'admin') {
            this.user = { 
                username, 
                role: 'Manager', 
                loginTime: new Date().toISOString() 
            };
            sessionStorage.setItem('resto_auth', JSON.stringify(this.user));
            return true;
        }
        return false;
    }

    logout() {
        this.user = null;
        sessionStorage.removeItem('resto_auth');
    }

    isAuthenticated() {
        return this.user !== null;
    }

    getUser() {
        return this.user;
    }
}

// ==================== NOTIFICATIONS MANAGER ====================
class NotificationManager {
    constructor() {
        this.notifications = this.generateMockNotifications();
        this.unreadCount = this.notifications.filter(n => !n.read).length;
    }

    generateMockNotifications() {
        const types = [
            { type: 'order', icon: '📋', text: 'Nouvelle commande #ORD-', status: 'new' },
            { type: 'completed', icon: '✓', text: 'Commande #ORD-', status: 'completed' },
            { type: 'cancelled', icon: '✕', text: 'Commande annulée #ORD-', status: 'cancelled' },
            { type: 'vip', icon: '⭐', text: 'Client VIP a commandé', status: 'vip' },
            { type: 'stock', icon: '📦', text: 'Stock faible: ', status: 'warning' }
        ];

        const dishes = ['Pizza Margherita', 'Burger Premium', 'Steak grillé', 'Saumon'];
        const notifications = [];
        const now = Date.now();

        for (let i = 0; i < 12; i++) {
            const type = types[Math.floor(Math.random() * types.length)];
            let text = type.text;
            
            if (type.type === 'order' || type.type === 'completed' || type.type === 'cancelled') {
                text += String(Math.floor(Math.random() * 100) + 1).padStart(4, '0');
            } else if (type.type === 'stock') {
                text += dishes[Math.floor(Math.random() * dishes.length)];
            }

            notifications.push({
                id: i + 1,
                icon: type.icon,
                text,
                time: new Date(now - Math.random() * 3600000 * 24).toISOString(),
                read: Math.random() > 0.6,
                status: type.status
            });
        }

        return notifications.sort((a, b) => new Date(b.time) - new Date(a.time));
    }

    getTimeAgo(dateString) {
        const now = Date.now();
        const past = new Date(dateString).getTime();
        const diff = Math.floor((now - past) / 1000);

        if (diff < 60) return 'À l\'instant';
        if (diff < 3600) return `Il y a ${Math.floor(diff / 60)} min`;
        if (diff < 86400) return `Il y a ${Math.floor(diff / 3600)} h`;
        return `Il y a ${Math.floor(diff / 86400)} j`;
    }

    markAsRead(id) {
        const notif = this.notifications.find(n => n.id === id);
        if (notif && !notif.read) {
            notif.read = true;
            this.unreadCount--;
            this.updateBadge();
        }
    }

    markAllAsRead() {
        this.notifications.forEach(n => n.read = true);
        this.unreadCount = 0;
        this.updateBadge();
    }

    updateBadge() {
        const badge = document.querySelector('.notification-badge');
        if (badge) {
            badge.textContent = this.unreadCount;
            badge.style.display = this.unreadCount > 0 ? 'flex' : 'none';
        }
    }

    renderPanel() {
        return `
            <div class="notification-panel" id="notificationPanel">
                <div class="notification-panel-header">
                    <h3>Notifications</h3>
                    <button class="btn-text" onclick="app.notificationManager.markAllAsRead(); app.notificationManager.refreshPanel()">
                        Tout marquer comme lu
                    </button>
                </div>
                <div class="notification-list">
                    ${this.notifications.map(notif => `
                        <div class="notification-item ${notif.read ? 'read' : 'unread'} notif-${notif.status}" 
                             onclick="app.notificationManager.markAsRead(${notif.id}); app.notificationManager.refreshPanel()">
                            <div class="notification-icon">${notif.icon}</div>
                            <div class="notification-content">
                                <p class="notification-text">${notif.text}</p>
                                <span class="notification-time">${this.getTimeAgo(notif.time)}</span>
                            </div>
                            ${!notif.read ? '<div class="notification-dot"></div>' : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    refreshPanel() {
        const panel = document.getElementById('notificationPanel');
        if (panel) {
            const container = panel.parentElement;
            container.innerHTML = this.renderPanel();
        }
    }

    togglePanel() {
        const existing = document.getElementById('notificationPanel');
        if (existing) {
            existing.remove();
            return;
        }

        const container = document.createElement('div');
        container.innerHTML = this.renderPanel();
        document.body.appendChild(container.firstElementChild);

        setTimeout(() => {
            document.addEventListener('click', this.handleOutsideClick);
        }, 100);
    }

    handleOutsideClick = (e) => {
        const panel = document.getElementById('notificationPanel');
        const button = document.querySelector('.navbar-notification');
        
        if (panel && !panel.contains(e.target) && !button.contains(e.target)) {
            panel.remove();
            document.removeEventListener('click', this.handleOutsideClick);
        }
    }
}

// ==================== API ====================
class API {
    async request(endpoint) {
        try {
            const response = await fetch(`${CONFIG.API_BASE}${endpoint}`);
            if (!response.ok) throw new Error('Network error');
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return [];
        }
    }

    async getMenuItems() {
        const posts = await this.request('/posts');
        return posts.slice(0, 40).map(post => {
            const category = ['starters', 'mains', 'desserts', 'drinks'][post.id % 4];
            return {
                id: post.id,
                name: getDishName(category, post.id),
                category,
                price: Math.floor(Math.random() * 30) + 5,
                availability: Math.random() > 0.2 ? 'Available' : 'Unavailable',
                image: getDishImage(category, post.id),
                description: post.title.substring(0, 50)
            };
        });
    }

    async getCustomers() {
        const users = await this.request('/users');
        return users.map(user => ({
            ...user,
            customerType: ['Regular', 'VIP', 'New'][user.id % 3],
            totalOrders: Math.floor(Math.random() * 50) + 1
        }));
    }

    async getOrders() {
        const comments = await this.request('/comments');
        return comments.map(comment => ({
            id: comment.id,
            orderNumber: `ORD-${String(comment.id).padStart(4, '0')}`,
            customerName: comment.name,
            amount: Math.floor(Math.random() * 150) + 20,
            status: ['Pending', 'Preparing', 'Completed', 'Cancelled'][comment.id % 4],
            date: this.randomDate()
        }));
    }

    async getStaff() {
        const users = await this.request('/users');
        return users.map(user => ({
            id: user.id,
            name: user.name,
            role: ['Manager', 'Chef', 'Waiter', 'Bartender'][user.id % 4],
            phone: user.phone,
            email: user.email,
            shift: ['Morning', 'Evening', 'Night'][user.id % 3]
        }));
    }

    randomDate() {
        const start = new Date(2024, 0, 1);
        const end = new Date();
        return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
    }
}

// ==================== UTILS ====================
class Utils {
    static formatCurrency(amount) {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'EUR'
        }).format(amount);
    }

    static formatDate(date) {
        return new Date(date).toLocaleDateString('fr-FR');
    }

    static showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `alert alert-${type} position-fixed top-0 end-0 m-3 fade-in`;
        toast.style.zIndex = '9999';
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    static paginate(items, page = 1, perPage = CONFIG.ITEMS_PER_PAGE) {
        const start = (page - 1) * perPage;
        const end = start + perPage;
        return {
            items: items.slice(start, end),
            totalPages: Math.ceil(items.length / perPage),
            currentPage: page,
            total: items.length
        };
    }

    static filterItems(items, searchTerm, fields) {
        if (!searchTerm) return items;
        const term = searchTerm.toLowerCase();
        return items.filter(item => 
            fields.some(field => 
                String(item[field]).toLowerCase().includes(term)
            )
        );
    }

    static sortItems(items, field, order = 'asc') {
        return [...items].sort((a, b) => {
            const aVal = a[field];
            const bVal = b[field];
            if (typeof aVal === 'string') {
                return order === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
            }
            return order === 'asc' ? aVal - bVal : bVal - aVal;
        });
    }

    static exportCSV(data, filename) {
        const headers = Object.keys(data[0]);
        const csvRows = [headers.join(',')];
        data.forEach(row => {
            const values = headers.map(h => `"${String(row[h]).replace(/"/g, '""')}"`);
            csvRows.push(values.join(','));
        });
        const csvContent = csvRows.join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
    }
}

// ==================== ROUTER ====================
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = 'home';
    }

    register(path, handler) {
        this.routes[path] = handler;
    }

    navigateTo(path) {
        this.currentRoute = path;
        if (this.routes[path]) {
            this.routes[path]();
            this.updateActiveMenu(path);
        }
    }

    updateActiveMenu(path) {
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.route === path) {
                item.classList.add('active');
            }
        });
    }
}

// ==================== HOME PAGE ====================
class HomePage {
    async render() {
        const stats = await this.getStats();
        
        const content = `
            <div class="home-container">
                <div class="home-hero">
                    <div class="home-hero-content">
                        <h1 class="slide-up">La Brasserie</h1>
                        <p class="fade-in" style="animation-delay: 0.2s;">Excellence culinaire et gestion moderne</p>
                        <div class="home-quick-stats">
                            <div class="home-quick-stat fade-in" style="animation-delay: 0.3s;">
                                <span class="home-quick-stat-number">${stats.orders}</span>
                                <span class="home-quick-stat-label">Commandes aujourd'hui</span>
                            </div>
                            <div class="home-quick-stat fade-in" style="animation-delay: 0.4s;">
                                <span class="home-quick-stat-number">${stats.revenue}€</span>
                                <span class="home-quick-stat-label">Chiffre d'affaires</span>
                            </div>
                            <div class="home-quick-stat fade-in" style="animation-delay: 0.5s;">
                                <span class="home-quick-stat-number">${stats.customers}</span>
                                <span class="home-quick-stat-label">Clients actifs</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="home-sections">
                    <div class="section-title">
                        <h2>Gérez votre restaurant</h2>
                        <p>Accédez rapidement à toutes les fonctionnalités</p>
                    </div>

                    <div class="feature-grid">
                        ${this.renderFeatureCard({
                            title: 'Menu & Plats',
                            description: 'Gérez votre carte, ajoutez des plats, modifiez les prix et suivez les disponibilités en temps réel',
                            icon: '🍽️',
                            image: IMAGES.features.menu,
                            route: 'menu',
                            stats: [
                                { number: stats.dishes, label: 'Plats' },
                                { number: '4', label: 'Catégories' }
                            ]
                        })}

                        ${this.renderFeatureCard({
                            title: 'Commandes',
                            description: 'Suivez toutes les commandes en cours, gérez les statuts et optimisez le service',
                            icon: '📋',
                            image: IMAGES.features.orders,
                            route: 'orders',
                            stats: [
                                { number: stats.ordersToday, label: 'Aujourd\'hui' },
                                { number: stats.pending, label: 'En attente' }
                            ]
                        })}

                        ${this.renderFeatureCard({
                            title: 'Clients',
                            description: 'Base de données clients, historique des commandes et programmes de fidélité',
                            icon: '👥',
                            image: IMAGES.features.customers,
                            route: 'customers',
                            stats: [
                                { number: stats.customers, label: 'Clients' },
                                { number: stats.vip, label: 'VIP' }
                            ]
                        })}

                        ${this.renderFeatureCard({
                            title: 'Personnel',
                            description: 'Gestion d\'équipe, plannings, rôles et performances du personnel',
                            icon: '👨‍🍳',
                            image: IMAGES.features.staff,
                            route: 'staff',
                            stats: [
                                { number: stats.staff, label: 'Employés' },
                                { number: '3', label: 'Services' }
                            ]
                        })}
                    </div>
                </div>
            </div>
        `;

        app.renderContent(content);

        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', () => {
                const route = card.dataset.route;
                app.router.navigateTo(route);
            });
        });
    }

    renderFeatureCard(data) {
        return `
            <div class="feature-card slide-up" data-route="${data.route}">
                <img src="${data.image}" alt="${data.title}" class="feature-card-image">
                <div class="feature-card-overlay">
                    <div class="feature-card-icon">${data.icon}</div>
                    <h3>${data.title}</h3>
                    <p>${data.description}</p>
                    <div class="feature-card-stats">
                        ${data.stats.map(stat => `
                            <div class="feature-stat">
                                <span class="feature-stat-number">${stat.number}</span>
                                <span class="feature-stat-label">${stat.label}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    async getStats() {
        const [menuItems, orders, customers, staff] = await Promise.all([
            app.api.getMenuItems(),
            app.api.getOrders(),
            app.api.getCustomers(),
            app.api.getStaff()
        ]);

        return {
            orders: orders.length,
            revenue: orders.reduce((sum, o) => sum + o.amount, 0),
            customers: customers.length,
            dishes: menuItems.length,
            ordersToday: orders.filter(o => new Date(o.date).toDateString() === new Date().toDateString()).length,
            pending: orders.filter(o => o.status === 'Pending').length,
            vip: customers.filter(c => c.customerType === 'VIP').length,
            staff: staff.length
        };
    }
}

// ==================== CRUD MODULE ====================
class CRUDModule {
    constructor(name, entityName, fields, heroImage) {
        this.name = name;
        this.entityName = entityName;
        this.fields = fields;
        this.heroImage = heroImage;
        this.items = [];
        this.currentPage = 1;
        this.searchTerm = '';
        this.sortField = 'id';
        this.sortOrder = 'asc';
    }

    async render() {
        await this.loadData();
        
        const content = `
            <div class="page-header" style="background-image: linear-gradient(135deg, rgba(28, 28, 30, 0.8), rgba(44, 62, 80, 0.7)), url('${this.heroImage}')">
                <div class="page-header-content">
                    <h1>${this.getIcon()} ${this.entityName}</h1>
                    <p>Gestion complète de ${this.entityName.toLowerCase()}</p>
                </div>
            </div>

            ${this.renderStats()}

            <div class="data-section slide-up">
                <div class="data-header">
                    <h2>${this.entityName}</h2>
                    <div class="data-actions">
                        <input type="text" class="form-control" placeholder="Rechercher..." 
                               id="search-input" style="width: 300px; border-radius: 10px;">
                        <button class="btn-add" onclick="app.modules.${this.name}.showAddModal()">
                            <i class="fas fa-plus me-2"></i>Ajouter
                        </button>
                        <button class="btn btn-success" onclick="app.modules.${this.name}.exportData()">
                            <i class="fas fa-download me-2"></i>Exporter
                        </button>
                    </div>
                </div>

                <div id="table-container"></div>
                <div id="pagination-container"></div>
            </div>
        `;

        app.renderContent(content);

        setTimeout(() => {
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    this.searchTerm = e.target.value;
                    this.currentPage = 1;
                    this.renderTable();
                });
            }
        }, 100);

        this.renderTable();
    }

    getIcon() {
        const icons = {
            menu: '🍽️',
            orders: '📋',
            customers: '👥',
            staff: '👨‍🍳'
        };
        return icons[this.name] || '📊';
    }

    renderStats() {
        const statsCards = this.getStatsCards();
        return `
            <div class="stats-grid slide-up">
                ${statsCards.map(stat => `
                    <div class="stat-card-visual">
                        <img src="${stat.image}" class="stat-card-bg" alt="">
                        <div class="stat-card-content">
                            <div class="stat-card-header">
                                <div>
                                    <div class="stat-card-label">${stat.label}</div>
                                    <div class="stat-card-value">${stat.value}</div>
                                    <div class="stat-card-trend ${stat.trend}">${stat.trendText}</div>
                                </div>
                                <div class="stat-card-icon">${stat.icon}</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    getStatsCards() {
        return [];
    }

    async loadData() {}

    renderTable() {
        let filtered = Utils.filterItems(this.items, this.searchTerm, ['name', 'email', 'orderNumber', 'customerName']);
        filtered = Utils.sortItems(filtered, this.sortField, this.sortOrder);
        const paginated = Utils.paginate(filtered, this.currentPage);

        const html = `
            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            ${this.fields.map(f => `
                                <th style="cursor: pointer;" onclick="app.modules.${this.name}.sort('${f.key}')">
                                    ${f.label} ${this.sortField === f.key ? (this.sortOrder === 'asc' ? '↑' : '↓') : ''}
                                </th>
                            `).join('')}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${paginated.items.map(item => `
                            <tr>
                                ${this.fields.map(f => `<td>${this.formatField(item, f)}</td>`).join('')}
                                <td>
                                    <button class="btn btn-info btn-sm me-1" onclick="app.modules.${this.name}.view(${item.id})">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                    <button class="btn btn-warning btn-sm me-1" onclick="app.modules.${this.name}.edit(${item.id})">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button class="btn btn-danger btn-sm" onclick="app.modules.${this.name}.delete(${item.id})">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            ${this.renderPagination(paginated)}
        `;

        const tableContainer = document.getElementById('table-container');
        if (tableContainer) {
            tableContainer.innerHTML = html;
        }
    }

    formatField(item, field) {
        const value = item[field.key];
        
        if (field.type === 'image') {
            return `<img src="${value}" class="dish-image" alt="${item.name}">`;
        }
        if (field.type === 'currency') {
            return Utils.formatCurrency(value);
        }
        if (field.type === 'date') {
            return Utils.formatDate(value);
        }
        if (field.type === 'badge') {
            const badges = {
                'Available': 'badge-available',
                'Unavailable': 'badge-unavailable',
                'VIP': 'badge-vip',
                'Pending': 'badge-pending',
                'Preparing': 'badge-pending',
                'Completed': 'badge-available',
                'Cancelled': 'badge-unavailable'
            };
            const badgeClass = badges[value] || 'badge-custom';
            return `<span class="badge-custom ${badgeClass}">${value}</span>`;
        }
        
        return value;
    }

    renderPagination(paginated) {
        if (paginated.totalPages <= 1) return '';
        
        const pages = [];
        for (let i = 1; i <= Math.min(paginated.totalPages, 5); i++) {
            pages.push(i);
        }
        
        return `
            <nav class="mt-4">
                <ul class="pagination justify-content-center">
                    <li class="page-item ${paginated.currentPage === 1 ? 'disabled' : ''}">
                        <a class="page-link" href="#" onclick="app.modules.${this.name}.goToPage(${paginated.currentPage - 1}); return false;">Précédent</a>
                    </li>
                    ${pages.map(page => `
                        <li class="page-item ${page === paginated.currentPage ? 'active' : ''}">
                            <a class="page-link" href="#" onclick="app.modules.${this.name}.goToPage(${page}); return false;">${page}</a>
                        </li>
                    `).join('')}
                    <li class="page-item ${paginated.currentPage === paginated.totalPages ? 'disabled' : ''}">
                        <a class="page-link" href="#" onclick="app.modules.${this.name}.goToPage(${paginated.currentPage + 1}); return false;">Suivant</a>
                    </li>
                </ul>
            </nav>
        `;
    }

    goToPage(page) {
        this.currentPage = page;
        this.renderTable();
    }

    sort(field) {
        if (this.sortField === field) {
            this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
        } else {
            this.sortField = field;
            this.sortOrder = 'asc';
        }
        this.renderTable();
    }

    exportData() {
        Utils.exportCSV(this.items, `${this.name}_${Date.now()}.csv`);
        Utils.showToast('Données exportées avec succès');
    }

    view(id) {
        const item = this.items.find(i => i.id === id);
        if (!item) return;

        const modal = new bootstrap.Modal(document.getElementById('globalModal'));
        document.getElementById('globalModalLabel').textContent = `Détails - ${item.name || item.orderNumber || 'Item'}`;
        
        let content = '';
        if (item.image) {
            content += `<img src="${item.image}" class="modal-image-preview" alt="">`;
        }
        
        content += '<div class="row">';
        this.fields.forEach(field => {
            if (field.type !== 'image') {
                content += `
                    <div class="col-md-6 mb-3">
                        <strong>${field.label}:</strong>
                        <p class="text-muted">${item[field.key]}</p>
                    </div>
                `;
            }
        });
        content += '</div>';

        document.getElementById('globalModalBody').innerHTML = content;
        modal.show();
    }

    edit(id) {
        const item = this.items.find(i => i.id === id);
        if (!item) return;

        const modal = new bootstrap.Modal(document.getElementById('globalModal'));
        document.getElementById('globalModalLabel').textContent = `Modifier`;
        
        let formHTML = '<form id="edit-form">';
        this.fields.forEach(field => {
            if (field.key !== 'id' && field.type !== 'image') {
                formHTML += `
                    <div class="mb-3">
                        <label class="form-label">${field.label}</label>
                        <input type="text" class="form-control" name="${field.key}" value="${item[field.key]}" required>
                    </div>
                `;
            }
        });
        formHTML += '</form>';

        document.getElementById('globalModalBody').innerHTML = formHTML;
        document.getElementById('globalModalConfirm').onclick = () => {
            const form = document.getElementById('edit-form');
            const formData = new FormData(form);
            formData.forEach((value, key) => item[key] = value);
            this.renderTable();
            modal.hide();
            Utils.showToast('Modification enregistrée');
        };
        modal.show();
    }

    delete(id) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
            this.items = this.items.filter(i => i.id !== id);
            this.renderTable();
            Utils.showToast('Élément supprimé', 'danger');
        }
    }

   showAddModal() {
    const modalEl = document.getElementById('globalModal');
    const modal = new bootstrap.Modal(modalEl);

    document.getElementById('globalModalLabel').textContent = `Ajouter `;

    let formHTML = '<form id="add-form">';
    this.fields.forEach(field => {
        if (!['id','orderNumber','status','date'].includes(field.key)) {
            formHTML += `
                <div class="mb-3">
                    <label class="form-label">${field.label}</label>
                    <input type="text" class="form-control" name="${field.key}" required>
                </div>
            `;
        }
    });
    formHTML += '</form>';

    document.getElementById('globalModalBody').innerHTML = formHTML;

    const confirmBtn = document.getElementById('globalModalConfirm');
    
    // Supprimer tout ancien event listener pour éviter les conflits
    confirmBtn.replaceWith(confirmBtn.cloneNode(true));
    const newConfirmBtn = document.getElementById('globalModalConfirm');

    newConfirmBtn.addEventListener('click', () => {
        const form = document.getElementById('add-form');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);
        const newItem = { 
            id: Date.now(),
            orderNumber: `ORD-${Date.now() % 10000}`,
            status: 'Pending',
            date: new Date().toISOString()
        };

        formData.forEach((value, key) => {
            if (key === 'amount') value = parseFloat(value);
            newItem[key] = value;
        });

        this.items.push(newItem);
        this.renderTable();
        modal.hide();
        Utils.showToast('ajoutée avec succès');
    });

    modal.show();
}

}

// ==================== MENU MODULE ====================
class MenuModule extends CRUDModule {
    constructor() {
        super('menu', 'Menu', [
            { key: 'image', label: 'Image', type: 'image' },
            { key: 'name', label: 'Nom' },
            { key: 'category', label: 'Catégorie' },
            { key: 'price', label: 'Prix', type: 'currency' },
            { key: 'availability', label: 'Disponibilité', type: 'badge' }
        ], IMAGES.hero.menu);
    }

    async loadData() {
        this.items = await app.api.getMenuItems();
    }

    getStatsCards() {
        const available = this.items.filter(i => i.availability === 'Available').length;
        const totalValue = this.items.reduce((sum, i) => sum + i.price, 0);
        
        return [


            
            {

                label: 'Total Plats',
                value: this.items.length,
                icon: '🍽️',
                trend: 'up',
                trendText: '+12% ce mois',
                image: IMAGES.stats.dishes
            },
            {
                label: 'Disponibles',
                value: available,
                icon: '✓',
                trend: 'up',
                trendText: `${Math.round(available / this.items.length * 100)}%`,
                image: IMAGES.stats.orders
            },
            {
                label: 'Prix Moyen',
                value: Utils.formatCurrency(totalValue / this.items.length),
                icon: '💰',
                trend: 'up',
                trendText: '+5%',
                image: IMAGES.stats.revenue
            },
            {
                label: 'Catégories',
                value: '4',
                icon: '📂',
                trend: 'up',
                trendText: 'Actives',
                image: IMAGES.stats.customers
            }
        ];
    }
}

// ==================== ORDERS MODULE ====================
class OrdersModule extends CRUDModule {
    constructor() {
        super('orders', 'Commandes', [
            { key: 'orderNumber', label: 'N° Commande' },
            { key: 'customerName', label: 'Client' },
            { key: 'amount', label: 'Montant', type: 'currency' },
            { key: 'status', label: 'Statut', type: 'badge' },
            { key: 'date', label: 'Date', type: 'date' }
        ], IMAGES.hero.orders);
    }

    async loadData() {
        this.items = await app.api.getOrders();
    }

    getStatsCards() {
        const pending = this.items.filter(i => i.status === 'Pending').length;
        const completed = this.items.filter(i => i.status === 'Completed').length;
        const totalRevenue = this.items.reduce((sum, i) => sum + i.amount, 0);
        
        return [
            {
                label: 'Total Commandes',
                value: this.items.length,
                icon: '📋',
                trend: 'up',
                trendText: '+18% cette semaine',
                image: IMAGES.stats.orders
            },
            {
                label: 'En Attente',
                value: pending,
                icon: '⏱️',
                trend: 'up',
                trendText: 'À traiter',
                image: IMAGES.stats.dishes
            },
            {
                label: 'Complétées',
                value: completed,
                icon: '✓',
                trend: 'up',
                trendText: `${Math.round(completed / this.items.length * 100)}%`,
                image: IMAGES.stats.customers
            },
            {
                label: 'Revenu Total',
                value: Utils.formatCurrency(totalRevenue),
                icon: '💰',
                trend: 'up',
                trendText: '+25%',
                image: IMAGES.stats.revenue
            }
        ];
    }
}

// ==================== CUSTOMERS MODULE ====================
class CustomersModule extends CRUDModule {
    constructor() {
        super('customers', 'Clients', [
            { key: 'name', label: 'Nom' },
            { key: 'email', label: 'Email' },
            { key: 'phone', label: 'Téléphone' },
            { key: 'customerType', label: 'Type', type: 'badge' },
            { key: 'totalOrders', label: 'Commandes' }
        ], IMAGES.hero.customers);
    }

    async loadData() {
        this.items = await app.api.getCustomers();
    }

    getStatsCards() {
        const vip = this.items.filter(i => i.customerType === 'VIP').length;
        const newCustomers = this.items.filter(i => i.customerType === 'New').length;
        const avgOrders = this.items.reduce((sum, i) => sum + i.totalOrders, 0) / this.items.length;
        
        return [
            {
                label: 'Total Clients',
                value: this.items.length,
                icon: '👥',
                trend: 'up',
                trendText: '+32 ce mois',
                image: IMAGES.stats.customers
            },
            {
                label: 'Clients VIP',
                value: vip,
                icon: '⭐',
                trend: 'up',
                trendText: `${Math.round(vip / this.items.length * 100)}%`,
                image: IMAGES.stats.revenue
            },
            {
                label: 'Nouveaux',
                value: newCustomers,
                icon: '🆕',
                trend: 'up',
                trendText: 'Ce mois',
                image: IMAGES.stats.dishes
            },
            {
                label: 'Commandes Moy.',
                value: Math.round(avgOrders),
                icon: '📊',
                trend: 'up',
                trendText: 'Par client',
                image: IMAGES.stats.orders
            }
        ];
    }
}

// ==================== STAFF MODULE ====================
class StaffModule extends CRUDModule {
    constructor() {
        super('staff', 'Personnel', [
            { key: 'name', label: 'Nom' },
            { key: 'role', label: 'Rôle' },
            { key: 'shift', label: 'Service' },
            { key: 'phone', label: 'Téléphone' },
            { key: 'email', label: 'Email' }
        ], IMAGES.hero.staff);
    }

    async loadData() {
        this.items = await app.api.getStaff();
    }

    getStatsCards() {
        const chefs = this.items.filter(i => i.role === 'Chef').length;
        const waiters = this.items.filter(i => i.role === 'Waiter').length;
        
        return [
            {
                label: 'Total Employés',
                value: this.items.length,
                icon: '👨‍🍳',
                trend: 'up',
                trendText: 'Équipe complète',
                image: IMAGES.stats.customers
            },
            {
                label: 'Chefs',
                value: chefs,
                icon: '👨‍🍳',
                trend: 'up',
                trendText: 'En cuisine',
                image: IMAGES.stats.dishes
            },
            {
                label: 'Serveurs',
                value: waiters,
                icon: '🧑‍💼',
                trend: 'up',
                trendText: 'En salle',
                image: IMAGES.stats.orders
            },
            {
                label: 'Services',
                value: '3',
                icon: '⏰',
                trend: 'up',
                trendText: 'Matin, Soir, Nuit',
                image: IMAGES.stats.revenue
            }
        ];
    }
}

// ==================== MAIN APP ====================
class App {
    constructor() {
        this.auth = new Auth();
        this.api = new API();
        this.router = new Router();
        this.notificationManager = new NotificationManager();
        this.modules = {};
    }

    init() {
        if (!this.auth.isAuthenticated()) {
            this.renderLogin();
            return;
        }

        this.modules.home = new HomePage();
        this.modules.menu = new MenuModule();
        this.modules.orders = new OrdersModule();
        this.modules.customers = new CustomersModule();
        this.modules.staff = new StaffModule();

        this.router.register('home', () => this.modules.home.render());
        this.router.register('menu', () => this.modules.menu.render());
        this.router.register('orders', () => this.modules.orders.render());
        this.router.register('customers', () => this.modules.customers.render());
        this.router.register('staff', () => this.modules.staff.render());

        this.renderMainLayout();
        this.router.navigateTo('home');
    }

    renderMainLayout() {
        const appEl = document.getElementById('app');
        appEl.innerHTML = `
            <div class="sidebar" id="sidebar">
                <div class="sidebar-brand">
                    <div class="sidebar-brand-logo">🍽️</div>
                    <h2>La Brasserie</h2>
                </div>
                <div class="sidebar-menu">
                    <div class="menu-item active" data-route="home" onclick="app.router.navigateTo('home')">
                        <i class="fas fa-home"></i>
                        <span>Accueil</span>
                    </div>
                    <div class="menu-item" data-route="menu" onclick="app.router.navigateTo('menu')">
                        <i class="fas fa-utensils"></i>
                        <span>Menu</span>
                    </div>
                    <div class="menu-item" data-route="orders" onclick="app.router.navigateTo('orders')">
                        <i class="fas fa-clipboard-list"></i>
                        <span>Commandes</span>
                    </div>
                    <div class="menu-item" data-route="customers" onclick="app.router.navigateTo('customers')">
                        <i class="fas fa-users"></i>
                        <span>Clients</span>
                    </div>
                    <div class="menu-item" data-route="staff" onclick="app.router.navigateTo('staff')">
                        <i class="fas fa-user-tie"></i>
                        <span>Personnel</span>
                    </div>
                    <div class="menu-item" onclick="app.logout()">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Déconnexion</span>
                    </div>
                </div>
            </div>

            <div class="navbar-custom" id="navbar">
                <button class="btn btn-link" onclick="app.toggleSidebar()">
                    <i class="fas fa-bars"></i>
                </button>

                <div class="navbar-search">
                    <input type="text" placeholder="Rechercher...">
                </div>

                <div class="navbar-actions">
                    <div class="navbar-notification" onclick="app.notificationManager.togglePanel()">
                        <i class="fas fa-bell"></i>
                        <span class="notification-badge">${this.notificationManager.unreadCount}</span>
                    </div>

                    <div class="user-profile">
                        <div class="user-info">
                            <strong>${this.auth.getUser().username}</strong>
                            <small>${this.auth.getUser().role}</small>
                        </div>
                        <div class="user-avatar">${this.auth.getUser().username.charAt(0).toUpperCase()}</div>
                    </div>
                </div>
            </div>

            <div class="main-content" id="main-content"></div>

            <div class="modal fade" id="globalModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="globalModalLabel">Modal</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body" id="globalModalBody"></div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                            <button type="button" class="btn btn-primary" id="globalModalConfirm">Confirmer</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderContent(html) {
        const contentArea = document.getElementById('main-content');
        if (contentArea) {
            contentArea.innerHTML = html;
        }
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const navbar = document.getElementById('navbar');
        const content = document.getElementById('main-content');
        
        sidebar.classList.toggle('hidden');
        navbar.classList.toggle('full-width');
        if (content) content.classList.toggle('full-width');
    }

    logout() {
        this.auth.logout();
        this.renderLogin();
    }

    renderLogin() {
        document.getElementById('app').innerHTML = `
            <div class="login-wrapper">
                <div class="login-visual">
                    <div class="login-brand">
                        <div class="login-logo">🍽️</div>
                        <h1>La Brasserie</h1>
                        <p>Excellence & Tradition depuis 1985</p>
                    </div>
                    <div class="login-stats">
                        <div class="login-stat">
                            <span class="login-stat-number">450+</span>
                            <span class="login-stat-label">Plats servis/jour</span>
                        </div>
                        <div class="login-stat">
                            <span class="login-stat-number">4.9</span>
                            <span class="login-stat-label">Note moyenne</span>
                        </div>
                        <div class="login-stat">
                            <span class="login-stat-number">15</span>
                            <span class="login-stat-label">Ans d'expérience</span>
                        </div>
                    </div>
                </div>

                <div class="login-form-section">
                    <div class="login-form-container">
                        <div class="login-form-header">
                            <h2>Bienvenue</h2>
                            <p>Connectez-vous à votre espace de gestion</p>
                        </div>

                        <form id="login-form">
                            <div class="form-floating">
                                <input type="text" class="form-control" id="username" placeholder="Nom d'utilisateur" required>
                                <label for="username">Nom d'utilisateur</label>
                            </div>

                            <div class="form-floating">
                                <input type="password" class="form-control" id="password" placeholder="Mot de passe" required>
                                <label for="password">Mot de passe</label>
                            </div>

                            <div id="login-error" class="text-danger mb-3 hidden"></div>

                            <button type="submit" class="btn-login">
                                <i class="fas fa-sign-in-alt me-2"></i>Se connecter
                            </button>
                        </form>

                        <div class="login-footer">
                            <small>Identifiants de test: <strong>admin</strong> / <strong>admin</strong></small>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            if (this.auth.login(username, password)) {
                this.init();
            } else {
                const errorEl = document.getElementById('login-error');
                errorEl.textContent = 'Identifiants incorrects';
                errorEl.classList.remove('hidden');
            }
        });
    }
}

// ==================== INIT ====================
const app = new App();
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});