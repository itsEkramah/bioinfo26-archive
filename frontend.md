home page

home page   <!DOCTYPE html>

<html class="scroll-smooth" lang="en"><head>

<meta charset="utf-8"/>

<meta content="width=device-width, initial-scale=1.0" name="viewport"/>

<title>Batch '26 | BS Bioinformatics Yearbook</title>

<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>

<script id="tailwind-config">

      tailwind.config = {

        darkMode: "class",

        theme: {

          extend: {

            "colors": {

                "tertiary-fixed-dim": "#ffb4a3",

                "on-error-container": "#93000a",

                "on-tertiary-fixed": "#3d0600",

                "on-error": "#ffffff",

                "on-tertiary-container": "#a82d11",

                "background": "#FAF1E1",

                "outline": "#79767f",

                "slime-lime": "#DCFF5C",

                "inverse-surface": "#343025",

                "secondary-container": "#b5f0ce",

                "error-container": "#ffdad6",

                "surface-container-lowest": "#ffffff",

                "on-primary-fixed-variant": "#48416b",

                "on-primary-container": "#5c5580",

                "surface-variant": "#eae2d2",

                "tertiary": "#ae3115",

                "on-primary": "#ffffff",

                "secondary": "#32694e",

                "secondary-fixed-dim": "#99d3b3",

                "tertiary-fixed": "#ffdad2",

                "paper-grain": "#E8E0D1",

                "surface-dim": "#e2d9ca",

                "on-secondary-fixed": "#002113",

                "surface-container-low": "#fcf3e3",

                "ink-black": "#1A1712",

                "on-secondary": "#ffffff",

                "surface-tint": "#605984",

                "primary-fixed": "#e6deff",

                "on-surface": "#1f1b12",

                "on-surface-variant": "#48454e",

                "on-tertiary": "#ffffff",

                "primary-container": "#d6ccff",

                "surface-container": "#f6eddd",

                "surface-bright": "#fff8f0",

                "on-secondary-fixed-variant": "#175038",

                "outline-variant": "#c9c5cf",

                "secondary-fixed": "#b5f0ce",

                "primary": "#605984",

                "on-background": "#1f1b12",

                "inverse-on-surface": "#f9f0e0",

                "surface-container-highest": "#eae2d2",

                "on-tertiary-fixed-variant": "#8c1900",

                "surface": "#fff8f0",

                "error": "#ba1a1a",

                "primary-fixed-dim": "#cac0f2",

                "inverse-primary": "#cac0f2",

                "on-primary-fixed": "#1c153d",

                "tertiary-container": "#ffc5b8",

                "surface-container-high": "#f0e7d7",

                "on-secondary-container": "#386f54",

                "sunset-coral": "#ff7e67"

            },

            "borderRadius": {

                "DEFAULT": "0.25rem",

                "lg": "0.5rem",

                "xl": "0.75rem",

                "full": "9999px"

            },

            "spacing": {

                "margin-desktop": "48px",

                "gutter": "24px",

                "base-unit": "8px",

                "margin-mobile": "20px"

            },

            "fontFamily": {

                "headline-md": ["Syne"],

                "label-bold": ["Plus Jakarta Sans"],

                "body-lg": ["Plus Jakarta Sans"],

                "body-md": ["Plus Jakarta Sans"],

                "headline-lg": ["Syne"],

                "accent-caption": ["Syne"],

                "display-xl-mobile": ["Syne"],

                "display-xl": ["Syne"]

            },

            "fontSize": {

                "headline-md": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],

                "label-bold": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "700"}],

                "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "500"}],

                "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],

                "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "700"}],

                "accent-caption": ["20px", {"lineHeight": "24px", "fontWeight": "600"}]

            }

          },

        },

      }

    </script>

<style>

        body {

            background-color: #FAF1E1;

            position: relative;

            overflow-x: hidden;

        }



        /* Subtle Paper Grain Texture Overlay */

        body::before {

            content: "";

            position: fixed;

            top: 0;

            left: 0;

            width: 100vw;

            height: 100vh;

            pointer-events: none;

            z-index: 9999;

            opacity: 0.04;

            background-image: url("https://www.transparenttextures.com/patterns/felt.png");

        }



        .material-symbols-outlined {

            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;

        }



        .neo-shadow {

            box-shadow: 4px 4px 0px #1A1712;

        }



        .neo-shadow-lg {

            box-shadow: 8px 8px 0px #1A1712;

        }



        .neo-shadow-hover:hover {

            box-shadow: 8px 8px 0px #1A1712;

            transform: translate(-2px, -2px);

        }



        .neo-shadow-active:active {

            box-shadow: 0px 0px 0px #1A1712;

            transform: translate(4px, 4px);

        }



        .washi-tape {

            background: rgba(220, 255, 92, 0.85);

            backdrop-filter: blur(2px);

        }



        @keyframes rotate-slow {

            from { transform: rotate(0deg); }

            to { transform: rotate(360deg); }

        }

        .animate-rotate-slow {

            animation: rotate-slow 20s linear infinite;

        }



        .dna-bg {

            opacity: 0.05;

            position: absolute;

            z-index: -1;

        }

    </style>

</head>

<body class="font-body-md text-on-background min-h-screen flex flex-col">

<nav class="sticky top-0 w-full z-50 bg-background border-b-[3px] border-ink-black shadow-[4px_4px_0px_#1A1712] flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4">

<div class="font-headline-md text-headline-md font-bold text-ink-black">

            Batch '26

        </div>

<div class="hidden md:flex items-center gap-8">

<a class="font-label-bold text-tertiary border-b-4 border-tertiary pb-1" href="#">Home</a>

<a class="font-label-bold text-ink-black hover:text-tertiary transition-colors" href="#">Meet the Class</a>

<a class="font-label-bold text-ink-black hover:text-tertiary transition-colors" href="#">Memories</a>

<a class="font-label-bold text-ink-black hover:text-tertiary transition-colors" href="#">Gallery</a>

<a class="font-label-bold text-ink-black hover:text-tertiary transition-colors" href="#">Thoughts Wall</a>

<a class="font-label-bold text-ink-black hover:text-tertiary transition-colors" href="#">Guestbook</a>

</div>

<button class="md:hidden p-2 border-[3px] border-ink-black neo-shadow bg-slime-lime active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">

<span class="material-symbols-outlined block">menu</span>

</button>

</nav>

<main class="relative flex-grow w-full flex items-center px-margin-mobile md:px-margin-desktop py-12 lg:py-16 overflow-hidden">

<div class="dna-bg bottom-10 left-1/4 w-96 h-96 pointer-events-none">

<svg viewbox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">

<path d="M40,20 C40,20 80,60 40,100 C0,140 40,180 40,180 M160,20 C160,20 120,60 160,100 C200,140 160,180 160,180" fill="none" stroke="#1A1712" stroke-width="2"></path>

<line stroke="#1A1712" stroke-width="1" x1="45" x2="155" y1="40" y2="40"></line>

<line stroke="#1A1712" stroke-width="1" x1="60" x2="140" y1="70" y2="70"></line>

<line stroke="#1A1712" stroke-width="1" x1="60" x2="140" y1="130" y2="130"></line>

<line stroke="#1A1712" stroke-width="1" x1="45" x2="155" y1="160" y2="160"></line>

</svg>

</div>

<div class="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

<div class="lg:col-span-5 flex flex-col items-start text-left space-y-8 z-10 min-w-0">

<div class="space-y-3 w-full">

<h1 class="text-3xl md:text-4xl lg:text-[2.2rem] xl:text-[2.8rem] font-extrabold text-ink-black tracking-tighter leading-[1.05] uppercase font-[Syne] block">

                        BS <span class="block lg:mt-1">BIOINFORMATICS</span>

                    </h1>

<h2 class="font-headline-lg text-headline-lg text-tertiary italic">

                        Batch 2022–2026

                    </h2>

</div>

<div class="flex flex-wrap gap-3">

<div class="bg-slime-lime border-[3px] border-ink-black px-4 py-2 neo-shadow -rotate-2 hover:rotate-0 transition-transform cursor-default">

<span class="font-label-bold text-ink-black">36 Students</span>

</div>

<div class="bg-tertiary-fixed-dim border-[3px] border-ink-black px-4 py-2 neo-shadow rotate-3 hover:rotate-0 transition-transform cursor-default">

<span class="font-label-bold text-ink-black">1 Journey</span>

</div>

<div class="bg-secondary-container border-[3px] border-ink-black px-4 py-2 neo-shadow -rotate-1 hover:rotate-0 transition-transform cursor-default">

<span class="font-label-bold text-ink-black">Countless Memories</span>

</div>

</div>

<p class="font-body-lg text-on-surface-variant max-w-md">

                    A community of explorers bridging biology and computation. This is our digital home—a scrapbook of the milestones, the late-night debugging, and the friendships that defined our four-year journey.

                </p>

<div class="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">

<a class="inline-flex items-center justify-center gap-2 bg-sunset-coral border-[3px] border-ink-black px-6 py-3.5 neo-shadow neo-shadow-hover neo-shadow-active font-headline-md text-ink-black text-md tracking-wide uppercase transition-all" href="#">

                        Meet the Class

                        <span class="material-symbols-outlined">arrow_forward</span>

</a>

<a class="inline-flex items-center justify-center gap-2 bg-transparent border-[3px] border-ink-black px-6 py-3.5 neo-shadow neo-shadow-hover neo-shadow-active font-headline-md text-ink-black text-md tracking-wide uppercase transition-all" href="#">

                        View Memories

                    </a>

</div>

</div>

<div class="lg:col-span-7 flex justify-center lg:justify-end z-10 w-full">

<div class="relative w-full max-w-[620px] bg-white p-5 lg:p-7 pb-16 lg:pb-20 border-[3px] border-ink-black shadow-[12px_12px_0px_#1A1712] rotate-1 hover:rotate-0 transition-all duration-700 group">

<div class="absolute -top-8 -right-8 lg:-top-12 lg:-right-12 z-30 animate-rotate-slow">

<div class="w-24 h-24 lg:w-32 lg:h-32 bg-slime-lime border-[3px] border-ink-black rounded-full flex items-center justify-center p-4 text-center neo-shadow">

<span class="font-label-bold text-[10px] lg:text-xs leading-tight text-ink-black font-extrabold uppercase">CLASS OF 2026 • BIOINFORMATICS •</span>

</div>

</div>

<div class="absolute -top-4 left-1/4 w-32 h-10 washi-tape -rotate-6 z-40 opacity-95 shadow-sm border-x border-ink-black/20"></div>

<div class="w-full aspect-[4/3] bg-surface-variant overflow-hidden border-2 border-ink-black/10">

<img alt="The Whole Squad, Day One" class="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFWLZlsWhsKmDNB4-4RidO3kMMW6bytWByIe6qGusXPfxDB9J23v-cho2bdK4Pg9N0eABpd-gQ6dPNUfjXaXa3C_ZjNiwTUC6n0zQcPLf_9p8BhdlLP1J2rDVNG5RRI35ThUiY2yrJ9-BbgYLGaOty1rD9200VXrHMK7hhJNrxnDVxcNsBXT3XYcNrDoZZjGRU-KJgBIgeer_wazP-slWozLzpL5mFJ8MW0uXIffdsRYO__5D3qmrt62mzdM_rQ_CzSazG__P1a8A"/>

</div>

<div class="mt-8 flex justify-between items-end">

<div>

<p class="font-accent-caption text-ink-black text-2xl lg:text-3xl font-bold tracking-tight">The Whole Squad</p>

<p class="font-body-md text-sm mt-1 font-semibold tracking-wider text-primary">We actually made it out alive 🎓 • 2022–26</p>

</div>

<span class="material-symbols-outlined text-tertiary text-3xl opacity-30 group-hover:opacity-100 transition-opacity">favorite</span>

</div>

</div>

</div>

</div>

</main>

<footer class="w-full mt-auto bg-ink-black flex flex-col items-center gap-6 py-12 px-margin-mobile md:px-margin-desktop border-t-4 border-ink-black">

<div class="font-headline-md text-headline-md text-surface-container-low">

            Batch '26

        </div>

<nav class="flex flex-wrap justify-center gap-6 md:gap-8">

<a class="font-body-md text-slime-lime underline" href="#">Home</a>

<a class="font-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Meet the Class</a>

<a class="font-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Memories</a>

<a class="font-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Gallery</a>

<a class="font-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Thoughts Wall</a>

<a class="font-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Guestbook</a>

</nav>

<p class="font-body-md text-surface-container-low/60 text-sm mt-4">

            © Class of 2026 • BS Bioinformatics

        </p>

</footer>

</body></html>











MEET THE CLASS 





meet the class  meet the class   <!DOCTYPE html>



<html class="scroll-smooth" lang="en"><head>

<meta charset="utf-8"/>

<meta content="width=device-width, initial-scale=1.0" name="viewport"/>

<title>Meet the Class | Batch '26</title>

<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>

<style>

        /* Custom Paper Grain Texture */

        .paper-texture {

            background-color: #fff8f0;

            position: relative;

        }

        .paper-texture::before {

            content: "";

            position: fixed;

            top: 0; left: 0; width: 100%; height: 100%;

            opacity: 0.04;

            pointer-events: none;

            z-index: 9999;

            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");

        }



        /* Material Symbols weight setup */

        .material-symbols-outlined {

            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;

        }



        /* Asymmetric floating animations */

        @keyframes float {

            0% { transform: translateY(0px) rotate(0deg); }

            50% { transform: translateY(-10px) rotate(1deg); }

            100% { transform: translateY(0px) rotate(0deg); }

        }

        .floating-badge {

            animation: float 6s ease-in-out infinite;

        }



        /* Lab Notebook Lines */

        .lab-lines {

            background-image: repeating-linear-gradient(#f1e9db 0px, #f1e9db 1px, transparent 1px, transparent 24px);

        }



        /* Custom Scrollbar */

        ::-webkit-scrollbar {

            width: 12px;

        }

        ::-webkit-scrollbar-track {

            background: #fff8f0;

        }

        ::-webkit-scrollbar-thumb {

            background: #1A1712;

            border: 3px solid #fff8f0;

        }

    </style>

<script id="tailwind-config">

        tailwind.config = {

            darkMode: "class",

            theme: {

                extend: {

                    "colors": {

                        "tertiary-fixed-dim": "#ffb4a3",

                        "on-error-container": "#93000a",

                        "on-tertiary-fixed": "#3d0600",

                        "on-error": "#ffffff",

                        "on-tertiary-container": "#a82d11",

                        "background": "#fff8f0",

                        "outline": "#79767f",

                        "slime-lime": "#DCFF5C",

                        "inverse-surface": "#343025",

                        "secondary-container": "#b5f0ce",

                        "error-container": "#ffdad6",

                        "surface-container-lowest": "#ffffff",

                        "on-primary-fixed-variant": "#48416b",

                        "on-primary-container": "#5c5580",

                        "surface-variant": "#eae2d2",

                        "tertiary": "#ae3115",

                        "on-primary": "#ffffff",

                        "secondary": "#32694e",

                        "secondary-fixed-dim": "#99d3b3",

                        "tertiary-fixed": "#ffdad2",

                        "paper-grain": "#E8E0D1",

                        "surface-dim": "#e2d9ca",

                        "on-secondary-fixed": "#002113",

                        "surface-container-low": "#fcf3e3",

                        "ink-black": "#1A1712",

                        "on-secondary": "#ffffff",

                        "surface-tint": "#605984",

                        "primary-fixed": "#e6deff",

                        "on-surface": "#1f1b12",

                        "on-surface-variant": "#48454e",

                        "on-tertiary": "#ffffff",

                        "primary-container": "#d6ccff",

                        "surface-container": "#f6eddd",

                        "surface-bright": "#fff8f0",

                        "on-secondary-fixed-variant": "#175038",

                        "outline-variant": "#c9c5cf",

                        "secondary-fixed": "#b5f0ce",

                        "primary": "#605984",

                        "on-background": "#1f1b12",

                        "inverse-on-surface": "#f9f0e0",

                        "surface-container-highest": "#eae2d2",

                        "on-tertiary-fixed-variant": "#8c1900",

                        "surface": "#fff8f0",

                        "error": "#ba1a1a",

                        "primary-fixed-dim": "#cac0f2",

                        "inverse-primary": "#cac0f2",

                        "on-primary-fixed": "#1c153d",

                        "tertiary-container": "#ffc5b8",

                        "surface-container-high": "#f0e7d7",

                        "on-secondary-container": "#386f54"

                    },

                    "borderRadius": {

                        "DEFAULT": "0.25rem",

                        "lg": "0.5rem",

                        "xl": "0.75rem",

                        "full": "9999px"

                    },

                    "spacing": {

                        "margin-desktop": "48px",

                        "gutter": "24px",

                        "base-unit": "8px",

                        "margin-mobile": "20px"

                    },

                    "fontFamily": {

                        "headline-md": ["Syne"],

                        "label-bold": ["Plus Jakarta Sans"],

                        "body-lg": ["Plus Jakarta Sans"],

                        "body-md": ["Plus Jakarta Sans"],

                        "headline-lg": ["Syne"],

                        "accent-caption": ["Syne"],

                        "display-xl-mobile": ["Syne"],

                        "display-xl": ["Syne"]

                    },

                    "fontSize": {

                        "headline-md": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],

                        "label-bold": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "700"}],

                        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "500"}],

                        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],

                        "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "700"}],

                        "accent-caption": ["20px", {"lineHeight": "24px", "fontWeight": "600"}],

                        "display-xl-mobile": ["48px", {"lineHeight": "52px", "letterSpacing": "-0.02em", "fontWeight": "800"}],

                        "display-xl": ["84px", {"lineHeight": "90px", "letterSpacing": "-0.04em", "fontWeight": "800"}]

                    }

                },

            },

        }

    </script>

