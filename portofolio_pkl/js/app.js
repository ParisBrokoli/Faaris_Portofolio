const { createApp, ref, onMounted } = Vue;

createApp({

    setup() {

        const isScrolled = ref(false);

        const isMobileMenuOpen = ref(false);

        // PROJECT DATA

        const projects = ref([

            {
                id: 1,
                title: 'Halaman Login & Registrasi',
                category: 'Laravel Authentication System',
                description:
                    'Siswa yang belum memiliki akun diwajibkan melakukan registrasi terlebih dahulu sebelum dapat menggunakan sistem request lagu.',
                image: 'img/ft1.jfif'
            },

            {
                id: 2,
                title: 'Dashboard Request Lagu',
                category: 'Music Request Management',
                description:
                    'Siswa berhasil login dan melakukan request lagu. Sistem membatasi setiap siswa hanya dapat melakukan 1 kali request lagu.',
                image: 'img/ft2.jfif'
            },

            {
                id: 3,
                title: 'Limit Request Harian',
                category: 'Request Validation System',
                description:
                    'Sistem otomatis menolak request tambahan ketika kuota harian telah mencapai batas maksimal yaitu 3 request lagu per hari.',
                image: 'img/ft3.jfif'
            },

            {
                id: 4,
                title: 'Relasi Database',
                category: 'Database Structure',
                description:
                    'Perancangan relasi tabel database menggunakan Laravel dan MySQL untuk mengelola data akun siswa serta request lagu.',
                image: 'img/ft4.jfif'
            }

        ]);

        // MOBILE MENU

        const toggleMobileMenu = () => {

            isMobileMenuOpen.value =
                !isMobileMenuOpen.value;
        };

        onMounted(() => {

            document.title =
                "Portfolio | Faaris Adzikra";

            gsap.registerPlugin(ScrollTrigger);

            // NAVBAR SCROLL

            const handleScroll = () => {

                isScrolled.value =
                    window.scrollY > 20;
            };

            window.addEventListener(
                'scroll',
                handleScroll
            );

            // HERO ANIMATION

            const tl = gsap.timeline();

            tl.fromTo(
                '.hero-badge',

                {
                    y: 20,
                    opacity: 0
                },

                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'expo.out'
                }
            )

            .fromTo(
                '.hero-title',

                {
                    y: 30,
                    opacity: 0
                },

                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'expo.out'
                },

                '-=0.6'
            )

            .fromTo(
                '.hero-desc',

                {
                    y: 20,
                    opacity: 0
                },

                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'expo.out'
                },

                '-=0.8'
            )

            .fromTo(
                '.hero-btn',

                {
                    y: 20,
                    opacity: 0
                },

                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'expo.out'
                },

                '-=0.6'
            );

            // ABOUT SECTION

            gsap.fromTo(

                '.about-content',

                {
                    y: 40,
                    opacity: 0
                },

                {
                    scrollTrigger: {
                        trigger: '#about',
                        start: 'top 80%'
                    },

                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'expo.out'
                }
            );

            // PROJECT CARD ANIMATION

            gsap.fromTo(

                '.project-card',

                {
                    y: 50,
                    opacity: 0
                },

                {
                    scrollTrigger: {
                        trigger: '#work',
                        start: 'top 75%'
                    },

                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    duration: 1,
                    ease: 'expo.out'
                }
            );

            // CONTACT CARD ANIMATION

            gsap.fromTo(

                '.contact-card',

                {
                    y: 30,
                    opacity: 0
                },

                {
                    scrollTrigger: {
                        trigger: '#contact',
                        start: 'top 80%'
                    },

                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.8,
                    ease: 'expo.out'
                }
            );

        });

        return {

            isScrolled,
            isMobileMenuOpen,
            toggleMobileMenu,
            projects

        };
    }

}).mount('#app');