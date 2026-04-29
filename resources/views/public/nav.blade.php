<nav id="global-navbar" data-el-id="4e555a69-f798-41f4-afbe-f32dc62d5c15">
    <header class="header">
        <div class="header__container" style="--accentColor:">
            <div class="navbar">

                <!-- Logo -->
                <div class="logo fadeInUp">
                <a href="/" class="logo__link">
                    <img
                    src="{{asset('image/logo1.png')}}"
                    srcset="
                        {{asset('image/logo1.png')}} 320w,
                        {{asset('image/logo1.png')}} 960w
                    "
                    
                    alt="Company logo"
                    class="logo__img dark"
                    size="80px"
                    >
                    <img
                    src="{{asset('image/logo1.png')}}"
                    alt="Company logo"
                    class="logo__img light"
                    size="80px"
                    >
                </a>
                </div>

                <!-- Navigation -->
                <ul class="navigation">
                    <li class="navigation__item"><a href="/buy" class="navigation__link fadeInUp">{{ trans('panel.menu.a') }}</a></li>
                    <li class="navigation__item"><a href="/rent" class="navigation__link fadeInUp">{{ trans('panel.menu.b') }}</a></li>
                    <li class="navigation__item"><a href="/sell" class="navigation__link fadeInUp">{{ trans('panel.menu.c') }}</a></li>
                    <li class="navigation__item"><a href="/new-development" class="navigation__link fadeInUp">{{ trans('panel.menu.d') }}</a></li>
                </ul>

                <!-- Header Actions -->
                <div class="header-actions"> 
                    <a role="button" data-type="MODAL_e1653eba-dcbb-4da3-8af3-0290762a7400" class="header-modal-btn lp-btn lp-btn--outline lp-btn--light lp-btn--medium
                        lp-btn-icon lp-btn-icon--search fadeInUp" aria-label="search" id="btnSearchHeader">
                        <span class="header-modal-btn__content">{{trans('global.search')}}</span>
                    </a>
                    <button
                        type="button"
                        class="lp-btn lp-btn--outline lp-btn--light lp-btn--medium lp-btn-icon lp-btn-icon--burger hamburger-component fadeInUp"
                        title="Toggle Sidemenu" >
                        <span class="hamburger__content">Menu</span>
                    </button> 
                    <div id="language"></div>
                </div>

            </div>
        </div>
        
    </header>
</nav>