</head>

<body class="paper-texture min-h-screen flex flex-col font-body-md text-on-surface">

<!-- TopNavBar -->

<header class="sticky top-0 w-full z-50 bg-background border-b-2 border-ink-black shadow-[4px_4px_0px_#1A1712] flex justify-between items-center px-6 md:px-margin-desktop py-4">

<div class="font-headline-md text-headline-md font-bold text-ink-black tracking-tighter">

            Batch '26

        </div>

<nav class="hidden md:flex gap-8 items-center">

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold" href="#">Home</a>

<a class="text-tertiary border-b-4 border-tertiary pb-1 font-label-bold" href="#">Meet the Class</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold" href="#">Memories</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold" href="#">Gallery</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold" href="#">Thoughts Wall</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold" href="#">Guestbook</a>

</nav>

<button class="md:hidden">

<span class="material-symbols-outlined text-ink-black text-3xl">menu</span>

</button>

</header>

<main class="flex-grow w-full max-w-[1440px] mx-auto px-6 md:px-margin-desktop py-12 relative">

<!-- Header Section -->

<div class="mb-16 relative">

<div class="inline-block relative">

<h1 class="font-display-xl text-headline-lg md:text-display-xl text-ink-black leading-none mb-4">

                    Meet the Class

                </h1>

<div class="absolute -right-8 -top-8 floating-badge hidden lg:block">

<div class="w-24 h-24 bg-slime-lime border-2 border-ink-black rounded-full flex items-center justify-center text-center p-2 shadow-[4px_4px_0px_#1A1712] rotate-12">

<span class="font-label-bold text-[12px] leading-tight text-ink-black">BIOINFO<br/>LEGENDS</span>

</div>

</div>

</div>

<p class="font-accent-caption text-accent-caption text-tertiary italic">

                36 names, 1 unforgettable batch

            </p>

<!-- Search & Controls -->

<div class="mt-12 flex flex-col md:flex-row gap-6 items-center">

<div class="relative w-full md:w-1/2">

<input class="w-full h-14 bg-surface-container-low border-2 border-ink-black rounded-full px-12 focus:outline-none focus:ring-0 focus:shadow-[6px_6px_0px_#1A1712] transition-all shadow-[4px_4px_0px_#1A1712] font-body-md" placeholder="Search a classmate..." type="text"/>

<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-ink-black text-2xl">search</span>

</div>

<div class="flex flex-wrap gap-2">

<button class="px-6 py-2 bg-secondary-fixed text-on-secondary-fixed-variant border-2 border-ink-black rounded-full shadow-[3px_3px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all font-label-bold">Genomics</button>

<button class="px-6 py-2 bg-tertiary-fixed text-on-tertiary-fixed-variant border-2 border-ink-black rounded-full shadow-[3px_3px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all font-label-bold">Data Science</button>

<button class="px-6 py-2 bg-primary-container text-on-primary-container border-2 border-ink-black rounded-full shadow-[3px_3px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all font-label-bold">Pharma</button>

</div>

</div>

</div>

<!-- A-Z Quick Jump Sidebar (Sticky) -->

<div class="hidden lg:flex flex-col gap-1 fixed right-8 top-1/2 -translate-y-1/2 z-40 bg-surface-container border-2 border-ink-black p-2 shadow-[4px_4px_0px_#1A1712]">

<span class="font-label-bold text-[10px] text-center mb-1 border-b border-ink-black pb-1">JUMP</span>

<template id="alphabet-template">

<a class="w-6 h-6 flex items-center justify-center text-[11px] font-bold hover:bg-slime-lime transition-colors" href="#">A</a>

</template>

<script>

                const sidebar = document.querySelector('.lg\\:flex.flex-col.gap-1.fixed.right-8');

                const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

                alphabet.forEach(char => {

                    const link = document.createElement('a');

                    link.href = "#";

                    link.className = "w-6 h-6 flex items-center justify-center text-[11px] font-bold hover:bg-slime-lime transition-colors";

                    link.innerText = char;

                    sidebar.appendChild(link);

                });

            </script>

</div>

<!-- Grid Container -->

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-gutter gap-y-12 mb-20 relative">

<!-- DNA Squiggle Decorative Element -->

<div class="absolute -z-10 top-20 -left-10 opacity-20 pointer-events-none hidden xl:block">

<svg fill="none" height="600" viewbox="0 0 400 600" width="400" xmlns="http://www.w3.org/2000/svg">

<path d="M50 0C50 50 350 50 350 100C350 150 50 150 50 200C50 250 350 250 350 300C350 350 50 350 50 400" stroke="#1A1712" stroke-dasharray="10 10" stroke-width="2"></path>

</svg>

</div>

<!-- Student Card 1 -->

<div class="group cursor-pointer">

<div class="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-1 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative">

<!-- Washi Tape -->

<div class="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-8 bg-slime-lime/80 border border-ink-black/20 rotate-3 z-10 mix-blend-multiply"></div>

<div class="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="A professional yet charismatic studio portrait of a young man with a friendly smile, styled in a contemporary editorial aesthetic. The lighting is soft and high-key, highlighting clean lines. The background is a muted, warm cream color consistent with a modern light-mode UI design system. He is wearing a minimalist dark green shirt that contrasts perfectly with the pastel environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA7GYDobOLLMAH50qdMzvl4OqAUnRg6YHec-WNvcFEDGqJpXbhWFd-dp5Es5L_ZDNUMbme7kRrVqb2-P70IVyYPZpb_-YoiiRiVTzTjlgIywNomcHr0cX0v_LTXUJw_5e4-Wk1pKj1I1qFlMwQ3IjeUKSihz2qorzYzSbSJsWJbpi3IA2AEMi_sdTDF8UqfuFsYYwpQ7_NOQEbRLLoGYnp1TaenpCCopyjgD_XxWX9WuGDZi7F5e6dE90I30SXLL5D04lZZpvkhpQ"/>

</div>

<div class="space-y-2">

<h3 class="font-headline-md text-accent-caption text-ink-black">Aria Sterling</h3>

<p class="font-body-md text-ink-black/70 text-sm line-clamp-1 italic font-medium">"Solving the genome, one Python script at a time."</p>

<div class="flex gap-2 pt-2">

<span class="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-[12px] font-label-bold border border-ink-black">Ph.D. Genomics</span>

</div>

</div>

</div>

</div>

<!-- Student Card 2 -->

<div class="group cursor-pointer lg:mt-8">

<div class="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:-rotate-1 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative">

<!-- Washi Tape -->

<div class="absolute -top-4 right-4 w-16 h-8 bg-tertiary-container/80 border border-ink-black/20 -rotate-12 z-10 mix-blend-multiply"></div>

<div class="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="A portrait of a young woman with a confident expression and stylish glasses, captured in a bright, minimalist setting. The visual style is editorial and clean, featuring soft shadows and high-contrast details. The color palette incorporates soft lavenders and whites, aligning with a sophisticated pastel neo-brutalist aesthetic. Her attire is professional and chic, suitable for a future bioinformatics researcher." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1bAExcjnJkJfnJ8HGwxbODYdxoGkdO9hN6lR8bQH8YBVkQ1QfzgOVfSpX8Nm1qWzMgvkpF24TVir4Yf_fNoQ8pIL2O85qk_cMPUSlTLdjHGIADlCZSGN1GzhLoIMTOri0avVq0JdsmlelfkHCZqjCoIhVYoQSwqL5i18dWQuBwGPw-kIFXYcDA3dCBbfkfUMM9ptQl-YWUgIKAb-Um7CCr-hFFgvBoKwp4t3Zk5-JgafRIcgjnnCvV98Oc5w-xTcmMoBCiZ57kU4"/>

</div>

<div class="space-y-2">

<h3 class="font-headline-md text-accent-caption text-ink-black">Julian Chen</h3>

<p class="font-body-md text-ink-black/70 text-sm line-clamp-1 italic font-medium">"Machine learning enthusiast &amp; protein folding fan."</p>

<div class="flex gap-2 pt-2">

<span class="px-3 py-1 bg-primary-container text-on-primary-container rounded-full text-[12px] font-label-bold border border-ink-black">AI Researcher</span>

</div>

</div>

</div>

</div>

<!-- Student Card 3 -->

<div class="group cursor-pointer">

<div class="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-2 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative">

<!-- Washi Tape -->

<div class="absolute bottom-20 -left-2 w-16 h-6 bg-secondary-container/80 border border-ink-black/20 45deg z-10 mix-blend-multiply"></div>

<div class="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="A close-up studio photograph of a cheerful young individual with expressive features, shot with a professional high-key lighting setup that evokes a clean, laboratory-fresh aesthetic. The person is dressed in a vibrant yellow knit top, adding a pop of color to the neutral cream background. The overall mood is optimistic and bright, fitting a celebratory graduation class theme." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEXgY6HBbmzimTl5omYQ7ddTnuQ4DLp-2GQicdo60q7kMS1-0pGFnisSsUr8u7x4CIb-ulJuJ2rJbZHoA-VqzEpHk1L_vmJxNzcdcvhk2pOkPDreA6KO3aSAwSACXDjA9s1R-mMntkQtASpjjbgQfAXeG-w6CS2gmbTYNqXp4OyC12-q4xO1coJ0ScCnma7ZPmqJBaxclmIQBlOZthw4ZBGYs6KxQgs4j26Eucdn4xMm8wVDSOmEeST9UrCXggjhDU81vqQt_lKHo"/>

</div>

<div class="space-y-2">

<h3 class="font-headline-md text-accent-caption text-ink-black">Maya Rodriguez</h3>

<p class="font-body-md text-ink-black/70 text-sm line-clamp-1 italic font-medium">"Turning biological noise into meaningful data."</p>

<div class="flex gap-2 pt-2">

<span class="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-[12px] font-label-bold border border-ink-black">Data Analyst</span>

</div>

</div>

</div>

</div>

<!-- Student Card 4 -->

<div class="group cursor-pointer lg:mt-4">

<div class="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:-rotate-2 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative">

<div class="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="A portrait of a young male graduate looking thoughtfully away from the camera, set against a modern architectural background with clean lines and soft lighting. The style is sophisticated and high-end editorial, utilizing a color palette of deep navy and bright ivory. The composition is balanced and professional, embodying the transition from student to professional scientist." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcqPjAbKeHdhbKHHRK2Xvmvz4mKVpDI8pt32Hi6qn8DaXwTkfl1StQy8JYFND0-MrHd3TL04EcafBJjukbImnXNESBmLGl7hrqRNWTK3LqM9SzwbHHHU9nsAiUIGdDxgOcahyG0CzcvvOXx1CAJFUiW1lVsIz98nDoKpTsAKLEajrBbV-HL3HA0EORyIP7LrwdLA1YXb587r6t50o49MILSg0lKESaLH9AbJ1FSCMz145dQr1Z4Hw-GO0FDJ_SJA-30b6NW7_DMNo"/>

</div>

<div class="space-y-2">

<h3 class="font-headline-md text-accent-caption text-ink-black">Leo Thompson</h3>

<p class="font-body-md text-ink-black/70 text-sm line-clamp-1 italic font-medium">"CRISPR is my paintbrush, the cell is my canvas."</p>

<div class="flex gap-2 pt-2">

<span class="px-3 py-1 bg-secondary-fixed text-on-secondary-fixed-variant rounded-full text-[12px] font-label-bold border border-ink-black">Geneticist</span>

</div>

</div>

</div>

</div>

<!-- Student Card 5 (Repeated pattern for grid fill) -->

<div class="group cursor-pointer">

<div class="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-1 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative">

<div class="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="A professional portrait of a young scientist with a bright, engaged expression, wearing a minimalist white lab coat over casual attire. The lighting is diffused and modern, creating a welcoming and intelligent aura. The background is a soft pastel lavender, maintaining the cohesive design system's aesthetic of vibrant yet professional academia." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCudFb9R8b_vwbN0xBFva0ChNB26WXrv8P101xsBdcGhZ5qUb-NfjvfpDF5u_S--kCaHkPEQg3zwUZxy7FmSKngdx8r3kv67ZLuOohV6ewi5AiC_WKdPnzWpFj086txMcbCXzKJumctejFQ25BNxn_AQqmqnfv1V7OVxev2qIjRJwIQ7iZUH_xVHlMrSs2bR7fU9qRpPLWGjA88kueJ807uBvtrMRtlu8Wjd_7k5ATwHoqmnw7Q5lNMSFP_nIU9NlsKF-t0aMS_WrE"/>

</div>

<div class="space-y-2">

<h3 class="font-headline-md text-accent-caption text-ink-black">Elena Voss</h3>

<p class="font-body-md text-ink-black/70 text-sm line-clamp-1 italic font-medium">"Bridging the gap between code and life."</p>

<div class="flex gap-2 pt-2">

<span class="px-3 py-1 bg-primary-container text-on-primary-container rounded-full text-[12px] font-label-bold border border-ink-black">Biotech Dev</span>

</div>

</div>

</div>

</div>

<!-- Student Card 6 -->

<div class="group cursor-pointer lg:mt-12">

<div class="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:-rotate-3 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative">

<div class="absolute -top-2 -right-2 w-12 h-12 bg-slime-lime border-2 border-ink-black rounded-full flex items-center justify-center z-20">

<span class="material-symbols-outlined text-ink-black">dns</span>

</div>

<div class="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="An editorial-style headshot of a young student with a creative and edgy fashion sense, featuring bold colors and distinct textures. The lighting uses strong highlights to define features, set against a warm buttercream background. The aesthetic is Gen-Z professional, blending casual style with high-end digital photography techniques for a memorable visual impact." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5soLrJZHy42bmmOaWhZQuYN6pPjTjYQpEl6C623hiauwHU4qTJrICZ_4FxD3xbwLXZlFfJmb-Svm8dTJw9JFHMmxTBjwe4OGz1E1Rir396sx4FDqy5gyajq4AaZpmB7oPUsCyZgQcBvazunPYZAljqqThTPZPmBa4NCbcTVBSA1KTxXhLuN0Vdx8dY3sESlEvBbygk0OZjOvhvCMN1d-ZW-pWN87jhZO9TTRszRMVCz5w9mnfW5xuPPKnWzkJuVUJoeHs4Ye12Do"/>

</div>

<div class="space-y-2">

<h3 class="font-headline-md text-accent-caption text-ink-black">Sam Okoro</h3>

<p class="font-body-md text-ink-black/70 text-sm line-clamp-1 italic font-medium">"Always curious. Always sequence-driven."</p>

<div class="flex gap-2 pt-2">

<span class="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-[12px] font-label-bold border border-ink-black">MD-PhD Track</span>

</div>

</div>

</div>

</div>

<!-- Student Card 7 -->

<div class="group cursor-pointer">

<div class="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-1 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative">

<div class="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="A portrait of a young woman with a warm, authentic smile, positioned in a modern workspace with soft natural light streaming in. The image has a clean, airy feel with a focus on natural skin tones and textures. The background is slightly out of focus, featuring hints of green plants and modern furniture, reinforcing a healthy, balanced academic life." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ4D7g96nLhWh0uVLNkabTJhDCbn2NHb6q39HUv4p8v6GDr16A7PSoXz5rkpnHaBP72bzDw3pUreIRjE0S_r_JwfBUpGedTFT_mn0rmmD10pG7wKbsv7JPE-8isjec_poOfk-w47UKPQiMsgWe8WyZ-OODm2AlYilzMQ80-1a9M5lYR5BnK8G3xxWMeBUYdnLFi59H3EOQg5Y45TAQs_J82z5ouo-ooHMlMln4Ek0RgI9OYPtuvz9HpKsppVPQdpRDidT819eP1Cs"/>

</div>

<div class="space-y-2">

<h3 class="font-headline-md text-accent-caption text-ink-black">Ivy Nakamura</h3>

<p class="font-body-md text-ink-black/70 text-sm line-clamp-1 italic font-medium">"Statistics are just stories waiting to be told."</p>

<div class="flex gap-2 pt-2">

<span class="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-[12px] font-label-bold border border-ink-black">Statistician</span>

</div>

</div>

</div>

</div>

<!-- Student Card 8 -->

<div class="group cursor-pointer lg:mt-6">

<div class="bg-white border-2 border-ink-black p-4 pb-8 shadow-[4px_4px_0px_#1A1712] transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-1 group-hover:shadow-[8px_8px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none relative">

<div class="aspect-[4/5] w-full bg-surface-variant overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" data-alt="A professional portrait of a young man with a sharp, modern haircut and a focused expression. He is wearing a minimalist tech-wear jacket that aligns with a futuristic bioinformatics theme. The lighting is crisp and directional, casting subtle shadows that add depth. The background is a solid muted teal, complementing the neo-brutalist color palette of the website." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJiFLq6mcDW4jLCHpeYQFpJi69aUEcKmOMMhzMHbLMB2AiU5nQn1oHS6h9Z5kHEqulfQv9ydPpHhSj3aPdW4pcDkySkUm3ptPy_Qypm6h8S3fCbNQh1kOFASfhM7GZaXKEancYcApJ7_M2ZdzZwp3XM4ww7rMFeZElMeRsIOzDmUWOfYP5aN1J-axhPef-KDnJRGGQ4691JTI10c8Nr3afQyXiGHKzVJdoY48xiZMSDRCRlwO22n8hWU4sGqooPL-Zh-0UiS7P_VI"/>

</div>

<div class="space-y-2">

