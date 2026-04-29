@extends('public.layout')

@section('content')
<section id="section-fd438854-5571-49be-9b78-77eefe20563f" class="solid-section is-font-color-light is-background-color-dark" data-el-id="7ef57a04-86ee-43c0-b038-f43964424f77">
    <style>
        nav .header { transform: translateY(42px) !important; }
        nav .header.scroll { transform: translateY(0) !important; }
    </style>
    <span class="lp-a">
        <div class="lp-a">
        <div class="marquee"  style="--transformSize: -200%;">
            <span></span>
        </div>
        </div>
    </span>
</section>

<section id="section-c008e2e1-0e21-48e2-b41f-743f48d76b16"  class="video-section is-font-color-light is-background-color-dark" data-el-id="87a06c29-65c8-4b38-a684-417b781b7c7d">
    <div class="video-wrapper">
        <div class="full-screen-video-component">
        <div class="video-wrapper">
            <video class="lazy" poster="./image/bg2.jpg" preload="none" muted playsinline>
                <source data-src="./image/vidio.mp4" type="video/mp4">
            </video>
        </div>
        </div>
    </div>
    <div class="overlay-component"style="--section-overlay: rgba(0, 0, 0, 0.30);"></div>
    <div class="opening-with-search">
        <div class="lp-container wrap"> 
            <div class="lp-title-group">
                <h1 class="lp-h1 opening-title">{{trans('panel.brand.judul') }}</h1>
                <div class="opening-description bold"><p>{{trans('panel.brand.ket') }}</p></div>
            </div>    
                <a
                    role="button"
                    data-type="MODAL_e1653eba-dcbb-4da3-8af3-0290762a7400"
                    class="search-bar border-radius border-radius--large"
                    style="margin-bottom: 10px;">
                    <span class="search-bar__placeholder">Search properties, locations...</span>
                    <div class="icons">
                    <div class="icon-holder">
                        <span class="lp-input-icon lp-input-icon--aim opening-with-search--aim search-near"></span>
                    </div>
                    <span class="lp-btn lp-btn--circle lp-btn-icon lp-btn-icon--search search-button"></span>
                    </div>
                </a>
        </div>
    </div>
</section>

<section id="section-4a22cd7d-237f-4f55-a358-f18a0817d069" style="border-radius:0px;"  class="solid-section is-font-color-dark is-background-color-light" data-el-id="3f2bd432-7a17-477a-b60f-a4d73fd2bdbd">
    <div class="lp-container lp-vertical-paddings--large quick-links" style="--titleColor: rgba(0, 26, 114, 1)">
        <div class="quick-links__wrapper">
            <div class="lp-title-group title-group">
                <h2 class="lp-h2 title-group__title">Our Regions</h2>
                <div class="lp-text--subtitle lp-a title-group__subtitle"><p><span class="NormalTextRun SCXW63315036 BCX0">Discover </span><span class="NormalTextRun SCXW63315036 BCX0">the home you&rsquo;ve been waiting for.</span></p></div>
            </div>
            <div class="regions">
                @foreach ($region as $v)
                    <div class="regions__card">
                        <a href="{{route('region',$v[7])}}"  class="lp-btn lp-btn--select lp-btn-icon lp-icon lp-icon--arrow regions__link ">
                            <span class="regions__link-text">{{$v[7]}}</span>
                        </a>
                        <div class="regions__image-container">
                            <img src="{{$v[6]}}" sizes="50vw" alt="{{$v[7]}}" class="regions__image" loading="lazy">
                        </div>
                    </div>
                @endforeach
                
            </div>
        </div>
    </div>
</section>

<section id="section-02d3031e-cf2b-47f6-9455-c7a67dd3539e"  class="solid-section is-font-color-dark is-background-color-light" data-el-id="ea7f249f-0f43-4ba3-9d19-bded92e9b79d">
    <div class="lp-vertical-paddings--large featured-properties"
        style="
            --titleColor: #001A72;
            --overlayColor  : rgba(0, 0, 0, 0.3);
        "
        data-neighborhoods-order=""
    >
        <div class="lp-container">
            <div class="featured-properties__inner">
                <div class="featured-properties__header">
                    <div class="featured-properties__title-group">
                        <h2 class="lp-h2 featured-properties__title">Featured Properties</h2>
                        <div class="featured-properties__description"><p>Check out some of our most exclusive houses, apartments, townhomes, penthouses, and more.</p></div>
                    </div>
                    <div class="featured-properties__buttons">
                    </div>
                </div>
                <div class="featured-properties__grid-wrapper">
                    <div id="iklanProperti">
                        
                    </div>
                    <div class="featured-properties__cta">
                        <a href="/buy" class="lp-btn js-custom-btn button-style-1">View More</a>
                    </div> 
                </div>
            </div>
        </div>
    </div>
</section>

@endsection