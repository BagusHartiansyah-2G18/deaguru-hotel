

<footer > 
<div class="footer__copyright footer__section copyright lp-container">
    <div class="copyright__brand">
      <div class="copyright__logo">
      <img src="{{asset('image/logo1.png')}}" sizes="200px" alt="logo" style="width: 45px;">
      </div>
      <div class="copyright__copy paragraph--12">© 2025 Dea Guru, Inc.  All Rights Reserved. </div>
    </div>
    <div class="footer__socials">
      <ul class="lp-socials socials">
              
              @foreach ($app as $v)
                @php
                    $socials = [
                        'facebook' => 'lp-i--facebook',
                        'instagram' => 'lp-i--instagram',
                        'email' => 'lp-i--email',
                        'youtube' => 'lp-i--youtube',
                        'linkedin' => 'lp-i--linkedin',
                        'linkedin' => 'lp-i--linkedin',
                    ];
                @endphp

                @if(array_key_exists($v['keterangan'], $socials))
                    <li>
                        <a href="{{ $v['url'] }}"
                          class="lp-socials__link socials__link"
                          target="_blank"
                          title="{{$v['hasil']}}"
                          aria-label="{{ strtoupper($v['keterangan']) }} - open in a new tab">
                            <span class="lp-i {{ $socials[$v['keterangan']] }}" aria-hidden="true"></span>
                        </a>
                    </li>
                @endif
            @endforeach

              
              
        </ul>    
    </div>
</div>
</footer>