<h3 class="font-headline-md text-accent-caption text-ink-black">Noah Williams</h3>

<p class="font-body-md text-ink-black/70 text-sm line-clamp-1 italic font-medium">"Bio-inspired algorithms for a better world."</p>

<div class="flex gap-2 pt-2">

<span class="px-3 py-1 bg-primary-container text-on-primary-container rounded-full text-[12px] font-label-bold border border-ink-black">Software Eng</span>

</div>

</div>

</div>

</div>

</div>

<!-- Load More Section -->

<div class="flex justify-center mb-20">

<button class="group flex items-center gap-3 bg-slime-lime border-2 border-ink-black px-10 py-5 font-headline-md text-accent-caption shadow-[6px_6px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_#1A1712] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all">

                VIEW MORE CLASSMATES

                <span class="material-symbols-outlined group-hover:rotate-12 transition-transform">add_circle</span>

</button>

</div>

</main>

<!-- Footer -->

<footer class="bg-ink-black text-surface-container-low border-t-2 border-ink-black w-full mt-auto py-16 px-6 md:px-margin-desktop">

<div class="max-w-[1440px] mx-auto flex flex-col items-center text-center gap-10">

<div class="font-headline-md text-headline-md text-surface-container-low tracking-tighter">

                Batch '26

            </div>

<nav class="flex flex-wrap justify-center gap-x-8 gap-y-4">

<a class="font-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Home</a>

<a class="font-body-md text-slime-lime underline transition-colors" href="#">Meet the Class</a>

<a class="font-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Memories</a>

<a class="font-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Gallery</a>

<a class="font-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Thoughts Wall</a>

<a class="font-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Guestbook</a>

</nav>

<div class="flex gap-6">

<a class="w-12 h-12 border border-surface-container-low/30 rounded-full flex items-center justify-center hover:bg-surface-container-low hover:text-ink-black transition-all" href="#">

<span class="material-symbols-outlined">link</span>

</a>

<a class="w-12 h-12 border border-surface-container-low/30 rounded-full flex items-center justify-center hover:bg-surface-container-low hover:text-ink-black transition-all" href="#">

<span class="material-symbols-outlined">school</span>

</a>

<a class="w-12 h-12 border border-surface-container-low/30 rounded-full flex items-center justify-center hover:bg-surface-container-low hover:text-ink-black transition-all" href="#">

<span class="material-symbols-outlined">mail</span>

</a>

</div>

<div class="pt-10 border-t border-surface-container-low/20 w-full font-body-md text-surface-container-low/60 text-sm">

                © Class of 2026 • BS Bioinformatics • All Rights Reserved

            </div>

</div>

</footer>

<script>

        // Micro-interactions for hover lifting

        document.querySelectorAll('.group.cursor-pointer').forEach(card => {

            card.addEventListener('mouseenter', () => {

                const inner = card.querySelector('.bg-white');

                // Additional rotation logic if desired per card

            });

        });



        // Search bar interaction

        const searchInput = document.querySelector('input[type="text"]');

        searchInput.addEventListener('focus', () => {

            searchInput.parentElement.classList.add('scale-[1.02]');

        });

        searchInput.addEventListener('blur', () => {

            searchInput.parentElement.classList.remove('scale-[1.02]');

        });

    </script>

</body></html>







STUDENT PROFILE SECTION 



updated student profile section   <!DOCTYPE html><html class="scroll-smooth" lang="en" style=""><head>

<meta charset="utf-8">

<meta content="width=device-width, initial-scale=1.0" name="viewport">

<title>Archive 2026 | Student Profile</title>

<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&amp;family=Caveat:wght@400;700&amp;display=swap" rel="stylesheet">

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">

