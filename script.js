// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const backToTop = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

// AI Assistant Elements
const aiToggle = document.getElementById('aiToggle');
const aiChat = document.getElementById('aiChat');
const aiClose = document.getElementById('aiClose');
const aiInput = document.getElementById('aiInput');
const aiSend = document.getElementById('aiSend');
const aiMessages = document.getElementById('aiMessages');

// Theme Management
let currentTheme = localStorage.getItem('theme') || 'light';

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-moon';
    } else {
        themeIcon.className = 'fas fa-sun';
    }
}

// Initialize theme
setTheme(currentTheme);

// Theme toggle event
themeToggle.addEventListener('click', () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    
    // Add a nice animation effect
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
});

// AI Assistant Knowledge Base
const aiKnowledge = {
    skills: {
        frontend: ['HTML5', 'CSS3', 'JavaScript', 'Web Designing'],
        backend: ['MySQL', 'Java', 'C++', 'C'],
        tools: ['Linux', 'Communication', 'Responsive Design', 'Team Collaboration']
    },
    projects: [
        {
            name: 'Personal Portfolio Website',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'MySQL'],
            description: 'A responsive personal portfolio website with clean design and smooth animations',
            link: 'https://krupa1205.github.io/EazyByts/'
        },
        {
            name: 'Interactive To-Do List',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
            description: 'A feature-rich to-do list application with task management and priority settings',
            link: 'https://krupa1205.github.io/To-Do-List/'
        },
        {
            name: 'Stock Market Dashboard',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js'],
            description: 'A comprehensive dashboard with real-time data visualization and market analytics',
            link: 'https://krupa1205.github.io/EazyBytes-Module2/'
        },
        {
            name: 'Digital Clock Application',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Date API'],
            description: 'A sleek digital clock with multiple time zones and alarm functionality',
            link: 'https://krupa1205.github.io/digital-clock/'
        },
        {
            name: 'Interactive Quiz Application',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'JSON'],
            description: 'An engaging quiz app with multiple categories and score tracking',
            link: 'https://krupa1205.github.io/Quiz-Application/'
        },
        {
            name: 'Event Management Website',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'MySQL'],
            description: 'A comprehensive event management platform with booking system',
            link: 'https://krupa1205.github.io/EasyBytesfinalProject/'
        },
        {
            name: 'Movie Search Application',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Movie API'],
            description: 'A dynamic movie search app with API integration and detailed information',
            link: 'https://krupa1205.github.io/MovieSearch-App/'
        }
    ],
    experience: {
        internship: {
            company: 'EazyBytes Web Solutions',
            position: 'Web Developer Intern',
            duration: '1 month (May 2025)',
            achievements: ['Developed responsive web applications', 'Collaborated with senior developers', 'Learned industry best practices']
        },
        education: {
            degree: 'Bachelor of Computer Applications (BCA)',
            university: 'GLS University',
            status: 'Currently pursuing (2023 - Present)',
            activities: ['Hackathon participation', 'Coding club member', 'Strong academic performance']
        }
    },
    certificates: [
        {
            name: 'Web Developer Internship',
            issuer: 'EazyBytes Web Solutions',
            date: 'May 2025'
        },
        {
            name: 'Freedom with AI Masterclass',
            issuer: 'AI Certification Program',
            date: 'February 2025'
        }
    ],
    personal: {
        name: 'Krupa Parmar',
        title: 'BCA Student & Web Developer',
        university: 'GLS University',
        location: 'Gujarat, India',
        interests: ['Web Development', 'Technology', 'Problem Solving', 'Team Collaboration'],
        qualities: ['Confident', 'Motivated', 'Creative', 'Team Player']
    }
};

