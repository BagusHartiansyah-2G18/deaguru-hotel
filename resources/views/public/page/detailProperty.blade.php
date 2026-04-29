
@extends('public.layout')
<link rel="stylesheet" type="text/css" href="{{ asset('serhant/detailProperty.css') }}" /> 
<style>
  /* .header__container{
    background-color : black;
    border-radius: 10px;
  } */
</style>
@section('content')

<section id="section-c2bca549-dd29-48e8-adf8-1a284db5465c"
  class="solid-section is-font-color-dark is-background-color-light" data-el-id="2825503f-43e6-4ca7-adf2-0f79a307b68d">
  <div class="lp-container breadcrumb-container offset signature-section">
    <ol class="breadcrumb-list" vocab="https://schema.org/" typeof="BreadcrumbList">
      <meta property="name" content="Breadcrumb List">
      <li class="breadcrumb-item" property="itemListElement" typeof="ListItem">
        <a id="homeLink" property="item" typeof="WebPage" href="/"
          class="svg-link lp-link" data-uw-rm-brl="PR"
          data-uw-original-href="https://serhant.com/" aria-label="serhant.com" data-uw-rm-empty-ctrl="">
          {{trans('global.home')}}
        </a>
        <meta property="name" content="Home">
        <meta property="position" content="1">
      </li>
      <span class="lp-icon lp-icon--arrow"></span>

      @if(strtolower($iklan[0][0])==strtolower("For Sale"))
        <li class="breadcrumb-item" property="itemListElement" typeof="ListItem">
            <a property="item" typeof="WebPage" class="paragraph--14 bold lp-link " href="/buy" data-uw-rm-brl="PR" data-uw-original-href="/buy" aria-label="Buy" data-uw-rm-empty-ctrl="">
              <span property="name" data-uw-rm-color-contrast="prs">
                {{trans('panel.menu.a')}}
              </span>
            </a>
          <meta property="position" content="2">          
        </li>
      @else
        <li class="breadcrumb-item" property="itemListElement" typeof="ListItem">
            <a property="item" typeof="WebPage" class="paragraph--14 bold lp-link " href="/rent" data-uw-rm-brl="PR" data-uw-original-href="/buy" aria-label="Buy" data-uw-rm-empty-ctrl="">
              <span property="name" data-uw-rm-color-contrast="prs">
                {{trans('panel.menu.b')}}
              </span>
            </a>
          <meta property="position" content="2">          
        </li>
      @endif
      <span class="lp-icon lp-icon--arrow"></span>
      <li class="breadcrumb-item" property="itemListElement" typeof="ListItem">
        <span id="lastItem" property="item" typeof="WebPage"
          resource="https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260"
          class="paragraph--14">
          <span property="name" data-uw-rm-color-contrast="prs">
             {{$iklan[0][5]}}
          </span>
        </span>
        <meta property="position" content="3">
      </li>
    </ol>
  </div>
</section>



