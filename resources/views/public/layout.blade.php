<!DOCTYPE html>
<html>
<head>
    <title>{{ config('app.name', 'Laravel') }}</title>
    <script src="{{ asset('serhant/head.js') }}"></script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Montserrat:100,100i,200,200i,300,300i,400,400i,500,500i,600,600i,700,700i,800,800i,900,900i">

    <link rel="stylesheet" href="{{ asset('serhant/rangeSlider.min.css') }}">
    <link rel="stylesheet" type="text/css" href="{{ asset('serhant/serhant.css') }}" />
    <link rel="stylesheet" type="text/css" href="{{ asset('serhant/index.css') }}" /> 
    <link rel="stylesheet" type="text/css" href="{{ asset('serhant/indexReal.css') }}" /> 
    <link rel="stylesheet" type="text/css" href="{{ asset('serhant/footer.css') }}" /> 
    <link rel="stylesheet" type="text/css" href="{{ asset('output.css') }}" /> 
    <link rel="stylesheet" type="text/css" href="{{ asset('serhant/modal.css') }}" /> 
    <script src="{{ asset('flowbite.min.js') }}"></script>
    <script src="https://unpkg.com/unlazy" defer init></script>
    <script src="https://cdn.jsdelivr.net/npm/vanilla-lazyload@17/dist/lazyload.min.js"></script>
</head>
<body>
    @include('public.nav')
    @include('public.sidemenu')
    <div id="global-mobile-contact" class="mobile-contact-wrapper" data-el-id=""></div>
    <!-- <div class="container"> </div> -->
    @yield('content')
    @include('public.footer')

    @include('public.modalSearch')
    @include('public.js') 
</body>
</html>
