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
            <video class="lazy"
            poster="{{$dt[6]}}"
            style="height:100%;"
            loop
            muted
            autoplay
            playsinline>
                <source data-src="./image/-f4b4-4b35-bf4e-0ab7785839b1.mp4" type="video/webm;codecs=vp9">
                <source data-src="./image/-f4b4-4b35-bf4e-0ab7785839b1.mp4" type="video/mp4;codecs=hvc1">
                <source data-src="./image/-f4b4-4b35-bf4e-0ab7785839b1.mp4" type="video/mp4">
            </video>
        </div>
        </div>
    </div>
    <div class="overlay-component"style="--section-overlay: rgba(0, 0, 0, 0.30);"></div>
    <div class="opening-with-search">
        <div class="lp-container wrap"> 
            <div class="lp-title-group">
                <h1 class="lp-h1 opening-title">{{trans('panel.buy') }}</h1>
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
                    <div id="iklanProperti" >
                        
                    </div>
                </div>
            </div>

            <div class="pagination-container">
                <div class="paginationjs">
                    <div class="paginationjs-pages">
                    <ul>
                        <!-- Previous Button -->
                        <li class="paginationjs-prev" id="pegiIklan-prev">
                        <a title="Prev page">«</a>
                        </li>
                        <li class="paginationjs-next" id="pegiIklan-next">
                        <a title="Next page">»</a>
                        </li>
                    </ul>
                    </div>
                </div>
                </div>
        </div>
    </div>
</section>

@endsection