<script id="tailwind-config">

      tailwind.config = {

        darkMode: "class",

        theme: {

          extend: {

            "colors": {

                    "secondary": "#605984",

                    "on-secondary-fixed-variant": "#48416b",

                    "on-error": "#ffffff",

                    "on-secondary-fixed": "#1c153d",

                    "tertiary-fixed": "#b5f0ce",

                    "tertiary-fixed-dim": "#99d3b3",

                    "surface-container-lowest": "#ffffff",

                    "surface-bright": "#fff8f0",

                    "surface-container-highest": "#eae2d2",

                    "tertiary-container": "#6ea688",

                    "secondary-fixed": "#e6deff",

                    "surface-variant": "#eae2d2",

                    "surface-container-low": "#fcf3e3",

                    "surface-container": "#f6eddd",

                    "on-surface": "#1f1b12",

                    "surface-dim": "#e2d9ca",

                    "tertiary": "#32694e",

                    "on-primary-fixed-variant": "#8c1900",

                    "primary-fixed-dim": "#ffb4a3",

                    "inverse-surface": "#343025",

                    "outline": "#8d716a",

                    "on-primary": "#ffffff",

                    "inverse-on-surface": "#f9f0e0",

                    "secondary-container": "#d5cbfe",

                    "on-secondary": "#ffffff",

                    "surface-container-high": "#f0e7d7",

                    "error": "#ba1a1a",

                    "on-tertiary-fixed-variant": "#175038",

                    "surface-tint": "#ae3115",

                    "outline-variant": "#e1bfb8",

                    "background": "#fff8f0",

                    "on-tertiary": "#ffffff",

                    "secondary-fixed-dim": "#cac0f2",

                    "surface": "#fff8f0",

                    "on-primary-fixed": "#3d0600",

                    "on-primary-container": "#661000",

                    "primary-container": "#ff6b4a",

                    "on-tertiary-fixed": "#002113",

                    "on-tertiary-container": "#003a25",

                    "on-error-container": "#93000a",

                    "primary-fixed": "#ffdad2",

                    "on-background": "#1f1b12",

                    "primary": "#ae3115",

                    "error-container": "#ffdad6",

                    "inverse-primary": "#ffb4a3",

                    "on-surface-variant": "#59413c",

                    "on-secondary-container": "#5b547f"

            },

            "borderRadius": {

                    "DEFAULT": "0.125rem",

                    "lg": "0.25rem",

                    "xl": "0.5rem",

                    "full": "0.75rem"

            },

            "spacing": {

                    "gutter": "24px",

                    "stack-md": "24px",

                    "margin-desktop": "64px",

                    "unit": "4px",

                    "stack-lg": "48px",

                    "stack-sm": "12px",

                    "margin-mobile": "16px"

            },

            "fontFamily": {

                    "headline-lg": ["Plus Jakarta Sans"],

                    "body-md": ["Plus Jakarta Sans"],

                    "headline-lg-mobile": ["Plus Jakarta Sans"],

                    "body-lg": ["Plus Jakarta Sans"],

                    "headline-md": ["Plus Jakarta Sans"],

                    "display-xl": ["Plus Jakarta Sans"],

                    "caption-hand": ["Caveat"],

                    "label-sm": ["Plus Jakarta Sans"]

            },

            "fontSize": {

                    "headline-lg": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800"}],

                    "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}],

                    "headline-lg-mobile": ["32px", {"lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "800"}],

                    "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "500"}],

                    "headline-md": ["24px", {"lineHeight": "1.3", "fontWeight": "700"}],

                    "display-xl": ["72px", {"lineHeight": "1.1", "letterSpacing": "-0.04em", "fontWeight": "800"}],

                    "caption-hand": ["20px", {"lineHeight": "1.2", "fontWeight": "400"}],

                    "label-sm": ["12px", {"lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "700"}]

            }

          },

        },

      }

    </script>

<style>

        .neo-shadow { box-shadow: 4px 4px 0px #1f1b12; }

        .neo-shadow-sm { box-shadow: 2px 2px 0px #1f1b12; }

        .neo-shadow-hover:hover { 

            box-shadow: 2px 2px 0px #1f1b12; 

            transform: translate(2px, 2px); 

        }

        .grain-overlay {

            position: fixed;

            inset: 0;

            z-index: 50;

            pointer-events: none;

            background-image: url("https://www.transparenttextures.com/patterns/felt.png");

            opacity: 0.08;

        }

        .washi-tape {

            background-color: rgba(255, 107, 74, 0.4);

            backdrop-filter: blur(1px);

            transform: rotate(-3deg);

        }

        .tape-corner {

            background-color: rgba(181, 240, 206, 0.6);

            width: 60px;

            height: 24px;

        }

        input[type=range]::-webkit-slider-thumb {

            -webkit-appearance: none;

            height: 24px;

            width: 24px;

            border-radius: 50%;

            background: #ff6b4a;

            cursor: pointer;

            border: 2.5px solid #1f1b12;

            box-shadow: 2px 2px 0px #1f1b12;

        }

        .sticker-rotate:hover { transform: scale(1.1) rotate(5deg); }

        .active-nav-underline { border-bottom: 2px solid #ae3115; padding-bottom: 4px; }

    </style>

</head>

<body class="bg-background text-on-background font-body-md selection:bg-primary-container selection:text-white overflow-x-hidden" style="background-color: rgb(250, 241, 225);">

<div class="grain-overlay"></div>

<!-- Navigation Shell -->

<header class="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-8 max-w-container-max mx-auto bg-transparent relative z-40">

<div class="font-headline-md text-headline-md text-text-primary dark:text-surface-white font-extrabold tracking-tighter">

            ARCHIVE 2026

        </div>

<nav class="hidden md:flex gap-stack-md">

<a class="font-label-sm text-label-sm tracking-[0.1em] text-text-secondary dark:text-text-muted hover:text-primary transition-colors duration-300" href="#">MEET THE CLASS</a>

<a class="font-label-sm text-label-sm tracking-[0.1em] text-text-secondary dark:text-text-muted hover:text-primary transition-colors duration-300" href="#">MEMORY VAULT</a>

<a class="font-label-sm text-label-sm tracking-[0.1em] text-primary border-b border-primary pb-1" href="#">THOUGHTS WALL</a>

</nav>

<button class="md:hidden">

<span class="material-symbols-outlined text-on-background">menu</span>

</button>

</header>

<main class="max-w-[1400px] mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg grid grid-cols-1 lg:grid-cols-12 gap-stack-lg relative">

<!-- Left Panel: Sticky Info -->

<aside class="lg:col-span-5 lg:sticky lg:top-24 h-fit">

<div class="relative group">

<!-- Polaroid Frame -->

<div class="bg-surface-container-lowest p-gutter neo-shadow border-[2.5px] border-on-background rotate-[-1.5deg] group-hover:rotate-[0deg] transition-all duration-300">

<!-- Washi Tape Decor -->

<div class="absolute -top-4 left-1/2 -translate-x-1/2 washi-tape px-8 py-1 font-caption-hand text-on-primary-container z-10">

                        Batch of '26

                    </div>

<div class="aspect-square bg-surface-container overflow-hidden border-2 border-on-background mb-stack-sm">

<img class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" data-alt="A cinematic, high-contrast portrait of a college senior with a warm, nostalgic light-mode aesthetic. The student is smiling genuinely against a blurred campus library background. The colors are dominated by warm cream and sunset coral tones, matching a scrapbook theme. Soft shadows and a film-grain texture give it a timeless editorial feel." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnIoDhwuNYg1b_lAjAEnY5mzdNpkAIZizYq5SNDas9IApKBDNPup4iJkWBSD6gvtFJ5jw7oSt2G3NqDynPGYcZAhjlk663A9k1k66mr9uhlIHAjSF5gJU7hzINYYf7W9J_MVQhyxiYHtg8CvUmj-copWT-nsfX8vbmjHUcb-1vTIzwvqk1mx5Ej5Cv0jiZYzLBv7qMbws2n7zHk3y95TTGJYEK_gm9NJDjHpUO9IboZlk5zAQNMFIw7TfLxN9293FfY2O1BKTYwtI">

</div>

<div class="pt-stack-sm text-center">

<h1 class="font-display-xl text-[56px] leading-[0.9] text-on-background mb-unit uppercase">JORDAN CHEN</h1>

<p class="font-label-sm text-label-sm text-primary tracking-widest font-bold">REG ID: #A26-9921</p>

</div>

</div>

<!-- Social/Contact Drawer -->

<div class="mt-stack-md flex justify-center gap-stack-sm">

<a class="w-12 h-12 flex items-center justify-center bg-surface-container-lowest border-2 border-on-background neo-shadow-sm hover:translate-y-[-2px] hover:translate-x-[-2px] transition-transform" href="#">

<span class="material-symbols-outlined text-on-background" data-icon="alternate_email">alternate_email</span>

</a>

<a class="w-12 h-12 flex items-center justify-center bg-tertiary-fixed border-2 border-on-background neo-shadow-sm hover:translate-y-[-2px] hover:translate-x-[-2px] transition-transform" href="#">

<span class="material-symbols-outlined text-on-background" data-icon="share">share</span>

</a>

<a class="w-12 h-12 flex items-center justify-center bg-secondary-container border-2 border-on-background neo-shadow-sm hover:translate-y-[-2px] hover:translate-x-[-2px] transition-transform" href="#">

<span class="material-symbols-outlined text-on-background" data-icon="link">link</span>

</a>

</div>

</div>

</aside>

<!-- Right Panel: Scrollable Content -->

<section class="lg:col-span-7 space-y-stack-lg">

<!-- Chapter Beats -->

<div class="space-y-stack-md">

<div class="flex items-center gap-stack-sm">

<span class="bg-primary-container text-white font-label-sm px-2 py-1 rounded-sm border-2 border-on-background">01</span>

<h2 class="font-headline-md text-headline-md">THE STORY</h2>

</div>

<div class="relative pl-gutter border-l-2 border-on-background/20 space-y-stack-md">

<!-- Beat 1 -->

<div class="bg-surface-container-low p-gutter border-2 border-on-background neo-shadow relative sticker-rotate transition-all duration-300" style="background-color: rgb(225, 240, 255); color: rgb(0, 31, 63);">

<div class="absolute -top-3 -right-3 w-10 h-10 bg-primary-container rounded-full flex items-center justify-center border-2 border-on-background">

<span class="material-symbols-outlined text-white text-sm" data-icon="star" data-weight="fill" style="font-variation-settings: 'FILL' 1;">star</span>

</div>

<h3 class="font-headline-md text-headline-md text-primary mb-2 italic">The Beginning</h3>

<p class="font-body-md text-on-surface">Walked into the main auditorium with a oversized backpack and a lot of nerves. Didn't know then that this place would become home for four years.</p>

</div>

<!-- Beat 2 -->

<div class="bg-surface-container-low p-gutter border-2 border-on-background neo-shadow relative hover:-rotate-1 transition-all duration-300" style="background-color: rgb(243, 225, 255); color: rgb(75, 0, 130);">

<h3 class="font-headline-md text-headline-md text-primary mb-2 italic">The Pivot</h3>

<p class="font-body-md text-on-surface">Switched majors from Economics to Interactive Design after the second-year hackathon. Best decision I ever made for my sanity and my future.</p>

</div>

</div>

</div>

<!-- Then vs Now Growth Slider -->

<div class="bg-surface-container p-gutter border-[2.5px] border-on-background neo-shadow">

<div class="flex justify-between items-center mb-gutter">

<h2 class="font-headline-md text-headline-md uppercase tracking-tight">GROWTH ARC</h2>

</div>

<div class="relative w-full aspect-[16/9] overflow-hidden border-2 border-on-background bg-surface-dim group/slider">

<!-- 2022 Image (Bottom) -->

<div class="absolute inset-0 z-0">

<img alt="2022 Portrait" class="w-full h-full object-cover" src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg">

</div>

<!-- 2026 Image (Top, Clipped) -->

<div class="absolute inset-0 z-10 overflow-hidden" id="comparison-overlay" style="width: 50%;">

<img alt="2026 Portrait" class="w-full h-full object-cover max-w-none" src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg" style="width: 200%;">

</div>

<!-- Draggable Divider -->

<div class="absolute top-0 bottom-0 z-20 w-1 bg-on-background cursor-ew-resize" id="comparison-handle" style="left: 50%;">

<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary-container border-2 border-on-background rounded-full neo-shadow-sm flex items-center justify-center">

<span class="material-symbols-outlined text-white text-sm">unfold_more</span>

</div>

</div>

<!-- Labels -->

<div class="absolute top-4 left-4 z-30 bg-on-background text-white font-label-sm px-2 py-0.5 pointer-events-none">2026</div>

<div class="absolute top-4 right-4 z-30 bg-primary-container text-white font-label-sm px-2 py-0.5 pointer-events-none">2022</div>

<!-- Hidden Input for Logic -->

<input class="absolute inset-0 opacity-0 cursor-pointer z-40" max="100" min="0" oninput="const val = this.value; document.getElementById('comparison-overlay').style.width = val + '%'; document.getElementById('comparison-handle').style.left = val + '%';" type="range" value="50">

</div>

<p class="font-caption-hand text-caption-hand text-primary mt-2 text-right">Slide to see the growth</p>

</div>

<!-- Memory Sticky Note & Skills -->

<div class="grid grid-cols-1 md:grid-cols-2 gap-stack-md">

<!-- Sticky Note -->

<div class="bg-secondary-container p-gutter border-2 border-on-background neo-shadow rotate-2 hover:rotate-0 transition-transform duration-300 relative" style="background-color: rgb(254, 242, 186);">

<div class="tape-corner absolute -top-3 left-1/2 -translate-x-1/2"></div>

<h3 class="font-headline-md text-headline-md mb-2 text-on-secondary-container">CORE MEMORY</h3>

<p class="font-caption-hand text-caption-hand text-on-secondary-container leading-tight">

                        Late nights at "The Bean" coffee house, finishing the final project with 3 cups of espresso and 4 best friends. We laughed until we cried at 3 AM.

                    </p>

</div>

<!-- Skills & Goals -->

<div class="bg-surface-container-low p-gutter border-[2.5px] border-on-background neo-shadow -rotate-1 hover:rotate-0 transition-transform duration-300" style="background-color: rgb(225, 255, 240); color: rgb(1, 50, 32);">

<h3 class="font-display-xl text-headline-lg mb-stack-sm uppercase leading-none">THE VISION: 2031</h3>

<p class="font-body-md text-on-surface mb-gutter">

    Leading a research lab focused on genomic architecture in Zurich, bridging the gap between interactive design and bioinformatics to visualize complex DNA structures.

  </p>

<div class="flex flex-wrap gap-2">

<span class="bg-tertiary-fixed font-label-sm text-label-sm px-3 py-1 border-2 border-on-background">PRINCIPAL SCIENTIST</span>

<span class="bg-primary-fixed font-label-sm text-label-sm px-3 py-1 border-2 border-on-background">PHD GRADUATE</span>

<span class="bg-secondary-fixed font-label-sm text-label-sm px-3 py-1 border-2 border-on-background">TECH LEAD</span>

</div>

</div>

</div>

<!-- Sticker Wall -->

<div class="relative py-stack-lg">

<h2 class="font-headline-md text-headline-md mb-stack-md flex items-center gap-2">

                    ACHIEVEMENT UNLOCKED

                    <span class="material-symbols-outlined text-primary-container" data-icon="trophy">trophy</span>

</h2>

<div class="flex flex-wrap gap-stack-md">

<!-- Sticker 1 -->

<div class="sticker-rotate w-24 h-24 bg-tertiary-fixed-dim rounded-full border-2 border-on-background neo-shadow-sm flex flex-col items-center justify-center p-2 text-center rotate-[-10deg]">

<span class="material-symbols-outlined text-on-tertiary-fixed-variant mb-1" data-icon="workspace_premium" data-weight="fill" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>

<p class="text-[10px] font-bold leading-none uppercase">Dean's List x4</p>

</div>

<!-- Sticker 2 -->

<div class="sticker-rotate w-24 h-24 bg-primary-container rounded-sm border-2 border-on-background neo-shadow-sm flex flex-col items-center justify-center p-2 text-center rotate-[15deg]">

<span class="material-symbols-outlined text-white mb-1" data-icon="volunteer_activism">volunteer_activism</span>

<p class="text-[10px] font-bold leading-none uppercase text-white">Class Mentor</p>

</div>

<!-- Sticker 3 -->

<div class="sticker-rotate w-24 h-24 bg-secondary-container rounded-full border-2 border-on-background neo-shadow-sm flex flex-col items-center justify-center p-2 text-center rotate-[-5deg]">

<span class="material-symbols-outlined text-on-secondary-container mb-1" data-icon="sports_soccer">sports_soccer</span>

<p class="text-[10px] font-bold leading-none uppercase">Varsity Captain</p>

</div>

<!-- Sticker 4 -->

<div class="sticker-rotate w-24 h-24 bg-tertiary-fixed rounded-full border-2 border-on-background neo-shadow-sm flex flex-col items-center justify-center p-2 text-center rotate-[8deg]">

<span class="material-symbols-outlined text-on-tertiary-fixed-variant mb-1" data-icon="code">code</span>

<p class="text-[10px] font-bold leading-none uppercase">Hack Winner</p>

</div>

</div>

</div>

<!-- Navigation Footer -->

<div class="flex justify-between items-center py-stack-lg border-t-[2.5px] border-on-background">

<a class="flex items-center gap-2 group" href="#">

<span class="material-symbols-outlined group-hover:-translate-x-1 transition-transform" data-icon="arrow_back">arrow_back</span>

<div class="flex flex-col">

<span class="font-label-sm text-[10px] text-text-muted">PREVIOUS MATE</span>

<span class="font-headline-md text-body-lg uppercase font-black">AMARA SINGH</span>

</div>

</a>

<a class="flex items-center gap-2 group text-right" href="#">

<div class="flex flex-col">

<span class="font-label-sm text-[10px] text-text-muted">NEXT MATE</span>

<span class="font-headline-md text-body-lg uppercase font-black">LEO VAZQUEZ</span>

</div>

<span class="material-symbols-outlined group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>

</a>

</div>

</section>

</main>

<!-- Footer Shell -->

<footer class="w-full py-gutter px-margin-mobile md:px-margin-desktop flex justify-center items-center bg-background border-t border-border-hairline relative z-40">

<div class="font-code-sm text-code-sm text-text-muted flex items-center gap-2">

            MADE WITH LOVE BY THE BATCH <span class="text-primary-container">·</span> 2026

        </div>

</footer>

<!-- FAB for Back to Top -->

<button class="fixed bottom-margin-mobile right-margin-mobile w-14 h-14 bg-primary-container text-white border-[2.5px] border-on-background neo-shadow hover:translate-x-0.5 hover:translate-y-0.5 transition-transform flex items-center justify-center z-50" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">

<span class="material-symbols-outlined" data-icon="arrow_upward">arrow_upward</span>

</button>

<script>

        // Growth Slider Logic

        const slider = document.getElementById('growth-slider');

        const nowImage = document.getElementById('now-image');



        slider.addEventListener('input', (e) => {

            const value = e.target.value;

            // Map 0-100 to 1-0 opacity

            nowImage.style.opacity = (100 - value) / 100;

        });



        // Add subtle background movement on mouse move for "Analog" feel

        document.addEventListener('mousemove', (e) => {

            const moveX = (e.clientX - window.innerWidth / 2) * 0.005;

            const moveY = (e.clientY - window.innerHeight / 2) * 0.005;

            document.body.style.backgroundPosition = `${moveX}px ${moveY}px`;

        });

    </script>









</body></html>









CORE MEMORIES 





memories  memory archive page 1  <!DOCTYPE html>



<html class="scroll-smooth" lang="en"><head>

<meta charset="utf-8"/>

<meta content="width=device-width, initial-scale=1.0" name="viewport"/>

<title>Memories | Batch '26 BS Bioinformatics</title>

<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@100..900&family=Syne:wght@100..900&display=swap" rel="stylesheet"/>

<!-- Tailwind Configuration -->

<script id="tailwind-config">

      tailwind.config = {

        darkMode: "class",

        theme: {

          extend: {

            "colors": {

                    "tertiary-fixed-dim": "#ffb4a3",

                    "on-error-container": "#93000a",

                    "on-tertiary-fixed": "#3d0600",

                    "on-error": "#ffffff",

                    "on-tertiary-container": "#a82d11",

                    "background": "#fff8f0",

                    "outline": "#79767f",

                    "slime-lime": "#DCFF5C",

                    "inverse-surface": "#343025",

                    "secondary-container": "#b5f0ce",

                    "error-container": "#ffdad6",

                    "surface-container-lowest": "#ffffff",

                    "on-primary-fixed-variant": "#48416b",

                    "on-primary-container": "#5c5580",

                    "surface-variant": "#eae2d2",

                    "tertiary": "#ae3115",

                    "on-primary": "#ffffff",

                    "secondary": "#32694e",

                    "secondary-fixed-dim": "#99d3b3",

                    "tertiary-fixed": "#ffdad2",

                    "paper-grain": "#E8E0D1",

                    "surface-dim": "#e2d9ca",

                    "on-secondary-fixed": "#002113",

                    "surface-container-low": "#fcf3e3",

                    "ink-black": "#1A1712",

                    "on-secondary": "#ffffff",

                    "surface-tint": "#605984",

                    "primary-fixed": "#e6deff",

                    "on-surface": "#1f1b12",

                    "on-surface-variant": "#48454e",

                    "on-tertiary": "#ffffff",

                    "primary-container": "#d6ccff",

                    "surface-container": "#f6eddd",

                    "surface-bright": "#fff8f0",

                    "on-secondary-fixed-variant": "#175038",

                    "outline-variant": "#c9c5cf",

                    "secondary-fixed": "#b5f0ce",

                    "primary": "#605984",

                    "on-background": "#1f1b12",

                    "inverse-on-surface": "#f9f0e0",

                    "surface-container-highest": "#eae2d2",

                    "on-tertiary-fixed-variant": "#8c1900",

                    "surface": "#fff8f0",

                    "error": "#ba1a1a",

                    "primary-fixed-dim": "#cac0f2",

                    "inverse-primary": "#cac0f2",

                    "on-primary-fixed": "#1c153d",

                    "tertiary-container": "#ffc5b8",

                    "surface-container-high": "#f0e7d7",

                    "on-secondary-container": "#386f54"

            },

            "borderRadius": {

                    "DEFAULT": "0.25rem",

                    "lg": "0.5rem",

                    "xl": "0.75rem",

                    "full": "9999px"

            },

            "spacing": {

                    "margin-desktop": "48px",

                    "gutter": "24px",

                    "base-unit": "8px",

                    "margin-mobile": "20px"

            },

            "fontFamily": {

                    "headline-md": ["Syne"],

                    "label-bold": ["Plus Jakarta Sans"],

                    "body-lg": ["Plus Jakarta Sans"],

                    "body-md": ["Plus Jakarta Sans"],

                    "headline-lg": ["Syne"],

                    "accent-caption": ["Syne"],

                    "display-xl-mobile": ["Syne"],

                    "display-xl": ["Syne"]

            },

            "fontSize": {

                    "headline-md": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],

                    "label-bold": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "700"}],

                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "500"}],

                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],

                    "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "700"}],

                    "accent-caption": ["20px", {"lineHeight": "24px", "fontWeight": "600"}],

                    "display-xl-mobile": ["48px", {"lineHeight": "52px", "letterSpacing": "-0.02em", "fontWeight": "800"}],

                    "display-xl": ["84px", {"lineHeight": "90px", "letterSpacing": "-0.04em", "fontWeight": "800"}]

            }

          },

        },

      }

    </script>

<style>

        body {

            background-color: #fff8f0;

            position: relative;

        }

        

        /* Grainy texture overlay */

        body::after {

            content: "";

            position: fixed;

            top: 0;

            left: 0;

            width: 100%;

            height: 100%;

            pointer-events: none;

            background-image: url("https://www.transparenttextures.com/patterns/felt.png");

            opacity: 0.05;

            z-index: 9999;

        }



        .neo-shadow {

            box-shadow: 4px 4px 0px #1A1712;

        }



        .neo-shadow-hover:hover {

            box-shadow: 8px 8px 0px #1A1712;

            transform: translate(-2px, -2px) rotate(1deg);

        }



        .neo-shadow-hover:nth-child(even):hover {

            transform: translate(-2px, -2px) rotate(-1deg);

        }



        .neo-press:active {

            box-shadow: 0px 0px 0px #1A1712;

            transform: translate(4px, 4px);

        }



        .masonry-container {

            column-count: 1;

            column-gap: 24px;

        }

        @media (min-width: 768px) {

            .masonry-container { column-count: 2; }

        }

        @media (min-width: 1024px) {

            .masonry-container { column-count: 3; }

        }



        .masonry-item {

            display: inline-block;

            width: 100%;

            margin-bottom: 24px;

        }



        .washi-tape {

            position: absolute;

            width: 80px;

            height: 25px;

            background-color: rgba(220, 255, 92, 0.8); /* Slime Lime with transparency */

            transform: rotate(-5deg);

            z-index: 10;

            top: -10px;

            left: 20%;

            box-shadow: 2px 2px 5px rgba(0,0,0,0.05);

        }



        .washi-tape-alt {

            background-color: rgba(181, 240, 206, 0.8); /* Mint Green */

            transform: rotate(3deg);

            left: auto;

            right: 15%;

            top: -12px;

        }

    </style>

</head>

<body class="font-body-md text-ink-black min-h-screen flex flex-col">

<!-- TopNavBar -->

<nav class="sticky top-0 w-full flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 z-50 bg-background border-b-2 border-ink-black shadow-[4px_4px_0px_#1A1712]">

<div class="font-headline-md text-headline-md font-bold text-ink-black">Batch '26</div>

<!-- Desktop Nav -->

<div class="hidden md:flex gap-8">

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold text-label-bold" href="#">Home</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold text-label-bold" href="#">Meet the Class</a>

<a class="text-tertiary border-b-4 border-tertiary pb-1 font-label-bold text-label-bold" href="#">Memories</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold text-label-bold" href="#">Gallery</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold text-label-bold" href="#">Thoughts Wall</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-label-bold text-label-bold" href="#">Guestbook</a>

</div>

<!-- Mobile Menu Toggle -->

<button class="md:hidden flex items-center justify-center p-2 neo-shadow border-2 border-ink-black bg-slime-lime">

<span class="material-symbols-outlined">menu</span>

</button>

</nav>

<main class="flex-grow w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-12">

<!-- Header Section -->

<header class="mb-12 relative">

<div class="absolute -top-10 -left-6 opacity-20 pointer-events-none hidden md:block">

<svg height="200" viewbox="0 0 200 200" width="200">

<path class="text-ink-black" d="M10,100 Q50,50 100,100 T190,100" fill="none" stroke="currentColor" stroke-width="2"></path>

<path class="text-ink-black" d="M10,110 Q50,60 100,110 T190,110" fill="none" stroke="currentColor" stroke-width="2"></path>

</svg>

</div>

<h1 class="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl mb-2 tracking-tighter">Memories</h1>

<p class="font-accent-caption text-accent-caption text-tertiary max-w-2xl">The moments that made the batch — from long lab nights to the loudest graduation cheers.</p>

</header>

<!-- Filter Chips -->

<div class="flex flex-wrap gap-4 mb-16 overflow-x-auto pb-4 no-scrollbar">

<button class="px-6 py-2 bg-slime-lime border-2 border-ink-black neo-shadow font-label-bold text-label-bold hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px]">

                Year 1

            </button>

<button class="px-6 py-2 bg-surface-container-low border-2 border-ink-black neo-shadow font-label-bold text-label-bold hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px]">

                Year 2

            </button>

<button class="px-6 py-2 bg-surface-container-low border-2 border-ink-black neo-shadow font-label-bold text-label-bold hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px]">

                Year 3

            </button>

<button class="px-6 py-2 bg-surface-container-low border-2 border-ink-black neo-shadow font-label-bold text-label-bold hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px]">

                Year 4

            </button>

<button class="px-6 py-2 bg-tertiary-fixed border-2 border-ink-black neo-shadow font-label-bold text-label-bold hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:translate-x-[4px] active:translate-y-[4px] ml-auto">

<span class="material-symbols-outlined align-middle mr-1">sort</span> Sort By

            </button>

</div>

<!-- Masonry Grid -->

<div class="masonry-container">

<!-- Memory Card 1 -->

<div class="masonry-item">

<article class="relative bg-white border-2 border-ink-black p-4 pt-10 neo-shadow neo-shadow-hover transition-all duration-300 group">

<div class="washi-tape"></div>

<div class="relative overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-auto aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A nostalgic photo of students gathered around a DNA sequencer in a high-tech bioinformatics lab. The lighting is warm and cinematic, capturing focused expressions and a sense of shared discovery. The overall aesthetic is editorial and scrapbook-like, with subtle paper textures and a vibrant, warm color palette of coral and soft yellows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCFQ2oAhaKk_RX5WGUmvadDXe3oQhpqfbdKVQs8JEOSthGyPGNv6KQ4w4opmDEVIGMCk41f-LvLzqfveOI4v7JeyPkF4N1mIYZbikDNdissVKJly3Yl-K2Q7vs55vJYsnc7dAzH9W59obXQ2RZWB4IjpJz3jKivpmQvlwF34PM9iMFEph5ETK5Fx0H2lX-XYGOqw75yiKJ89bU09A73J5Jwt370GLlQO9fzr9oh2Ja5irYvQN8HBBYOTwkZh_7gtoYu6NZ3ETwa4M"/>

</div>

<h3 class="font-headline-md text-[24px] leading-tight mb-2 uppercase italic">Sequencing All Night</h3>

<p class="font-body-md text-body-md text-ink-black/80 mb-4">That time the whole batch stayed in the computational lab until 4 AM trying to fix a single line of Python. Coffee was our only fuel.</p>

<div class="flex justify-between items-center">

<span class="bg-slime-lime border-2 border-ink-black px-3 py-1 font-label-bold text-[12px]">YEAR 1</span>

<span class="font-label-bold text-ink-black/40 text-[12px]">NOV 2022</span>

</div>

</article>

</div>

<!-- Memory Card 2 -->

<div class="masonry-item">

<article class="relative bg-white border-2 border-ink-black p-4 pt-10 neo-shadow neo-shadow-hover transition-all duration-300 group">

<div class="washi-tape washi-tape-alt"></div>

<div class="relative overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-auto aspect-square object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A candid shot of a university courtyard during a sunny afternoon, with students laughing and having a picnic. The mood is joyful and relaxed, with a bright summer light that highlights vibrant colors. The style is like a physical Polaroid photograph with a wide white margin at the bottom, fitting a pastel neo-brutalist scrapbook design." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcTy6UE9tte3DM9Val3ipegQUr_GtxDI5KFFZHAX-PUncL1dpDGzbyL0dwpF3Twvw9SzilZVQDctV5pGkCqzRKP8eEI6oSTX2jO5Ke3kbKj2quMMqZy8Ff6bdLwcxSpVNY5HBYN01QgvVvF6Tz8IVQFkEcTij0BdGE5LCPtxDe380baaTCO7Vz-i4vkH8d2N0QJbOYPHWtWOZS9R0hDUZ1_ZN0M-XaOmRbBPy_ixqd_ax7R_IB83SoQzRCkoS7JbU35gNAt7wAEcE"/>

</div>

<h3 class="font-headline-md text-[24px] leading-tight mb-2 uppercase">Summer Picnic</h3>

<p class="font-body-md text-body-md text-ink-black/80 mb-4">Celebrating the end of finals with the most chaotic potluck lunch the science department has ever seen.</p>

<div class="flex justify-between items-center">

<span class="bg-secondary-container border-2 border-ink-black px-3 py-1 font-label-bold text-[12px]">YEAR 2</span>

<span class="font-label-bold text-ink-black/40 text-[12px]">MAY 2024</span>

</div>

</article>

</div>

<!-- Memory Card 3 -->

<div class="masonry-item">

<article class="relative bg-white border-2 border-ink-black p-4 pt-10 neo-shadow neo-shadow-hover transition-all duration-300 group">

<div class="washi-tape"></div>

<div class="relative overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-auto aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A detailed image of a student presenting a complex scientific poster at a conference. The poster features intricate DNA helix diagrams and data visualizations. The lighting is bright and professional, creating a proud and academic atmosphere. The visual style uses a soft pastel background with sharp black borders, consistent with a modern scrapbook aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9P2lcDIG35tpLZSprdadWdAq92cHVQ7Bk5DOrgKd4qHcOcMDDS1shTd2IAdNMN-RHvOLxlJngIW89EsOo4qTTqkSmq1V3gzw3LTCfauUhoqCEg-f1EccZ1jJZCtNGfRLrRBJymjR7LvIM0qS748_uF3OdXrV0fshJ0Kx9NobmV8r1aNlBCKnWfYoTO6QkEZcudp2OPbtd9YB8REkon0r6fUcQs68ZqPuw1V5gGzg_wmkskI283vkTnjEcL--CKGfQ5BItQGR8WgM"/>

</div>

<h3 class="font-headline-md text-[24px] leading-tight mb-2 uppercase italic">Lab Presentation</h3>

<p class="font-body-md text-body-md text-ink-black/80 mb-4">The first time we actually felt like real scientists. Nervous hands, shaky voices, but we nailed it together.</p>

<div class="flex justify-between items-center">

<span class="bg-tertiary-fixed border-2 border-ink-black px-3 py-1 font-label-bold text-[12px]">YEAR 3</span>

<span class="font-label-bold text-ink-black/40 text-[12px]">MAR 2025</span>

</div>

</article>

</div>

<!-- Memory Card 4 -->

<div class="masonry-item">

<article class="relative bg-white border-2 border-ink-black p-4 pt-10 neo-shadow neo-shadow-hover transition-all duration-300 group">

<div class="washi-tape washi-tape-alt"></div>

<div class="relative overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-auto aspect-[16/9] object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A vibrant, multi-colored mural of a DNA strand intertwined with musical notes and campus icons. The lighting is high-contrast, bringing out the bold purples, greens, and corals. The style is neo-brutalist with thick black outlines and a slightly tilted perspective that suggests energy and movement in a scrapbook layout." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb-lFhzlvHhPTsT8bKk3KggM3OurlKkQeKgU3CBziwK6gitL4Us5tS_lQGgPR3-pYPlqSGUmMK8OGYz62wD7tBRjAawOfaxaE1qjIbFiNsiUhyzq22yY1ZxKP1UlAOln_WtO7E8PPIxu7mfDWpmYwcbGkdXkyn4etNUhVwPg3Kyx9E1mDbGRD6ijJkWJM0ia5hUmBtnYi_zRMjQ2WJu6fCmM3NYpXpVNPo73T4aPa1LLB8QK_UyqEPWynYyNeIOVSDVhV13bnlQoM"/>

</div>

<h3 class="font-headline-md text-[24px] leading-tight mb-2 uppercase">The Mural Project</h3>

<p class="font-body-md text-body-md text-ink-black/80 mb-4">Painting our legacy on the west wall. bioinformatics isn't just about code, it's art.</p>

<div class="flex justify-between items-center">

<span class="bg-primary-container border-2 border-ink-black px-3 py-1 font-label-bold text-[12px]">YEAR 4</span>

<span class="font-label-bold text-ink-black/40 text-[12px]">JAN 2026</span>

</div>

</article>

</div>

<!-- Memory Card 5 -->

<div class="masonry-item">

<article class="relative bg-white border-2 border-ink-black p-4 pt-10 neo-shadow neo-shadow-hover transition-all duration-300 group">

<div class="washi-tape"></div>

<div class="relative overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-auto aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A group of students in graduation gowns cheering and throwing their caps into a clear blue sky. The scene is full of triumphant energy and bright sunlight. The aesthetic follows a pastel pop palette with high-key lighting, framed by a thick black border that mimics a physical paper scrapbook page for a graduating class." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP4pte_AWBpQ5z9175NicVWgva85vo9FAS8rQBezxT0jQ03o6e-R95TbugORm-q-uK_Vbw6t-H13In7F3TgVu1cu1GqH-iu2qI-DLZvvprPzCCKJFFlh1Mm05ud1ES0mMV4_xTukNfwSq0Y_I2R6J-XIvBkNjd-_D4ULz1jUSePJ2uH5Js4aJG7U4sO5rq8iU84jvf4AgWcWZ1lWUr8MVEX-zHNpnHrMn2iABtZGBFDp2NcEJxrEPWLpaiDa539Nyro-lIrskv_14"/>

</div>

<h3 class="font-headline-md text-[24px] leading-tight mb-2 uppercase italic">Final Countdown</h3>

<p class="font-body-md text-body-md text-ink-black/80 mb-4">The last day of classes. Tears were shed, but mostly we were just ready to take over the world.</p>

<div class="flex justify-between items-center">

<span class="bg-slime-lime border-2 border-ink-black px-3 py-1 font-label-bold text-[12px]">YEAR 4</span>

<span class="font-label-bold text-ink-black/40 text-[12px]">JUN 2026</span>

</div>

</article>

</div>

<!-- Memory Card 6 -->

<div class="masonry-item">

<article class="relative bg-white border-2 border-ink-black p-4 pt-10 neo-shadow neo-shadow-hover transition-all duration-300 group">

<div class="washi-tape washi-tape-alt"></div>

<div class="relative overflow-hidden border-2 border-ink-black mb-4">

<img class="w-full h-auto aspect-square object-cover group-hover:scale-105 transition-transform duration-500" data-alt="An atmospheric indoor shot of a messy study room filled with open textbooks, laptops displaying complex code, and empty pizza boxes. The room is dimly lit by the glow of computer screens, creating a cozy and authentic student vibe. The color palette emphasizes deep blacks and vibrant neon greens, captured in a gritty, textured digital style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDetDuwyn69mbTgKegU2EByJkGESVxSWeSNk1nalFiQeg4xbNbA-mFwv48jjRLKCustxxJGVydmMRooFUv10dGzxE0ISKT1IzueBBbznLXTmBKTzuWrg4ra2W42AVeG9TFqTWKdlUce_WKRIiHYUPmmus4Ux_dkpZVvSgHDsYw6Nb4loQ9GlTHY3XjYUxudLE8D-taWTe5gj1Db5Wt1FcHx2LiPXChzffYvEYl4Ik0E_7zP-ZZhbsWmCj4dR4sm3ZniY8A1vP01xes"/>

</div>

<h3 class="font-headline-md text-[24px] leading-tight mb-2 uppercase">Pizza & Proteomics</h3>

<p class="font-body-md text-body-md text-ink-black/80 mb-4">Friday nights in the dorm studying for the genomics final. We learned more from each other than the lectures.</p>

<div class="flex justify-between items-center">

<span class="bg-secondary-container border-2 border-ink-black px-3 py-1 font-label-bold text-[12px]">YEAR 2</span>

<span class="font-label-bold text-ink-black/40 text-[12px]">OCT 2023</span>

</div>

</article>

</div>

</div>

<!-- Floating Action Button - Add Memory -->

<button class="fixed bottom-8 right-8 w-16 h-16 bg-tertiary text-on-tertiary border-2 border-ink-black flex items-center justify-center neo-shadow hover:scale-110 active:scale-95 transition-all z-40 group">

<span class="material-symbols-outlined text-3xl">add</span>

<span class="absolute right-20 bg-ink-black text-white px-3 py-1 font-label-bold text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Add Memory</span>

</button>

</main>

<!-- Footer -->

<footer class="w-full mt-auto bg-ink-black text-surface-container-low flex flex-col items-center gap-6 py-12 px-margin-mobile md:px-margin-desktop border-t-2 border-ink-black">

<div class="font-headline-md text-headline-md text-surface-container-low">Batch '26</div>

<div class="flex flex-wrap justify-center gap-6 md:gap-8">

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md text-body-md" href="#">Home</a>

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md text-body-md" href="#">Meet the Class</a>

<a class="text-slime-lime underline font-body-md text-body-md" href="#">Memories</a>

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md text-body-md" href="#">Gallery</a>

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md text-body-md" href="#">Thoughts Wall</a>

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md text-body-md" href="#">Guestbook</a>

</div>

<div class="text-center font-body-md text-body-md text-surface-container-low/60 max-w-lg">

            A digital time capsule for the pioneers of bioinformatics. 

            <br/>© Class of 2026 • BS Bioinformatics

        </div>

<!-- Rotating Stamp -->

<div class="mt-8 animate-[spin_10s_linear_infinite] flex items-center justify-center">

<div class="w-24 h-24 border-2 border-slime-lime rounded-full flex items-center justify-center relative overflow-hidden group">

<svg class="w-full h-full text-slime-lime fill-current" viewbox="0 0 100 100">

<path d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" id="circlePath"></path>

<text font-family="Syne" font-size="12" font-weight="bold">

<textpath xlink:href="#circlePath">CLASS OF 2026 • BIOINFORMATICS •</textpath>

</text>

</svg>

<span class="material-symbols-outlined absolute text-slime-lime">dns</span>

</div>

</div>

</footer>

<script>

        // Simple Micro-interactions

        document.querySelectorAll('article').forEach(card => {

            card.addEventListener('mouseenter', () => {

                // Subtle lift already handled by CSS hover

            });

        });



        // Filter chip logic (visual only for this demo)

        document.querySelectorAll('.filter-chip').forEach(chip => {

            chip.addEventListener('click', function() {

                document.querySelectorAll('.filter-chip').forEach(c => {

                    c.classList.remove('bg-slime-lime');

                    c.classList.add('bg-surface-container-low');

                });

                this.classList.remove('bg-surface-container-low');

                this.classList.add('bg-slime-lime');

            });

        });

    </script>

</body></html>









GALLERY 





gallery memories archive page     <!DOCTYPE html>



<html class="scroll-smooth" lang="en"><head>

<meta charset="utf-8"/>

<meta content="width=device-width, initial-scale=1.0" name="viewport"/>

<title>Gallery | Batch '26 Bioinformatics</title>

<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>

<script id="tailwind-config">

      tailwind.config = {

        darkMode: "class",

        theme: {

          extend: {

            "colors": {

                    "tertiary-fixed-dim": "#ffb4a3",

                    "on-error-container": "#93000a",

                    "on-tertiary-fixed": "#3d0600",

                    "on-error": "#ffffff",

                    "on-tertiary-container": "#a82d11",

                    "background": "#fff8f0",

                    "outline": "#79767f",

                    "slime-lime": "#DCFF5C",

                    "inverse-surface": "#343025",

                    "secondary-container": "#b5f0ce",

                    "error-container": "#ffdad6",

                    "surface-container-lowest": "#ffffff",

                    "on-primary-fixed-variant": "#48416b",

                    "on-primary-container": "#5c5580",

                    "surface-variant": "#eae2d2",

                    "tertiary": "#ae3115",

                    "on-primary": "#ffffff",

                    "secondary": "#32694e",

                    "secondary-fixed-dim": "#99d3b3",

                    "tertiary-fixed": "#ffdad2",

                    "paper-grain": "#E8E0D1",

                    "surface-dim": "#e2d9ca",

                    "on-secondary-fixed": "#002113",

                    "surface-container-low": "#fcf3e3",

                    "ink-black": "#1A1712",

                    "on-secondary": "#ffffff",

                    "surface-tint": "#605984",

                    "primary-fixed": "#e6deff",

                    "on-surface": "#1f1b12",

                    "on-surface-variant": "#48454e",

                    "on-tertiary": "#ffffff",

                    "primary-container": "#d6ccff",

                    "surface-container": "#f6eddd",

                    "surface-bright": "#fff8f0",

                    "on-secondary-fixed-variant": "#175038",

                    "outline-variant": "#c9c5cf",

                    "secondary-fixed": "#b5f0ce",

                    "primary": "#605984",

                    "on-background": "#1f1b12",

                    "inverse-on-surface": "#f9f0e0",

                    "surface-container-highest": "#eae2d2",

                    "on-tertiary-fixed-variant": "#8c1900",

                    "surface": "#fff8f0",

                    "error": "#ba1a1a",

                    "primary-fixed-dim": "#cac0f2",

                    "inverse-primary": "#cac0f2",

                    "on-primary-fixed": "#1c153d",

                    "tertiary-container": "#ffc5b8",

                    "surface-container-high": "#f0e7d7",

                    "on-secondary-container": "#386f54"

            },

            "borderRadius": {

                    "DEFAULT": "0.25rem",

                    "lg": "0.5rem",

                    "xl": "0.75rem",

                    "full": "9999px"

            },

            "spacing": {

                    "margin-desktop": "48px",

                    "gutter": "24px",

                    "base-unit": "8px",

                    "margin-mobile": "20px"

            },

            "fontFamily": {

                    "headline-md": ["Syne"],

                    "label-bold": ["Plus Jakarta Sans"],

                    "body-lg": ["Plus Jakarta Sans"],

                    "body-md": ["Plus Jakarta Sans"],

                    "headline-lg": ["Syne"],

                    "accent-caption": ["Syne"],

                    "display-xl-mobile": ["Syne"],

                    "display-xl": ["Syne"]

            },

            "fontSize": {

                    "headline-md": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],

                    "label-bold": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "700"}],

                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "500"}],

                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],

                    "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "700"}],

                    "accent-caption": ["20px", {"lineHeight": "24px", "fontWeight": "600"}],

                    "display-xl-mobile": ["48px", {"lineHeight": "52px", "letterSpacing": "-0.02em", "fontWeight": "800"}],

                    "display-xl": ["84px", {"lineHeight": "90px", "letterSpacing": "-0.04em", "fontWeight": "800"}]

            }

          },

        },

      }

    </script>