<section id="section-e656dfcf-b09b-446f-a1b4-290d25861b8a"
  class="solid-section is-font-color-dark is-background-color-light" data-el-id="0313b597-e1b7-4429-afde-bd2970e1b070">
  <div id="tabs" class="modal-1 js" data-data-uw-rm-color-contrast-styled="true" data-uw-rm-color-contrast="afix"
    style="background: rgb(0, 0, 0) !important; transition: all;">
    <div class="btn-group">
      <div class="nav-tab">
        <a href="#first_tab"
          class="modal-btn active lp-btn lp-btn--medium lp-btn--light lp-btn--outline lp-btn-icon lp-btn-icon--search"
          data-uw-rm-brl="PR" data-uw-original-href="#first_tab" aria-label="search" data-uw-rm-empty-ctrl=""><span
            data-uw-rm-color-contrast="prs">Photos</span></a>
        <a href="#second_tab"
          class="modal-btn lp-btn lp-btn-icon lp-btn-icon--map-view lp-btn--medium lp-btn--light lp-btn--outline"
          data-uw-rm-brl="PR" data-uw-original-href="#second_tab" aria-label="Map" data-uw-rm-empty-ctrl=""><span
            data-uw-rm-color-contrast="prs">Map</span></a>
        <a href="#third_tab"
          class="modal-btn street-view-tab lp-btn lp-btn-icon lp-btn-icon--street-view lp-btn--medium lp-btn--light lp-btn--outline"
          style="display: none;" data-uw-rm-brl="PR" data-uw-original-href="#third_tab" aria-label="View"
          data-uw-rm-empty-ctrl=""><span data-uw-rm-color-contrast="prs">View</span></a>
      </div>

      <div class="share-close">
        <div class="share-dropdown share-dropdown--bottom">
          <button class="lp-btn lp-btn-icon lp-btn--medium lp-btn-icon--share lp-btn--light lp-btn--outline"
            aria-label="Share" data-uw-rm-empty-ctrl=""><span data-uw-rm-color-contrast="prs">Share</span></button>
          <ul class="paragraph--14">
            <li><a
                href="https://www.facebook.com/sharer/sharer.php?u=https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260&amp;quote="
                class="socials__link" target="_blank" data-uw-rm-color-contrast="prs" data-uw-rm-brl="PR"
                data-uw-original-href="https://www.facebook.com/sharer/sharer.php?u=https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260&amp;quote="
                aria-label="Facebook - open in a new tab" data-uw-rm-ext-link=""
                uw-rm-external-link-id="https://www.facebook.com/sharer/sharer.php?u=https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260&amp;quote=$facebook">Facebook
                <span class="lp-icon lp-icon--facebook"></span></a></li>
            <li><a
                href="https://twitter.com/intent/tweet?url=https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260"
                class="socials__link" target="_blank" data-uw-rm-color-contrast="prs" data-uw-rm-brl="PR"
                data-uw-original-href="https://twitter.com/intent/tweet?url=https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260"
                aria-label="Twitter - open in a new tab" data-uw-rm-ext-link=""
                uw-rm-external-link-id="https://twitter.com/intent/tweet?url=https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260$twitter">Twitter
                <span class="lp-icon lp-icon--twitter"></span></a></li>
            <li><a
                href="https://www.linkedin.com/sharing/share-offsite/?url=https://serhant.com/blogs/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260&amp;media=https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/-5649675470105296254.jpg&amp;description="
                class="socials__link" target="_blank" data-uw-rm-color-contrast="prs"
                aria-label="LinkedIn - open in a new tab" data-uw-rm-ext-link=""
                uw-rm-external-link-id="https://www.linkedin.com/sharing/share-offsite/?url=https://serhant.com/blogs/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260&amp;media=https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/-5649675470105296254.jpg&amp;description=$linkedin">LinkedIn
                <span class="lp-icon lp-icon--linkedin"></span></a></li>
            <li><a
                href="mailto:?subject=21 &amp; 407 Fairfield Pond Ln&amp;body=21 &amp; 407 Fairfield Pond Ln - https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260"
                class="socials__link"
                aria-label="send an email to ?subject=21 &amp; 407 Fairfield Pond Ln&amp;body=21 &amp; 407 Fairfield Pond Ln - https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260"
                data-uw-rm-vglnk=""
                uw-rm-vague-link-id="mailto:?subject=21 &amp; 407 fairfield pond ln&amp;body=21 &amp; 407 fairfield pond ln - https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260$send an email to ?subject=21 &amp; 407 fairfield pond ln&amp;body=21 &amp; 407 fairfield pond ln - https://serhant.com/properties/21-407-fairfield-pond-ln-sagaponack-ny-11962-924260"
                data-uw-rm-color-contrast="prs">Email <span class="lp-icon lp-icon--email"></span></a></li>
          </ul>
        </div>

        <button class="lp-btn lp-btn--medium lp-btn--light lp-btn--outline close js" aria-label="close modal"><span
            class="lp-icon lp-icon--close"></span></button>
      </div>
    </div>

    <div class="tabs-content">

      <div id="first_tab">
        <div class="images__wrap">
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/-5649675470105296254.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/7544496434693343547.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/6538612960871498415.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/-7793618415834992017.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/-5496483745665781840.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/6937675501358775123.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/4229821996228009385.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/5143583128755305624.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
          <div class="images__item js" data-index="@index">
            <img
              src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/-6141236967650018295.jpg"
              alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
          </div>
        </div>
        <div class="current-slide paragraph--16" data-uw-rm-color-contrast="prs"><span class="update-js"
            data-uw-rm-color-contrast="prs">01</span> / <span data-uw-rm-color-contrast="afix"
            data-data-uw-rm-color-contrast-styled="true"
            style="color: rgb(152, 152, 152) !important; transition: all;">09</span></div>
      </div>
      <div id="second_tab" class="tab-wrap" style="display: none;">
        <div class="property-map">
          <div class="property-map__canvas map-container" data-lat="40.916708" data-lng="-72.265741">
            <div style="height: 100%; width: 100%;">
              <div style="overflow: hidden;"></div>
            </div>
          </div>
        </div>

      </div>

      <div id="third_tab" class="tab-wrap" style="display: none;">
        <div id="street-view" class="street-panorama" data-lat="40.916708" data-lng="-72.265741">
        </div>
      </div>

    </div>
  </div>

  <div class="lp-container lp-vertical-paddings signature-section">
    <div class="collection slick-initialized slick-slider" style="--titleColor: rgba(0, 26, 114, 1)" role="region"
      aria-roledescription="carousel">
      <div class="slick-list">
        <div class="slick-track" style="opacity: 1; width: 3262px;">
          <div class="slick-slide slick-current slick-active" data-slick-index="0"
            style="width: 1631px; position: relative; left: 0px; top: 0px; z-index: 999; opacity: 1;" role="group"
            aria-roledescription="slide">
            <div>
              <div data-index="0" class="item  " style="width: 100%; display: inline-block;">

                <div class="signature-cell" data-uw-rm-color-contrast="prs">{{env('APP_NAME', 'Laravel')}}</div>
                <div class="lp-tag lp-tag-card" data-uw-rm-color-contrast="prs">{{$iklan[0][0]}}</div>

                <button class="lp-btn lp-btn-icon lp-btn--medium lp-btn-icon--play lp-btn--filled lp-btn--light"
                  data-type="VIDEO" data-src="https://www.youtube.com/watch?v=qhkSFtUENls" tabindex="0"
                  data-uw-rm-color-contrast="prs">Play</button>
                <img
                  src="{{$iklan[0][6]}}"
                  src="{{$iklan[0][5]}}" loading="lazy">
              </div>
            </div>
            
            @foreach( $image as $o)
              @switch($loop->index)
                @case(0)
                  <div>
                    <div class="item  " style="width: 100%; display: inline-block;">
                      <img
                        src="{{$o[2]}}"
                        src="{{$o[1]}}" loading="lazy" data-uw-rm-alt-original="10 E 67TH Street" data-uw-rm-alt="ALT">
                    </div>
                  </div>
                @break
                @case(1)
                  <div>
                    <div data-index="2" class="item  item--fade item--fade-tablet"
                      data-data-uw-rm-color-contrast-styled="true" data-uw-rm-color-contrast="afix"
                      style="width: 100%; display: inline-block;">
                      <button class="lp-btn lp-btn--outline lp-btn--light lp-btn--small pop-up-js show-more visible-sm "
                        tabindex="0" data-uw-rm-color-contrast="afix" data-data-uw-rm-color-contrast-styled="true"
                        style="color: rgb(255, 255, 255) !important; transition: 0.3s ease-out;">+12</button>
                      <img
                        src="{{$o[2]}}"
                        src="{{$o[1]}}" loading="lazy" data-uw-rm-alt-original="10 E 67TH Street" data-uw-rm-alt="ALT">
                    </div>
                  </div>
                @break
                @case(2)
                  <div>
                    <div data-index="3" class="item  " style="width: 100%; display: inline-block;">
                      <img
                        src="{{$o[2]}}"
                        src="{{$o[1]}}" loading="lazy" data-uw-rm-alt-original="10 E 67TH Street" data-uw-rm-alt="ALT">
                    </div>
                  </div>
                @break
                @case(3)
                  <div>
                    <div data-index="4" class="item item--fade " data-data-uw-rm-color-contrast-styled="true"
                      data-uw-rm-color-contrast="afix" style="width: 100%; display: inline-block;">
                      <button
                        class="lp-btn lp-btn-icon lp-btn-icon--arrow lp-btn--outline lp-btn--light lp-btn--medium show-more pop-up-js hidden-sm "
                        tabindex="0" data-uw-rm-color-contrast="afix" data-data-uw-rm-color-contrast-styled="true"
                        style="color: rgb(255, 255, 255) !important; transition: 0.3s ease-out;">View All Photos</button>
                      <button class="lp-btn lp-btn--outline lp-btn--light lp-btn--small pop-up-js show-more visible-sm "
                        tabindex="0" data-uw-rm-color-contrast="afix" data-data-uw-rm-color-contrast-styled="true"
                        style="color: rgb(255, 255, 255) !important; transition: 0.3s ease-out;">+10</button>
                      <img
                        src="{{$o[2]}}"
                        src="{{$o[1]}}" loading="lazy" data-uw-rm-alt-original="10 E 67TH Street" data-uw-rm-alt="ALT">
                    </div>
                  </div>
                @break 
              @endswitch
            @endforeach
          </div>

          <!-- <div class="slick-slide" data-slick-index="1" aria-hidden="true"
            style="width: 1631px; position: relative; left: -1631px; top: 0px; z-index: 998; opacity: 0;" tabindex="-1"
            role="group" aria-roledescription="slide">
            <div>
              <div data-index="5" class="item  " style="width: 100%; display: inline-block;">

                <img
                  src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/6937675501358775123.jpg"
                  alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
              </div>
            </div>
            <div>
              <div data-index="6" class="item  " style="width: 100%; display: inline-block;">

                <img
                  src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/4229821996228009385.jpg"
                  alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
              </div>
            </div>
            <div>
              <div data-index="7" class="item  " style="width: 100%; display: inline-block;">

                <img
                  src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/5143583128755305624.jpg"
                  alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
              </div>
            </div>
            <div>
              <div data-index="8" class="item  " style="width: 100%; display: inline-block;">

                <img
                  src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/924260/-6141236967650018295.jpg"
                  alt="21 &amp; 407 Fairfield Pond Ln" loading="lazy">
              </div>
            </div>
            <div></div>
          </div> -->
        </div>
      </div>
    </div>
    <div class="row">
      <div class="info">
        <h3 class="lp-h3 title" data-uw-rm-color-contrast="prs" role="heading" aria-level="1"
          data-uw-rm-heading="level">{{$iklan[0][5]}}</h3>
        <!-- <p class="address paragraph--14" data-uw-rm-color-contrast="prs"> {{$iklan[0][5]}}</p> -->
        <h4 class="lp-h4" data-uw-rm-color-contrast="prs" data-uw-rm-sr="" role="heading" aria-level="2"
          data-uw-rm-heading="level">{{$iklan[0][1]}}</h4>

        <div class="bottom-row">
          <ul class="detail paragraph--12">
            <li data-uw-rm-color-contrast="prs"> {{$iklan[0][2]}}</li>

            <li data-uw-rm-color-contrast="prs">{{$iklan[0][3]}}</li>

            <!-- <li data-uw-rm-color-contrast="prs">{{$iklan[0][2]}}</li> -->
          </ul>
        </div>
      </div> 
  </div>
