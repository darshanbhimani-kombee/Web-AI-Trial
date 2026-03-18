document.addEventListener('DOMContentLoaded', function () {
    // Partners Swiper Initialization (if elements exists and Swiper is loaded)
    const swiperElem = document.querySelector('.partners-swiper');
    if (swiperElem && typeof Swiper !== 'undefined') {
        const partnersSwiper = new Swiper('.partners-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.partner-next',
                prevEl: '.partner-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                },
                1024: {
                    slidesPerView: 4,
                },
            }
        });
    }

    // Related Products Swiper
    const relatedSwiperElem = document.querySelector('.related-products-swiper');
    if (relatedSwiperElem && typeof Swiper !== 'undefined') {
        const relatedSwiper = new Swiper('.related-products-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            navigation: {
                nextEl: '.related-next',
                prevEl: '.related-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 3,
                },
                1200: {
                    slidesPerView: 4,
                }
            }
        });
    }

    // Filter & Sort Toggle
    const filterToggle = document.getElementById('filterSortToggle');
    const filterPanel = document.getElementById('filterSortPanel');

    if (filterToggle && filterPanel) {
        filterToggle.addEventListener('click', function () {
            filterPanel.classList.toggle('is-open');
            filterToggle.classList.toggle('is-active');
        });
    }

    // Cart Interactions
    const cartList = document.querySelector('.cart-items-list');
    if (cartList) {
        cartList.addEventListener('click', function (e) {
            const row = e.target.closest('.cart-item');
            if (!row) return;

            const qtyInput = row.querySelector('.cart-qty-input');

            // Handle Plus Button
            if (e.target.classList.contains('cart-qty-plus')) {
                qtyInput.value = parseInt(qtyInput.value) + 1;
                updateSubtotal();
            }

            // Handle Minus Button
            if (e.target.classList.contains('cart-qty-minus')) {
                if (parseInt(qtyInput.value) > 1) {
                    qtyInput.value = parseInt(qtyInput.value) - 1;
                    updateSubtotal();
                }
            }

            // Handle Remove Button
            if (e.target.closest('.cart-remove-btn')) {
                row.remove();
                updateSubtotal();
            }
        });

        function updateSubtotal() {
            const rows = document.querySelectorAll('.cart-item');
            let total = 0;
            rows.forEach(row => {
                const priceText = row.querySelector('.cart-item-price').textContent.replace('$', '');
                const qty = parseInt(row.querySelector('.cart-qty-input').value);
                total += parseFloat(priceText) * qty;
            });

            const summaryTotal = document.querySelector('.summary-total');
            if (summaryTotal) {
                summaryTotal.textContent = `$${total.toFixed(2)}`;
            }

            const basketBadge = document.querySelector('.basket-badge');
            if (basketBadge) {
                basketBadge.textContent = rows.length;
            }
        }
    }

    // Header Scroll Effect
    const header = document.querySelector('.header');
    function handleScroll() {
        if (window.scrollY > 20) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    }
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
});