<style>

        body {

            background-color: #fff8f0;

            position: relative;

        }

        body::before {

            content: "";

            position: fixed;

            top: 0; left: 0; width: 100%; height: 100%;

            background-image: url("https://www.transparenttextures.com/patterns/natural-paper.png");

            opacity: 0.05;

            pointer-events: none;

            z-index: 9999;

        }

        .material-symbols-outlined {

            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;

        }

        .masonry-grid {

            column-count: 1;

            column-gap: 16px;

        }

        @media (min-width: 640px) { .masonry-grid { column-count: 2; } }

        @media (min-width: 1024px) { .masonry-grid { column-count: 3; } }

        @media (min-width: 1280px) { .masonry-grid { column-count: 4; } }

        

        .masonry-item {

            break-inside: avoid;

            margin-bottom: 16px;

        }

        

        .washi-tape {

            background-color: #DCFF5C; /* Slime Lime */

            height: 24px;

            width: 80px;

            position: absolute;

            top: -12px;

            left: 50%;

            transform: translateX(-50%) rotate(-3deg);

            opacity: 0.8;

            z-index: 10;

            mix-blend-mode: multiply;

        }



        .dna-bg {

            position: fixed;

            top: 0;

            left: 0;

            width: 100%;

            height: 100%;

            z-index: -1;

            opacity: 0.1;

            pointer-events: none;

        }

    </style>

</head>

<body class="font-body-md text-on-background min-h-screen flex flex-col">

<!-- DNA Background Accent -->

<div class="dna-bg">

<svg height="100%" preserveaspectratio="none" viewbox="0 0 100 100" width="100%">

<path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="#1A1712" stroke-width="0.1"></path>

<path d="M0,60 Q25,10 50,60 T100,60" fill="none" stroke="#1A1712" stroke-width="0.1"></path>

</svg>

</div>

<!-- TopNavBar -->

<nav class="sticky top-0 w-full z-50 bg-background flex justify-between items-center px-margin-desktop py-4 border-b-2 border-ink-black shadow-[4px_4px_0px_#1A1712]">

<div class="font-headline-md text-headline-md font-bold text-ink-black">Batch '26</div>

<div class="hidden md:flex gap-8 items-center">

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Home</a>

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Meet the Class</a>

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Memories</a>

<a class="font-body-md text-body-md text-tertiary border-b-4 border-tertiary pb-1" href="#">Gallery</a>

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Thoughts Wall</a>

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Guestbook</a>

</div>

<button class="md:hidden p-2 text-ink-black">

<span class="material-symbols-outlined">menu</span>

</button>

</nav>

<main class="flex-grow px-margin-mobile md:px-margin-desktop py-12">

<!-- Header -->

<header class="mb-12">

<h1 class="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-ink-black uppercase tracking-tight mb-4">

                Gallery<span class="text-tertiary">.</span>

</h1>

<p class="font-accent-caption text-accent-caption text-secondary max-w-2xl border-l-4 border-secondary pl-4">

                A digital scrapbook of late-night coding, sequence alignments, and the chaotic beauty of bioinformatics life.

            </p>

</header>

<!-- Filter Chips -->

<div class="flex flex-wrap gap-3 mb-16 overflow-x-auto pb-4 scrollbar-hide">

<button class="px-6 py-2 bg-tertiary text-white border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">All Photos</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">Group Photos</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">Trips</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">Labs</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">Events</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">Graduation</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">1st Year</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">2nd Year</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">3rd Year</button>