</section>


<section id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe"
  class="solid-section is-font-color-dark is-background-color-light" data-el-id="b4667e60-0621-4537-aeff-c5134c3bb948">

  <div class="lp-container property-details lp-vertical-paddings" style="--sectionHeadingColor: rgba(0, 26, 114, 1)">
    <div class="main-wrapper">
      <div class="content js-content">
        <div class="section js-section" data-section="description">
          <h2 class="lp-h2 section__title" data-uw-rm-color-contrast="prs">{{trans('global.description')}}</h2>
          <div class="property-description collapsible-text visible collapsible" style="--fullHeight: 464px; --shortHeight: 272px;">
            <div class="text-container">
              <div class="text-wrap">
                <div class="text-wrap__full">
                  @foreach($deskripsi as $o)
                    <p class="x_MsoNormal"><span>{{$o[2]}}</span></p>
                  @endforeach
                </div>
                <div class="text-wrap__short">
                  @foreach($deskripsi as $o)
                    <p class="x_MsoNormal"><span>{{$o[2]}}</span></p>
                  @endforeach
                </div>
              </div>
            </div>
            <a class="lp-link lp-link-icon lp-link-icon--arrow-down collapse-btn" data-uw-rm-kbnav="anohref"
              tabindex="0"><span class="collapse-btn__more" data-uw-rm-color-contrast="prs">Read More</span><span
                class="collapse-btn__less" data-uw-rm-color-contrast="prs">Read Less</span></a>
          </div>
        </div>
        <div class="section js-section js-overview" data-section="overview">
          <h2 class="lp-h2 section__title" data-uw-rm-color-contrast="prs">Overview</h2>
          <div class="property-info">
            <div class="property-info__content property-info__overview">
              <div class="copy-block">

                <div class="copy-block__item">
                  <div class="copy-block__title bold-700" data-uw-rm-color-contrast="prs">Property Type</div>
                  <div class="copy-block__value js-property-type" data-uw-rm-color-contrast="prs">Other</div>
                </div>
                <div class="copy-block__item">
                  <div class="copy-block__title bold-700" data-uw-rm-color-contrast="prs">Location</div>
                  <div class="copy-block__value" data-uw-rm-color-contrast="prs">{{$iklan[0][5]}}</div>
                </div>
                <div class="copy-block__item">
                  <div class="copy-block__title bold-700" data-uw-rm-color-contrast="prs">MLS ID</div>
                  <div class="copy-block__value" data-uw-rm-color-contrast="prs">924260</div>
                </div>
                <div class="copy-block__item">
                  <div class="copy-block__title bold-700" data-uw-rm-color-contrast="prs">Listing Last Updated</div>
                  <div class="copy-block__value last-update" data-updated="2025-09-04T04:04:12.337Z"
                    data-uw-rm-color-contrast="prs">9/4/2025 12:04 AM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="section js-section js-amenities" data-section="amenities">
          <h2 class="lp-h2 section__title" data-uw-rm-color-contrast="prs">Property Features &amp; Amenities</h2>
          <div class="property-info">
            <div class="property-info__content ">
              <h3 class="lp-h3 property-info__title" data-uw-rm-color-contrast="prs">Interior</h3>
              <div class="copy-block">
                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Total Bedrooms</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">8</div>
                </div>

                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Full Bathrooms</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">7</div>
                </div>

                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Half Bathrooms</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">3</div>
                </div>

              </div>
            </div>
            <div class="property-info__content ">
              <h3 class="lp-h3 property-info__title" data-uw-rm-color-contrast="prs">Exterior</h3>
              <div class="copy-block">
                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Stories</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">2</div>
                </div>

                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Garage Spaces</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">3.0</div>
                </div>

                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Water Source</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">Private Well</div>
                </div>

                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Parking</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">Attached</div>
                </div>

              </div>
            </div>
            <div class="property-info__content ">
              <h3 class="lp-h3 property-info__title" data-uw-rm-color-contrast="prs">Details</h3>
              <div class="copy-block">
                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Neighborhood</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">Sagaponack</div>
                </div>

                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Architecture Styles</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs">Contemporary</div>
                </div>

              </div>
            </div>
            <div class="property-info__content ">
              <h3 class="lp-h3 property-info__title" data-uw-rm-color-contrast="prs">Financial</h3>
              <div class="copy-block">
                <div class="copy-block__item">
                  <div class="copy-block__title" data-uw-rm-color-contrast="prs">Price</div>
                  <div class="copy-block__value bold-700" data-uw-rm-color-contrast="prs" data-uw-rm-sr="">$89,000,000
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
      <div class="schedule__desktop js-schedule js-section" data-section="schedule">
        <div class="schedule__container ">
          <div class="schedule hide">
            <form action="" class="schedule__form js-scheduled-form" data-type="contact-form" data-status="FOR_SALE"
              data-delay="6000">
              <div class="step step-1 visible js-step-1">
                <div class="lp-title-group">
                  <h4 class="lp-h4 schedule__title" data-uw-rm-color-contrast="prs">Request a Tour</h4>
                </div>
                <div class="schedule__calendar-container">
                  <div
                    class="schedule__calendar calendar js-schedule-calendar js-calendar slick-initialized slick-slider"
                    data-limit="7" role="region" aria-roledescription="carousel" style="--slideWidth: 150.646px;">
                    <div class="slick-list draggable">
                      <div class="slick-track"
                        style="opacity: 1; width: 1057px; transform: translate3d(0px, 0px, 0px);">
                        <div class="calendar__slide js-calendar-slide slick-slide slick-current slick-active"
                          data-date="Tuesday, September 9, 2025" style="width: 151px;" role="group"
                          aria-roledescription="slide" data-slick-index="0" aria-hidden="false" tabindex="0">
                          <div class="calendar__item">
                            <div class="calendar__day-name"><span class="calendar__day-text paragraph--14"
                                data-uw-rm-color-contrast="prs">Tuesday</span></div>
                            <div class="calendar__day lp-h2" data-uw-rm-color-contrast="prs">09</div>
                            <div class="calendar__month paragraph--14" data-uw-rm-color-contrast="prs">Sep</div>
                          </div>
                        </div>
                        <div class="calendar__slide js-calendar-slide slick-slide slick-active"
                          data-date="Wednesday, September 10, 2025" style="width: 151px;" role="group"
                          aria-roledescription="slide" data-slick-index="1" aria-hidden="false" tabindex="0">
                          <div class="calendar__item">
                            <div class="calendar__day-name"><span class="calendar__day-text paragraph--14"
                                data-uw-rm-color-contrast="prs">Wednesday</span></div>
                            <div class="calendar__day lp-h2" data-uw-rm-color-contrast="prs">10</div>
                            <div class="calendar__month paragraph--14" data-uw-rm-color-contrast="prs">Sep</div>
                          </div>
                        </div>
                        <div class="calendar__slide js-calendar-slide slick-slide slick-active"
                          data-date="Thursday, September 11, 2025" style="width: 151px;" role="group"
                          aria-roledescription="slide" data-slick-index="2" aria-hidden="false" tabindex="0">
                          <div class="calendar__item">
                            <div class="calendar__day-name"><span class="calendar__day-text paragraph--14"
                                data-uw-rm-color-contrast="prs">Thursday</span></div>
                            <div class="calendar__day lp-h2" data-uw-rm-color-contrast="prs">11</div>
                            <div class="calendar__month paragraph--14" data-uw-rm-color-contrast="prs">Sep</div>
                          </div>
                        </div>
                        <div class="calendar__slide js-calendar-slide slick-slide"
                          data-date="Friday, September 12, 2025" style="width: 151px;" role="group"
                          aria-roledescription="slide" tabindex="-1" data-slick-index="3" aria-hidden="true">
                          <div class="calendar__item">
                            <div class="calendar__day-name"><span class="calendar__day-text paragraph--14"
                                data-uw-rm-color-contrast="prs">Friday</span></div>
                            <div class="calendar__day lp-h2" data-uw-rm-color-contrast="prs">12</div>
                            <div class="calendar__month paragraph--14" data-uw-rm-color-contrast="prs">Sep</div>
                          </div>
                        </div>
                        <div class="calendar__slide js-calendar-slide slick-slide"
                          data-date="Saturday, September 13, 2025" style="width: 151px;" role="group"
                          aria-roledescription="slide" tabindex="-1" data-slick-index="4" aria-hidden="true">
                          <div class="calendar__item">
                            <div class="calendar__day-name"><span class="calendar__day-text paragraph--14"
                                data-uw-rm-color-contrast="prs">Saturday</span></div>
                            <div class="calendar__day lp-h2" data-uw-rm-color-contrast="prs">13</div>
                            <div class="calendar__month paragraph--14" data-uw-rm-color-contrast="prs">Sep</div>
                          </div>
                        </div>
                        <div class="calendar__slide js-calendar-slide slick-slide"
                          data-date="Sunday, September 14, 2025" style="width: 151px;" tabindex="-1" role="group"
                          aria-roledescription="slide" data-slick-index="5" aria-hidden="true">
                          <div class="calendar__item">
                            <div class="calendar__day-name"><span class="calendar__day-text paragraph--14"
                                data-uw-rm-color-contrast="prs">Sunday</span></div>
                            <div class="calendar__day lp-h2" data-uw-rm-color-contrast="prs">14</div>
                            <div class="calendar__month paragraph--14" data-uw-rm-color-contrast="prs">Sep</div>
                          </div>
                        </div>
                        <div class="calendar__slide js-calendar-slide slick-slide"
                          data-date="Monday, September 15, 2025" style="width: 151px;" tabindex="-1" role="group"
                          aria-roledescription="slide" data-slick-index="6" aria-hidden="true">
                          <div class="calendar__item">
                            <div class="calendar__day-name"><span class="calendar__day-text paragraph--14"
                                data-uw-rm-color-contrast="prs">Monday</span></div>
                            <div class="calendar__day lp-h2" data-uw-rm-color-contrast="prs">15</div>
                            <div class="calendar__month paragraph--14" data-uw-rm-color-contrast="prs">Sep</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="calendar__arrows js-calendar-arrows"><button
                      class="lp-arrow lp-arrow--prev lp-arrow--light slick-arrow slick-disabled" aria-label="Previous"
                      type="button" aria-disabled="true" style=""></button><button
                      class="lp-arrow lp-arrow--next lp-arrow--light slick-arrow" aria-label="Next" type="button"
                      aria-disabled="false" style=""></button></div>
                </div>

                <div class="schedule__time select-holder input-container">
                  <label for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-time_frame" class="lp-label"
                    data-uw-rm-color-contrast="prs">Choose a time</label>
                  <select id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-time_frame" class="sr-only" name="time"
                    data-start="09:00 AM" data-end="05:00 PM" data-uw-rm-form="nfx" data-uw-rm-color-contrast="prs">
                    <option value="" disabled="" selected="" data-uw-rm-color-contrast="prs">Select</option>
                    <option value="9" data-uw-rm-color-contrast="prs">9:00 AM</option>
                    <option value="10" data-uw-rm-color-contrast="prs">10:00 AM</option>
                    <option value="11" data-uw-rm-color-contrast="prs">11:00 AM</option>
                    <option value="12" data-uw-rm-color-contrast="prs">12:00 PM</option>
                    <option value="13" data-uw-rm-color-contrast="prs">1:00 PM</option>
                    <option value="14" data-uw-rm-color-contrast="prs">2:00 PM</option>
                    <option value="15" data-uw-rm-color-contrast="prs">3:00 PM</option>
                    <option value="16" data-uw-rm-color-contrast="prs">4:00 PM</option>
                    <option value="17" data-uw-rm-color-contrast="prs">5:00 PM</option>
                  </select>
                  <div class="custom-select" role="presentation">
                    <button class="custom-select-toggle lp-input time-frame-select js-time-frame-select is-placeholder"
                      type="button" aria-haspopup="true" aria-expanded="false"
                      id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-time_framecustom" data-name="time"
                      data-uw-rm-color-contrast="prs">Select</button>
                    <div class="custom-select-menu"
                      aria-labelledby="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-time_framecustom">
                      <div class="custom-select-content">
                        <button value="Select" class="custom-select-item" type="button" disabled=""
                          data-uw-rm-color-contrast="prs">Select</button><button value="9" class="custom-select-item"
                          type="button" data-uw-rm-color-contrast="prs">9:00 AM</button><button value="10"
                          class="custom-select-item" type="button" data-uw-rm-color-contrast="prs">10:00
                          AM</button><button value="11" class="custom-select-item" type="button"
                          data-uw-rm-color-contrast="prs">11:00 AM</button><button value="12" class="custom-select-item"
                          type="button" data-uw-rm-color-contrast="prs">12:00 PM</button><button value="13"
                          class="custom-select-item" type="button" data-uw-rm-color-contrast="prs">1:00
                          PM</button><button value="14" class="custom-select-item" type="button"
                          data-uw-rm-color-contrast="prs">2:00 PM</button><button value="15" class="custom-select-item"
                          type="button" data-uw-rm-color-contrast="prs">3:00 PM</button><button value="16"
                          class="custom-select-item" type="button" data-uw-rm-color-contrast="prs">4:00
                          PM</button><button value="17" class="custom-select-item" type="button"
                          data-uw-rm-color-contrast="prs">5:00 PM</button></div>
                    </div>
                  </div>
                </div>

                <div class="schedule__type type-selector" data-data-uw-rm-color-contrast-styled="true"
                  data-uw-rm-color-contrast="afix" style="background: rgb(87, 87, 87) !important; transition: all;">
                  <div class="type-selector__group paragraph--14">
                    <input id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-typeInPerson" type="radio" tabindex="-1"
                      class="type-selector__input js-type-select" name="type-selector" checked="" value="In Person"
                      data-uw-rm-form="nfx">
                    <label for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-typeInPerson" class="type-selector__label"
                      data-uw-rm-color-contrast="prs">In Person</label>
                  </div>

                  <div class="type-selector__group paragraph--14">
                    <label for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-typeViaChat" class="lp-visually-hidden"
                      data-uw-rm-color-contrast="afix" data-data-uw-rm-color-contrast-styled="true"
                      style="color: rgb(255, 255, 255) !important; transition: all;">Meeting Type</label>
                    <input id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-typeViaChat" type="radio" tabindex="-1"
                      class="type-selector__input js-type-select" name="type-selector" value="Via Video Chat"
                      data-uw-rm-form="nfx">
                    <label for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-typeViaChat"
                      class="type-selector__label"><span data-uw-rm-color-contrast="afix"
                        data-data-uw-rm-color-contrast-styled="true"
                        style="color: rgb(255, 255, 255) !important; transition: all;">Via Video Chat</span></label>
                  </div>
                </div>
                <div class="schedule__contact">
                  <button disabled="" type="button"
                    class="lp-btn lp-btn--filled lp-btn--light schedule__btn js-btn-next "
                    data-uw-rm-color-contrast="prs">Next</button>
                </div>
              </div>
              <div class="step step-2 js-step-2">
                <div class="lp-title-group">
                  <h4 class="lp-h4 schedule__title" data-uw-rm-color-contrast="prs">Schedule a Tour</h4>
                </div>
                <div class="info-form">
                  <div class="lp-input-group">
                    <label class="lp-label" for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-if-name"
                      data-uw-rm-color-contrast="prs">Full Name</label>
                    <input id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-if-name" name="name" type="text"
                      class="lp-input lp-input--light contact-form__input" placeholder=" " required=""
                      data-uw-rm-form="nfx" data-uw-rm-color-contrast="prs">
                  </div>

                  <div class="lp-input-group">
                    <label class="lp-label" for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-if-phone"
                      data-uw-rm-color-contrast="prs">Phone</label>
                    <input id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-if-phone" name="phone" type="tel"
                      class="lp-input lp-input--light contact-form__input" placeholder=" " required=""
                      data-uw-rm-form="nfx" data-uw-rm-color-contrast="prs">
                  </div>

                  <div class="lp-input-group">
                    <label class="lp-label" for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-if-email"
                      data-uw-rm-color-contrast="prs">Email Address</label>
                    <div class="form__input-container">
                      <input id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-if-email" name="email" type="email"
                        class="lp-input lp-input--light contact-form__input" placeholder=" " required=""
                        pattern="[a-zA-Z0-9.!#$%&amp;’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+"
                        data-uw-rm-form="nfx" data-uw-rm-color-contrast="prs">
                      <div class="error" data-uw-rm-color-contrast="prs">Enter a valid email</div>
                    </div>
                  </div>

                  <div class="lp-h-pot">
                    <label for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-if-middleName"
                      data-uw-rm-color-contrast="prs">Middle Name</label>
                    <input id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-if-middleName" name="middleName" value=""
                      autocomplete="off" tabindex="-1" data-uw-rm-form="nfx" aria-label="Middle Name"
                      data-uw-rm-color-contrast="prs">
                  </div>

                  <div class="lp-disclaimer"> <label style="display: none;"
                      for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-termsAccepted"
                      data-uw-rm-color-contrast="prs">Opt In/Disclaimer Consent:</label>
                    <label class="lp-tcr-content">
                      <span class="lp-tcr-checkbox">
                        <input type="checkbox" id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-termsAccepted"
                          name="termsAccepted"
                          oninvalid="this.setCustomValidity('Please accept the terms and conditions')"
                          oninput="this.setCustomValidity('')" required="" data-uw-rm-form="nfx"
                          aria-label="By clicking “Submit” below, I am providing my ESIGN signature and express written consent to receive phone calls and text messages exclusively from Serhant Real Estate, Inc. (“SERHANT”), including via automated technology, SMS/MMS messages, AI generated voice, and prerecorded and/or artificial voice messages. I also agree to receive marketing emails from SERHANT and its affiliates. I acknowledge my consent is not required to obtain any good or service and to be connected with sellers that can fit my needs without providing consent I can call 1-877-SERHANT. To opt out from texts, I can reply, ‘stop’ at any time. To opt out from emails, I can click on the ‘unsubscribe’ link in the emails. Message and data rates may apply. I acknowledge that I have read and agree to the Privacy Policy and Terms of Use."></span>
                      <span class="lp-tcr-message" data-uw-rm-color-contrast="prs">
                        By clicking “Submit” below, I am providing my ESIGN signature and express written consent to
                        receive phone calls and text messages exclusively from Serhant Real Estate, Inc. (“SERHANT”),
                        including via automated technology, SMS/MMS messages, AI generated voice, and prerecorded and/or
                        artificial voice messages. I also agree to receive marketing emails from SERHANT and its
                        affiliates. I acknowledge my consent is not required to obtain any good or service and to be
                        connected with sellers that can fit my needs without providing consent I can call 1-877-SERHANT.
                        To opt out from texts, I can reply, ‘stop’ at any time. To opt out from emails, I can click on
                        the ‘unsubscribe’ link in the emails. Message and data rates may apply. I acknowledge that I
                        have read and agree to the <a href="/privacy-policy" target="_blank"
                          data-uw-rm-color-contrast="prs" data-uw-rm-brl="PR" data-uw-original-href="/privacy-policy"
                          aria-label="Privacy Policy - open in a new tab" data-uw-rm-ext-link=""
                          uw-rm-external-link-id="https://serhant.com/privacy-policy$privacypolicy">Privacy Policy</a>
                        and <a href="/terms-of-use" target="_blank" data-uw-rm-color-contrast="prs" data-uw-rm-brl="PR"
                          data-uw-original-href="/terms-of-use" aria-label="Terms of Use - open in a new tab"
                          data-uw-rm-ext-link=""
                          uw-rm-external-link-id="https://serhant.com/terms-of-use$termsofuse">Terms of Use</a>.
                      </span>
                    </label>
                  </div>

                  <div class="schedule__next">
                    <button class="btn-submit lp-btn lp-btn--filled lp-btn--light " type="submit"
                      aria-label="Send Request Loading Thank You!" data-uw-rm-empty-ctrl="">
                      <span class="submit-text submit-text--default" data-uw-rm-color-contrast="prs">Send Request</span>
                      <span class="submit-text submit-text--loading" data-uw-rm-color-contrast="prs">Loading</span>
                      <span class="submit-text submit-text--success" data-uw-rm-color-contrast="prs">Thank You!</span>
                    </button>
                  </div>

                  <div class="schedule__details">
                    <div class="scheduled-time js-scheduled-time paragraph--14"></div>
                    <div class="schedule__change-time">
                      <a class="schedule-reset js-btn-reset lp-btn lp-btn--outline lp-btn--light"
                        data-uw-rm-color-contrast="prs">Change</a>
                    </div>
                  </div>

                  <input type="hidden" name="message" class="js-calendar-value"
                    data-address="21 &amp; 407 Fairfield Pond Ln, Sagaponack, NY 11962"
                    data-name="21 &amp; 407 Fairfield Pond Ln" value="">
                  <input type="hidden" name="source" value="CONTACT_INQUIRY">

                  <label for="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-calendarLeadTime" class="lp-visually-hidden"
                    data-uw-rm-color-contrast="prs">Meeting Time</label>
                  <input id="section-e6ded2e0-d1e5-4813-9b0b-7ebabca9dcbe-calendarLeadTime" type="text" name="tourTime"
                    class="lp-visually-hidden js-calendar-lead-time" value="" data-uw-rm-form="nfx"
                    data-uw-rm-color-contrast="prs">
                </div>
              </div>
              <div class="step thank-you">
                <progress class="thank-you__progress" id="progress" max="600" value="0"></progress>
                <p class="thank-you__title lp-h3 lp-pre-line" data-uw-rm-color-contrast="prs">Thank you
                  for your interest!</p>
                <p class="thank-you__address" data-uw-rm-color-contrast="prs">Your request for a tour of 21 &amp; 407
                  Fairfield Pond Ln, Sagaponack, NY 11962 has been received and an agent will reach out shortly</p>
                <a href="#" class="thank-you__reset lp-btn lp-btn--filled lp-btn--light js-btn-reset "
                  data-uw-rm-color-contrast="prs" data-uw-rm-brl="PR" data-uw-original-href="#">Done</a>
              </div>
            </form>
          </div>
          <div class="schedule__agents-container ">
            <p class="label--14 schedule__agents-title" data-uw-rm-color-contrast="prs">Exclusive Listing Agents</p>
            <div class="schedule__agents schedule__agents--horizontal">
              <div class="agent__container">
                <div class="agent__image">
                  <a href="/agents/kieran-brew" data-uw-rm-brl="PR" data-uw-original-href="/agents/kieran-brew"
                    aria-label="Open this option" data-uw-rm-empty-ctrl="">
                    <img
                      src="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/ukrpfcqibcva5myphsqa"
                      srcset="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=960/https://media-production.lp-cdn.com/media/ukrpfcqibcva5myphsqa 960w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/ukrpfcqibcva5myphsqa 1024w"
                      sizes="200px" height="102px" width="72px" class="agent__avatar" alt="" loading="lazy">
                  </a>
                </div>
                <div class="agent__details">
                  <a href="/agents/kieran-brew" class="agent__name agent__detail-item lp-link" data-uw-rm-brl="PR"
                    data-uw-original-href="/agents/kieran-brew"><span class="paragraph--16 agent__detail-item-text"
                      data-uw-rm-color-contrast="prs">Kieran Brew</span></a>
                  <p class="paragraph--12 agent__position agent__detail-item" data-uw-rm-color-contrast="prs">Licensed
                    Real Estate Salesperson</p>
                  <a href="tel:(631) 702-5764" class="agent__phone agent__detail-item lp-link"
                    aria-label="call (631) 702-5764" data-uw-rm-vglnk=""
                    uw-rm-vague-link-id="tel:(631) 702-5764$call (631) 702-5764"><span
                      class="label--14 agent__detail-item-text" data-uw-rm-color-contrast="prs">(631)
                      702-5764</span></a>
                  <a href="mailto:kieran@serhant.com" class="agent__email agent__detail-item lp-link"
                    aria-label="send an email to kieran@serhant.com" data-uw-rm-vglnk=""
                    uw-rm-vague-link-id="mailto:kieran@serhant.com$send an email to kieran@serhant.com"><span
                      class="label--14 agent__detail-item-text"
                      data-uw-rm-color-contrast="prs">kieran@serhant.com</span></a>
                </div>
              </div>
              <div class="agent__container">
                <div class="agent__image">
                  <a href="/agents/ryan-serhant" data-uw-rm-brl="PR" data-uw-original-href="/agents/ryan-serhant"
                    aria-label="Open this option" data-uw-rm-empty-ctrl="">
                    <img
                      src="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/ytzescif5c6xpkb8gjaw"
                      srcset="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=960/https://media-production.lp-cdn.com/media/ytzescif5c6xpkb8gjaw 960w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/ytzescif5c6xpkb8gjaw 1280w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/ytzescif5c6xpkb8gjaw 1500w"
                      sizes="200px" height="102px" width="72px" class="agent__avatar portrait" alt="" loading="lazy">
                  </a>
                </div>
                <div class="agent__details">
                  <a href="/agents/ryan-serhant" class="agent__name agent__detail-item lp-link" data-uw-rm-brl="PR"
                    data-uw-original-href="/agents/ryan-serhant"><span class="paragraph--16 agent__detail-item-text"
                      data-uw-rm-color-contrast="prs">Ryan Serhant</span></a>
                  <p class="paragraph--12 agent__position agent__detail-item" data-uw-rm-color-contrast="prs">Chief
                    Executive Officer / Licensed Real Estate Broker</p>
                  <a href="tel:(646) 480-7665" class="agent__phone agent__detail-item lp-link"
                    aria-label="call (646) 480-7665" data-uw-rm-vglnk=""
                    uw-rm-vague-link-id="tel:(646) 480-7665$call (646) 480-7665"><span
                      class="label--14 agent__detail-item-text" data-uw-rm-color-contrast="prs">(646)
                      480-7665</span></a>
                  <a href="mailto:ryan@serhant.com" class="agent__email agent__detail-item lp-link"
                    aria-label="send an email to ryan@serhant.com" data-uw-rm-vglnk=""
                    uw-rm-vague-link-id="mailto:ryan@serhant.com$send an email to ryan@serhant.com"><span
                      class="label--14 agent__detail-item-text"
                      data-uw-rm-color-contrast="prs">ryan@serhant.com</span></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</section>
@endsection