// DOM Elements
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkPage = link.getAttribute('href').split('/').pop();
        
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Initialize active link
setActiveNavLink();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Modal functionality
const modalTriggers = document.querySelectorAll('[data-modal-trigger]');
const modalCloseTriggers = document.querySelectorAll('[data-modal-close]');
const modals = document.querySelectorAll('.modal');

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal when clicking outside
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal.id);
        }
    });
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        modals.forEach(modal => {
            if (modal.classList.contains('active')) {
                closeModal(modal.id);
            }
        });
    }
});

// Posts Page Functionality
if (document.getElementById('createPostBtn')) {
    const createPostBtn = document.getElementById('createPostBtn');
    const createPostModal = document.getElementById('createPostModal');
    const closeModalBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const postForm = document.getElementById('postForm');

    createPostBtn.addEventListener('click', () => {
        openModal('createPostModal');
    });

    closeModalBtn.addEventListener('click', () => {
        closeModal('createPostModal');
    });

    cancelBtn.addEventListener('click', () => {
        closeModal('createPostModal');
    });

    postForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(postForm);
        const postData = {
            title: formData.get('title'),
            category: formData.get('category'),
            excerpt: formData.get('excerpt'),
            content: document.getElementById('postContent').innerHTML,
            tags: formData.get('tags'),
            status: formData.get('status')
        };

        // Here you would normally send the data to a server
        console.log('New post created:', postData);
        
        // Show success message
        showNotification('Post created successfully!', 'success');
        
        // Close modal and reset form
        closeModal('createPostModal');
        postForm.reset();
        document.getElementById('postContent').innerHTML = '';
    });
}

// Rich Text Editor
const editorButtons = document.querySelectorAll('.editor-btn');
const editorContent = document.querySelectorAll('.editor-content');

editorButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const command = button.getAttribute('data-command');
        const editor = button.closest('.modal-body').querySelector('.editor-content');
        
        if (command === 'createLink') {
            const url = prompt('Enter URL:');
            if (url) {
                document.execCommand(command, false, url);
            }
        } else if (command === 'insertImage') {
            const url = prompt('Enter image URL:');
            if (url) {
                document.execCommand(command, false, url);
            }
        } else {
            document.execCommand(command, false, null);
        }
        
        editor.focus();
    });
});

// Categories Page Functionality
if (document.getElementById('createCategoryBtn')) {
    const createCategoryBtn = document.getElementById('createCategoryBtn');
    const createCategoryModal = document.getElementById('createCategoryModal');
    const categoryForm = document.getElementById('categoryForm');
    const categoryColor = document.getElementById('categoryColor');
    const colorPresets = document.querySelectorAll('.color-preset');

    createCategoryBtn.addEventListener('click', () => {
        openModal('createCategoryModal');
    });

    // Color preset selection
    colorPresets.forEach(preset => {
        preset.addEventListener('click', () => {
            const color = preset.getAttribute('data-color');
            categoryColor.value = color;
        });
    });

    // Auto-generate slug from name
    const categoryName = document.getElementById('categoryName');
    const categorySlug = document.getElementById('categorySlug');

    categoryName.addEventListener('input', () => {
        const slug = categoryName.value
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
        categorySlug.value = slug;
    });

    categoryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(categoryForm);
        const categoryData = {
            name: formData.get('name'),
            slug: formData.get('slug'),
            description: formData.get('description'),
            icon: formData.get('icon'),
            color: formData.get('color'),
            parent: formData.get('parent')
        };

        console.log('New category created:', categoryData);
        showNotification('Category created successfully!', 'success');
        closeModal('createCategoryModal');
        categoryForm.reset();
    });
}