<button class="px-6 py-2 bg-surface-container-high text-ink-black border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] font-label-bold text-label-bold uppercase hover:bg-secondary-container transition-all">4th Year</button>

</div>

<!-- Photo Grid -->

<div class="masonry-grid">

<!-- Item 1 -->

<div class="masonry-item group cursor-pointer" onclick="openLightbox('img-1', 'The first day at the computational lab. Nervous faces and empty terminals.')">

<div class="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">

<div class="washi-tape"></div>

<img class="w-full h-auto border border-ink-black mb-3 grayscale group-hover:grayscale-0 transition-all" data-alt="A group of diverse university students in a bright, modern computer laboratory, gathered around screens showing complex DNA sequencing data. The room has high-key lighting, soft shadows, and a clean light-mode aesthetic. The style is editorial and nostalgic, with pastel accents of coral and mint green integrated into the environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHS6Mh8WPL3RKNFVq2bJT7FIot3LoC_YiikxBdDbaFpS3Io1jMlDbBloyqKZmqP0UG_PsKCtTnvI5UD8DnETHoP_FwS_BAJu9kGLb5gHKCBwju1QmGOAN7_xNoI5Lm7PkQwTXXot7GI27hiDuy2fYPDuy5vbKku7HEQeZINMDUJl0klTAm2HfaLBy7p93Kx3jiVy9wV51i8Q_PoUOhVB3PBQTVFsF_UGsSm1qJwgYHUKJYQrVPPozAhNmvfram744ZVXh_H8F6vYk"/>

<p class="font-accent-caption text-sm text-ink-black italic">Day 01: The Lab</p>

</div>

</div>

<!-- Item 2 -->

<div class="masonry-item group cursor-pointer" onclick="openLightbox('img-2', 'Field trip to the sequencing center. We actually saw a real sequencer!')">

<div class="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">

<img class="w-full h-auto border border-ink-black mb-3 group-hover:rotate-1 transition-transform" data-alt="Bioinformatics students on a field trip standing before a massive, high-tech gene sequencing machine in a pristine white laboratory. The lighting is clinical yet warm, with soft pastel reflections. The composition is dynamic and slightly off-kilter, capturing the excitement of a student trip. The color palette features pops of sunset coral and ink black." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFY_XqquuotEkk9-JhpwiLYKXFTuX8vaO1WfgXmfGYkSfi_qPW9OJC9Xwm8Px2tyS6kSwqLu4ao1vQRSwEvQMyJooWBqwYLs58e89sfnTmckDxx7MLhke70XMQHVaC9c2gJw3itYL2ok9vnazVqgWwgqutZlSSxIyEaZNZgySnMF0XvMpaZGURZv-6oRiYMQAfJlccimZBjKT-8ITL_6qRSEu-whPBnl0oFKfn0UNRfDyoceMKHqZ3enLcBgiFPm2MZHXNBWyZ6JE"/>

<p class="font-accent-caption text-sm text-ink-black italic">Trip to Gen-Tech</p>

<div class="absolute bottom-4 right-4 bg-slime-lime border-2 border-ink-black px-2 py-0.5 text-[10px] font-bold uppercase">2023</div>

</div>

</div>

<!-- Item 3 -->

<div class="masonry-item group cursor-pointer" onclick="openLightbox('img-3', 'Late night coding session. Caffeine level: Critical.')">

<div class="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">

<div class="washi-tape" style="background-color: #ffb4a3; left: 10%;"></div>

<img class="w-full h-auto border border-ink-black mb-3" data-alt="A candid, close-up shot of a student's hands on a mechanical keyboard with glowing neon code on the screen behind them. Coffee cups and textbooks are scattered around. The lighting is low-key and moody, but with vibrant pastel pop accents in the glowing UI elements. It evokes a cozy, intense study atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoEWPP-NrQbrMQbwjnTNxKH8p6MCmKh6Y-phZ4z83MmapVo0aFRTBWTUIlSZQ79-SmMHmMMrTIvQB7IhwUcYciR0FF5H3wtikBaxQNR5stJEuPwG1yPM41F14qdiBwE_c5FI6OuAVoFsa1t_jvxLL0shkMnBipRT1rxKKCikD2H7y7qPadA7E_bUuii3p_xP6QkJ8-UpVO7ma7cuoXDAeYgyMr5LbsNrUApUzWA_tg_FKgj_a_1kfq_aREHZSMiB2Bsw3oLyOActI"/>

<p class="font-accent-caption text-sm text-ink-black italic">Code &amp; Caffeine</p>

</div>

</div>

<!-- Item 4 -->

<div class="masonry-item group cursor-pointer" onclick="openLightbox('img-4', 'The 2024 Symposium presentation. We nailed it.')">

<div class="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">

<img class="w-full h-auto border border-ink-black mb-3" data-alt="A group of students presenting a large, colorful poster about genomic data visualization in a bustling university hall. The lighting is bright and celebratory. The poster itself features bold, neo-brutalist design elements. The overall mood is proud and energetic, with a light mode color scheme dominated by mint and cream." src="https://lh3.googleusercontent.com/aida-public/AB6AXuATO0ev2S7j0fZl8S_DbheKMpAbpScxkRLCVFZnwQhToCjUSwgAD8ArBwzRENzUORIgZpjXSkTJm-YBinC1DHwLT1PcS7Cobw8n1RI0LDArmiSZGI974XBJensUNiCl3KLErdP-iGn0X12N7aIwHiZdGrw9QtSa9THYRHLU6sEdbVePfw47cYyeaZmjnjxCkRCGcSikH_0gKZzvphAgy8UoR5lQD9ku5Dl7bOpPYX-HlT-ZXQbKwPLX0HZ7j5w_Au1fbt9kXLx_MKo"/>

<p class="font-accent-caption text-sm text-ink-black italic">Poster Day</p>

</div>

</div>

<!-- Item 5 -->

<div class="masonry-item group cursor-pointer" onclick="openLightbox('img-5', 'Pizza party after finals. The only time we weren\'t thinking about p-values.')">

<div class="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">

<div class="washi-tape" style="left: 80%; transform: rotate(15deg);"></div>

<img class="w-full h-auto border border-ink-black mb-3" data-alt="A group of laughing students sharing pizza in a casual student lounge. The room is decorated with hand-drawn science posters and bioinformatics memes. The lighting is warm and golden, creating a nostalgic scrapbook vibe. The colors are soft pastels with strong ink black outlines on the furniture and decor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIM5GWg8otxYyUBYT5crfc7yLsvSbqszoX8N1JZW09ZD0-hmOcuXjE7SbctiU5-2Ilddu_dkFQSCWegx3Z2rH3C1YCLKDVHKaME3YyqJyhvRDY6xD6l5150FQm8VW23BQstcQZzzkHxP7tnoEunuS6N6K9WGJ7JGbtTj-bwSP94Mls226Lv1l1ZlTHI-OV35ZnfFLLwq3ofxzQyrxs6vVNjgO9_wy0yl_JxVq463P8iM9UPJQiHXOf34z_7Trbkyl-fNpubOu85vk"/>

<p class="font-accent-caption text-sm text-ink-black italic">Post-Finals Bliss</p>

</div>

</div>

<!-- Item 6 -->

<div class="masonry-item group cursor-pointer" onclick="openLightbox('img-6', 'The first successful BLAST run. Pure joy.')">

<div class="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">

<img class="w-full h-auto border border-ink-black mb-3" data-alt="A zoomed-in shot of a computer screen showing a successful bioinformatic alignment result, with a student's reflection showing a wide, ecstatic smile. The screen is filled with rows of letters (A, T, C, G) in bright pastel colors. The surrounding environment is a modern lab with soft, diffuse lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDts2RiXd1mYNxaR2Fs8RsSwdQ-EjTD3apL8hQc3kT9-XFlwCpZQjw26KO1zAmtafzFqsK1fAUJCkG726fgNrspvCR1gaSYymf_huN4p-FAPpROqXitsI2LRo1dBf09mNO7jT4U5Bo8QeSRhoC7Y8n3oIqAeKYDhY3izU1Uw0y8JJZM3hmuHzUavhxMs9bjDYznOmGk6aE0-RQ3TgrLLBOTPOzfQ5yAsIb5guSvlDw9QNvyeC2uoqAR7gXiCtXrxEJeQATA3jVUQRs"/>

<p class="font-accent-caption text-sm text-ink-black italic">It Compiled!</p>

</div>

</div>

<!-- Item 7 -->

<div class="masonry-item group cursor-pointer" onclick="openLightbox('img-7', 'Graduation rehearsals. It\'s getting real.')">

<div class="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">

<div class="washi-tape" style="background-color: #b5f0ce; transform: rotate(-5deg);"></div>

<img class="w-full h-auto border border-ink-black mb-3" data-alt="Students wearing graduation gowns standing in a grand hall with sunlight streaming through large windows. They are adjusting each other's caps. The lighting is dramatic and high-contrast, yet softened by a warm color temperature. The overall aesthetic is celebratory and dignified, using a palette of creams and blacks." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtx-wILvIbWhRkW4X_LjkDmgmLlXGCu5hI0FQdeZUoOJ45MSpvUL_DR-vVcCJYrJ6pHwsvOWLGVwB5QaawYXUqUqXjdErpUkjEJBXF9cXeRlJBgQrZasUd4wxjQNTNsibRPiebg98tAFeTOK6HHpuKmV2LjtSaPqSEnk82mjWI0EUAZotLPUjg3RETuZLE-VHjeLjEoczsMf1MuNQr7ptHFITc3-SAaP05o3H2bux9BkbJ-Hi0RcSQQrkTHkN7-71ONZwuVnVgPi0"/>

<p class="font-accent-caption text-sm text-ink-black italic">Cap &amp; Gown</p>

</div>

</div>

<!-- Item 8 -->

<div class="masonry-item group cursor-pointer" onclick="openLightbox('img-8', 'The last group photo in the department courtyard.')">

<div class="bg-white border-2 border-ink-black p-3 pb-8 shadow-[4px_4px_0px_#1A1712] group-hover:shadow-[8px_8px_0px_#1A1712] group-hover:-translate-y-1 transition-all relative">

<img class="w-full h-auto border border-ink-black mb-3" data-alt="A wide angle shot of a whole class of students standing on stone steps of a university building. They are all waving and smiling. The sun is setting, casting long, soft shadows and a warm coral glow over the scene. The image has a textured, paper-grain feel, like a physical photograph from a vintage album." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9uhxUjzEPZbAjGqUYLE8LmwBUSYn_QHiWDgfDY8C-PCAazKWXdS-dVFkkHZPMiC4v5NKLRIS8jJHimV7DdLJ1PeFCQzJaLqOE-ts7P0G6klXkX4WFToDUvlshpvoGh0ES5cjH_FEFWyh8nadEijK7f8BHqAcc2lHsw4tV95VMgaiBlHnF0oBC5jQkM95v5ggZaU66fg3F00fW-iWiMLmuPyzaeewmFVDCNbyqhdViud9T4NPXrNCe03jBtk00nvIZnLtyZPj6n5I"/>

<p class="font-accent-caption text-sm text-ink-black italic">Class of 2026</p>

<div class="absolute bottom-4 right-4 bg-tertiary text-white border-2 border-ink-black px-2 py-0.5 text-[10px] font-bold uppercase">FINAL</div>

</div>

</div>

</div>

<!-- Pagination / Load More -->

<div class="mt-20 flex justify-center">

<button class="group relative px-12 py-4 bg-slime-lime border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all">

<span class="font-headline-md text-headline-md uppercase text-ink-black">Load More Memories</span>

<div class="absolute -top-3 -right-3 w-8 h-8 bg-tertiary border-2 border-ink-black rounded-full flex items-center justify-center animate-bounce">

<span class="material-symbols-outlined text-white text-sm">expand_more</span>

</div>

</button>

</div>

</main>

<!-- Footer -->

<footer class="bg-ink-black flex flex-col items-center gap-6 py-12 px-margin-desktop w-full mt-auto">

<div class="font-headline-md text-headline-md text-surface-container-low font-bold">Batch '26</div>

<div class="flex flex-wrap justify-center gap-6">

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Home</a>

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Meet the Class</a>

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Memories</a>

<a class="font-body-md text-body-md text-slime-lime underline" href="#">Gallery</a>

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Thoughts Wall</a>

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-surface-container-low transition-colors" href="#">Guestbook</a>

</div>

<p class="font-body-md text-body-md text-surface-container-low opacity-60">© Class of 2026 • BS Bioinformatics</p>

</footer>

<!-- Lightbox Modal -->

<div class="fixed inset-0 z-[100] hidden flex items-center justify-center p-4 md:p-8" id="lightbox">

<div class="absolute inset-0 bg-ink-black/90 backdrop-blur-sm cursor-pointer" onclick="closeLightbox()"></div>

<div class="relative max-w-5xl w-full bg-white border-4 border-tertiary shadow-[12px_12px_0px_#1A1712] p-4 flex flex-col items-center gap-4 animate-in zoom-in duration-300">

<button class="absolute -top-6 -right-6 w-12 h-12 bg-tertiary text-white border-2 border-ink-black flex items-center justify-center shadow-[4px_4px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all" onclick="closeLightbox()">

<span class="material-symbols-outlined">close</span>

</button>

<div class="w-full h-full max-h-[716px] flex items-center justify-center overflow-hidden border-2 border-ink-black bg-surface-container">

<img class="max-w-full max-h-full object-contain" data-alt="A high-detail full-screen image expansion of a student life memory, showing crisp details and vibrant pastel colors. The setting is a university environment, bathed in natural sunlight. The style remains neo-brutalist with clear lines and bold framing." id="lightbox-img" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKegs-AME7FsR2As1M6AsQ5DiiwxnoxWcTI-W6odxiX7j1su5-yOo8M3jZLAWjykyt-ijPkbBOddOJ5J0hXAlgqU-olERUjRK9LI8R1ktTCB1pqLKQTSAwIr7nhYey4JO4j70VuMLkJmCXoYJEMEXwdYZ3BZDxHIKfoYL-Tki1ih0NlZtgTSukwih6fuF5Udofd-12KZ_M5QXXMESLVwFOHkzUd5eJubeOrw-uotPKGU5vB8vuWm0KEazND2BeHI68WjYUfZWbH_k"/>

</div>

<div class="w-full py-4 px-2">

<p class="font-headline-md text-ink-black italic border-l-4 border-tertiary pl-4" id="lightbox-caption">Caption goes here...</p>

<div class="mt-4 flex gap-4">

<span class="px-3 py-1 bg-slime-lime border border-ink-black text-[10px] font-bold uppercase">Memory #241</span>

<span class="px-3 py-1 bg-surface-variant border border-ink-black text-[10px] font-bold uppercase">Bioinformatics Lab</span>

</div>

</div>

</div>

</div>

<script>

        function openLightbox(imgSrc, caption) {

            const lightbox = document.getElementById('lightbox');

            const lightboxImg = document.getElementById('lightbox-img');

            const lightboxCaption = document.getElementById('lightbox-caption');

            

            // In a real app, we would use the actual imgSrc

            // For now we keep the placeholder mechanism

            lightboxCaption.textContent = caption;

            lightbox.classList.remove('hidden');

            document.body.style.overflow = 'hidden';

        }



        function closeLightbox() {

            const lightbox = document.getElementById('lightbox');

            lightbox.classList.add('hidden');

            document.body.style.overflow = 'auto';

        }



        // Close on ESC key

        document.addEventListener('keydown', (e) => {

            if (e.key === 'Escape') closeLightbox();

        });



        // Add some random tilts to cards on load for scrapbook feel

        document.addEventListener('DOMContentLoaded', () => {

            const items = document.querySelectorAll('.masonry-item > div');

            items.forEach(item => {

                const randomRotate = (Math.random() * 2 - 1).toFixed(1);

                item.style.transform = `rotate(${randomRotate}deg)`;

                

                item.addEventListener('mouseenter', () => {

                    item.style.transform = `scale(1.02) rotate(${randomRotate * 0.5}deg)`;

                });

                

                item.addEventListener('mouseleave', () => {

                    item.style.transform = `rotate(${randomRotate}deg)`;

                });

            });

        });

    </script>

</body></html>









THOUGHTS WALL











thoughts wall    <!DOCTYPE html>



<html class="scroll-smooth" lang="en"><head>

<meta charset="utf-8"/>

<meta content="width=device-width, initial-scale=1.0" name="viewport"/>

<title>Thoughts Wall | Batch '26</title>

<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;family=Permanent+Marker&amp;display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>

<style>

        body {

            background-color: #fff8f0;

            overflow-x: hidden;

        }



        .paper-texture {

            background-image: url("https://www.transparenttextures.com/patterns/paper-fibers.png");

            background-repeat: repeat;

        }



        .font-handwritten {

            font-family: 'Permanent Marker', cursive;

        }



        .neo-brutal-shadow {

            box-shadow: 4px 4px 0px #1A1712;

        }



        .neo-brutal-shadow-hover:hover {

            transform: translate(-2px, -2px) rotate(var(--tw-rotate));

            box-shadow: 8px 8px 0px #1A1712;

        }



        .neo-brutal-active:active {

            transform: translate(4px, 4px) rotate(var(--tw-rotate));

            box-shadow: 0px 0px 0px #1A1712;

        }



        .washi-tape {

            position: absolute;

            width: 80px;

            height: 25px;

            opacity: 0.8;

            z-index: 10;

        }



        .dna-bg {

            position: fixed;

            top: 0;

            left: 0;

            width: 100%;

            height: 100%;

            pointer-events: none;

            z-index: -1;

            opacity: 0.05;

        }



        @keyframes rotate-slow {

            from { transform: rotate(0deg); }

            to { transform: rotate(360deg); }

        }



        .sticker-rotate {

            animation: rotate-slow 12s linear infinite;

        }



        .modal-overlay {

            background: rgba(26, 23, 18, 0.4);

            backdrop-filter: blur(4px);

        }

    </style>

