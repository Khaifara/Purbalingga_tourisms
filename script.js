// Smooth scrolling untuk navigation links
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

// Active navigation link
window.addEventListener('scroll', () => {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section[id]');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Wishlist functionality
let wishlist = JSON.parse(sessionStorage.getItem('wishlist')) || [];

document.querySelectorAll('.destination-card').forEach((card, index) => {
    const heartBtn = document.createElement('button');
    heartBtn.className = 'wishlist-btn';
    heartBtn.innerHTML = '<i class="far fa-heart"></i>';
    heartBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: rgba(255,255,255,0.9);
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s;
        z-index: 10;
    `;

    card.style.position = 'relative';
    card.querySelector('img').parentElement.style.position = 'relative';
    card.querySelector('img').insertAdjacentElement('afterend', heartBtn);

    // Check if already in wishlist
    if (wishlist.includes(index)) {
        heartBtn.classList.add('active');
        heartBtn.innerHTML = '<i class="fas fa-heart"></i>';
        heartBtn.style.color = '#10b981';
    }

    heartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (wishlist.includes(index)) {
            wishlist = wishlist.filter(item => item !== index);
            heartBtn.classList.remove('active');
            heartBtn.innerHTML = '<i class="far fa-heart"></i>';
            heartBtn.style.color = 'inherit';
        } else {
            wishlist.push(index);
            heartBtn.classList.add('active');
            heartBtn.innerHTML = '<i class="fas fa-heart"></i>';
            heartBtn.style.color = '#10b981';
        }
        sessionStorage.setItem('wishlist', JSON.stringify(wishlist));
    });
});

// Navbar heart icon
const navHeart = document.querySelector('.nav-icons i.fa-heart');
if (navHeart) {
    navHeart.addEventListener('click', () => {
        alert(`You have ${wishlist.length} items in your wishlist!`);
    });
}

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Validation
        if (!name || !email || !message) {
            alert('Please fill all fields!');
            return;
        }

        if (!email.includes('@')) {
            alert('Please enter a valid email!');
            return;
        }

        // Success message
        alert(`Thank you, ${name}! We received your message and will contact you soon.`);
        contactForm.reset();
    });
}

// Login button
const loginBtn = document.querySelector('.btn-login');
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        showLoginModal();
    });
}

// Login Modal
function showLoginModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>Login to Your Account</h2>
            <form class="login-form">
                <input type="email" placeholder="Email" required>
                <input type="password" placeholder="Password" required>
                <button type="submit" class="btn btn-primary">Login</button>
                <p>Don't have an account? <a href="#">Sign up here</a></p>
            </form>
        </div>
    `;

    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;

    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 12px;
        width: 90%;
        max-width: 400px;
        position: relative;
    `;

    const closeBtn = modal.querySelector('.close');
    closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 2rem;
        cursor: pointer;
        color: #999;
    `;

    closeBtn.addEventListener('click', () => {
        modal.remove();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    const loginForm = modal.querySelector('.login-form');
    loginForm.style.cssText = `
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-top: 1.5rem;
    `;

    loginForm.querySelectorAll('input').forEach(input => {
        input.style.cssText = `
            padding: 0.8rem;
            border: 1px solid #e5e7eb;
            border-radius: 6px;
            font-size: 0.95rem;
        `;
    });

    const submitBtn = loginForm.querySelector('.btn');
    submitBtn.style.width = '100%';

    const signupLink = loginForm.querySelector('p');
    signupLink.style.cssText = `
        text-align: center;
        color: #6b7280;
        font-size: 0.9rem;
    `;

    signupLink.querySelector('a').style.cssText = `
        color: #10b981;
        text-decoration: none;
        font-weight: 500;
    `;

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        alert(`Login successful for ${email}!`);
        modal.remove();
    });

    document.body.appendChild(modal);
}

// View Detail button
document.querySelectorAll('.btn-card').forEach((btn, index) => {
    btn.addEventListener('click', () => {
        showDestinationDetail(index);
    });
});

// Destination Detail Modal
const destinationData = [
    {
        name: 'Owabong WaterPark',
        location: 'Bojongsari, Purbalingga, Jawa Tengah',
        rating: 4.5,
        description: 'Objek Wisata Air Bojongsari (Owabong) adalah waterpark terbesar di Jawa Tengah dengan berbagai wahana air yang menarik. Memiliki kolam ombak, seluncuran ekstrem, ember tumpah raksasa, dan area bermain anak. Cocok untuk liburan keluarga dengan fasilitas lengkap dan pemandangan yang asri.',
        facilities: ['Wave Pool', 'Water Slides', 'Kids Area', 'Food Court', 'Parking']
    },
    {
        name: 'Goa Lawa',
        location: 'Karangmangu, Purbalingga, Jawa Tengah',
        rating: 4.5,
        description: 'Goa Lawa adalah gua alami dengan stalaktit dan stalagmit yang menakjubkan. Terkenal karena banyak dihuni oleh kelelawar yang keluar saat sore hari.',
        facilities: ['Flashlight Rental', 'Guide Service', 'Photography Allowed', 'Rest Area']
    },
    {
        name: 'Sanggaluri Park',
        location: 'Purbalingga, Jawa Tengah',
        rating: 4.5,
        description: 'Taman wisata dengan konsep Jepang yang menawan, dilengkapi dengan taman bunga warna-warni, jembatan merah khas Jepang, dan gazebo untuk bersantai.',
        facilities: ['Garden Tours', 'Photo Spots', 'Gazebos', 'Souvenir Shop', 'Cafe']
    },
    {
        name: 'Situ Tirta Marta',
        location: 'Bojongsari, Purbalingga, Jawa Tengah',
        rating: 4.5,
        description: 'Telaga buatan dengan kolam air alami yang jernih dan sejuk. Dikelilingi pepohonan hijau dan taman yang tertata rapi.',
        facilities: ['Swimming', 'Picnic Area', 'Boat Rental', 'Changing Rooms', 'Restaurant']
    },
    {
        name: 'Kutabawa Flower Garden',
        location: 'Kutabawa, Karanganyar, Purbalingga, Jawa Tengah',
        rating: 4.5,
        description: 'Taman bunga seluas beberapa hektar dengan ribuan jenis bunga berwarna-warni yang tertata indah.',
        facilities: ['Flower Tours', 'Photo Area', 'Flower Shop', 'Cafe', 'Parking']
    },
    {
        name: 'Curug Tempuran',
        location: 'Karangtengah, Purbalingga, Jawa Tengah',
        rating: 4.5,
        description: 'Air terjun alami dengan ketinggian sekitar 10 meter yang memiliki kolam alami di bawahnya.',
        facilities: ['Natural Pool', 'Hiking Trails', 'Picnic Area', 'Photography Spot', 'Guide Service']
    }
];

function showDestinationDetail(index) {
    const destination = destinationData[index];
    const modal = document.createElement('div');
    modal.className = 'detail-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        overflow-y: auto;
    `;

    modal.innerHTML = `
        <div class="detail-content" style="
            background: white;
            padding: 2rem;
            border-radius: 12px;
            width: 90%;
            max-width: 600px;
            margin: 2rem auto;
            position: relative;
        ">
            <span class="close" style="
                position: absolute;
                top: 10px;
                right: 15px;
                font-size: 2rem;
                cursor: pointer;
                color: #999;
            ">&times;</span>
            
            <h2 style="color: #1f2937; margin-bottom: 0.5rem;">${destination.name}</h2>
            <p style="color: #6b7280; margin-bottom: 1rem;">
                <i class="fas fa-location-dot"></i> ${destination.location}
            </p>
            
            <div style="
                background: #f9fafb;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            ">
                <h4 style="margin-bottom: 0.5rem;">About</h4>
                <p style="color: #6b7280; line-height: 1.6;">${destination.description}</p>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.8rem;">Facilities</h4>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem;">
                    ${destination.facilities.map(f => `
                        <div style="
                            background: #f9fafb;
                            padding: 0.8rem;
                            border-radius: 6px;
                            color: #10b981;
                            font-size: 0.9rem;
                        ">
                            ✓ ${f}
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                <button class="book-btn" style="
                    flex: 1;
                    background: #10b981;
                    color: white;
                    border: none;
                    padding: 0.8rem;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 500;
                    transition: background 0.3s;
                ">Book Now</button>
                <button class="add-wishlist-btn" style="
                    flex: 1;
                    background: #f9fafb;
                    color: #10b981;
                    border: 2px solid #10b981;
                    padding: 0.8rem;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 500;
                    transition: all 0.3s;
                ">Add to Wishlist</button>
            </div>
        </div>
    `;

    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', () => modal.remove());

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });

    const bookBtn = modal.querySelector('.book-btn');
    bookBtn.addEventListener('click', () => {
        alert(`Booking for ${destination.name} is now open!`);
    });

    const wishlistBtn = modal.querySelector('.add-wishlist-btn');
    wishlistBtn.addEventListener('click', () => {
        alert('Added to your wishlist!');
    });

    document.body.appendChild(modal);
}

// Explore Now button
document.querySelector('.hero-buttons .btn-primary').addEventListener('click', () => {
    document.querySelector('#destinations').scrollIntoView({ behavior: 'smooth' });
});

// View All Destinations button
document.querySelector('.view-all .btn-primary').addEventListener('click', () => {
    alert('Loading more destinations...');
});

// Counter animation
function animateCounters() {
    const statItems = document.querySelectorAll('.stat-item h3');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.textContent.replace(/,/g, ''));
                animateValue(target, 0, finalValue, 2000);
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    statItems.forEach(item => observer.observe(item));
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = new Intl.NumberFormat().format(end);
            clearInterval(timer);
        } else {
            element.textContent = new Intl.NumberFormat().format(Math.floor(current));
        }
    }, 16);
}

// Initialize counter animation when page loads
window.addEventListener('load', animateCounters);

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: #10b981;
        border-bottom: 2px solid #10b981;
        padding-bottom: 0.5rem;
    }
`;
document.head.appendChild(style);