// Newsletter Page Functionality
if (document.getElementById('createCampaignBtn')) {
    const createCampaignBtn = document.getElementById('createCampaignBtn');
    const createCampaignModal = document.getElementById('createCampaignModal');
    const campaignForm = document.getElementById('campaignForm');
    const saveDraftBtn = document.getElementById('saveDraftBtn');

    createCampaignBtn.addEventListener('click', () => {
        openModal('createCampaignModal');
    });

    // Schedule options
    const scheduleOptions = document.querySelectorAll('input[name="schedule"]');
    const campaignDateTime = document.getElementById('campaignDateTime');

    scheduleOptions.forEach(option => {
        option.addEventListener('change', () => {
            if (option.value === 'scheduled') {
                campaignDateTime.style.display = 'block';
                campaignDateTime.required = true;
            } else {
                campaignDateTime.style.display = 'none';
                campaignDateTime.required = false;
            }
        });
    });

    campaignForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(campaignForm);
        const campaignData = {
            name: formData.get('name'),
            subject: formData.get('subject'),
            template: formData.get('template'),
            content: document.getElementById('campaignContent').innerHTML,
            list: formData.get('list'),
            schedule: formData.get('schedule'),
            datetime: formData.get('datetime')
        };

        console.log('New campaign created:', campaignData);
        showNotification('Campaign created successfully!', 'success');
        closeModal('createCampaignModal');
        campaignForm.reset();
    });

    saveDraftBtn.addEventListener('click', () => {
        const campaignData = {
            name: document.getElementById('campaignName').value,
            subject: document.getElementById('campaignSubject').value,
            content: document.getElementById('campaignContent').innerHTML,
            status: 'draft'
        };

        console.log('Campaign saved as draft:', campaignData);
        showNotification('Campaign saved as draft!', 'info');
    });
}

// Tab functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Add active class to clicked button and corresponding pane
        button.classList.add('active');
        const targetPane = document.getElementById(targetTab);
        if (targetPane) {
            targetPane.classList.add('active');
        }
    });
});

// Search functionality
const searchInputs = document.querySelectorAll('.search-box input');

searchInputs.forEach(input => {
    input.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const searchTarget = input.getAttribute('data-search-target');
        
        if (searchTarget === 'posts') {
            filterPosts(searchTerm);
        } else if (searchTarget === 'categories') {
            filterCategories(searchTerm);
        } else if (searchTarget === 'subscribers') {
            filterSubscribers(searchTerm);
        }
    });
});