<!-- Tailwind Config Injection -->

<script id="tailwind-config">

      tailwind.config = {

        darkMode: "class",

        theme: {

          extend: {

            "colors": {

                    "tertiary-fixed-dim": "#ffb4a3",

                    "on-error-container": "#93000a",

                    "on-tertiary-fixed": "#3d0600",

                    "on-error": "#ffffff",

                    "on-tertiary-container": "#a82d11",

                    "background": "#fff8f0",

                    "outline": "#79767f",

                    "slime-lime": "#DCFF5C",

                    "inverse-surface": "#343025",

                    "secondary-container": "#b5f0ce",

                    "error-container": "#ffdad6",

                    "surface-container-lowest": "#ffffff",

                    "on-primary-fixed-variant": "#48416b",

                    "on-primary-container": "#5c5580",

                    "surface-variant": "#eae2d2",

                    "tertiary": "#ae3115",

                    "on-primary": "#ffffff",

                    "secondary": "#32694e",

                    "secondary-fixed-dim": "#99d3b3",

                    "tertiary-fixed": "#ffdad2",

                    "paper-grain": "#E8E0D1",

                    "surface-dim": "#e2d9ca",

                    "on-secondary-fixed": "#002113",

                    "surface-container-low": "#fcf3e3",

                    "ink-black": "#1A1712",

                    "on-secondary": "#ffffff",

                    "surface-tint": "#605984",

                    "primary-fixed": "#e6deff",

                    "on-surface": "#1f1b12",

                    "on-surface-variant": "#48454e",

                    "on-tertiary": "#ffffff",

                    "primary-container": "#d6ccff",

                    "surface-container": "#f6eddd",

                    "surface-bright": "#fff8f0",

                    "on-secondary-fixed-variant": "#175038",

                    "outline-variant": "#c9c5cf",

                    "secondary-fixed": "#b5f0ce",

                    "primary": "#605984",

                    "on-background": "#1f1b12",

                    "inverse-on-surface": "#f9f0e0",

                    "surface-container-highest": "#eae2d2",

                    "on-tertiary-fixed-variant": "#8c1900",

                    "surface": "#fff8f0",

                    "error": "#ba1a1a",

                    "primary-fixed-dim": "#cac0f2",

                    "inverse-primary": "#cac0f2",

                    "on-primary-fixed": "#1c153d",

                    "tertiary-container": "#ffc5b8",

                    "surface-container-high": "#f0e7d7",

                    "on-secondary-container": "#386f54",

                    "sunset-coral": "#ff8a75"

            },

            "borderRadius": {

                    "DEFAULT": "0.25rem",

                    "lg": "0.5rem",

                    "xl": "0.75rem",

                    "full": "9999px"

            },

            "spacing": {

                    "margin-desktop": "48px",

                    "gutter": "24px",

                    "base-unit": "8px",

                    "margin-mobile": "20px"

            },

            "fontFamily": {

                    "headline-md": ["Syne"],

                    "label-bold": ["Plus Jakarta Sans"],

                    "body-lg": ["Plus Jakarta Sans"],

                    "body-md": ["Plus Jakarta Sans"],

                    "headline-lg": ["Syne"],

                    "accent-caption": ["Syne"],

                    "display-xl-mobile": ["Syne"],

                    "display-xl": ["Syne"]

            },

            "fontSize": {

                    "headline-md": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],

                    "label-bold": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "700"}],

                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "500"}],

                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],

                    "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "700"}],

                    "accent-caption": ["20px", {"lineHeight": "24px", "fontWeight": "600"}],

                    "display-xl-mobile": ["48px", {"lineHeight": "52px", "letterSpacing": "-0.02em", "fontWeight": "800"}],

                    "display-xl": ["84px", {"lineHeight": "90px", "letterSpacing": "-0.04em", "fontWeight": "800"}]

            }

          },

        },

      }

    </script>

</head>

<body class="paper-texture min-h-screen flex flex-col text-ink-black overflow-x-hidden">

<!-- Global Canvas Background -->

<div class="dna-bg">

<svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">

<path d="M0 100 Q 250 50 500 100 T 1000 100" fill="transparent" stroke="#1A1712" stroke-width="1"></path>

<path d="M0 150 Q 250 100 500 150 T 1000 150" fill="transparent" stroke="#1A1712" stroke-width="1"></path>

</svg>

</div>

<!-- TopNavBar -->

<header class="sticky top-0 w-full z-50 bg-background border-b-2 border-ink-black shadow-[4px_4px_0px_#1A1712] flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4">

<div class="font-headline-md text-headline-md font-bold text-ink-black tracking-tight">Batch '26</div>

<nav class="hidden md:flex gap-8 items-center">

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Home</a>

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Meet the Class</a>

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Memories</a>

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Gallery</a>

<a class="font-body-md text-body-md text-tertiary border-b-4 border-tertiary pb-1" href="#">Thoughts Wall</a>

<a class="font-body-md text-body-md text-ink-black hover:text-tertiary transition-colors" href="#">Guestbook</a>

</nav>

<button class="md:hidden">

<span class="material-symbols-outlined">menu</span>

</button>

</header>

<main class="flex-grow px-margin-mobile md:px-margin-desktop py-12 relative overflow-hidden">

<!-- Header Section -->

<div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 relative">

<div>

<h1 class="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-ink-black uppercase leading-none">Thoughts Wall</h1>

<p class="font-accent-caption text-accent-caption text-secondary mt-2">leave something for someone to find later</p>

</div>

<button class="group relative bg-sunset-coral text-ink-black px-8 py-4 border-2 border-ink-black neo-brutal-shadow neo-brutal-shadow-hover neo-brutal-active font-headline-md text-[20px] transition-all flex items-center gap-3" onclick="openModal()">

<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">edit_note</span>

                LEAVE A THOUGHT

            </button>

<!-- Decorative Sticker -->

<div class="absolute -top-12 right-0 hidden lg:block sticker-rotate">

<div class="bg-slime-lime border-2 border-ink-black p-4 rotate-12 flex flex-col items-center justify-center neo-brutal-shadow">

<span class="font-label-bold text-label-bold text-center">BIOINFORMATICS<br/>CLASS OF '26</span>

</div>

</div>

</div>

<!-- The Wall (Collage Layout) -->

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-x-12 md:gap-y-16 relative" id="wall">

<!-- Thought Card 1: Lavender -->

<div class="relative group" style="transform: rotate(-2deg);">

<div class="washi-tape bg-secondary-container -top-3 left-1/2 -translate-x-1/2 rotate-3"></div>

<div class="bg-[#E6DEFF] border-2 border-ink-black p-6 pt-10 min-h-[220px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all">

<p class="font-handwritten text-xl leading-snug">"Remember the 48-hour hackathon in the lab? I still haven't caught up on sleep, but the results were worth it!"</p>

<div class="mt-6 flex justify-between items-center">

<span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— ALEX M.</span>

<span class="material-symbols-outlined text-ink-black/20">fingerprint</span>

</div>

</div>

</div>

<!-- Thought Card 2: Mint -->

<div class="relative group" style="transform: rotate(3deg);">

<div class="washi-tape bg-sunset-coral/60 -top-2 right-4 -rotate-12"></div>

<div class="bg-[#D1FAE5] border-2 border-ink-black p-6 pt-10 min-h-[240px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all">

<p class="font-handwritten text-xl leading-snug">"To whoever finds this: The sequences in the third-floor lab notes are just our lunch orders encoded in DNA. Don't waste time analyzing them lol."</p>

<div class="mt-6 flex justify-between items-center">

<span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— SARAH CHEN</span>

<span class="material-symbols-outlined text-ink-black/20">science</span>

</div>

</div>

</div>

<!-- Thought Card 3: Cream -->

<div class="relative group" style="transform: rotate(-1deg);">

<div class="washi-tape bg-slime-lime -top-4 left-6 rotate-1"></div>

<div class="bg-surface-container border-2 border-ink-black p-6 pt-10 min-h-[200px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all">

<p class="font-handwritten text-xl leading-snug">"May your algorithms always converge and your heatmaps always be vibrant. See you on the other side of graduation!"</p>

<div class="mt-6 flex justify-between items-center">

<span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— DR. G</span>

<span class="material-symbols-outlined text-ink-black/20">auto_awesome</span>

</div>

</div>

</div>

<!-- Thought Card 4: Coral Sticky -->

<div class="relative group" style="transform: rotate(4deg);">

<div class="washi-tape bg-ink-black/10 -top-3 left-1/4 -rotate-6"></div>

<div class="bg-tertiary-fixed border-2 border-ink-black p-6 pt-10 min-h-[260px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all">

<p class="font-handwritten text-xl leading-snug">"I still can't believe we managed to simulate an entire metabolic pathway using just our old laptops and sheer willpower."</p>

<div class="mt-6 flex justify-between items-center">

<span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— JORDAN P.</span>

<span class="material-symbols-outlined text-ink-black/20">memory</span>

</div>

</div>

</div>

<!-- Thought Card 5: Slime Lime -->

<div class="relative group sm:col-span-2 lg:col-span-1" style="transform: rotate(-3deg);">

<div class="washi-tape bg-primary-container -top-3 right-6 rotate-45"></div>

<div class="bg-slime-lime border-2 border-ink-black p-6 pt-10 min-h-[220px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all">

<p class="font-handwritten text-xl leading-snug">"Bioinformatics: where biological chaos meets computer science perfection. Glad I suffered through it with all of you."</p>

<div class="mt-6 flex justify-between items-center">

<span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— THE ANONYMOUS CODER</span>

<span class="material-symbols-outlined text-ink-black/20">terminal</span>

</div>

</div>

</div>

<!-- Thought Card 6: Lavender Index -->

<div class="relative group" style="transform: rotate(2deg);">

<div class="washi-tape bg-secondary/20 top-0 left-0"></div>

<div class="bg-primary-fixed-dim border-2 border-ink-black p-6 pt-10 min-h-[200px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all">

<p class="font-handwritten text-xl leading-snug">"Coffee consumption was inversely proportional to our p-values this semester."</p>

<div class="mt-6 flex justify-between items-center">

<span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— MARCO</span>

<span class="material-symbols-outlined text-ink-black/20">coffee</span>

</div>

</div>

</div>

<!-- Thought Card 7: Mint Index -->

<div class="relative group" style="transform: rotate(-4deg);">

<div class="washi-tape bg-tertiary/20 -top-4 right-1/4 rotate-2"></div>

<div class="bg-secondary-fixed border-2 border-ink-black p-6 pt-10 min-h-[230px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all">

<p class="font-handwritten text-xl leading-snug">"Don't forget to back up your results. Also, back up your memories. 2026 was wild."</p>

<div class="mt-6 flex justify-between items-center">

<span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— LISA V.</span>

<span class="material-symbols-outlined text-ink-black/20">cloud_upload</span>

</div>

</div>

</div>

<!-- Thought Card 8: Cream Note -->

<div class="relative group" style="transform: rotate(1deg);">

<div class="washi-tape bg-slime-lime/50 -top-2 left-1/3 -rotate-12"></div>

<div class="bg-surface-container-high border-2 border-ink-black p-6 pt-10 min-h-[210px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all">

<p class="font-handwritten text-xl leading-snug">"We came for the biology, we stayed for the community. Batch 2026 forever."</p>

<div class="mt-6 flex justify-between items-center">

<span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— CLASS PRES</span>

<span class="material-symbols-outlined text-ink-black/20">groups</span>

</div>

</div>

</div>

</div>

<!-- Decorative Science Doodle -->

<div class="hidden xl:block absolute bottom-0 right-10 pointer-events-none opacity-20">

<svg fill="none" height="200" viewbox="0 0 200 200" width="200" xmlns="http://www.w3.org/2000/svg">

<path d="M40 160C40 160 50 140 80 140C110 140 120 160 150 160C180 160 190 140 190 140" stroke="#1A1712" stroke-linecap="round" stroke-width="3"></path>

<circle cx="50" cy="50" r="15" stroke="#1A1712" stroke-width="3"></circle>

<circle cx="150" cy="40" r="10" stroke="#1A1712" stroke-width="3"></circle>

<path d="M100 20L100 60" stroke="#1A1712" stroke-dasharray="8 8" stroke-width="3"></path>

</svg>

</div>

</main>

<!-- Thought Modal Form -->

<div class="fixed inset-0 z-[100] modal-overlay flex items-center justify-center p-6 hidden" id="thoughtModal">

<div class="bg-background border-2 border-ink-black w-full max-w-lg neo-brutal-shadow p-8 relative overflow-hidden paper-texture">

<button class="absolute top-4 right-4 text-ink-black hover:rotate-90 transition-transform" onclick="closeModal()">

<span class="material-symbols-outlined text-3xl">close</span>

</button>

<h2 class="font-headline-lg text-[32px] uppercase mb-6 flex items-center gap-2">

<span class="material-symbols-outlined text-tertiary">edit_square</span>

                Leave a Thought

            </h2>

<form class="space-y-6" id="noteForm" onsubmit="addThought(event)">

<div>

<label class="font-label-bold text-label-bold uppercase block mb-2">The Message</label>

<textarea class="w-full bg-surface-container border-2 border-ink-black p-4 font-handwritten text-xl focus:ring-0 focus:border-tertiary neo-brutal-shadow min-h-[150px] placeholder:opacity-30" name="message" placeholder="Type your heartfelt memory here..." required=""></textarea>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">

<div>

<label class="font-label-bold text-label-bold uppercase block mb-2">Your Name</label>

<input class="w-full bg-surface-container border-2 border-ink-black p-3 font-label-bold focus:ring-0 focus:border-tertiary" name="author" placeholder="e.g. CodeWiz '26" required="" type="text"/>

</div>

<div>

<label class="font-label-bold text-label-bold uppercase block mb-2">Note Color</label>

<div class="flex gap-2 h-[48px]">

<button class="w-full h-full bg-[#E6DEFF] border-2 border-ink-black cursor-pointer hover:scale-105 transition-transform" onclick="setColor('#E6DEFF')" type="button"></button>

<button class="w-full h-full bg-[#D1FAE5] border-2 border-ink-black cursor-pointer hover:scale-105 transition-transform" onclick="setColor('#D1FAE5')" type="button"></button>

<button class="w-full h-full bg-surface-container border-2 border-ink-black cursor-pointer hover:scale-105 transition-transform" onclick="setColor('#fcf3e3')" type="button"></button>

<button class="w-full h-full bg-tertiary-fixed border-2 border-ink-black cursor-pointer hover:scale-105 transition-transform" onclick="setColor('#ffdad2')" type="button"></button>

</div>

<input id="selectedColor" name="color" type="hidden" value="#fcf3e3"/>

</div>

</div>

<div class="flex justify-end pt-4">

<button class="bg-slime-lime text-ink-black px-8 py-3 border-2 border-ink-black font-headline-md text-[18px] neo-brutal-shadow neo-brutal-shadow-hover neo-brutal-active flex items-center gap-2" type="submit">

                        POST TO WALL

                        <span class="material-symbols-outlined">send</span>

</button>

</div>

</form>

</div>

</div>

<!-- Footer -->

<footer class="bg-ink-black text-surface-container-low py-12 px-margin-mobile md:px-margin-desktop flex flex-col items-center gap-8 border-t-2 border-ink-black mt-12">

<div class="font-headline-md text-headline-md text-surface-container-low tracking-tight">Batch '26</div>

<nav class="flex flex-wrap justify-center gap-x-8 gap-y-4">

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Home</a>

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Meet the Class</a>

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Memories</a>

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Gallery</a>

<a class="font-body-md text-body-md text-slime-lime underline transition-colors" href="#">Thoughts Wall</a>

<a class="font-body-md text-body-md text-surface-container-low/80 hover:text-slime-lime transition-colors" href="#">Guestbook</a>

</nav>

<div class="font-body-md text-body-md opacity-60">© Class of 2026 • BS Bioinformatics</div>

</footer>

<script>

        function openModal() {

            document.getElementById('thoughtModal').classList.remove('hidden');

            document.body.style.overflow = 'hidden';

        }



        function closeModal() {

            document.getElementById('thoughtModal').classList.add('hidden');

            document.body.style.overflow = 'auto';

        }



        function setColor(color) {

            document.getElementById('selectedColor').value = color;

            // Visual feedback could be added here

        }



        function addThought(e) {

            e.preventDefault();

            const formData = new FormData(e.target);

            const msg = formData.get('message');

            const author = formData.get('author');

            const color = formData.get('color');

            const rotation = (Math.random() * 8 - 4).toFixed(2);

            

            const wall = document.getElementById('wall');

            const newCard = document.createElement('div');

            newCard.className = 'relative group';

            newCard.style.transform = `rotate(${rotation}deg)`;

            

            const tapeColor = ['bg-slime-lime', 'bg-sunset-coral', 'bg-secondary-container', 'bg-tertiary-container'][Math.floor(Math.random() * 4)];

            const icon = ['science', 'auto_awesome', 'terminal', 'favorite', 'rocket_launch'][Math.floor(Math.random() * 5)];



            newCard.innerHTML = `

                <div class="washi-tape ${tapeColor} -top-3 left-1/2 -translate-x-1/2 rotate-${Math.floor(Math.random()*6)}"></div>

                <div class="border-2 border-ink-black p-6 pt-10 min-h-[220px] flex flex-col justify-between neo-brutal-shadow neo-brutal-shadow-hover transition-all" style="background-color: ${color}">

                    <p class="font-handwritten text-xl leading-snug">"${msg}"</p>

                    <div class="mt-6 flex justify-between items-center">

                        <span class="font-label-bold text-[12px] uppercase tracking-widest text-ink-black/60">— ${author.toUpperCase()}</span>

                        <span class="material-symbols-outlined text-ink-black/20">${icon}</span>

                    </div>

                </div>

            `;

            

            wall.prepend(newCard);

            e.target.reset();

            closeModal();

        }



        // Close modal on escape

        document.addEventListener('keydown', (e) => {

            if (e.key === 'Escape') closeModal();

        });

    </script>

