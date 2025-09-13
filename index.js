document.addEventListener('DOMContentLoaded', function() {
            const mobileMenuButton = document.querySelector('.mobile-menu');
            const navLinks = document.querySelector('.nav-links');
            const navButtons = document.querySelector('.nav-buttons');
            
            mobileMenuButton.addEventListener('click', function() {
                const isVisible = navLinks.style.display === 'flex';
                
                if (isVisible) {
                    navLinks.style.display = 'none';
                    navButtons.style.display = 'none';
                } else {
                    navLinks.style.display = 'flex';
                    navLinks.style.flexDirection = 'column';
                    navLinks.style.position = 'absolute';
                    navLinks.style.top = '80px';
                    navLinks.style.left = '0';
                    navLinks.style.width = '100%';
                    navLinks.style.backgroundColor = 'white';
                    navLinks.style.padding = '20px';
                    navLinks.style.gap = '20px';
                    navLinks.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
                    
                    navButtons.style.display = 'flex';
                    navButtons.style.flexDirection = 'column';
                    navButtons.style.position = 'absolute';
                    navButtons.style.top = 'calc(80px + 220px)';
                    navButtons.style.left = '0';
                    navButtons.style.width = '100%';
                    navButtons.style.backgroundColor = 'white';
                    navButtons.style.padding = '0 20px 20px';
                    navButtons.style.gap = '15px';
                }
            });

            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                        
                        navLinks.style.display = 'none';
                        navButtons.style.display = 'none';
                    }
                });
            });
        });