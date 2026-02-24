// script.js - Funcionalidades para la heladería La Dolce Vita

// ===== MENÚ HAMBURGUESA PARA MÓVIL =====
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Cambiar ícono del menú
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.className = 'fas fa-bars';
            });
        });
    }

    // ===== FILTROS DEL MENÚ =====
    const filtros = document.querySelectorAll('.filtro-btn');
    const categorias = document.querySelectorAll('.categoria-menu');

    if (filtros.length > 0) {
        filtros.forEach(filtro => {
            filtro.addEventListener('click', function() {
                // Remover active de todos los filtros
                filtros.forEach(f => f.classList.remove('active'));
                
                // Agregar active al filtro clickeado
                this.classList.add('active');
                
                const categoria = this.getAttribute('data-categoria');
                
                // Mostrar/ocultar categorías
                categorias.forEach(cat => {
                    if (categoria === 'todos') {
                        cat.style.display = 'block';
                    } else {
                        const catAttr = cat.getAttribute('data-categoria');
                        if (catAttr === categoria) {
                            cat.style.display = 'block';
                        } else {
                            cat.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    // ===== FORMULARIO DE CONTACTO =====
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;
            const tipo = document.getElementById('tipo').value;
            const mensaje = document.getElementById('mensaje').value;
            
            // Aquí puedes enviar los datos a un servidor
            // Por ahora, mostraremos un mensaje de éxito
            
            alert(`¡Gracias ${nombre}! Tu mensaje ha sido enviado. Te contactaremos pronto.`);
            
            // Limpiar el formulario
            contactForm.reset();
        });
    }

    // ===== ANIMACIÓN DE SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animar al hacer scroll
    const animatedElements = document.querySelectorAll('.promo-card, .destacado-card, .menu-item, .equipo-card, .testimonio-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===== CONTADOR DE CARACTERES PARA EL MENSAJE =====
    const mensajeTextarea = document.getElementById('mensaje');
    
    if (mensajeTextarea) {
        const contador = document.createElement('small');
        contador.style.display = 'block';
        contador.style.textAlign = 'right';
        contador.style.marginTop = '0.3rem';
        contador.style.color = '#666';
        
        mensajeTextarea.parentNode.appendChild(contador);
        
        function actualizarContador() {
            const caracteres = mensajeTextarea.value.length;
            const restantes = 500 - caracteres;
            contador.textContent = `${caracteres}/500 caracteres`;
            
            if (restantes < 50) {
                contador.style.color = '#ff6f6f';
            } else {
                contador.style.color = '#666';
            }
        }
        
        mensajeTextarea.addEventListener('input', actualizarContador);
        actualizarContador();
    }

    // ===== BOTÓN DE VOLVER ARRIBA =====
    const crearBotonArriba = () => {
        const boton = document.createElement('button');
        boton.innerHTML = '↑';
        boton.className = 'btn-arriba';
        boton.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            background-color: #ff9f9f;
            color: white;
            width: 50px;
            height: 50px;
            border: none;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            display: none;
            z-index: 999;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            transition: background-color 0.3s;
        `;
        
        boton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        boton.addEventListener('mouseenter', () => {
            boton.style.backgroundColor = '#ff6f6f';
        });
        
        boton.addEventListener('mouseleave', () => {
            boton.style.backgroundColor = '#ff9f9f';
        });
        
        document.body.appendChild(boton);
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                boton.style.display = 'block';
            } else {
                boton.style.display = 'none';
            }
        });
    };
    
    crearBotonArriba();

    // ===== RESALTAR ENLACE ACTIVO EN LA NAVEGACIÓN =====
    const resaltarEnlaceActivo = () => {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-menu a');
        
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    };
    
    resaltarEnlaceActivo();

    // ===== EFECTO DE CARGA SUAVE =====
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
});

// ===== FUNCIÓN PARA MOSTRAR INFORMACIÓN DE SABORES =====
function mostrarInfo(sabor) {
    alert(`🍦 ${sabor}\n\n¿Quieres probar este delicioso sabor? Puedes pedirlo por WhatsApp o visitarnos.`);
}

// ===== FUNCIÓN PARA ENVIAR MENSAJE POR WHATSAPP =====
function enviarWhatsApp() {
    const nombre = document.getElementById('nombre')?.value || 'Cliente';
    const mensaje = document.getElementById('mensaje')?.value || 'Hola, quiero hacer un pedido';
    
    const texto = `Hola, soy ${nombre}. ${mensaje}`;
    const url = `https://wa.me/51962096025?text=${encodeURIComponent(texto)}`;
    
    window.open(url, '_blank');
}

// ===== PREVENIR ENVÍO DE FORMULARIO POR DEFECTO =====
function enviarMensaje(event) {
    if (event) {
        event.preventDefault();
    }
    
    // Aquí iría la lógica para enviar el mensaje
    alert('Mensaje enviado correctamente. Te contactaremos pronto.');
    
    if (document.getElementById('contactForm')) {
        document.getElementById('contactForm').reset();
    }
    
    return false;
}
// ===== EFECTOS DE CURSOR ADICIONALES =====

// Cambiar cursor cuando el mouse está sobre ciertos elementos
document.addEventListener('DOMContentLoaded', function() {
    
    // Efecto de cursor personalizado en el hero
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', function(e) {
            // Puedes agregar efectos personalizados aquí
        });
    }
    
    // Cambiar cursor cuando se presiona un botón
    const buttons = document.querySelectorAll('.btn, .btn-small, .btn-submit');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Efecto de arrastre en elementos
    let isDragging = false;
    const draggableElements = document.querySelectorAll('.promo-card, .destacado-card');
    
    draggableElements.forEach(element => {
        element.addEventListener('mousedown', function() {
            isDragging = false;
        });
        
        element.addEventListener('mousemove', function() {
            isDragging = true;
            this.style.cursor = 'grabbing';
        });
        
        element.addEventListener('mouseup', function() {
            if (isDragging) {
                console.log('Elemento arrastrado');
            }
            this.style.cursor = 'pointer';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.cursor = 'pointer';
        });
    });
    
    // Efecto de tooltip personalizado
    const tooltipElements = document.querySelectorAll('[title]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = this.getAttribute('title');
            tooltip.style.cssText = `
                position: absolute;
                background: #ff6f6f;
                color: white;
                padding: 5px 10px;
                border-radius: 5px;
                font-size: 14px;
                z-index: 1000;
                pointer-events: none;
                box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            this.addEventListener('mouseleave', function() {
                tooltip.remove();
            });
        });
    });
});

// ===== EFECTO DE SEGUIMIENTO DEL MOUSE =====
const cursorEffect = document.createElement('div');
cursorEffect.className = 'cursor-effect';
cursorEffect.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: rgba(255, 111, 111, 0.3);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: width 0.3s, height 0.3s, background 0.3s;
    display: none;
`;

document.body.appendChild(cursorEffect);

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursorEffect.style.left = mouseX + 'px';
    cursorEffect.style.top = mouseY + 'px';
    
    // Mostrar el efecto cuando el mouse se mueve
    cursorEffect.style.display = 'block';
});

// Efecto en elementos cliqueables
const clickableElements = document.querySelectorAll('a, button, .btn, .clickeable, .promo-card, .destacado-card, .menu-item');

clickableElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
        cursorEffect.style.width = '40px';
        cursorEffect.style.height = '40px';
        cursorEffect.style.background = 'rgba(255, 111, 111, 0.5)';
    });
    
    element.addEventListener('mouseleave', function() {
        cursorEffect.style.width = '20px';
        cursorEffect.style.height = '20px';
        cursorEffect.style.background = 'rgba(255, 111, 111, 0.3)';
    });
});

// Ocultar efecto cuando el mouse sale de la ventana
document.addEventListener('mouseleave', function() {
    cursorEffect.style.display = 'none';
});

document.addEventListener('mouseenter', function() {
    cursorEffect.style.display = 'block';
});