// AI Response Generator
function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Skills related queries
    if (message.includes('skill') || message.includes('technology') || message.includes('programming')) {
        const allSkills = [...aiKnowledge.skills.frontend, ...aiKnowledge.skills.backend, ...aiKnowledge.skills.tools];
        return `Krupa has expertise in various technologies including:\n\n🎨 Frontend: ${aiKnowledge.skills.frontend.join(', ')}\n💾 Backend: ${aiKnowledge.skills.backend.join(', ')}\n🛠️ Tools: ${aiKnowledge.skills.tools.join(', ')}\n\nShe's particularly strong in web development and has hands-on experience with modern technologies!`;
    }
    
    // Projects related queries
    if (message.includes('project') || message.includes('work') || message.includes('portfolio')) {
        const projectCount = aiKnowledge.projects.length;
        const featuredProject = aiKnowledge.projects[0];
        return `Krupa has completed ${projectCount} amazing projects! Here's a featured one:\n\n🚀 ${featuredProject.name}\n📱 Technologies: ${featuredProject.tech.join(', ')}\n📝 ${featuredProject.description}\n🔗 Check it out: ${featuredProject.link}\n\nWould you like to know about any specific project?`;
    }
    
    // Experience related queries
    if (message.includes('experience') || message.includes('internship') || message.includes('work')) {
        const exp = aiKnowledge.experience.internship;
        return `Krupa has valuable industry experience:\n\n💼 ${exp.position} at ${exp.company}\n📅 Duration: ${exp.duration}\n🎯 Key achievements:\n${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}\n\nShe's also actively pursuing her BCA degree at GLS University!`;
    }
    
    // Education related queries
    if (message.includes('education') || message.includes('university') || message.includes('degree') || message.includes('study')) {
        const edu = aiKnowledge.experience.education;
        return `🎓 Education Background:\n\n📚 ${edu.degree}\n🏫 ${edu.university}\n📅 ${edu.status}\n🏆 Activities: ${edu.activities.join(', ')}\n\nKrupa is passionate about learning and actively participates in coding competitions and hackathons!`;
    }
    
    // Certificates related queries
    if (message.includes('certificate') || message.includes('certification') || message.includes('achievement')) {
        const certs = aiKnowledge.certificates;
        return `🏆 Krupa's Certifications:\n\n${certs.map(cert => `📜 ${cert.name}\n   Issued by: ${cert.issuer}\n   Date: ${cert.date}`).join('\n\n')}\n\nThese certifications demonstrate her commitment to continuous learning and professional development!`;
    }
    
    // Contact related queries
    if (message.includes('contact') || message.includes('reach') || message.includes('email') || message.includes('hire')) {
        return `📞 Get in touch with Krupa:\n\n📧 Email: krupaparmar@example.com\n📍 Location: Gujarat, India\n🎓 University: GLS University\n\n💼 She's open to new opportunities and exciting projects! Feel free to reach out for collaborations or just to say hi!\n\n🔗 You can also find her on GitHub and LinkedIn through the social links on this website.`;
    }
    
    // Personal info queries
    if (message.includes('about') || message.includes('who') || message.includes('krupa') || message.includes('tell me')) {
        const personal = aiKnowledge.personal;
        return `👋 Meet Krupa Parmar!\n\n🎓 ${personal.title}\n🏫 Currently studying at ${personal.university}\n📍 Based in ${personal.location}\n\n✨ Key qualities: ${personal.qualities.join(', ')}\n🎯 Interests: ${personal.interests.join(', ')}\n\nKrupa is a passionate developer who loves creating innovative digital solutions and collaborating on exciting projects!`;
    }
    
    // Default responses for common greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return `Hello! 👋 I'm Krupa's AI assistant. I can tell you all about her skills, projects, experience, and more! What would you like to know?`;
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
        return `You're welcome! 😊 Is there anything else you'd like to know about Krupa's work or experience?`;
    }
    
    // Default response
    return `I'd be happy to help you learn more about Krupa! You can ask me about:\n\n🔧 Her technical skills\n💼 Work experience and internships\n🚀 Projects and portfolio\n🎓 Education and certifications\n📞 Contact information\n\nWhat interests you most?`;
}

// AI Assistant Functions
function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${isUser ? 'user' : 'bot'}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;
    
    messageDiv.appendChild(messageContent);
    aiMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

function sendMessage() {
    const message = aiInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, true);
    
    // Clear input
    aiInput.value = '';
    
    // Show typing indicator
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessage(response);
    }, 500);
}

// AI Assistant Event Listeners
aiToggle.addEventListener('click', () => {
    aiChat.classList.toggle('active');
});

aiClose.addEventListener('click', () => {
    aiChat.classList.remove('active');
});

aiSend.addEventListener('click', sendMessage);

aiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Mobile Menu Toggle
mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('visible');
    } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('visible');
    }
});

// Smooth Scrolling for Navigation Links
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

// Active Navigation Link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Back to Top Button
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Skills Animation
const skillLevels = document.querySelectorAll('.skill-level');
const animateSkills = () => {
    skillLevels.forEach(skill => {
        const level = skill.getAttribute('data-level');
        skill.style.setProperty('--skill-width', level + '%');
    });
};

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            
            // Animate skills when skills section is visible
            if (entry.target.id === 'skills') {
                setTimeout(animateSkills, 500);
            }
        }
    });
}, observerOptions);

// Observe all sections for loading animation
sections.forEach(section => {
    section.classList.add('loading');
    observer.observe(section);
});

// Project Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Contact Form
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
    }, 2000);
});

// Email validation
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Notification system
const showNotification = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="close-notification">&times;</button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--gradient-primary)' : 'linear-gradient(135deg, #ef4444, #dc2626)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px var(--shadow-light);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Close notification
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }
    }, 5000);
};

// Add notification animations to CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .close-notification {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        margin-left: 0.5rem;
    }
`;
document.head.appendChild(notificationStyles);

// Typing Effect for Hero Title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.innerHTML;
    heroTitle.innerHTML = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            if (text.charAt(i) === '<') {
                // Handle HTML tags
                const tagEnd = text.indexOf('>', i);
                heroTitle.innerHTML += text.substring(i, tagEnd + 1);
                i = tagEnd + 1;
            } else {
                heroTitle.innerHTML += text.charAt(i);
                i++;
            }
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typing effect after page load
    window.addEventListener('load', () => {
        setTimeout(typeWriter, 1000);
    });
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Performance Optimization: Debounce scroll events
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Apply debounce to scroll events
const debouncedScrollHandler = debounce(() => {
    // Scroll-dependent operations
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Krupa\'s Portfolio initialized successfully!');
    
    // Add loading class to body initially
    document.body.classList.add('loading');
    
    // Remove loading class after everything is loaded
    window.addEventListener('load', () => {
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
        
        // Show welcome message
        setTimeout(() => {
            showNotification('Welcome to Krupa\'s Portfolio! 🚀', 'success');
        }, 1000);
    });
});

// Add some fun interactions
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-2px) scale(1.02)';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// Project cards hover effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Skill items hover effect
document.querySelectorAll('.skill-item').forEach(skill => {
    skill.addEventListener('mouseenter', () => {
        skill.style.transform = 'translateY(-3px) scale(1.02)';
    });
    
    skill.addEventListener('mouseleave', () => {
        skill.style.transform = '';
    });
});