</body></html>





GUEST WALL









guest book <!DOCTYPE html>



<html class="scroll-smooth" lang="en"><head>

<meta charset="utf-8"/>

<meta content="width=device-width, initial-scale=1.0" name="viewport"/>

<title>Guestbook | Batch '26 BS Bioinformatics</title>

<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>

<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>

<!-- Tailwind Configuration -->

<script id="tailwind-config">

      tailwind.config = {

        darkMode: "class",

        theme: {

          extend: {

            "colors": {

                "tertiary-fixed-dim": "#ffb4a3",

                "on-error-container": "#93000a",

                "on-tertiary-fixed": "#3d0600",

                "on-error": "#ffffff",

                "on-tertiary-container": "#a82d11",

                "background": "#fff8f0",

                "outline": "#79767f",

                "slime-lime": "#DCFF5C",

                "inverse-surface": "#343025",

                "secondary-container": "#b5f0ce",

                "error-container": "#ffdad6",

                "surface-container-lowest": "#ffffff",

                "on-primary-fixed-variant": "#48416b",

                "on-primary-container": "#5c5580",

                "surface-variant": "#eae2d2",

                "tertiary": "#ae3115",

                "on-primary": "#ffffff",

                "secondary": "#32694e",

                "secondary-fixed-dim": "#99d3b3",

                "tertiary-fixed": "#ffdad2",

                "paper-grain": "#E8E0D1",

                "surface-dim": "#e2d9ca",

                "on-secondary-fixed": "#002113",

                "surface-container-low": "#fcf3e3",

                "ink-black": "#1A1712",

                "on-secondary": "#ffffff",

                "surface-tint": "#605984",

                "primary-fixed": "#e6deff",

                "on-surface": "#1f1b12",

                "on-surface-variant": "#48454e",

                "on-tertiary": "#ffffff",

                "primary-container": "#d6ccff",

                "surface-container": "#f6eddd",

                "surface-bright": "#fff8f0",

                "on-secondary-fixed-variant": "#175038",

                "outline-variant": "#c9c5cf",

                "secondary-fixed": "#b5f0ce",

                "primary": "#605984",

                "on-background": "#1f1b12",

                "inverse-on-surface": "#f9f0e0",

                "surface-container-highest": "#eae2d2",

                "on-tertiary-fixed-variant": "#8c1900",

                "surface": "#fff8f0",

                "error": "#ba1a1a",

                "primary-fixed-dim": "#cac0f2",

                "inverse-primary": "#cac0f2",

                "on-primary-fixed": "#1c153d",

                "tertiary-container": "#ffc5b8",

                "surface-container-high": "#f0e7d7",

                "on-secondary-container": "#386f54"

            },

            "borderRadius": {

                "DEFAULT": "0.25rem",

                "lg": "0.5rem",

                "xl": "0.75rem",

                "full": "9999px"

            },

            "spacing": {

                "margin-desktop": "48px",

                "gutter": "24px",

                "base-unit": "8px",

                "margin-mobile": "20px"

            },

            "fontFamily": {

                "headline-md": ["Syne"],

                "label-bold": ["Plus Jakarta Sans"],

                "body-lg": ["Plus Jakarta Sans"],

                "body-md": ["Plus Jakarta Sans"],

                "headline-lg": ["Syne"],

                "accent-caption": ["Syne"],

                "display-xl-mobile": ["Syne"],

                "display-xl": ["Syne"]

            },

            "fontSize": {

                "headline-md": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],

                "label-bold": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "700"}],

                "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "500"}],

                "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],

                "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "700"}],

                "accent-caption": ["20px", {"lineHeight": "24px", "fontWeight": "600"}],

                "display-xl-mobile": ["48px", {"lineHeight": "52px", "letterSpacing": "-0.02em", "fontWeight": "800"}],

                "display-xl": ["84px", {"lineHeight": "90px", "letterSpacing": "-0.04em", "fontWeight": "800"}]

            }

          },

        },

      }

    </script>

<style>

        .material-symbols-outlined {

            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;

        }

        .paper-texture {

            background-image: url("https://www.transparenttextures.com/patterns/felt.png");

            opacity: 0.05;

        }

        .washi-tape-green {

            background-color: #DCFF5C;

            mask-image: url("https://www.transparenttextures.com/patterns/natural-paper.png");

            box-shadow: 1px 1px 2px rgba(0,0,0,0.1);

        }

        .postcard-stack > div:nth-child(odd) {

            transform: rotate(-1deg);

        }

        .postcard-stack > div:nth-child(even) {

            transform: rotate(1.5deg);

        }

        .btn-active:active {

            transform: translate(4px, 4px);

            box-shadow: 0px 0px 0px #1A1712 !important;

        }

        .collage-element {

            pointer-events: none;

            z-index: 0;

        }

    </style>

</head>

<body class="bg-background text-ink-black font-body-md selection:bg-slime-lime selection:text-ink-black min-h-screen flex flex-col">

<!-- Texture Overlay -->

<div class="fixed inset-0 paper-texture pointer-events-none z-[100]"></div>

<!-- TopNavBar -->

<nav class="sticky top-0 w-full flex justify-between items-center px-6 md:px-margin-desktop py-4 z-50 bg-background border-b-2 border-ink-black shadow-[4px_4px_0px_#1A1712]">

<div class="font-headline-md text-headline-md font-bold text-ink-black">Batch '26</div>

<!-- Desktop Nav -->

<div class="hidden md:flex gap-8 items-center">

<a class="text-ink-black hover:text-tertiary transition-colors font-body-md" href="#">Home</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-body-md" href="#">Meet the Class</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-body-md" href="#">Memories</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-body-md" href="#">Gallery</a>

<a class="text-ink-black hover:text-tertiary transition-colors font-body-md" href="#">Thoughts Wall</a>

<a class="text-tertiary border-b-4 border-tertiary pb-1 font-body-md" href="#">Guestbook</a>

</div>

<!-- Mobile Menu Toggle -->

<button class="md:hidden p-2">

<span class="material-symbols-outlined">menu</span>

</button>

</nav>

<main class="flex-grow relative overflow-hidden">

<!-- Floating Science Accents -->

<div class="collage-element absolute top-20 -left-10 opacity-20 rotate-12">

<span class="material-symbols-outlined text-[120px]">dns</span>

</div>

<div class="collage-element absolute bottom-40 -right-10 opacity-20 -rotate-12">

<span class="material-symbols-outlined text-[150px]">science</span>

</div>

<!-- Hero Section -->

<header class="pt-16 pb-12 px-6 md:px-margin-desktop max-w-7xl mx-auto text-center relative z-10">

<h1 class="font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl mb-4 leading-tight tracking-tighter">

                Guestbook

            </h1>

<p class="font-accent-caption text-accent-caption text-on-surface-variant max-w-2xl mx-auto mb-10">

                wishes from the people who watched us grow

            </p>

<button class="bg-tertiary-fixed-dim text-tertiary font-headline-md text-[20px] px-10 py-4 border-2 border-ink-black shadow-[4px_4px_0px_#1A1712] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#1A1712] transition-all btn-active group">

<span class="flex items-center gap-2">

<span class="material-symbols-outlined">edit_note</span>

                    Sign the Guestbook

                </span>

</button>

</header>

<!-- Postcard Grid -->

<section class="px-6 md:px-margin-desktop max-w-7xl mx-auto pb-24 relative z-10">

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 postcard-stack">

<!-- Entry 1 -->

<div class="bg-white p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] relative flex flex-col min-h-[320px] hover:rotate-0 transition-transform duration-300">

<div class="absolute -top-3 left-1/4 w-16 h-6 washi-tape-green opacity-80 -rotate-2"></div>

<div class="mb-6 flex justify-between">

<span class="material-symbols-outlined text-tertiary">favorite</span>

<div class="text-right">

<p class="text-[10px] font-label-bold uppercase tracking-widest text-on-surface-variant">Stamp</p>

<div class="w-10 h-12 border border-dashed border-ink-black flex items-center justify-center bg-surface-container-low">

<span class="material-symbols-outlined text-sm">science</span>

</div>

</div>

</div>

<p class="font-body-md text-ink-black leading-relaxed flex-grow italic">

                        "Seeing you all evolve from curious freshmen to capable bioinformaticians has been the highlight of my tenure. Don't forget: data is just stories waiting for a voice. Go tell them well!"

                    </p>

<div class="mt-8 text-right self-end border-t border-ink-black/10 pt-4 w-full">

<p class="font-headline-md text-[18px]">Dr. Elena Vance</p>

<p class="font-label-bold text-[12px] text-on-surface-variant">Department Head</p>

</div>

</div>

<!-- Entry 2 -->

<div class="bg-surface-container-low p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] relative flex flex-col min-h-[320px] hover:rotate-0 transition-transform duration-300">

<div class="absolute -top-2 right-1/4 w-20 h-5 washi-tape-green opacity-80 rotate-3"></div>

<div class="mb-6">

<div class="inline-block px-3 py-1 bg-slime-lime border border-ink-black text-[10px] font-label-bold uppercase">Priority Mail</div>

</div>

<p class="font-body-md text-ink-black leading-relaxed flex-grow">

                        "Good luck with the sequencing of your own lives. May your algorithms always converge and your bugs be minor. We're rooting for you from the labs below!"

                    </p>

<div class="mt-8 text-right self-end border-t border-ink-black/10 pt-4 w-full">

<p class="font-headline-md text-[18px]">Marcus Thorne</p>

<p class="font-label-bold text-[12px] text-on-surface-variant">Junior Student (Class of '27)</p>

</div>

</div>

<!-- Entry 3 -->

<div class="bg-white p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] relative flex flex-col min-h-[320px] hover:rotate-0 transition-transform duration-300">

<div class="absolute bottom-10 -left-4 w-12 h-12 bg-tertiary-fixed border-2 border-ink-black rounded-full flex items-center justify-center rotate-12">

<span class="material-symbols-outlined text-tertiary">celebration</span>

</div>

<div class="flex justify-between items-start mb-6">

<div class="space-y-1">

<div class="w-12 h-[2px] bg-ink-black"></div>

<div class="w-8 h-[2px] bg-ink-black"></div>

<div class="w-10 h-[2px] bg-ink-black"></div>

</div>

<span class="material-symbols-outlined text-on-surface-variant">mail</span>

</div>

<p class="font-body-md text-ink-black leading-relaxed flex-grow italic">

                        "To my favorite study group: we survived the 48-hour hackathons and the 8 AM labs. The world isn't ready for this much brain power in one batch. Stay golden!"

                    </p>

<div class="mt-8 text-right self-end border-t border-ink-black/10 pt-4 w-full">

<p class="font-headline-md text-[18px]">Sarah Chen</p>

<p class="font-label-bold text-[12px] text-on-surface-variant">Alumni Liaison</p>

</div>

</div>

<!-- Entry 4 -->

<div class="bg-surface-container-highest p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] relative flex flex-col min-h-[320px] hover:rotate-0 transition-transform duration-300">

<div class="absolute -top-3 left-10 w-16 h-7 washi-tape-green opacity-80 -rotate-12"></div>

<div class="mb-6 flex items-center gap-2">

<span class="material-symbols-outlined text-secondary">verified</span>

<span class="font-label-bold text-[10px] uppercase">Faculty Verified</span>

</div>

<p class="font-body-md text-ink-black leading-relaxed flex-grow">

                        "It has been an honor lecturing for Batch '26. Your curiosity pushed me to be a better teacher. I expect great things from your research papers in the coming years."

                    </p>

<div class="mt-8 text-right self-end border-t border-ink-black/10 pt-4 w-full">

<p class="font-headline-md text-[18px]">Prof. Julian K.</p>

<p class="font-label-bold text-[12px] text-on-surface-variant">Computational Biology</p>

</div>

</div>

<!-- Entry 5 -->

<div class="bg-white p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] relative flex flex-col min-h-[320px] hover:rotate-0 transition-transform duration-300">

<div class="absolute top-2 right-2 flex gap-1">

<div class="w-3 h-3 rounded-full bg-tertiary"></div>

<div class="w-3 h-3 rounded-full bg-slime-lime"></div>

<div class="w-3 h-3 rounded-full bg-primary"></div>

</div>

<div class="mb-6 flex flex-col gap-1">

<div class="h-1 w-full bg-ink-black/5"></div>

<div class="h-1 w-full bg-ink-black/5"></div>

<div class="h-1 w-full bg-ink-black/5"></div>

</div>

<p class="font-body-md text-ink-black leading-relaxed flex-grow italic">

                        "Batch '26, you've shown us that bioinformatics isn't just about code—it's about the passion for solving life's biggest mysteries. Congrats on the finish line!"

                    </p>

<div class="mt-8 text-right self-end border-t border-ink-black/10 pt-4 w-full">

<p class="font-headline-md text-[18px]">The Registrar Office</p>

<p class="font-label-bold text-[12px] text-on-surface-variant">Support Staff</p>

</div>

</div>

<!-- Entry 6 -->

<div class="bg-secondary-container p-6 border-2 border-ink-black shadow-[6px_6px_0px_#1A1712] relative flex flex-col min-h-[320px] hover:rotate-0 transition-transform duration-300">

<div class="absolute -top-2 left-1/3 w-14 h-5 washi-tape-green opacity-80 rotate-6"></div>

<div class="mb-6">

<span class="material-symbols-outlined text-on-secondary-container text-3xl">mood</span>

</div>

<p class="font-body-md text-ink-black leading-relaxed flex-grow">

                        "Your energy in the cafeteria was infectious! We'll miss the late-night coffee runs and the intense discussions over lunch. Come back and visit soon!"

                    </p>

<div class="mt-8 text-right self-end border-t border-ink-black/10 pt-4 w-full">

<p class="font-headline-md text-[18px]">Ms. Rosa</p>

<p class="font-label-bold text-[12px] text-on-surface-variant">Campus Services</p>

</div>

</div>

</div>

</section>

<!-- Interactive Stamps / Accents -->

<div class="absolute bottom-10 left-10 animate-pulse">

<div class="w-32 h-32 border-4 border-dashed border-tertiary-fixed-dim rounded-full flex items-center justify-center text-center p-4 -rotate-12">

<span class="font-headline-md text-[14px] text-tertiary-fixed-dim leading-tight">CLASS OF 2026 OFFICIAL</span>

</div>

</div>

</main>

<!-- Footer -->

<footer class="w-full mt-auto bg-ink-black dark:bg-ink-black flex flex-col items-center gap-6 py-12 px-6 md:px-margin-desktop text-surface-container-low border-t-2 border-ink-black">

<div class="font-headline-md text-headline-md text-surface-container-low">Batch '26</div>

<div class="flex flex-wrap justify-center gap-6 md:gap-12">

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md" href="#">Home</a>

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md" href="#">Meet the Class</a>

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md" href="#">Memories</a>

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md" href="#">Gallery</a>

<a class="text-surface-container-low/80 hover:text-surface-container-low transition-colors font-body-md" href="#">Thoughts Wall</a>

<a class="text-slime-lime underline font-body-md" href="#">Guestbook</a>

</div>

<div class="flex items-center gap-4 mt-4">

<div class="w-12 h-12 bg-surface-container-low/10 rounded-full flex items-center justify-center hover:bg-tertiary transition-colors cursor-pointer">

<span class="material-symbols-outlined">share</span>

</div>

<div class="w-12 h-12 bg-surface-container-low/10 rounded-full flex items-center justify-center hover:bg-tertiary transition-colors cursor-pointer">

<span class="material-symbols-outlined">download</span>

</div>

</div>

<p class="font-body-md text-body-md text-surface-container-low/60 mt-8">

            © Class of 2026 • BS Bioinformatics

        </p>

</footer>

<!-- Interactive Script for Micro-interactions -->

<script>

        document.addEventListener('DOMContentLoaded', () => {

            const postcards = document.querySelectorAll('.postcard-stack > div');

            

            postcards.forEach(card => {

                card.addEventListener('mouseenter', () => {

                    const randomRot = (Math.random() * 4 - 2).toFixed(1);

                    card.style.transform = `translateY(-8px) rotate(${randomRot}deg)`;

                    card.style.boxShadow = '8px 8px 0px #1A1712';

                });



                card.addEventListener('mouseleave', () => {

                    card.style.transform = '';

                    card.style.boxShadow = '';

                });



                card.addEventListener('mousedown', () => {

                    card.style.transform = 'translate(4px, 4px) rotate(0deg)';

                    card.style.boxShadow = '0px 0px 0px #1A1712';

                });



                card.addEventListener('mouseup', () => {

                    const randomRot = (Math.random() * 4 - 2).toFixed(1);

                    card.style.transform = `translateY(-8px) rotate(${randomRot}deg)`;

                    card.style.boxShadow = '8px 8px 0px #1A1712';

                });

            });

        });

    </script>

</body></html>



