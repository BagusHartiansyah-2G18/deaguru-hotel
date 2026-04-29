class PublicModalSearch {
    constructor({ id,data, style=false}) {
        this._ = document.getElementById(id);
        if(this._== null){
            return "";
        }
        this.data = data;
        this.id = id;
        this.namez = "SelOpsLiA";
        if(style){
            this.__css();
        }     
        this.createForm();
    }

    createForm(){
        this._.innerHTML =`
            <div class="modal-content">
                <div class="universal-search js-universal-search" data-placeholder-img="https://media-production.lp-cdn.com/media/e504de21-3269-4c00-851a-db81220ec2fc" data-locations="" data-limit="10" data-featured-property="8a1a4669-daf9-4a1c-9f12-1b76a6f256e8" data-signature-listings="1a8d94b7-f379-4652-a9db-a960cce3da7f,5abadc7b-2119-4411-a9a7-186b1c2d84f6,07c1b9c3-b940-483b-8ac6-9f2ce2c3bfaa,4a0bcfb4-2652-4d40-926e-a9e817d195fb,4c9caec3-d79c-44db-8b68-f989046a7ae0,9d87a80e-5bda-4d76-b8d8-eb13be235a26,2f8efe10-0894-4258-b9b2-be6f8b955c66,8d2fe287-c803-4954-a7cc-c772bd0465d6" data-developments="58ec7657-1a81-4e1f-a5eb-59ffc80c3967,6fc82749-79d1-4e92-b55f-58af4014d86e" style="--bannerTextColor: #001A72;">
                    <div class="universal-search__search-input lp-container lp-input-group">
                        <label for="search-input" class="lp-h1 universal-search__title" data-uw-rm-color-contrast="prs">Search</label>
                        <div class="universal-search__input-container">
                            <input type="text" id="search-input" name="search-input" class="lp-input js-input" placeholder="Type to search SERHANT. properties, locations, agents..." data-uw-rm-form="nfx" data-uw-rm-color-contrast="prs">
                            <span class="search-loading hide js-loading"></span>
                        </div>
                    </div>
                    <main class="lp-container js-results-container">
                        <div class="universal-search__results">
                            <div class="universal-search__default-view js-suggestions">
                                <div class="universal-search__featured-property">
                                    <p class="universal-search__container-title paragraph--12" data-uw-rm-color-contrast="prs">Featured Property</p>
                                    <div class="universal-search__suggested-items js-suggested-content" data-container-type="featured_property">
                                        <div class="lp_animation-img-zoom universal-search__result-card universal-search__featured-card">
                                            <div class="universal-search__result-image-container universal-search__featured-image-container">
                                                <img src="https://dlajgvw9htjpb.cloudfront.net/cms/b26ab618-2b1e-4a17-8868-498b96b52dc0/6846953/1324878501498245835.jpg" alt="5527 E ARROYO VERDE Drive, Paradise Valley, AZ 85253" class="universal-search__result-card-image" data-uw-rm-alt-original="" data-uw-rm-alt="CT">
                                            </div>
                                            <div class="universal-search__result-data">
                                                <p class="universal-search__result-price" data-uw-rm-color-contrast="prs" data-uw-rm-sr="">$3,949,000</p>
                                                <p class="universal-search__result-address" data-uw-rm-color-contrast="prs">5527 E ARROYO VERDE Drive, Paradise Valley, AZ 85253</p>
                                                <ul class="universal-search__result-features">
                                                    <li class="universal-search__result-card-feature" data-uw-rm-color-contrast="prs">3 BEDS</li>
                                                    <li class="universal-search__result-card-feature" data-uw-rm-color-contrast="prs">3 BATHS</li>
                                                    <li class="universal-search__result-card-feature" data-uw-rm-color-contrast="prs">3,620 Sq.Ft.</li>
                                                </ul>
                                            </div>
                                            <a class="universal-search__result-link" href="/properties/5527-e-arroyo-verde-drive-paradise-valley-az-us-85253-20250403210225805433000000" aria-label="Paradise Valley, AZ" data-uw-rm-brl="PR" data-uw-original-href="/properties/5527-e-arroyo-verde-drive-paradise-valley-az-us-85253-20250403210225805433000000"></a>
                                        </div>
                                    </div>   
                                </div>
                                <div class="universal-search__developments">
                                    <p class="universal-search__container-title paragraph--12" data-uw-rm-color-contrast="prs">New Developments</p>
                                    <div class="universal-search__suggested-items js-suggested-content" data-container-type="developments">
                                        <div class="lp_animation-img-zoom universal-search__result-card universal-search__developments-card">
                                            <div class="universal-search__result-image-container universal-search__developments-image-container">
                                                <img src="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/d5poigequuidmvhkhmh7" srcset="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=960/https://media-production.lp-cdn.com/media/d5poigequuidmvhkhmh7 960w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/d5poigequuidmvhkhmh7 1280w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1920/https://media-production.lp-cdn.com/media/d5poigequuidmvhkhmh7 1920w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=2560/https://media-production.lp-cdn.com/media/d5poigequuidmvhkhmh7 2560w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/d5poigequuidmvhkhmh7 3456w" sizes="300px" alt="One Williamsburg Wharf" class="universal-search__result-card-image" data-uw-rm-alt-original="One Williamsburg Wharf" data-uw-rm-alt="ALT">
                                            </div>
                                            <div class="universal-search__result-data">    
                                                <p class="universal-search__result-name" href="/developments/williamsburg-wharf" data-uw-rm-color-contrast="prs">One Williamsburg Wharf</p>
                                                <p class="universal-search__result-address" data-uw-rm-color-contrast="prs">Brooklyn</p>
                                            </div>
                                            <a class="universal-search__result-link" href="/developments/williamsburg-wharf" aria-label="One Williamsburg Wharf" data-uw-rm-brl="PR" data-uw-original-href="/developments/williamsburg-wharf"></a>
                                        </div>
                                        <div class="lp_animation-img-zoom universal-search__result-card universal-search__developments-card">
                                            <div class="universal-search__result-image-container universal-search__developments-image-container">
                                                <img src="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/o6fzhpu6qh4vnmaikaz4" srcset="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=960/https://media-production.lp-cdn.com/media/o6fzhpu6qh4vnmaikaz4 960w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/o6fzhpu6qh4vnmaikaz4 1280w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1920/https://media-production.lp-cdn.com/media/o6fzhpu6qh4vnmaikaz4 1920w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=2560/https://media-production.lp-cdn.com/media/o6fzhpu6qh4vnmaikaz4 2560w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/o6fzhpu6qh4vnmaikaz4 3456w" sizes="300px" alt="Mercedes-Benz Places - Miami" class="universal-search__result-card-image" data-uw-rm-alt-original="Mercedes-Benz Places - Miami" data-uw-rm-alt="ALT">
                                            </div>
                                            <div class="universal-search__result-data">
                                                <p class="universal-search__result-name" href="/developments/mercedes-benz-places-miami" data-uw-rm-color-contrast="prs">Mercedes-Benz Places - Miami</p>
                                                <p class="universal-search__result-address" data-uw-rm-color-contrast="prs">Florida</p>
                                            </div>
                                            <a class="universal-search__result-link" href="/developments/mercedes-benz-places-miami" aria-label="Mercedes-Benz Places - Miami" data-uw-rm-brl="PR" data-uw-original-href="/developments/mercedes-benz-places-miami"></a>                      
                                        </div>
                                    </div>  
                                </div>
                                <div class="universal-search__signature-listings">
                                    <div class="universal-search__banner" style="--bannerBgColor: #e3e3e3; --bannerBgOpacity: 0.6">
                                        <div class="universal-search__banner-image-container">
                                            <img src="https://media-production.lp-cdn.com/media/ba86ab16-6187-4754-8812-0f1bac26dbb5" class="universal-search__banner-image" alt="Looking for a home?" data-uw-rm-alt-original="" data-uw-rm-alt="CT">
                                        </div>
                                        <h3 class="universal-search__banner-title lp-h4 lp-pre-line" data-uw-rm-color-contrast="prs">Looking for a home?</h3>
                                        <a href="/home-search/listings" class="universal-search__banner-btn lp-btn lp-btn--filled" data-uw-rm-color-contrast="prs" data-uw-rm-brl="PR" data-uw-original-href="/home-search/listings">Find a Home</a>
                                    </div>
                                    <div class="universal-search__listings">
                                        <p class="universal-search__container-title paragraph--12" data-uw-rm-color-contrast="prs">Signature Listings</p>
                                        <div class="universal-search__suggested-items js-suggested-content" data-container-type="signature_listings">
                                        <div class="lp_animation-img-zoom universal-search__result-card universal-search__signature-card">
                                            <div class="universal-search__result-image-container universal-search__signature-image-container">
                                                <img src="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/qx9mu0blt7z1ijbbbiaf" srcset="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=960/https://media-production.lp-cdn.com/media/qx9mu0blt7z1ijbbbiaf 960w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/qx9mu0blt7z1ijbbbiaf 1280w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1920/https://media-production.lp-cdn.com/media/qx9mu0blt7z1ijbbbiaf 1920w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=2560/https://media-production.lp-cdn.com/media/qx9mu0blt7z1ijbbbiaf 2560w, https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/qx9mu0blt7z1ijbbbiaf 3456w" sizes="300px" alt="165 SURFSIDE DR, Water Mill, NY 11976" class="universal-search__result-card-image" data-uw-rm-alt-original="" data-uw-rm-alt="CT">
                                            </div>
                                        <div class="universal-search__result-data">
                                            <p class="universal-search__result-price" data-uw-rm-color-contrast="prs" data-uw-rm-sr="">$79,995,000</p>
                                            <p class="universal-search__result-address" data-uw-rm-color-contrast="prs">165 SURFSIDE DR, Water Mill, NY 11976</p>    
                                        </div>
                                        <a class="universal-search__result-link" href="/properties/165-surfside-dr-water-mill-ny-11976-911685" aria-label="Water Mill, NY" data-uw-rm-brl="PR" data-uw-original-href="/properties/165-surfside-dr-water-mill-ny-11976-911685"></a>
                                    </div>
                                    <div class="lp_animation-img-zoom universal-search__result-card universal-search__signature-card">
                                        <div class="universal-search__result-image-container universal-search__signature-image-container">
                                            <img src="https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/s2whv4rpfkhapo5cjxqd" alt="56 North Moore St, New York City, NY 10013" class="universal-search__result-card-image portrait" data-uw-rm-alt-original="" data-uw-rm-alt="CT">
                                        </div>
                                    <div class="universal-search__result-data">
                                        <p class="universal-search__result-price" data-uw-rm-color-contrast="prs" data-uw-rm-sr="">$75,000,000</p>
                                        <p class="universal-search__result-address" data-uw-rm-color-contrast="prs">56 North Moore St, New York City, NY 10013</p>
                                    </div>
                                    <a class="universal-search__result-link" href="/properties/56-north-moore-st-trophy" aria-label="New York City, NY" data-uw-rm-brl="PR" data-uw-original-href="/properties/56-north-moore-st-trophy"></a>
                                </div>
                            </div>
                        </div> 


                        <div class="universal-search__search-view js-search-view hide">
                            <ul class="universal-search__tabs">
                                <li class="universal-search__tab lp-tag lp-tag--filled js-tab" data-container-type="all" data-uw-rm-color-contrast="prs">All</li>
                                <li class="universal-search__tab lp-tag hide js-tab" data-container-type="locations" data-uw-rm-color-contrast="prs">Locations</li>
                                <li class="universal-search__tab lp-tag hide js-tab" data-container-type="properties_buy" data-uw-rm-color-contrast="prs">Buy</li>
                                <li class="universal-search__tab lp-tag hide js-tab" data-container-type="properties_rent" data-uw-rm-color-contrast="prs">Rent</li>
                                <li class="universal-search__tab lp-tag hide js-tab" data-container-type="developments" data-uw-rm-color-contrast="prs">Developments</li>
                                <li class="universal-search__tab lp-tag hide js-tab" data-container-type="teams" data-uw-rm-color-contrast="prs">Teams</li>
                                <li class="universal-search__tab lp-tag hide js-tab" data-container-type="agents" data-uw-rm-color-contrast="prs">Agents</li>  
                            </ul>
                            <div class="universal-search__result js-no-result hide">
                                    <p style="margin: 0;" data-uw-rm-color-contrast="prs">No results found.</p>
                            </div>
                            <div class="universal-search__search-results">
                                <div class="universal-search__result hide">
                                    <div class="universal-search__result-header">
                                        <p class="universal-search__result-header-title paragraph--12" data-uw-rm-color-contrast="prs">Locations</p>
                                        
                                    </div>
                                    <div class="universal-search__result-response js-result-response" data-container-type="locations"></div>
                                </div>
                                <div class="universal-search__result hide">
                                    <div class="universal-search__result-header">
                                        <p class="universal-search__result-header-title paragraph--12" data-uw-rm-color-contrast="prs">buy</p>
                                        
                                    </div>
                                    <div class="universal-search__result-response js-result-response" data-container-type="properties_buy"></div>
                                </div>
                                <div class="universal-search__result hide">
                                    <div class="universal-search__result-header">
                                        <p class="universal-search__result-header-title paragraph--12" data-uw-rm-color-contrast="prs">rent</p>
                                        
                                    </div>
                                    <div class="universal-search__result-response js-result-response" data-container-type="properties_rent"></div>
                                </div>
                                <div class="universal-search__result hide">
                                    <div class="universal-search__result-header">
                                        <p class="universal-search__result-header-title paragraph--12" data-uw-rm-color-contrast="prs">developments</p>
                                        
                                    </div>
                                    <div class="universal-search__result-response js-result-response" data-container-type="developments"></div>
                                </div>
                                <div class="universal-search__result hide">
                                    <div class="universal-search__result-header">
                                        <p class="universal-search__result-header-title paragraph--12" data-uw-rm-color-contrast="prs">teams</p>
                                        
                                    </div>
                                    <div class="universal-search__result-response js-result-response" data-container-type="teams"></div>
                                </div>
                                <div class="universal-search__result hide">
                                    <div class="universal-search__result-header">
                                        <p class="universal-search__result-header-title paragraph--12" data-uw-rm-color-contrast="prs">agents</p>
                                        
                                    </div>
                                    <div class="universal-search__result-response js-result-response" data-container-type="agents"></div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
                <button class="close lp-close" type="button" id="btnCloseMS">
                    <span class="lp-close-icon" aria-hidden="true"></span>
                </button>
            </div>
        `;          
    }

    __css(){ 
        const style = document.createElement('style');
        style.textContent = ` 
        `;
        document.head.appendChild(style)
    }
    __x(){
        return `<ul></ul>`;
    }

    ex(){
        // const language = new SelOpsLiA({
        //     id:"language",
        //     data:Object.values(JSON.parse(JSON.stringify(@php echo json_encode(config('panel.available_languages')); @endphp))).map(v=>{
        //         const value = (v=="English"? "EN":"ID");
        //         return {
        //             valueName:`[${value}] `+v,
        //             value
        //         }
        //     }),
        //     value:"{{ strtoupper(app()->getLocale()) }}",
        //     url:"{{url()->current()}}",
        // })
    }
}