function filterPosts(searchTerm) {
    const postItems = document.querySelectorAll('.post-item');
    
    postItems.forEach(item => {
        const title = item.querySelector('.post-title').textContent.toLowerCase();
        const excerpt = item.querySelector('.post-excerpt').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

function filterCategories(searchTerm) {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        const name = card.querySelector('.category-name').textContent.toLowerCase();
        const description = card.querySelector('.category-description').textContent.toLowerCase();
        
        if (name.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterSubscribers(searchTerm) {
    const tableRows = document.querySelectorAll('.table-row');
    
    tableRows.forEach(row => {
        const email = row.querySelector('.subscriber-info').textContent.toLowerCase();
        const name = row.querySelector('.table-cell:nth-child(3)').textContent.toLowerCase();
        
        if (email.includes(searchTerm) || name.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Filter functionality
const filterSelects = document.querySelectorAll('.filter-select, .sort-select');

filterSelects.forEach(select => {
    select.addEventListener('change', (e) => {
        const filterType = e.target.getAttribute('data-filter');
        const filterValue = e.target.value;
        
        if (filterType === 'category') {
            filterByCategory(filterValue);
        } else if (filterType === 'status') {
            filterByStatus(filterValue);
        } else if (filterType === 'sort') {
            sortItems(filterValue);
        }
    });
});

function filterByCategory(category) {
    const postItems = document.querySelectorAll('.post-item');
    
    postItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === '' || itemCategory === category) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

function filterByStatus(status) {
    const items = document.querySelectorAll('[data-status]');
    
    items.forEach(item => {
        const itemStatus = item.getAttribute('data-status');
        
        if (status === '' || itemStatus === status) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

// View toggle functionality
const viewButtons = document.querySelectorAll('.view-btn');

viewButtons.forEach(button => {
    button.addEventListener('click', () => {
        const view = button.getAttribute('data-view');
        const container = button.closest('.posts-toolbar, .categories-toolbar').nextElementSibling;
        
        // Remove active class from all view buttons
        viewButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Toggle view class
        if (container) {
            container.classList.remove('grid-view', 'list-view');
            container.classList.add(`${view}-view`);
        }
    });
});

// Pagination functionality
const paginationButtons = document.querySelectorAll('.page-number, .btn-pagination');

paginationButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.classList.contains('page-number')) {
            // Remove active class from all page numbers
            document.querySelectorAll('.page-number').forEach(btn => {
                btn.classList.remove('active');
            });
            button.classList.add('active');
        }
        
        // Here you would normally load the corresponding page
        console.log('Page clicked:', button.textContent);
    });
});

// Form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add notification styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 0.5rem;
                color: white;
                font-weight: 500;
                z-index: 3000;
                animation: slideIn 0.3s ease-out;
            }
            .notification-success {
                background-color: #10b981;
            }
            .notification-error {
                background-color: #ef4444;
            }
            .notification-info {
                background-color: #3b82f6;
            }
            .notification-warning {
                background-color: #f59e0b;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto-remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add slide out animation
if (!document.querySelector('#slide-out-styles')) {
    const style = document.createElement('style');
    style.id = 'slide-out-styles';
    style.textContent = `
        @keyframes slideOut {
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Stats counter animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Initialize stats counters when they come into view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number[data-target]');
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe stats sections
const statsSections = document.querySelectorAll('.stats, .overview-stats');
statsSections.forEach(section => {
    statsObserver.observe(section);
});

// Newsletter subscription
const newsletterForms = document.querySelectorAll('.newsletter-form');

newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = form.querySelector('input[type="email"]').value;
        
        if (email) {
            console.log('Newsletter subscription:', email);
            showNotification('Successfully subscribed to newsletter!', 'success');
            form.reset();
        }
    });
});

// Table row selection
const selectAllCheckbox = document.querySelector('.select-all');
const rowCheckboxes = document.querySelectorAll('.select-row');

if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', () => {
        rowCheckboxes.forEach(checkbox => {
            checkbox.checked = selectAllCheckbox.checked;
        });
    });
}

rowCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        const allChecked = Array.from(rowCheckboxes).every(cb => cb.checked);
        const someChecked = Array.from(rowCheckboxes).some(cb => cb.checked);
        
        if (selectAllCheckbox) {
            selectAllCheckbox.checked = allChecked;
            selectAllCheckbox.indeterminate = someChecked && !allChecked;
        }
    });
});

// Export functionality
const exportButtons = document.querySelectorAll('[id*="export"]');

exportButtons.forEach(button => {
    button.addEventListener('click', () => {
        showNotification('Export functionality would be implemented here', 'info');
    });
});

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to elements
    const fadeElements = document.querySelectorAll('.feature-card, .post-card, .category-card, .campaign-card');
    
    fadeElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
        element.classList.add('fade-in');
    });
    
    // Initialize tooltips
    const tooltipElements = document.querySelectorAll('[title]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = e.target.getAttribute('title');
            tooltip.style.position = 'absolute';
            tooltip.style.background = '#1f2937';
            tooltip.style.color = 'white';
            tooltip.style.padding = '0.5rem';
            tooltip.style.borderRadius = '0.25rem';
            tooltip.style.fontSize = '0.875rem';
            tooltip.style.zIndex = '1000';
            tooltip.style.pointerEvents = 'none';
            
            document.body.appendChild(tooltip);
            
            const rect = e.target.getBoundingClientRect();
            tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 5}px`;
            
            e.target.setAttribute('data-tooltip', tooltip);
        });
        
        element.addEventListener('mouseleave', (e) => {
            const tooltip = e.target.getAttribute('data-tooltip');
            if (tooltip) {
                tooltip.remove();
                e.target.removeAttribute('data-tooltip');
            }
        });
    });
});

// Console log for debugging
console.log('BlogCraft - Content Creator Website initialized successfully!');