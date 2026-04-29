<script src="{{asset('2G18/sf/selOps/liA.js')}}"></script>
<script src="{{asset('2G18/sf/paginationView/Pview.js')}}"></script>
<script src="{{asset('2G18/sf/button/Bfloating.js')}}"></script>
<script src="{{asset('serhant/sf/PublicModalSearch.js')}}"></script>

<script>
    const dIklan = Object.values(JSON.parse(JSON.stringify(@php echo json_encode($iklan); @endphp))).map((v,i)=>{
        v.push(i);
        
        //key sudah dikunci
        v.push(btoa(v[5]));
        v.push(v.join(" ").toLowerCase());
        return v;  
    });
    const app = Object.values(JSON.parse(JSON.stringify(@php echo json_encode($app); @endphp)));
    const language = new SelOpsLiA({
        id:"language",
        data:Object.values(JSON.parse(JSON.stringify(@php echo json_encode(config('panel.available_languages')); @endphp))).map(v=>{
            const value = (v=="English"? "EN":"ID");
            return {
                valueName:`[${value}] `+v,
                value
            }
        }),
        value:"{{ strtoupper(app()->getLocale()) }}",
        url:"{{url()->current()}}",
    })

    const PPiklanProperti = new PView({
        id:"iklanProperti",
        data:{
            dt :dIklan,
            valPagination:1,
            totData:9
        },
        cls:"featured-properties__grid ",
        generateView:(v,i=0)=>`
            <div class="featured-properties__grid-item property-card lp_animation-img-zoom">
                <a class="property-card__link" href="{{url('/detail')}}/${v[v.length-2]}">
                    <div class="property-card__image">
                        <span class="property-card__status lp-tag lp-tag-card">${v[0]}</span>
                        <div class="property-card__status-holder">
                            <span class="property-card__featured">{{env('APP_NAME', 'Laravel')}}</span>
                        </div>
                        <div class="shimmer"></div>
                        <img data-src="${v[6]}" src="" height="270" width="400" alt="${v[5]}" class="lazy">
                    </div>
                    <div class="property-card__info">
                        <div>
                            <p class="property-card__price paragraph--16 bold">${v[1]}</p>
                            <p class="property-card__address">
                                ${v[5]}
                            </p>
                            <div class="property-card__amenities">
                                <span class="property-card__feature label--12">${v[2]}</span>
                                <span class="property-card__feature label--12">${v[3]}</span>
                                <span class="property-card__feature label--12">${v[4]}</span>
                            </div>        
                        </div>
                    </div>
                </a>
            </div>
        `, 
    })

    document.addEventListener("DOMContentLoaded", () => {
        const prevBtn = document.getElementById("pegiIklan-prev");
        const nextBtn = document.getElementById("pegiIklan-next");
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                const resp = PPiklanProperti.prevPage();
                if(resp){
                    document.getElementById("iklanProperti").innerHTML=resp;
                }
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                const resp = PPiklanProperti.nextPage();
                if(resp){
                    document.getElementById("iklanProperti").innerHTML=resp;
                }
                
            });
        }
    })

    const kontak = ["wa","email","linkedin"];
    new Bfloating({
        htmlMenu:app.filter(v=>kontak.filter(x=>x==v.keterangan).length>0)
        .map(v=>`<a href="${v.url}" title="${v.hasil}" class="menu-item" target="_blank" style="display:flex; justify-content:center;align-items: center;"><img src="${v.logo}" style="width=30px;height:30px;"/></a>`).join(" ")
    })





    //support data Iklan
    function __filterDataIklan(search) {
        const tresp = dIklan.filter(v=>v[v.length-1].includes(search.toLowerCase())); 
        return {
            location : tresp.filter((o,i,self)=>i === self.findIndex((t)=> t[7]+t[8] === o[7]+o[8])),
            buy : tresp.filter(o=>o[0].toLowerCase() === "for sale"),
            rent : tresp.filter(o=>o[0].toLowerCase() === "for lease")
        }
    }

    
    document.addEventListener("DOMContentLoaded", () => {
        const images = document.querySelectorAll("img.lazy");
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute("data-src");
                const shimmer = img.previousElementSibling; // Ambil shimmer di wrapper

                if (src) {
                img.src = src;
                img.onload = () => {
                    img.classList.add("loaded");
                    if (shimmer && shimmer.classList.contains("shimmer")) {
                    shimmer.style.display = "none";
                    }
                };
                }

                obs.unobserve(img);
            }
            });
        }, {
            rootMargin: "100px",
            threshold: 0.1
        });

        images.forEach(img => observer.observe(img));

    });


</script>