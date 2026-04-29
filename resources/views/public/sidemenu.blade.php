<div id="globalSidemenu" class="sidemenu">
            <div class="sidemenu" data-linkStyle="">
                <!-- Heading -->
                <div class="sidemenu__heading">
                <div class="logo-wrapper">
                    <img src="{{asset('image/logo1.png')}}" style="height:40px" alt="Logo" class="heading-logo">
                </div>
                <div class="heading-right">
                    <div class="call-btn desktop-view">
                    <div class="paragraph--12">{{trans('global.call') }}</div>
                    <a href="tel:18777374268" class="lp-link">+62 | Dea Guru</a>
                    </div>
                    <div class="heading-button">
                    <a href="/home-search/listings" class="sidemenu-find-btn lp-btn lp-btn--filled lp-btn--dark lp-btn--medium lp-btn-icon lp-btn-icon--search">
                        <span>Find a Home</span>
                    </a>
                    <div class="close-btn">
                        <button class="sidemenu-close-btn toggle lp-btn-icon--close lp-btn lp-btn--outline lp-btn--medium lp-btn-icon" aria-label="Close Button"></button>
                    </div>
                    </div>
                </div>
                </div>

                <!-- Content -->
                <div class="sidemenu__content">
                <div class="call-btn mobile-view">
                    <div class="paragraph--12">{{trans('global.call') }}</div>
                    <a href="tel:18777374268" class="lp-link"> +62 | Dea Guru</a>
                </div>

                <!-- Menu Links -->
                <ul class="menu-container">
                    <li class="navigation__item"><a href="/buy" class="navigation__link fadeInUp">{{ trans('panel.menu.a') }}</a></li>
                    <li class="navigation__item"><a href="/rent" class="navigation__link fadeInUp">{{ trans('panel.menu.b') }}</a></li>
                    <li class="navigation__item"><a href="/sell" class="navigation__link fadeInUp">{{ trans('panel.menu.c') }}</a></li>
                    <li class="navigation__item"><a href="/comming-soon" class="navigation__link fadeInUp">{{ trans('panel.menu.d') }}</a></li>
                </ul>
                <!-- Button Group -->
                <div class="button-group">
                    <div class="button-group__wrapper">
                    <a href="https://app.luxurypresence.com/" target="_blank" class="sidemenu-login-btn lp-btn lp-btn--outline lp-btn-icon lp-btn-icon--lock-big button-style-1">
                        <span>Agent Login</span>
                    </a>
                    <a href="https://serhantready.com" target="_blank" class="sidemenu-join-btn lp-btn lp-btn--outline lp-btn-icon lp-btn-icon--arrow">
                        <span>Join Us</span>
                    </a>
                    </div>
                </div>
                </div>

                <!-- Mask Image -->
                <div style="position: relative;top: -65%;">
                <img src="{{$dt[6]}}" alt="Image Modal">
                <div style="
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: #a8c1ac;
                    opacity: 0.3;
                    pointer-events: none;
                "></div>

                </div>
            </div>
</div>


<script>
    window.addEventListener('scroll', function () {
        const header = document.querySelector('Header');
        if (window.scrollY > 50) {
            header.classList.add('scroll');
        } else {
            header.classList.remove('scroll');
        }
    });

    document.addEventListener("DOMContentLoaded", function () {
        const sidemenu = document.getElementById("globalSidemenu");
        document.querySelector(".hamburger-component").addEventListener("click", function () {
            sidemenu.classList.toggle("visible"); 
        });

        document.querySelector(".sidemenu-close-btn").addEventListener("click", function () {
            sidemenu.classList.toggle("visible"); 
        });
    });
</script>