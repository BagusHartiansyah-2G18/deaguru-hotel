(function() {
        var lazyVideos = [].slice.call(document.querySelectorAll("video.lazy"));

        if ("IntersectionObserver" in window && lazyVideos.length > 0) {
            var lazyVideoObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(video) {
                if (video.isIntersecting) {
                for (var source in video.target.children) {
                    var videoSource = video.target.children[source];
                    if (typeof videoSource.tagName === "string" && videoSource.tagName === "SOURCE") {
                    videoSource.src = videoSource.dataset.src;
                    }
                }

                video.target.load();
                video.target.classList.remove("lazy");
                lazyVideoObserver.unobserve(video.target);
                }
            });
            });

            lazyVideos.forEach(function(lazyVideo) {
                lazyVideoObserver.observe(lazyVideo);
            });
        }
        })();

(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.defer=true;j.async=false;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-W3F7DHF');


(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.defer=true;j.async=false;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-T7M2KNXS');
             // <!-- End Google Tag Manager -->
            // <!-- Google Tag Manager -->
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.defer=true;j.async=false;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-T9SFQGHZ');
            // <!-- End Google Tag Manager -->


        // <!-- LP Tracker (divolte.js) - LP Divolte -->
            window.divolteLp=window.divolteLp||function(){(divolteLp.q=divolteLp.q||[]).push(arguments)}
        // <!-- LP Tracker (posthog) -->
            
              !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
              posthog.init('phc_PMYT31xlmXBaTCwpIRx1v6RrpLVZIuP47N3mOT6KLnr', {api_host: 'https://us.i.posthog.com', autocapture: false, capture_pageview: false, capture_pageleave: false})
            

    
        window.dataLayer = window.dataLayer || [];
        document.sendGoogleTagManagerEvent = function() {
            /* Honor GPC-enabled browsers and prevent GTM event if GPC is enabled. More details: https://global-privacy-control.glitch.me/ */
            if (window.navigator.globalPrivacyControl) {
                return;
            }

            dataLayer.push(arguments);
        }

        document.sendGoogleTagManagerEvent('js', new Date());
            document.sendGoogleTagManagerEvent('config', 'G-EY58ST11TJ', { page: location.pathname, location: location.href });
            document.sendGoogleTagManagerEvent('config', 'G-1S3P1LNHTJ', { page: location.pathname, location: location.href });
        document.sendGoogleAnalyticsEvent = function(googleEvent) {
            /* Now this has a mapping to match ga4 in order to not modify buttons.js and contactForms.js */
            document.sendGoogleTagManagerEvent('event', googleEvent.eventAction, {
                event_category: googleEvent.eventCategory,
                event_label: googleEvent.eventLabel,
                value: googleEvent.eventValue
            })
        };

        document.addEventListener("DOMContentLoaded", function() {
            var pageView = {
                hitType: 'pageview',
                page: location.pathname,
                location: location.href
            };
            (function() {
                //If the page has an element with ID of auto-year-update the element will be populated with the current year.
                var date = new Date();
                var elements = document.getElementsByClassName('auto-year-update');
                var i;
                for (i = 0; i < elements.length; i++) {
                    elements[i].innerText = date.getFullYear();
                }
            })();
            if (window.divolteLp) {
                window.divolteLp('sendLpPageView', {});
            }
            if (window.posthogLp) {
                window.posthogLp('sendLpPageView', {});
            }
            document.sendGoogleAnalyticsEvent(pageView);
        });
    


    
    // Function to dynamically load a script
    function loadScript(url, callback) {
        var script = document.createElement('script');
        script.type = 'text/javascript';
        script.src = url;
        script.defer = true;
        script.async = true;
        script.onload = callback;
        document.head.appendChild(script);
    }

    // Function to dynamically load CSS file
    function loadCSS(url) {
        var link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = url;
        document.head.appendChild(link);
    }

    // Global methods / variables that can be accessed by element js
    window.luxuryPresence = {
        libs: {
            loadJs: loadScript,
            loadCss: loadCSS,
            jsLibsMap: {
                paroller: {
                    jsSrc: 'https://d1e1jt2fj4r8r.cloudfront.net/javascript/jquery.paroller.min.js',
                    isLoaded: false,
                },
                ionRangeSlider: {
                    jsSrc: 'https://cdnjs.cloudflare.com/ajax/libs/ion-rangeslider/2.3.1/js/ion.rangeSlider.min.js',
                    cssSrc: 'https://cdnjs.cloudflare.com/ajax/libs/ion-rangeslider/2.3.1/css/ion.rangeSlider.min.css',
                    isLoaded: false,
                    requires: ['jquery'],
                },
                splide: {
                    jsSrc: 'https://cdnjs.cloudflare.com/ajax/libs/splidejs/4.1.4/js/splide.min.js',
                    cssSrc: 'https://cdnjs.cloudflare.com/ajax/libs/splidejs/4.1.4/css/splide-core.min.css',
                    isLoaded: false,
                },
                wow: {
                    jsSrc: 'https://cdnjs.cloudflare.com/ajax/libs/wow/1.1.2/wow.min.js',
                    isLoaded: false,
                },
                jquery: {
                    jsSrc: 'https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js',
                    isLoaded: false,
                },
                slick: {
                    jsSrc: 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.js',
                    isLoaded: false,
                    requires: ['jquery'],
                },
                libphonenumber: {
                    jsSrc: 'https://cdnjs.cloudflare.com/ajax/libs/libphonenumber-js/1.11.8/libphonenumber-js.min.js',
                    isLoaded: false,
                },
            },
        },
    };
    
    
    // <!-- GOOGLE TRANSLATE SCRIPT -->
    
        function googleTranslateElementInit() {
            // list of languages can be overridden by setting window.customLanguages in the head JS. example `window.customLanguages = 'en,de,fr,ro,sk,pl'`
            // Language codes can be taken from here https://cloud.google.com/translate/docs/languages
            const DEFAULT_LANGUAGES = 'en,es,zh-CN,zh-TW,tl,vi,ar,ko,ru,de,fr,hi,pt';
            document.querySelectorAll('[data-type="TRANSLATE"]').forEach(function(translate){
                translate.innerText = '';
                new google.translate.TranslateElement({
                    pageLanguage: 'en',
                    layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
                    includedLanguages: window.customLanguages || DEFAULT_LANGUAGES,
                }, translate);
            });
        }
    
    <script defer src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit">

    // <!-- GOOGLE TRANSLATE SCRIPT END-->
    

        // UI helpers
        (function () {

            function getSideMenu () {
                return document.querySelector('body > div.sidemenu');
            }

            function sideMenuHide (instant) {
                var sideMenu = getSideMenu();
                if (!sideMenu || !sideMenu.classList.contains('visible')) {
                  return;
                }
                sideMenu.classList.remove('visible');
                sideMenu.dispatchEvent(new CustomEvent('lpui-hide', { detail: { instant: !!instant } }));
                window.dispatchEvent(new CustomEvent('lpui-sidemenu-hide', { detail: {instant: !!instant} }));
            }

            function sideMenuShow () {
                var sideMenu = getSideMenu();
                if (!sideMenu || sideMenu.classList.contains('visible')) {
                  return;
                }
                sideMenu.classList.add('visible');
                sideMenu.dispatchEvent(new Event('lpui-show'));
                window.dispatchEvent(new Event('lpui-sidemenu-show'));
            }

            function sideMenuToggle () {
                var sideMenu = getSideMenu();
                if (!sideMenu) {
                  return;
                }
                var isSideMenuVisible = sideMenu.classList.contains('visible');
                if (isSideMenuVisible) {
                    sideMenuHide();
                } else {
                    sideMenuShow();
                }
            }

            var scrollLockRequests = {};
            window.__debug_scrollLockRequests = scrollLockRequests;
            var hideScrollStyles = ''+
                    'body {'+
                    'overflow: hidden;' +
                    '}';
            var hideScrollId = 'hide-body-scroll-style';

            function scrollLock () {
                var style = document.createElement('style');
                style.id = hideScrollId;
                style.textContent = hideScrollStyles;
                document.head.appendChild(style);
                window.dispatchEvent(new Event('lpui-scroll-locked'));
            }

            function scrollUnlock () {
                document.getElementById(hideScrollId)?.remove();
                window.dispatchEvent(new Event('lpui-scroll-unlocked'));
            }

            function requestScrollLock (lockId) {
                var wasLocked = Object.keys(scrollLockRequests).length > 0;
                scrollLockRequests[lockId || '__anonymous_lock'] = true;
                if (!wasLocked) {
                    scrollLock();
                }
            }

            function releaseScrollLock (lockId) {
                if (lockId) {
                    delete scrollLockRequests[lockId];
                    if (!Object.keys(scrollLockRequests).length) {
                        scrollUnlock();
                    }
                } else {
                    scrollLockRequests = {};
                    window.__debug_scrollLockRequests = scrollLockRequests;
                    scrollUnlock();
                }
            }

            function showModal (modalId, options) {
                var modal = document.getElementById(modalId);
                if (!modal) {
                    return;
                }

                if (!modal.classList.contains('visible')) {
                    modal.classList.add('visible');
                    if (options && options.scrollLock) {
                        window.lpUI.requestScrollLock(modalId);
                    }
                    modal.dispatchEvent(new Event('lpui-show'));
                    window.dispatchEvent(new CustomEvent('lpui-modal-show', { detail: { id: modalId } }));
                }

                const visibleModals = document.querySelectorAll('.modal.visible');

                if (visibleModals.length > 1) {

                    const maxZIndex = Array.from(visibleModals).reduce((maxZIndex, modal) => {
                        const zIndex = window.getComputedStyle(modal).zIndex;
                        const parsedZIndex = zIndex !== 'auto' ? parseInt(zIndex) : 0;
                        return Math.max(maxZIndex, parsedZIndex);
                    }, 0);

                    modal.style.zIndex = maxZIndex + 1;
                }

            }

            function _hideModal (modalEl) {
                if (!modalEl) {
                    return;
                }
                if (!modalEl.classList.contains('visible')) {
                    return;
                }
                modalEl.classList.remove('visible');
                modalEl.style.zIndex = '';
                modalEl.dispatchEvent(new Event('lpui-hide'));
                var modalId = modalEl.getAttribute('id');
                if (modalId) {
                    window.lpUI.releaseScrollLock(modalId);
                    window.dispatchEvent(new CustomEvent('lpui-modal-hide', { detail: { id: modalId } }));
                }
            }

            function hideModal (modalId) {
                _hideModal(document.getElementById(modalId));
            }

            function hideClosestModal (el) {
              const modal = el?.closest('.modal');
              if (!modal) {
                return;
              }
              if (modal.classList) {
                _hideModal(modal);
                return;
              }
              if (modal.length && modal[0].classList) {
                _hideModal(modal[0]);
              }
            }

            window.lpUI = {
                sideMenuHide: sideMenuHide,
                sideMenuShow: sideMenuShow,
                sideMenuToggle: sideMenuToggle,
                requestScrollLock: requestScrollLock,
                releaseScrollLock: releaseScrollLock,
                showModal: showModal,
                hideModal: hideModal,
                hideClosestModal: hideClosestModal
            }
        })();

        var stringifyPrimitive = function(v) {
            switch (typeof v) {
                case 'string':
                    return v;

                case 'boolean':
                    return v ? 'true' : 'false';

                case 'number':
                    return isFinite(v) ? v : '';

                default:
                    return '';
            }
        };

        function objectToQuerystring(obj, sep, eq, name) {
            // https://github.com/Gozala/querystring/blob/master/encode.js
            sep = sep || '&';
            eq = eq || '=';
            if (obj === null) {
                obj = undefined;
            }

            if (typeof obj === 'object') {
                return Object.keys(obj).map(function(k) {
                    var ks = encodeURIComponent(stringifyPrimitive(k)) + eq;
                    if (Array.isArray(obj[k])) {
                        return obj[k].map(function(v) {
                            return ks + encodeURIComponent(stringifyPrimitive(v));
                        }).join(sep);
                    } else {
                        return ks + encodeURIComponent(stringifyPrimitive(obj[k]));
                    }
                }).filter(Boolean).join(sep);

            }

            if (!name) return '';
            return encodeURIComponent(stringifyPrimitive(name)) + eq +
                    encodeURIComponent(stringifyPrimitive(obj));
        }

        function getPath(url, options) {
            var parser = document.createElement('a');
            parser.href = url || '';
            var path = parser.pathname || '';
            if (path[0] !== '/') {
              // IE does not return path starting with a slash
              path = '/' + path;
            }

            if (options && options.queryString) {
                path += parser.search;
            }

            return path;
        }

        function getMLSAutocomplete(keyword) {
            var searchURL = window.location.protocol + '//' + window.location.hostname + '/home-search/auto_complete';
            var query = {
                kind: 'listings',
                query: keyword
            };

            return superagent
                .get(searchURL)
                .query(query)
                .then(function(res) {
                    var data = res.body || [];
                    /*
                        Of the format:
                          [{
                            "_index": "listing_auto_completes_production_20190723232720775",
                            "_type": "listing_auto_complete",
                            "_id": "235875624",
                            "_score": 0,
                            "status_modified_at": 1553250708,
                            "city": "Jupiter",
                            "price": 1335743,
                            "display_address": "10088 Calabrese Trail Unit: 9 Jupiter FL 33478",
                            "sold_price": null,
                            "id": 235875624,
                            "state": "FL",
                            "photo_urls": [
                              "http://cdn.photos.sparkplatform.com/fl/20190322153144208228000000-o.jpg"
                            ],
                            "status": "Pending"
                          }, ...]
                      */

                    return data;
                });
        }

        function getMLSAutocompleteWithFilters(keyword, filters = {}) {
            var searchURL = window.location.protocol + '//' + window.location.hostname + '/home-search/auto_complete';

            return superagent
                .get(searchURL)
                .query({ kind: 'listings', query: keyword, ...filters })
                .then(function(res) {
                    /*
                        Of the format:
                          [{
                            "_index": "listing_auto_completes_production_20190723232720775",
                            "_type": "listing_auto_complete",
                            "_id": "235875624",
                            "_score": 0,
                            "status_modified_at": 1553250708,
                            "city": "Jupiter",
                            "price": 1335743,
                            "display_address": "10088 Calabrese Trail Unit: 9 Jupiter FL 33478",
                            "sold_price": null,
                            "id": 235875624,
                            "state": "FL",
                            "photo_urls": [
                              "http://cdn.photos.sparkplatform.com/fl/20190322153144208228000000-o.jpg"
                            ],
                            "status": "Pending"
                          }, ...]
                    */
                    return res.body || [];
                });
        }

        function makeMlsLink(data) {
            // Code Dupe from utils/googlePlace
            // mapping of google data type to mls data type
            var mapping = {
                neighborhood: 'neighborhood',
                locality: 'place',
                administrative_area_level_2: 'county',
                administrative_area_level_1: 'state',
                postal_code: 'postalcode',
            };

            function _filterTypes(types) {
                return types.filter(function(type) { return type !== 'political' });
            }

            if (!data || !Object.keys(data).length) {
                return '/home-search/listings';
            }

            var newData = {};
            _filterTypes(data.types).forEach(function(type) {
                if (mapping[type]) {
                    newData.search_type = mapping[type];
                }
            });
            newData.omnibox = data.formatted_address;
            data.address_components.forEach(function(component) {
                _filterTypes(component.types).forEach(function(type) {
                    if (mapping[type]) {
                        newData[mapping[type]] = component.long_name;
                    }
                });
            });
            var bounds = data.geometry.bounds;
            var convertedData = Object.assign(bounds, newData);

            return '/home-search/listings?' + objectToQuerystring(convertedData);
        }

        function debounce(func, wait) {
            let timeout;
            return function(...args) {
                const context = this;
                clearTimeout(timeout);
                timeout = setTimeout(() => func.apply(context, args), wait)
            }
        }

        // Global methods / variables that can be accessed by element js
        window.luxuryPresence = {
            ...window.luxuryPresence,
            defaults: {
                companyId: 'b26ab618-2b1e-4a17-8868-498b96b52dc0',
                apiGatewayUrl: 'https://gw.luxurypresence.com',
                gql: {"agents":"\n  query Agents (\n    $agentId: ID\n    $agentIds: [ID!]\n    $companyId: String\n    $network: Boolean\n    $networkId: String\n    $officeId: [ID!]\n    $offset: Int\n    $limit: Int\n    $sort: String\n    $sortDir: SortDirectionEnum\n    $search: String\n    $tags: [String]\n    $tagsMode: TagsModeEnum\n    $teamId: [ID!]\n    $developmentId: [ID!]\n    $prioritizeIds: Boolean\n  ) {\n    agents (\n      agentId: $agentId\n      agentIds: $agentIds\n      companyId: $companyId\n      network: $network\n      networkId: $networkId\n      officeId: $officeId\n      offset: $offset\n      limit: $limit\n      sort: $sort\n      sortDir: $sortDir\n      search: $search\n      tags: $tags\n      tagsMode: $tagsMode\n      teamId: $teamId\n      developmentId: $developmentId\n      prioritizeIds: $prioritizeIds\n    ) {\n      id\n      firstName\n      lastName\n      avatar {\n        smallUrl\n        mediumUrl\n        largeUrl\n        height\n        width\n      }\n      position\n      bioLong\n      bioShort\n      seoTitle\n      seoDescription\n      slug\n      phoneNumber\n      phoneNumber2\n      license\n      email\n      leadAgent\n      greaterArea\n      tags\n    }\n    agentsCount(\n      agentIds: $agentIds\n      companyId: $companyId\n      network: $network\n      networkId: $networkId\n      officeId: $officeId\n      search: $search\n      tags: $tags\n      tagsMode: $tagsMode\n      teamId: $teamId\n      developmentId: $developmentId\n      prioritizeIds: $prioritizeIds\n    ) {\n      count\n    }\n  }\n","properties":"\n  query Properties(\n    $agentIds: [ID!]\n    $teamIds: [ID!]\n    $neighborhoodIds: [ID!]\n    $officeIds: [ID!]\n    $propertyId: ID\n    $companyId: String\n    $networkId: String\n    $network: Boolean\n    $statusId: String\n    $propertyIds: [ID!]\n    $prioritizeIds: Boolean\n    $statusIds: [String!]\n    $excludeStatusId: [String!]\n    $neighborhoodId: String\n    $addressState: [String!]\n    $addressCity: [String!]\n    $relatedNeighborhoodPropertyId: String\n    $developmentId: String\n    $featuredListing: Boolean\n    $leaseProperty: Boolean\n    $search: String\n    $searchTermMode: SearchTermModeEnum\n    $globalProperty: Boolean\n    $archived: Boolean\n    $salesPriceGTE: Float\n    $salesPriceLTE: Float\n    $leasePriceGTE: Float\n    $leasePriceLTE: Float\n    $livingSpaceSizeGTE: Float\n    $livingSpaceSizeLTE: Float\n    $bathCountGTE: Float\n    $bathCountLTE: Float\n    $bedroomCountGTE: Float\n    $bedroomCountLTE: Float\n    $architectureStyle: String\n    $lifestyle: String\n    $propertyTypeId: String\n    $propertyTypeIds: [String!]\n    $tag: String\n    $backfillMLSResults: Boolean\n    $displayMLSListings: String\n    $hostname: String\n    $websiteId: ID\n    $backfillProviders: [String!]\n    $backfillMLSListingIds: [String!]\n    $backfillMLSAgentIds: [String!]\n    $backfillMLSOfficeIds: [String!]\n    $backfillBoundary: JSON\n    $openHouse: Boolean\n    $withGeo: Boolean\n    $advancedFilters: JSON\n    $seasonalPriceId: ID\n    $offset: Int\n    $limit: Int\n    $sort: String\n    $sortDir: SortDirectionEnum\n  ) {\n    properties(\n      \n      agentIds: $agentIds\n      teamIds: $teamIds\n      propertyId: $propertyId\n      propertyIds: $propertyIds\n      prioritizeIds: $prioritizeIds\n      companyId: $companyId\n      network: $network\n      networkId: $networkId\n      statusId: $statusId\n      statusIds: $statusIds\n      excludeStatusId: $excludeStatusId\n      neighborhoodId: $neighborhoodId\n      neighborhoodIds: $neighborhoodIds\n      officeIds: $officeIds\n      addressState: $addressState\n      addressCity: $addressCity\n      developmentId: $developmentId\n      featuredListing: $featuredListing\n      leaseProperty: $leaseProperty\n      search: $search\n      searchTermMode: $searchTermMode\n      salesPriceGTE: $salesPriceGTE\n      salesPriceLTE: $salesPriceLTE\n      leasePriceGTE: $leasePriceGTE\n      leasePriceLTE: $leasePriceLTE\n      livingSpaceSizeGTE: $livingSpaceSizeGTE\n      livingSpaceSizeLTE: $livingSpaceSizeLTE\n      bathCountGTE: $bathCountGTE\n      bathCountLTE: $bathCountLTE\n      bedroomCountGTE: $bedroomCountGTE\n      bedroomCountLTE: $bedroomCountLTE\n      architectureStyle: $architectureStyle\n      lifestyle: $lifestyle\n      propertyTypeId: $propertyTypeId\n      propertyTypeIds: $propertyTypeIds\n      tag: $tag\n      archived: $archived\n      globalProperty: $globalProperty\n      withGeo: $withGeo\n      openHouse: $openHouse\n      displayMLSListings: $displayMLSListings\n      advancedFilters: $advancedFilters\n      seasonalPriceId: $seasonalPriceId\n\n      relatedNeighborhoodPropertyId: $relatedNeighborhoodPropertyId\n      backfillMLSResults: $backfillMLSResults\n      hostname: $hostname\n      websiteId: $websiteId\n      backfillProviders: $backfillProviders\n      backfillMLSListingIds: $backfillMLSListingIds\n      backfillMLSAgentIds: $backfillMLSAgentIds\n      backfillMLSOfficeIds: $backfillMLSOfficeIds\n      backfillBoundary: $backfillBoundary\n      offset: $offset\n      limit: $limit\n      sort: $sort,\n      sortDir: $sortDir\n    ){\n      id\n      name\n      status\n      salesPrice\n      reducedPrice\n      isPasswordProtected\n      bedroomCount\n      bathCount\n      fullBathCount\n      halfBathCount\n      threeQuarterBathCount\n      fullAddress\n      addressLine1\n      addressLine2\n      addressCity\n      addressState\n      addressCountry\n      postalCode\n      description\n      syncedAt\n      officeName\n      attributionContact\n      neighborhood {\n        id\n      }\n      media {\n        smallUrl\n        mediumUrl\n        largeUrl\n        xLargeUrl\n        xxLargeUrl\n        height\n        width\n      }\n      seoTitle\n      seoDescription\n      slug\n      fromMLS\n      mlsId\n      mlsLogo\n      mlsAttribution\n      openHouse\n      openHouseHours\n      priceUponRequest\n      privateAddress\n      leaseProperty\n      leasePrice\n      currency\n      leaseTermFrequencyInterval\n      leaseTermFrequencyCount\n      leasePeriod\n      livingSpaceSize\n      livingSpaceUnits\n      lotAreaSize\n      lotAreaUnits\n      tags\n      latitude\n      longitude\n      timeZone\n      buyerAgencyCompensation\n      buyerAgencyCompensationType\n    }\n    propertiesCount(\n    \n      agentIds: $agentIds\n      teamIds: $teamIds\n      propertyId: $propertyId\n      propertyIds: $propertyIds\n      prioritizeIds: $prioritizeIds\n      companyId: $companyId\n      network: $network\n      networkId: $networkId\n      statusId: $statusId\n      statusIds: $statusIds\n      excludeStatusId: $excludeStatusId\n      neighborhoodId: $neighborhoodId\n      neighborhoodIds: $neighborhoodIds\n      officeIds: $officeIds\n      addressState: $addressState\n      addressCity: $addressCity\n      developmentId: $developmentId\n      featuredListing: $featuredListing\n      leaseProperty: $leaseProperty\n      search: $search\n      searchTermMode: $searchTermMode\n      salesPriceGTE: $salesPriceGTE\n      salesPriceLTE: $salesPriceLTE\n      leasePriceGTE: $leasePriceGTE\n      leasePriceLTE: $leasePriceLTE\n      livingSpaceSizeGTE: $livingSpaceSizeGTE\n      livingSpaceSizeLTE: $livingSpaceSizeLTE\n      bathCountGTE: $bathCountGTE\n      bathCountLTE: $bathCountLTE\n      bedroomCountGTE: $bedroomCountGTE\n      bedroomCountLTE: $bedroomCountLTE\n      architectureStyle: $architectureStyle\n      lifestyle: $lifestyle\n      propertyTypeId: $propertyTypeId\n      propertyTypeIds: $propertyTypeIds\n      tag: $tag\n      archived: $archived\n      globalProperty: $globalProperty\n      withGeo: $withGeo\n      openHouse: $openHouse\n      displayMLSListings: $displayMLSListings\n      advancedFilters: $advancedFilters\n      seasonalPriceId: $seasonalPriceId\n\n    ) {\n      count\n    }\n  }\n","pressReleases":"\n  query PressReleases (\n    $pressReleaseId: ID\n    $companyId: String\n    $offset: Int\n    $limit: Int\n    $sort: String\n    $sortDir: SortDirectionEnum\n    $search: String\n    $categories: [String!]\n    $propertyId: [String!]\n    $developmentId: [String!]\n    $agentId: [String!]\n    $teamId: [String!]\n  ) {\n    pressReleases (\n      pressReleaseId: $pressReleaseId\n      companyId: $companyId\n      offset: $offset\n      limit: $limit\n      sort: $sort\n      sortDir: $sortDir\n      search: $search\n      categories: $categories\n      propertyId: $propertyId\n      developmentId: $developmentId\n      agentId: $agentId\n      teamId: $teamId\n    ) {\n      id\n      title\n      description\n      author\n      externalUrl\n      media {\n        smallUrl\n        mediumUrl\n        largeUrl\n        xLargeUrl\n        xxLargeUrl\n        height\n        width\n      }\n      publishedAt\n      categories\n    }\n    pressReleasesCount(\n      companyId: $companyId\n      search: $search\n      categories: $categories\n      propertyId: $propertyId\n      developmentId: $developmentId\n      agentId: $agentId\n      teamId: $teamId\n    ) {\n      count\n    }\n  }\n","posts":"\n  query Posts (\n    $postId: ID\n    $companyId: String\n    $offset: Int\n    $limit: Int\n    $order: String\n    $sortDir: SortDirectionEnum\n    $search: String\n    $featured: Boolean\n    $categoryId: String\n    $categoryIds: [String!]\n    $neighborhoodId: [String!]\n    ) {\n    posts (\n      postId: $postId\n      companyId: $companyId\n      offset: $offset\n      limit: $limit\n      order: $order\n      sortDir: $sortDir\n      search: $search\n      featured: $featured\n      postStatusId: \"5f528253-abb7-484e-95c3-330269ac1102\"\n      categoryId: $categoryId\n      categoryIds: $categoryIds\n      neighborhoodId: $neighborhoodId\n    ) {\n      id\n      title\n      subtitle\n      description\n      status\n      featured\n      slug\n      categories {\n        id\n        name\n      }\n      createdAt\n      publishedAt\n      scheduledAt\n      createdBy {\n        firstName\n        lastName\n      }\n      customAuthor\n      media {\n        smallUrl\n        mediumUrl\n        largeUrl\n        xLargeUrl\n        xxLargeUrl\n        height\n        width\n      }\n      seoTitle\n      seoDescription\n      slug\n    }\n    postsCount(\n      companyId: $companyId\n      search: $search\n      featured: $featured\n      postStatusId: \"5f528253-abb7-484e-95c3-330269ac1102\"\n      categoryId: $categoryId\n      categoryIds: $categoryIds\n      neighborhoodId: $neighborhoodId\n    ) {\n      count\n    }\n  }\n","testimonials":"\n  query Testimonials(\n    $testimonialId: ID\n    $agentId: ID\n    $teamId: ID\n    $companyId: String\n    $offset: Int\n    $limit: Int\n    $sort: String\n    $sortDir: SortDirectionEnum\n    $search: String\n  ) {\n    testimonials(\n      testimonialId: $testimonialId\n      agentId: $agentId\n      teamId: $teamId\n      companyId: $companyId\n      offset: $offset\n      limit: $limit\n      sort: $sort\n      sortDir: $sortDir\n      search: $search\n    ){\n      id\n      body\n      author\n      position\n      media {\n        smallUrl\n        mediumUrl\n        largeUrl\n        xLargeUrl\n        xxLargeUrl\n        height\n        width\n      }\n      seoTitle\n      seoDescription\n      agents {\n        slug\n        email\n        firstName\n        lastName\n        avatar {\n          smallUrl\n          height\n          width\n        }\n      }\n    }\n    testimonialsCount(\n      companyId: $companyId\n      agentId: $agentId\n      teamId: $teamId\n      search: $search\n    ) {\n      count\n    }\n  }\n","neighborhoods":"\n  query Neighborhoods (\n    $neighborhoodId: ID\n    $companyId: String\n    $search: String\n    $tag: String\n    $offset: Int\n    $limit: Int\n    $sort: String\n    $sortDir: SortDirectionEnum\n  ) {\n    neighborhoods (\n      neighborhoodId: $neighborhoodId\n      companyId: $companyId\n      search: $search\n      tag: $tag\n      offset: $offset\n      limit: $limit\n      sort: $sort\n      sortDir: $sortDir\n    ) {\n      id\n      name\n      description\n      descriptionShort\n      slug\n      tags\n      googlePlaceData\n      mlsLink\n      createdAt\n      media {\n        smallUrl\n        mediumUrl\n        largeUrl\n        xLargeUrl\n        xxLargeUrl\n        height\n        width\n      }\n      seoTitle\n      seoDescription\n    }\n    neighborhoodsCount(\n      companyId: $companyId\n      search: $search\n      tag: $tag\n    ) {\n      count\n    }\n  }\n","developments":"\n  query Developments (\n    $developmentId: ID\n    $companyId: String\n    $offset: Int\n    $limit: Int\n    $sort: String\n    $sortDir: SortDirectionEnum\n    $search: String\n    $tag: [String!]\n    $agentId: [ID!]\n  ) {\n    developments (\n      developmentId: $developmentId\n      companyId: $companyId\n      offset: $offset\n      limit: $limit\n      sort: $sort\n      sortDir: $sortDir\n      search: $search\n      tag: $tag\n      agentId: $agentId\n    ) {\n      id\n      name\n      description\n      descriptionShort\n      slug\n      createdAt\n      media {\n        smallUrl\n        mediumUrl\n        largeUrl\n        xLargeUrl\n        xxLargeUrl\n        height\n        width\n      }\n      googlePlaceData\n      seoTitle\n      seoDescription\n      tags\n    }\n    developmentsCount(\n      companyId: $companyId\n      search: $search\n      tag: $tag\n      agentId: $agentId\n    ) {\n      count\n    }\n  }\n","pois":"\nquery PointsOfInterest(\n  $regionId: String!,\n  $radius: Int,\n  $offset: Int,\n  $limit: Int,\n  $categories: [PoiCategoryEnum!],\n  $sortBy: PoiSortByEnum\n) {\n pois(\n     regionId: $regionId,\n     radius: $radius,\n     offset: $offset,\n     limit: $limit,\n     categories: $categories,\n     sortBy: $sortBy\n ) {\n  name\n  imageUrl\n  url\n  reviewCount\n  rating\n  price\n  displayPhone\n  distance\n  category\n  location {\n      address1\n      address2\n      address3\n      city\n      zipCode\n      country\n      state\n      }\n  }\n }\n","offices":"\n  query Offices (\n    $officeId: ID\n    $officeIds: [ID!]\n    $companyId: String\n    $slug: String\n    $sort: String\n    $sortDir: SortDirectionEnum\n    $search: String\n    $tags: [String]\n    $offset: Int\n    $limit: Int\n  ) {\n    offices (\n      officeId: $officeId\n      officeIds: $officeIds\n      companyId: $companyId\n      slug: $slug\n      sort: $sort\n      sortDir: $sortDir\n      search: $search\n      tags: $tags\n      offset: $offset\n      limit: $limit\n    ) {\n      id\n      companyId\n      name\n      slug\n      officeMlsId\n      shortDescription\n      fullDescription\n      addressLine1\n      addressLine2\n      addressCity\n      addressState\n      addressPostalCode\n      addressCountry\n      phone\n      email\n      officeHours\n      coordinates\n      googlePlaceData \n      seoTitle\n      seoDescription\n      fullAddress\n      media {\n        id\n        originalUrl\n        thumbnailUrl\n        smallUrl\n        mediumUrl\n        largeUrl\n        xLargeUrl\n        xxLargeUrl\n      }\n    }\n    officesCount(\n      companyId: $companyId\n      officeId: $officeId\n      officeIds: $officeIds\n      slug: $slug\n      search: $search\n      tags: $tags\n    ) {\n      count\n    }\n  }\n","teams":"query TeamsAndCount(\n  $offset: Int\n  $limit: Int\n  $search: String\n  $sort: String\n  $sortDir: SortDirectionEnum\n  $companyId: ID\n) {\n  teams(\n    offset: $offset\n    limit: $limit\n    sort: $sort\n    sortDir: $sortDir\n    search: $search\n    companyId: $companyId\n  ) {\n    \n  id\n  companyId\n  name\n  email\n  shortBio\n  fullBio\n  addressLine1\n  addressLine2\n  addressCity\n  addressState\n  addressCountry\n  phoneNumber1\n  phoneNumber2\n  postalCode\n  avatar {\n    id\n    thumbnailUrl\n    smallUrl\n    mediumUrl\n    largeUrl\n  }\n  urlWebsite\n  socialLinks\n  socialLinksArray\n  tags\n  seoTitle\n  seoDesc\n  slug\n  displayOrder\n\n  }\n  teamsCount(\n    search: $search\n    companyId: $companyId\n  ) {\n    count\n  }\n}"},
                propertyPlaceholderImage: {"id":"99c0cd05-a8a2-4ca8-ba93-5b91994a4518","alt":null,"bytes":18192,"width":1080,"format":"jpg","height":1080,"shared":true,"curated":false,"duration":null,"largeUrl":"https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/oev0qffxv6gsyz2fmvlf","smallUrl":"https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=960/https://media-production.lp-cdn.com/media/oev0qffxv6gsyz2fmvlf","authorUrl":null,"createdAt":"2024-04-22T21:55:43.723Z","mediumUrl":"https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/oev0qffxv6gsyz2fmvlf","sourceUrl":null,"updatedAt":"2024-04-22T21:55:43.723Z","xLargeUrl":"https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/oev0qffxv6gsyz2fmvlf","__typename":"Media","altTagText":null,"authorName":null,"sourceName":"r2","xxLargeUrl":"https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/oev0qffxv6gsyz2fmvlf","description":null,"displayName":"eijgp50xkaab5pb","originalUrl":"https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/oev0qffxv6gsyz2fmvlf","resourceType":"image","thumbnailUrl":"https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=320/https://media-production.lp-cdn.com/media/oev0qffxv6gsyz2fmvlf","originalFileName":"EiJgp50XkAAb5Pb","cloudinaryPublicId":"oev0qffxv6gsyz2fmvlf"}
            },
            objectToQuerystring: objectToQuerystring,
            getPath: getPath,
            getMLSAutocomplete: getMLSAutocomplete,
            getMLSAutocompleteWithFilters: getMLSAutocompleteWithFilters,
            makeMlsLink: makeMlsLink,
            debounce: debounce,
        };

        var wowOffset = 100;
    
    
        parcelRequire=function(e,r,t,n){var i,o="function"==typeof parcelRequire&&parcelRequire,u="function"==typeof require&&require;function f(t,n){if(!r[t]){if(!e[t]){var i="function"==typeof parcelRequire&&parcelRequire;if(!n&&i)return i(t,!0);if(o)return o(t,!0);if(u&&"string"==typeof t)return u(t);var c=new Error("Cannot find module '"+t+"'");throw c.code="MODULE_NOT_FOUND",c}p.resolve=function(r){return e[t][1][r]||r},p.cache={};var l=r[t]=new f.Module(t);e[t][0].call(l.exports,p,l,l.exports,this)}return r[t].exports;function p(e){return f(p.resolve(e))}}f.isParcelRequire=!0,f.Module=function(e){this.id=e,this.bundle=f,this.exports={}},f.modules=e,f.cache=r,f.parent=o,f.register=function(r,t){e[r]=[function(e,r){r.exports=t},{}]};for(var c=0;c<t.length;c++)try{f(t[c])}catch(e){i||(i=e)}if(t.length){var l=f(t[t.length-1]);"object"==typeof exports&&"undefined"!=typeof module?module.exports=l:"function"==typeof define&&define.amd?define(function(){return l}):n&&(this[n]=l)}if(parcelRequire=f,i)throw i;return f}({"rRV2":[function(require,module,exports) {
module.exports={getVideoFirstFrame:function(e){if(!e||!e.startsWith("https://res.cloudinary.com/"))return null;var t=e.replace("https://res.cloudinary.com/","").replace("f_auto:video","f_auto").split("/");if(-1===t[1].toLowerCase().indexOf("video"))return null;var r=t[t.length-1];r.lastIndexOf(".")>-1?r="".concat(r.slice(0,r.lastIndexOf(".")),".jpg"):r+=".jpg",t[t.length-1]=r;var o=3;"videos"===t[1].toLowerCase()&&""!==t[2]&&(o=2);for(var s=/^(?:[a-z]{1,3}|\$\w+)_\S+$/;o<t.length-1&&s.test(t[o]);)o++;return t.splice(o,0,"so_0,eo_0"),"https://res.cloudinary.com/"+t.join("/")}};
},{}],"KEHU":[function(require,module,exports) {
var e=["lazy"];function t(e,t){if(null==e)return{};var n,a,c=r(e,t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(a=0;a<o.length;a++)n=o[a],t.indexOf(n)>=0||Object.prototype.propertyIsEnumerable.call(e,n)&&(c[n]=e[n])}return c}function r(e,t){if(null==e)return{};var r,n,a={},c=Object.keys(e);for(n=0;n<c.length;n++)r=c[n],t.indexOf(r)>=0||(a[r]=e[r]);return a}function n(e){return(n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function a(e,t){return s(e)||u(e,t)||o(e,t)||c()}function c(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function o(e,t){if(e){if("string"==typeof e)return i(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);return"Object"===r&&e.constructor&&(r=e.constructor.name),"Map"===r||"Set"===r?Array.from(e):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?i(e,t):void 0}}function i(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function u(e,t){var r=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var n,a,c,o,i=[],u=!0,s=!1;try{if(c=(r=r.call(e)).next,0===t){if(Object(r)!==r)return;u=!1}else for(;!(u=(n=c.call(r)).done)&&(i.push(n.value),i.length!==t);u=!0);}catch(e){s=!0,a=e}finally{try{if(!u&&null!=r.return&&(o=r.return(),Object(o)!==o))return}finally{if(s)throw a}}return i}}function s(e){if(Array.isArray(e))return e}var l=require("./cloudinary");function f(r,c){var o=c.isEqual,i=[{field:"thumbnailUrl",w:320},{field:"smallUrl",w:960},{field:"mediumUrl",w:1280},{field:"largeUrl",w:1920},{field:"xLargeUrl",w:2560},{field:"xxLargeUrl",w:3456}],u=function(e,t,r){if(!e)return"";if("string"==typeof e){var n=e.trim();if(/[^+\-0-9.]/.test(n))return e;if(!(e=parseFloat(n)))return""}var a="number"==typeof r?r:0,c=Number.isInteger(e)?0:a,o={minimumFractionDigits:c,maximumFractionDigits:c};return"USD"===t?"$".concat(e.toLocaleString("en-US",o)):"CAD"===t?"$".concat(e.toLocaleString("en-US",o)," CAD"):"EUR"===t?"€".concat(e.toLocaleString("en-US",o)):"PERCENT"===t?"".concat(e,"%"):r&&"number"==typeof r&&e>-1?e.toLocaleString("en-US",{maximumFractionDigits:r}):e.toLocaleString("en-US")},s=function(e){switch(e){case"DAY":return"daily";case"MONTH":return"monthly";case"WEEK":return"weekly";case"YEAR":return"yearly";case"QUARTER":return"quarterly";case"HALF_YEAR":return"semi-annually";default:return""}},f=function(e){switch(e){case"DAY":return"day";case"WEEK":return"wk";case"MONTH":return"mo";case"YEAR":return"yr";case"QUARTER":return"3 mos";case"HALF_YEAR":return"6 mos";default:return""}},d=function(e,t){var r,n,a=t||{};switch(a.mode){case"short":r=f(e),n=a.frequencySeparator||"/";break;case"standard":case"std":r=function(e){switch(e){case"DAY":return"day";case"WEEK":return"week";case"MONTH":return"month";case"YEAR":return"year";case"QUARTER":return"quarter";case"HALF_YEAR":return"6 months";default:return""}}(e),n=a.frequencySeparator||"/";break;case"long":default:r=s(e),n=a.frequencySeparator||" "}return r?a.frequencyTag||a.frequencyClass?"".concat(n,"<").concat(a.frequencyTag||"span").concat(a.frequencyClass?' class="'.concat(a.frequencyClass,'"'):"",">").concat(r,"</").concat(a.frequencyTag||"span",">"):n+r:""};return{isEmpty:function(e,t){var r=!e||"string"==typeof e&&!e.trim()||!Object.keys(e).length;return t.fn?r?t.fn(this):t.inverse(this):r},ifEquals:function(e,t,r){return o(e,t)?r.fn(this):r.inverse(this)},"raw-helper":function(e){return e.fn()},striptags:function(e){if(!e)return"";return(e=(e=(e=e.replace(/<\!--(.|[\r\n])*?-\->/g,"")).replace(/<(xml|style|svg)("[^"]*"|'[^']*'|[^>])*>(.|[\r\n])*?<\/\1>/gi,"")).replace(/&nbsp;/g," ")).replace(/<\/?("[^"]*"|'[^']*'|[^>])*(>|$)/g,"")},striptagsLineBreaks:function(e){if(!e)return"";return(e=(e=(e=(e=e.replace(/<\!--(.|[\r\n])*?-\->/g,"")).replace(/<(xml|style|svg)("[^"]*"|'[^']*'|[^>])*>(.|[\r\n])*?<\/\1>/gi,"")).replace(/(<br\s*\/?>)|(<\/p\s*>)(?=.*(<\/p\s*>|<br\s*\/?>))/g,"&#10;")).replace(/&nbsp;/g," ")).replace(/<\/?("[^"]*"|'[^']*'|[^>])*(>|$)/g,"")},truncate:function(e,t,r){return e?e.length>t?"string"==typeof r?e.slice(0,t-r.length)+r:e.slice(0,t):e:""},setSubArray:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1?arguments[1]:void 0,r=arguments.length>2?arguments[2]:void 0,n=arguments.length>3?arguments[3]:void 0;(arguments.length>4?arguments[4]:void 0).data.root[n]=e.slice(t,r)},formatAreaUnit:function(e){switch(e){case"ACRE":return"Acres";case"SQUARE_METER":return"Sq.M.";case"SQUARE_YARD":return"Sq.Yd.";default:return"Sq.Ft."}},formatFrequency:s,formatFrequencyShort:f,lpFormatFrequency:function(e,t){return d(e,t&&t.hash)},subArray:function(e,t,r,n){return e>=t&&e<r?n.fn(this):n.inverse(this)},formatPropertyStatus:function(e){var t="";switch(e){case"SOLD":t="Sold";break;case"FOR_SALE":t="For Sale";break;case"COMING_SOON":t="Coming Soon";break;case"INACTIVE":t="Inactive";break;case"POCKET_LISTING":t="Pocket Listing";break;case"PENDING":t="Pending";break;case"UNDER_CONTRACT":t="Under Contract";break;case"ACTIVE_UNDER_CONTRACT":t="Active Under Contract";break;default:t=e}return t},formatGrade:function(e){switch(e){case"UNDERGRADUATE_COURSES":return"Undergrad";case"PRE_KINDERGARTEN":return"PreK";case"KINDERGARTEN":return"K";case"FIRST_GRADE":return"1st";case"SECOND_GRADE":return"2nd";case"THIRD_GRADE":return"3rd";case"FOURTH_GRADE":return"4th";case"FIFTH_GRADE":return"5th";case"SIXTH_GRADE":return"6th";case"SEVENTH_GRADE":return"7th";case"EIGHTH_GRADE":return"8th";case"NINTH_GRADE":return"9th";case"TENTH_GRADE":return"10th";case"ELEVENTH_GRADE":return"11th";case"TWELFTH_GRADE":return"12th";default:return""}},encodeURI:function(e){function t(t){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}(function(e){return encodeURI(e)}),encodeURIComponent:function(e){function t(t){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}(function(e){return encodeURIComponent(e)}),hbFormatDate:function(e,t){var r="current"===e?new Date:new Date(e);if("YYYY"===t||"year"===t)return"".concat(r.getFullYear());if("MM/DD/YY"===t){var n=r.getMonth()+1;return n<10&&(n="0".concat(n.toString())),"".concat(n,"/").concat(r.getDate(),"/").concat(r.getFullYear().toString().substr(-2))}return"".concat(["January","February","March","April","May","June","July","August","September","October","November","December"][r.getMonth()]," ").concat(r.getDate(),", ").concat(r.getFullYear())},openHousesFormat:function(e,t,r){if(!e||!t)return"";var n=function(e){var t=e.getHours();t>12&&(t-=12);var r="".concat(t,":").concat(e.getMinutes()>9?e.getMinutes():"0"+e.getMinutes());return e.getHours()>11?r+="PM":r+="AM",r},c="",o=e,i=t;r&&(o=new Date(e).toLocaleString("en-US",{timeZone:r}),i=new Date(t).toLocaleString("en-US",{timeZone:r}),c=a(new Date(t).toLocaleString("en-US",{timeZone:r,timeZoneName:"short"}).split(" "),4)[3]);var u=new Date(o),s=u.toLocaleDateString("en-US"),l=n(u),f=n(new Date(i));return"".concat(s," ").concat(l," - ").concat(f," ").concat(c)},math:function(e,t,r){return{"+":(e=parseFloat(e))+(r=parseFloat(r)),"-":e-r,"*":e*r,"/":e/r,"%":e%r}[t]},findByKey:function(e,t,r,n){var a=(e||[]).find(function(e){return e[t]===r});return n.fn(a)},capitalize:function(e,t,r){var n;return"string"==typeof e&&e.length&&(n=e.toLowerCase().split(t).map(function(e){return e.charAt(0).toUpperCase()+e.slice(1)}).join(" ").toString()),n},and:function(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r];return Array.prototype.slice.call(t).every(Boolean)},or:function(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r];return Array.prototype.slice.call(t,0,-1).some(Boolean)},not:function(e){return!e},orderByIds:function(e,t,n){var a="",c=null;n.data&&(c=r.createFrame(n.data));var o=(t||[]).filter(Boolean);if(o&&o.length){var i=0;a=o.reduce(function(t,r,a){var o=(e||[]).find(function(e){return e.id===r});return o?(c&&(c.index=a-i),t+n.fn(o,{data:c})):(i+=1,t)},"")}else for(var u=0,s=(e||[]).length;u<s;u++)c&&(c.index=u),a+=n.fn(e[u],{data:c});return a},ifIn:function(e,t,r){return t&&t.indexOf(e)>-1?r.fn(this):r.inverse(this)},partial:function(e,t){return r.registerPartial(e,r.compile(t.fn())),'<script type="text/x-handlebars-template" class="'.concat(e,' pagination-script">').concat(t.fn(),"</","script",">")},numCompare:function(e,t,r,n){return{"==":function(e,t){return e==t},"===":function(e,t){return e===t},"!=":function(e,t){return e!=t},"<":function(e,t){return e<t},">":function(e,t){return e>t},"<=":function(e,t){return e<=t},">=":function(e,t){return e>=t}}[r](e,t)?!n.fn||n.fn(this):!!n.fn&&n.inverse(this)},lpFormatNumber:u,arrayToHtmlList:function(e,t){return e.reduce(function(e,t){try{return"object"===n(t)||null===t?e:e+"<li>".concat(t,"</li>")}catch(r){}},"")},join:function(e,t,r){return e&&e.join?e.join("string"==typeof t?t:", "):""},dedupe:function(e,t,n){var a=null,c=0,o=new Set;return n.data&&(a=r.createFrame(n.data)),(e||[]).reduce(function(e,r,i){var u=t?r[t]:r;return!o.has(u)||t&&void 0===u?(o.add(u),a&&(a.index=i-c),e+n.fn(r,{data:a})):(c+=1,e)},"")},JSONstringify:function(e,t){return JSON.stringify(e)},formatPropertyPrice:function(){var e,t=((e=arguments.length-1)<0||arguments.length<=e?void 0:arguments[e]).hash,n=arguments.length>1?arguments.length<=0?void 0:arguments[0]:t.property,a=t.precision||0;arguments.length>2&&(t.mode=arguments.length<=1?void 0:arguments[1]),t.mode||(t.mode="short");var c=arguments.length>3?arguments.length<=2?void 0:arguments[2]:t.separator;if("string"!=typeof c&&(c=" | "),n.isPasswordProtected)return"Exclusive Listing";var o=arguments.length>4?arguments.length<=3?void 0:arguments[3]:t.priceUponRequestText;if("string"!=typeof o&&(o="Price Upon Request"),n.priceUponRequest)return o;var i=n.salesPrice,s=null;"SOLD"!==n.status&&"Leased"!==n.status&&n.reducedPrice&&(t.reducedClass?s=n.reducedPrice:i=n.reducedPrice);var l="";s&&(l+="<".concat(t.reducedTag||"span",' class="').concat(t.reducedClass,'">').concat(u(s,n.currency,a),"</").concat(t.reducedTag||"span",">")),i&&(i=u(i,n.currency,a),t.priceTag||t.priceClass?l+="<".concat(t.priceTag||"span").concat(t.priceClass?' class="'.concat(t.priceClass,'"'):"",">").concat(i,"</").concat(t.priceTag||"span",">"):l+=i);var f=n.leasePrice&&u(n.leasePrice,n.currency,a);if(f){l&&(l+=c);var p="".concat(f).concat(d(n.leasePeriod,t));t.leaseTag||t.leaseClass?l+="<".concat(t.leaseTag||"span").concat(t.leaseClass?' class="'.concat(t.leaseClass,'"'):"",">").concat(p,"</").concat(t.leaseTag||"span",">"):l+=p}return new r.SafeString(l)},mediaImage:function(n){var a,c=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(n){var o=c.hash,u=o.lazy,s=t(o,e),l="",f="";if("string"==typeof n)l=n;else{var d={},p=n.height,g=n.width,h=n.altTagText;i.forEach(function(e){n[e.field]&&!d[n[e.field]]&&(d[n[e.field]]=e.w)});var m=Object.keys(d);if(!m.length)return;if(h&&(s.alt=h),p&&g&&(p>=g&&(s.class?s.class+=" portrait":s.class="portrait"),"setDims"in c.hash&&(s.width=g,s.height=p)),m.length>1&&g&&g<d[m[m.length-1]]){var y=m.findIndex(function(e){return d[e]>=g});m.splice(y+1),d[m[m.length-1]]=g}m.length>1&&(f=m.map(function(e){return"".concat(e," ").concat(d[e],"w")}).join(", "),m.sort(function(e,t){return Math.abs(d[e]-1280)-Math.abs(d[t]-1280)})),l=m[0]}delete s.setDims,f||delete s.sizes,"alt"in s||(s.alt=""),"loading"in s||!((null==c||null===(a=c.data)||void 0===a||null===(a=a.root)||void 0===a?void 0:a.sectionIndex)>1||u)||(s.loading="lazy");var v=Object.keys(s).map(function(e){return"".concat(r.escapeExpression(e),'="').concat(r.escapeExpression(s[e]),'"')}).join(" ");return new r.SafeString('<img src="'.concat(l,'"').concat(f?' srcset="'.concat(f,'"'):"").concat(v?" ".concat(v):"",">"))}},bgImage:function(e){return e?"string"==typeof e?e:e.largeUrl||e.url||"":""},concat:function(){for(var e="",t=arguments.length,r=new Array(t),a=0;a<t;a++)r[a]=arguments[a];for(var c in r)null!==r[c]&&void 0!==r[c]&&"object"!==n(r[c])&&(e+=r[c]);return e},setVideoExtension:function(e,t){if(!e||!t)return"";var r=new URL(e);if("res.cloudinary.com"!==r.host)return r.pathname.endsWith(".".concat(t))?e:"";var n=r.pathname.lastIndexOf("."),a=r.pathname;return-1!==n&&(a=r.pathname.substr(0,n)),r.pathname="".concat(a,".").concat(t),r.toString()},addVideoSources:function(e){if(!e)return"";if(!e.includes("res.cloudinary.com"))return'<source data-src="'.concat(e,'">');var t=e.replace(/\.(?:3gp|mpeg|mp4|m4v|m4p|ogv|ogg|mov|webm)$/,"");return[{format:"webm",codec:"vp9",htmlCodecs:";codecs=vp9"},{format:"mp4",codec:"h265",htmlCodecs:";codecs=hvc1"},{format:"mp4",codec:"h264",htmlCodecs:""}].map(function(e){var r="".concat(t.replace(/f_auto(?::video)?/,"f_".concat(e.format,",vc_").concat(e.codec)),".").concat(e.format);return'<source data-src="'.concat(r,'" type="video/').concat(e.format).concat(e.htmlCodecs,'">')}).join("\n")},cloudinaryVideoFirstFrame:l.getVideoFirstFrame,initials:function(e,t){var r,n,a,c,o;if(!e)return"";null!=t&&null!==(r=t.hash)&&void 0!==r&&r.endChar&&(e=e.split(t.hash.endChar)[0]);var i=+(null==t||null===(n=t.hash)||void 0===n?void 0:n.maxChars)||2,u=null===(a=e.match(/\b\w/g))||void 0===a?void 0:a.slice(0,i);return u?(null!=t&&null!==(c=t.hash)&&void 0!==c&&c.addText&&(u=u.map(function(e){return e+t.hash.addText})),u.join((null==t||null===(o=t.hash)||void 0===o?void 0:o.joinWith)||"").toUpperCase()):""}}}module.exports=f;
},{"./cloudinary":"rRV2"}],"F977":[function(require,module,exports) {
function o(o,e){if(!(o instanceof e))throw new TypeError("Cannot call a class as a function")}module.exports=o,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"tlMJ":[function(require,module,exports) {
function o(e){return module.exports=o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},module.exports.__esModule=!0,module.exports.default=module.exports,o(e)}module.exports=o,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"Rod1":[function(require,module,exports) {
var e=require("./typeof.js").default;function r(r,t){if("object"!=e(r)||!r)return r;var o=r[Symbol.toPrimitive];if(void 0!==o){var i=o.call(r,t||"default");if("object"!=e(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(r)}module.exports=r,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./typeof.js":"tlMJ"}],"AkFJ":[function(require,module,exports) {
var e=require("./typeof.js").default,r=require("./toPrimitive.js");function o(o){var t=r(o,"string");return"symbol"==e(t)?t:t+""}module.exports=o,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./typeof.js":"tlMJ","./toPrimitive.js":"Rod1"}],"qjdW":[function(require,module,exports) {
var e=require("./toPropertyKey.js");function r(r,o){for(var t=0;t<o.length;t++){var u=o[t];u.enumerable=u.enumerable||!1,u.configurable=!0,"value"in u&&(u.writable=!0),Object.defineProperty(r,e(u.key),u)}}function o(e,o,t){return o&&r(e.prototype,o),t&&r(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}module.exports=o,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./toPropertyKey.js":"AkFJ"}],"EtW1":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ConfigController=void 0;var e=l(require("@babel/runtime/helpers/classCallCheck")),t=l(require("@babel/runtime/helpers/createClass"));function l(e){return e&&e.__esModule?e:{default:e}}var i=exports.ConfigController=function(){return(0,t.default)(function t(l){(0,e.default)(this,t),this.isBuilder=!1,this.companyId=null,this.websiteId=null,this.pageId=null,this.shareId=null,this.pageMeta=null,this.websiteApiGatewayUrl=null,this.buyerSellerServiceUrl=null,this.leadIngesterUrl=null,this.divolteServiceUrl=null,this.posthog=null,this.templateId=null,this.leadIngesterEnabled=!1,this.recaptcha={enabled:!1,recaptchaSiteId:""},this.googleMapsAPIKey=null},[{key:"destroy",value:function(){}},{key:"setPage",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};this.pageId=e,this.shareId=t.shareId||null,this.pageMeta={sourceResource:t.sourceResource,pageElementId:t.pageElementId,pageQueryVariables:t.pageQueryVariables||{}}}},{key:"setIsBuilder",value:function(e){this.isBuilder=e}},{key:"setCompany",value:function(e){arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.companyId=e}},{key:"setWebsite",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};this.websiteId=e,t.recaptchaSiteId&&(this.recaptcha={enabled:!0,recaptchaSiteId:t.recaptchaSiteId}),t.leadIngesterEnabled&&(this.leadIngesterEnabled=t.leadIngesterEnabled)}},{key:"setWebsiteApiGatewayUrl",value:function(e){arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.websiteApiGatewayUrl=e}},{key:"setBuyerSellerServiceUrl",value:function(e){arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.buyerSellerServiceUrl=e}},{key:"setDivolteServiceUrl",value:function(e){arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.divolteServiceUrl=e}},{key:"setTemplateId",value:function(e){arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.templateId=e}},{key:"setLeadIngesterUrl",value:function(e){arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.leadIngesterUrl=e}},{key:"setGoogleMapsAPIKey",value:function(e){arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.googleMapsAPIKey=e}},{key:"setPosthog",value:function(e){var t=e.enabled,l=e.apiKey,i=e.url;this.posthog={enabled:t,apiKey:l,url:i}}}])}();
},{"@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW"}],"RBd3":[function(require,module,exports) {
function e(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"VojR":[function(require,module,exports) {
var e=require("./typeof.js").default,r=require("./assertThisInitialized.js");function o(o,t){if(t&&("object"==e(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return r(o)}module.exports=o,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./typeof.js":"tlMJ","./assertThisInitialized.js":"RBd3"}],"tv1K":[function(require,module,exports) {
function e(o){return module.exports=e=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},module.exports.__esModule=!0,module.exports.default=module.exports,e(o)}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"hxEz":[function(require,module,exports) {
function e(o,t){return module.exports=e=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,o){return e.__proto__=o,e},module.exports.__esModule=!0,module.exports.default=module.exports,e(o,t)}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"jhNH":[function(require,module,exports) {
var e=require("./setPrototypeOf.js");function o(o,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");o.prototype=Object.create(t&&t.prototype,{constructor:{value:o,writable:!0,configurable:!0}}),Object.defineProperty(o,"prototype",{writable:!1}),t&&e(o,t)}module.exports=o,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./setPrototypeOf.js":"hxEz"}],"dIju":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.BaseController=void 0;var e=t(require("@babel/runtime/helpers/createClass")),r=t(require("@babel/runtime/helpers/classCallCheck"));function t(e){return e&&e.__esModule?e:{default:e}}var s=exports.BaseController=(0,e.default)(function e(t,s,o){if((0,r.default)(this,e),this.config=t,this.window=s,this.document=o,!this.destroy)throw new Error("Controllers must implement a deconstructor")});
},{"@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/classCallCheck":"F977"}],"zI87":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.MODAL_CLOSE_DELAY=void 0;var e=exports.MODAL_CLOSE_DELAY=2e3;
},{}],"Y3TA":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ModalController=void 0;var e=l(require("@babel/runtime/helpers/classCallCheck")),t=l(require("@babel/runtime/helpers/createClass")),o=l(require("@babel/runtime/helpers/possibleConstructorReturn")),r=l(require("@babel/runtime/helpers/getPrototypeOf")),a=l(require("@babel/runtime/helpers/inherits")),i=require("./base"),n=require("./constants");function l(e){return e&&e.__esModule?e:{default:e}}function s(e,t,a){return t=(0,r.default)(t),(0,o.default)(e,d()?Reflect.construct(t,a||[],(0,r.default)(e).constructor):t.apply(e,a))}function d(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(d=function(){return!!e})()}var u=exports.ModalController=function(o){function r(t,o,a){var i;return(0,e.default)(this,r),(i=s(this,r,[t,o,a])).setLoginState=i.setLoginState.bind(i),i.pageId=null,i.modals=[],i.exitModalTriggered={},i.exitModalEventListeners=[],i}return(0,a.default)(r,o),(0,t.default)(r,[{key:"initialize",value:function(e){var t=this;try{var o=this.config,r=this.document;this.pageId=o.pageId,this.modals=r.querySelectorAll("body > #modals > .modal"),e.modals.forEach(function(e){t._attachModalHandler(e)})}catch(a){console.log(a)}}},{key:"destroy",value:function(){var e=this.document;this.exitModalEventListeners.forEach(function(t){e.removeEventListener("mouseout",t)}),this.modals=[],this.exitModalTriggered={},this.exitModalEventListeners=[]}},{key:"setModalWithExpiry",value:function(e){var t=this.window,o=(new Date).getTime()+864e5,r="modal-controller-".concat(e);try{t.localStorage.setItem(r,JSON.stringify(o))}catch(a){}}},{key:"setLoginState",value:function(){var e=this.window;try{e.localStorage.setItem("isSignedUp","true")}catch(t){}}},{key:"getModalWithExpiry",value:function(e){var t=this.window.localStorage,o=t.getItem("modal-controller-".concat(e));if(!o)return!1;var r=JSON.parse(o);return!((new Date).getTime()>r)||(t.removeItem("modal-controller-".concat(e)),!1)}},{key:"show",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=this.window,r=this.getModalWithExpiry(e);(e&&!r||!0===t.forced)&&(o.lpUI.showModal("modal-".concat(e),t),this.setModalWithExpiry(e))}},{key:"_attachModalHandler",value:function(e){var t=this.pageId,o=e.trigger;if(e.pageSpecific&&!e.pages.map(function(e){return e.pageId}).includes(t))return;"EXIT"===o?this._exitModalHandler(e):"TIMER"===o?this._timerModalHandler(e):"FORCED"===o&&this._forcedModalHandler(e)}},{key:"_exitModalHandler",value:function(e){var t=this,o=this.document,r=this.exitModalTriggered,a=e.modalId;function i(e){r[a]||e.toElement||e.relatedTarget||(t.show(a),r[a]=!0)}o.addEventListener("mouseout",i),this.exitModalEventListeners.push(i)}},{key:"_timerModalHandler",value:function(e){var t=this,o=e.modalId,r=e.timerDelay;setTimeout(function(){t.show(o)},r)}},{key:"_forcedModalHandler",value:function(e){var t=this,o=e.modalId,r=this.window,a=this.document;if(!("true"===r.localStorage.getItem("isSignedUp"))){var i=a.querySelector("#modal-".concat(o)),l=null==i?void 0:i.querySelector("form"),s=(null==l?void 0:l.dataset.delay)||n.MODAL_CLOSE_DELAY;l.addEventListener("formsubmitted",function(){t.setLoginState()}),r.addEventListener("oauthSuccess",function(){t.setLoginState(),l.classList.add("success"),setTimeout(function(){r.lpUI.hideModal("modal-".concat(o)),l.reset(),l.classList.remove("success")},s)}),this.show(o,{forced:!0})}}}])}(i.BaseController);
},{"@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","./base":"dIju","./constants":"zI87"}],"CDhX":[function(require,module,exports) {
function e(e){if(Array.isArray(e))return e}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"kjQs":[function(require,module,exports) {
function e(e,l){var r=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var t,u,n,o,f=[],a=!0,i=!1;try{if(n=(r=r.call(e)).next,0===l){if(Object(r)!==r)return;a=!1}else for(;!(a=(t=n.call(r)).done)&&(f.push(t.value),f.length!==l);a=!0);}catch(e){i=!0,u=e}finally{try{if(!a&&null!=r.return&&(o=r.return(),Object(o)!==o))return}finally{if(i)throw u}}return f}}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"Bt3O":[function(require,module,exports) {
function e(e,o){(null==o||o>e.length)&&(o=e.length);for(var l=0,r=Array(o);l<o;l++)r[l]=e[l];return r}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"wy3R":[function(require,module,exports) {
var r=require("./arrayLikeToArray.js");function e(e,t){if(e){if("string"==typeof e)return r(e,t);var o={}.toString.call(e).slice(8,-1);return"Object"===o&&e.constructor&&(o=e.constructor.name),"Map"===o||"Set"===o?Array.from(e):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?r(e,t):void 0}}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./arrayLikeToArray.js":"Bt3O"}],"YyOw":[function(require,module,exports) {
function e(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"Bt1D":[function(require,module,exports) {
var e=require("./arrayWithHoles.js"),r=require("./iterableToArrayLimit.js"),o=require("./unsupportedIterableToArray.js"),t=require("./nonIterableRest.js");function u(u,s){return e(u)||r(u,s)||o(u,s)||t()}module.exports=u,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./arrayWithHoles.js":"CDhX","./iterableToArrayLimit.js":"kjQs","./unsupportedIterableToArray.js":"wy3R","./nonIterableRest.js":"YyOw"}],"wUzc":[function(require,module,exports) {
function e(e,o,t,n,r,u,i){try{var d=e[u](i),l=d.value}catch(e){return void t(e)}d.done?o(l):Promise.resolve(l).then(n,r)}function o(o){return function(){var t=this,n=arguments;return new Promise(function(r,u){var i=o.apply(t,n);function d(o){e(i,r,u,d,l,"next",o)}function l(o){e(i,r,u,d,l,"throw",o)}d(void 0)})}}module.exports=o,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"VtUy":[function(require,module,exports) {
var define;
var t,r=require("./typeof.js").default;function e(){"use strict";module.exports=e=function(){return n},module.exports.__esModule=!0,module.exports.default=module.exports;var t,n={},o=Object.prototype,i=o.hasOwnProperty,a=Object.defineProperty||function(t,r,e){t[r]=e.value},u="function"==typeof Symbol?Symbol:{},c=u.iterator||"@@iterator",l=u.asyncIterator||"@@asyncIterator",h=u.toStringTag||"@@toStringTag";function f(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{f({},"")}catch(t){f=function(t,r,e){return t[r]=e}}function s(t,r,e,n){var o=r&&r.prototype instanceof w?r:w,i=Object.create(o.prototype),u=new T(n||[]);return a(i,"_invoke",{value:G(t,e,u)}),i}function p(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}n.wrap=s;var y="suspendedStart",v="suspendedYield",d="executing",g="completed",m={};function w(){}function x(){}function L(){}var b={};f(b,c,function(){return this});var E=Object.getPrototypeOf,_=E&&E(E(F([])));_&&_!==o&&i.call(_,c)&&(b=_);var j=L.prototype=w.prototype=Object.create(b);function O(t){["next","throw","return"].forEach(function(r){f(t,r,function(t){return this._invoke(r,t)})})}function k(t,e){function n(o,a,u,c){var l=p(t[o],t,a);if("throw"!==l.type){var h=l.arg,f=h.value;return f&&"object"==r(f)&&i.call(f,"__await")?e.resolve(f.__await).then(function(t){n("next",t,u,c)},function(t){n("throw",t,u,c)}):e.resolve(f).then(function(t){h.value=t,u(h)},function(t){return n("throw",t,u,c)})}c(l.arg)}var o;a(this,"_invoke",{value:function(t,r){function i(){return new e(function(e,o){n(t,r,e,o)})}return o=o?o.then(i,i):i()}})}function G(r,e,n){var o=y;return function(i,a){if(o===d)throw Error("Generator is already running");if(o===g){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var u=n.delegate;if(u){var c=N(u,n);if(c){if(c===m)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===y)throw o=g,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=d;var l=p(r,e,n);if("normal"===l.type){if(o=n.done?g:v,l.arg===m)continue;return{value:l.arg,done:n.done}}"throw"===l.type&&(o=g,n.method="throw",n.arg=l.arg)}}}function N(r,e){var n=e.method,o=r.iterator[n];if(o===t)return e.delegate=null,"throw"===n&&r.iterator.return&&(e.method="return",e.arg=t,N(r,e),"throw"===e.method)||"return"!==n&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+n+"' method")),m;var i=p(o,r.iterator,e.arg);if("throw"===i.type)return e.method="throw",e.arg=i.arg,e.delegate=null,m;var a=i.arg;return a?a.done?(e[r.resultName]=a.value,e.next=r.nextLoc,"return"!==e.method&&(e.method="next",e.arg=t),e.delegate=null,m):a:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,m)}function P(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function S(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function T(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(P,this),this.reset(!0)}function F(e){if(e||""===e){var n=e[c];if(n)return n.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var o=-1,a=function r(){for(;++o<e.length;)if(i.call(e,o))return r.value=e[o],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(r(e)+" is not iterable")}return x.prototype=L,a(j,"constructor",{value:L,configurable:!0}),a(L,"constructor",{value:x,configurable:!0}),x.displayName=f(L,h,"GeneratorFunction"),n.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===x||"GeneratorFunction"===(r.displayName||r.name))},n.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,L):(t.__proto__=L,f(t,h,"GeneratorFunction")),t.prototype=Object.create(j),t},n.awrap=function(t){return{__await:t}},O(k.prototype),f(k.prototype,l,function(){return this}),n.AsyncIterator=k,n.async=function(t,r,e,o,i){void 0===i&&(i=Promise);var a=new k(s(t,r,e,o),i);return n.isGeneratorFunction(r)?a:a.next().then(function(t){return t.done?t.value:a.next()})},O(j),f(j,h,"Generator"),f(j,c,function(){return this}),f(j,"toString",function(){return"[object Generator]"}),n.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},n.values=F,T.prototype={constructor:T,reset:function(r){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(S),!r)for(var e in this)"t"===e.charAt(0)&&i.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(r){if(this.done)throw r;var e=this;function n(n,o){return u.type="throw",u.arg=r,e.next=n,o&&(e.method="next",e.arg=t),!!o}for(var o=this.tryEntries.length-1;o>=0;--o){var a=this.tryEntries[o],u=a.completion;if("root"===a.tryLoc)return n("end");if(a.tryLoc<=this.prev){var c=i.call(a,"catchLoc"),l=i.call(a,"finallyLoc");if(c&&l){if(this.prev<a.catchLoc)return n(a.catchLoc,!0);if(this.prev<a.finallyLoc)return n(a.finallyLoc)}else if(c){if(this.prev<a.catchLoc)return n(a.catchLoc,!0)}else{if(!l)throw Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return n(a.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&i.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var o=n;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=r&&r<=o.finallyLoc&&(o=null);var a=o?o.completion:{};return a.type=t,a.arg=r,o?(this.method="next",this.next=o.finallyLoc,m):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),m},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),S(e),m}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;S(e)}return o}}throw Error("illegal catch attempt")},delegateYield:function(r,e,n){return this.delegate={iterator:F(r),resultName:e,nextLoc:n},"next"===this.method&&(this.arg=t),m}},n}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./typeof.js":"tlMJ"}],"loFk":[function(require,module,exports) {
function e(o){return(e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(o)}var o=require("../helpers/regeneratorRuntime")();module.exports=o;try{regeneratorRuntime=o}catch(t){"object"===("undefined"==typeof globalThis?"undefined":e(globalThis))?globalThis.regeneratorRuntime=o:Function("r","regeneratorRuntime = r")(o)}
},{"../helpers/regeneratorRuntime":"VtUy"}],"DEGM":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.loGet=exports.goTo=void 0;var o=exports.goTo=function(o){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];o&&(e?window.open(o):window.location.assign(o))},e=exports.loGet=function(o,e,r){if(e){var t=(Array.isArray(e)?e:e.match(/([^[.\]])+/g)).reduce(function(o,e){return o&&o[e]},o);return void 0===t?r:t}};
},{}],"kToa":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ButtonController=void 0;var e=s(require("@babel/runtime/helpers/slicedToArray")),t=s(require("@babel/runtime/helpers/asyncToGenerator")),n=s(require("@babel/runtime/helpers/classCallCheck")),r=s(require("@babel/runtime/helpers/createClass")),a=s(require("@babel/runtime/helpers/possibleConstructorReturn")),o=s(require("@babel/runtime/helpers/getPrototypeOf")),i=s(require("@babel/runtime/helpers/inherits")),l=s(require("@babel/runtime/regenerator")),c=require("../utils/navigation"),u=require("./base");function s(e){return e&&e.__esModule?e:{default:e}}function d(e,t,n){return t=(0,o.default)(t),(0,a.default)(e,b()?Reflect.construct(t,n||[],(0,o.default)(e).constructor):t.apply(e,n))}function b(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(b=function(){return!!e})()}var v=exports.ButtonController=function(a){function o(e,t,r){var a;return(0,n.default)(this,o),(a=d(this,o,[e,t,r]))._boundClickHandler=a._buttonClickHandler.bind(a),a}return(0,i.default)(o,a),(0,r.default)(o,[{key:"initialize",value:function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];try{var e=this.document;e.body.removeEventListener("click",this._boundClickHandler),e.body.addEventListener("click",this._boundClickHandler)}catch(t){console.error(t)}}},{key:"destroy",value:function(){this.document.body.removeEventListener("click",this._boundClickHandler)}},{key:"_buttonClickHandler",value:function(e){this._handleButtonClick(e).catch(function(e){return console.error(e)})}},{key:"_handleButtonClick",value:function(){var e=(0,t.default)(l.default.mark(function e(t){var n,r,a,o,i,u,s,d,b,v;return l.default.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.window,r=this.document,a=t.target.closest("button, a")){e.next=4;break}return e.abrupt("return");case 4:if(o=a.dataset.type||"",i=a.href||a.dataset.href||"",u=a.target||"",!a.dataset.submit){e.next=18;break}return e.prev=9,e.next=12,this._handleSubmit(a);case 12:e.next=17;break;case 14:e.prev=14,e.t0=e.catch(9),console.error(e.t0);case 17:(0,c.goTo)(i,"_blank"===u);case 18:if(this._trackConversion(a),"VIDEO"!==o){e.next=22;break}return this._handleVideoButton(a),e.abrupt("return");case 22:if("CONTACT_US"!==o){e.next=25;break}return this._handleContactUsButton(a),e.abrupt("return");case 25:if("SUBSCRIBE"!==o){e.next=28;break}return n.lpUI.showModal("modal-global-subscribe"),e.abrupt("return");case 28:if("MY_ACCOUNT"!==o){e.next=31;break}return n.lpUI.showModal("modal-global-my-account"),e.abrupt("return");case 31:if("SHARE_POPUP"!==o){e.next=36;break}return(s=a.querySelector(".share-popup"))&&(s.style.display="flex"),t.stopPropagation(),e.abrupt("return");case 36:if("MODAL_"!==o.substring(0,6)){e.next=40;break}return d=o.substring(6),n.lpUI.showModal("modal-".concat(d)),e.abrupt("return");case 40:null!=i&&i.startsWith("mailto:")?(b=i.substring(7),r.sendGoogleAnalyticsEvent({hitType:"event",eventCategory:"button",eventAction:"click",eventLabel:"Email",eventValue:b})):null!=i&&i.startsWith("tel:")&&(v=i.substring(4),r.sendGoogleAnalyticsEvent({hitType:"event",eventCategory:"button",eventAction:"click",eventLabel:"Phone",eventValue:v}));case 41:case"end":return e.stop()}},e,this,[[9,14]])}));return function(t){return e.apply(this,arguments)}}()},{key:"_handleSubmit",value:function(){var e=(0,t.default)(l.default.mark(function e(t){var n,r;return l.default.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.closest("form"),r=this.window,!n){e.next=6;break}return e.next=5,r.luxuryPresence.contactForms.submitForm(n);case 5:return e.abrupt("return",e.sent);case 6:return e.abrupt("return",null);case 7:case"end":return e.stop()}},e,this)}));return function(t){return e.apply(this,arguments)}}()},{key:"_getVimeoSrc",value:function(t){if(!t||!t.includes("vimeo.com")||t.length>2e3)return null;var n=t.match(/(?:(?:www\.)?vimeo.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^/]*)\/videos\/|)|player.vimeo.com\/video\/)(\d+)(?:(?:\?.*&*h=|\/)+([\d,a-f]+))?/);if(!n)return null;var r=(0,e.default)(n,3),a=r[1],o=r[2],i="https://player.vimeo.com/video/".concat(a,"?");return o&&(i+="h=".concat(o,"&")),i+="autoplay=1"}},{key:"_handleVideoButton",value:function(e){var t=this.document,n=e.closest("section"),r=e.dataset.src,a="";if(r&&(r.includes("youtube.com")||r.includes("youtu.be"))&&!r.includes("youtube.com/embed")){var o=r.match(/(?:youtube\.com\/\S*(?:(?:\/e(?:mbed))?\/|watch\?(?:\S*?&?v=))|youtu.be\/)([a-zA-Z0-9_-]{6,11})/);o&&(a=o[1])}var i=this._getVimeoSrc(r);if(a?r="https://youtube.com/embed/".concat(a,"?autoplay=1&controls=0"):i&&(r=i),r&&n){var l=r.endsWith(".mp4")||r.endsWith(".webm")||r.includes("cloudinary.com"),c='\n      <div id="modal-'.concat(n.id,'" class="modal visible">\n        <div class="modal-content">\n          <div class="lightbox-video">\n            <div class="video-player">\n              <div class="embed-container">\n                ').concat(l?'<video controls autoplay src="'.concat(r,'"></video>'):'<iframe frameborder="0" allowfullscreen="1" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" title="YouTube video player" width="100%" height="100%" src="'.concat(r,'"></iframe>'),'\n              </div>\n            </div>\n          </div>\n        </div>\n        <button class="close lp-close" type="button" aria-label="close modal"><span class="lp-close-icon" aria-hidden="true"></span></button>\n      </div>\n    ');t.body.insertAdjacentHTML("beforeend",c);var u=t.getElementById("modal-".concat(n.id));u.querySelector(".close").addEventListener("click",function(){u.remove()})}}},{key:"_handleContactUsButton",value:function(e){var t=this.window;this.document.sendGoogleAnalyticsEvent({hitType:"event",eventCategory:"button",eventAction:"click",eventLabel:"contact"}),t.lpUI.showModal("modal-global-contact-us",{scrollLock:!0})}},{key:"_trackConversion",value:function(e){var t=this.window,n=this.document,r=e.dataset,a=r.gtagConversionId,o=r.gtagConversionLabel,i=r.fbEventName;if(a&&o){if(t.dataLayer&&t.dataLayer.length)t.dataLayer.some(function(e){return e.length&&"config"===e[0]&&e[1]===a})||n.sendGoogleTagManagerEvent("config",a);var l="".concat(a,"/").concat(o);n.sendGoogleTagManagerEvent("event","conversion",{send_to:l})}t.fbq&&i&&t.fbq("track",i,{})}}])}(u.BaseController);
},{"@babel/runtime/helpers/slicedToArray":"Bt1D","@babel/runtime/helpers/asyncToGenerator":"wUzc","@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","@babel/runtime/regenerator":"loFk","../utils/navigation":"DEGM","./base":"dIju"}],"a3AZ":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ValidationController=void 0;var e=n(require("@babel/runtime/helpers/classCallCheck")),t=n(require("@babel/runtime/helpers/createClass")),i=n(require("@babel/runtime/helpers/possibleConstructorReturn")),l=n(require("@babel/runtime/helpers/getPrototypeOf")),r=n(require("@babel/runtime/helpers/inherits")),a=require("./base");function n(e){return e&&e.__esModule?e:{default:e}}function o(e,t,r){return t=(0,l.default)(t),(0,i.default)(e,u()?Reflect.construct(t,r||[],(0,l.default)(e).constructor):t.apply(e,r))}function u(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(u=function(){return!!e})()}var s=exports.ValidationController=function(i){function l(t,i,r){var a;return(0,e.default)(this,l),(a=o(this,l,[t,i,r])).validatedForms=[],a}return(0,r.default)(l,i),(0,t.default)(l,[{key:"initialize",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};try{var t,i=this.window,l=this.document,r=e.selector,a=[];if(a=r?l.querySelectorAll("".concat(r,' form[data-type="contact-form"]')):l.querySelectorAll('form[data-type="contact-form"]'),!!l.querySelectorAll('input[type="tel"]').length&&!i.libphonenumber&&null!=i&&null!==(t=i.luxuryPresence)&&void 0!==t&&t.libs){var n=i.luxuryPresence.libs;(0,n.loadJs)(n.jsLibsMap.libphonenumber.jsSrc,this.attachValidation.bind(this,a))}else this.attachValidation(a);this.validatedForms=this.validatedForms.concat(a)}catch(o){console.log(o)}}},{key:"destroy",value:function(){this.validatedForms=[]}},{key:"attachValidation",value:function(e){var t=this;e.forEach(function(e){e.querySelectorAll("input, select, textarea").forEach(function(e){t.applyFieldValidation(e)})})}},{key:"applyFieldValidation",value:function(e){"tel"===e.getAttribute("type")&&this._applyPhoneValidation(e)}},{key:"_applyPhoneValidation",value:function(e){var t=this.window;if(t.libphonenumber){var i=t.libphonenumber.isValidPhoneNumber;e.addEventListener("keyup",function(){if(this.hasAttribute("required")||this.value.replace(/\s/g,"").length)try{var e=this.value;i(e,"US")?this.setCustomValidity(""):this.setCustomValidity("Please enter a valid phone number.")}catch(t){this.setCustomValidity("Please enter a valid phone number.")}else this.setCustomValidity("")})}}}])}(a.BaseController);
},{"@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","./base":"dIju"}],"lsuE":[function(require,module,exports) {
var e=require("./toPropertyKey.js");function r(r,o,t){return(o=e(o))in r?Object.defineProperty(r,o,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[o]=t,r}module.exports=r,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./toPropertyKey.js":"AkFJ"}],"kqOT":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ContactFormController=exports.ADD_FIELD=void 0;var e=u(require("@babel/runtime/helpers/defineProperty")),t=u(require("@babel/runtime/helpers/asyncToGenerator")),r=u(require("@babel/runtime/helpers/classCallCheck")),n=u(require("@babel/runtime/helpers/createClass")),a=u(require("@babel/runtime/helpers/possibleConstructorReturn")),o=u(require("@babel/runtime/helpers/getPrototypeOf")),c=u(require("@babel/runtime/helpers/inherits")),i=u(require("@babel/runtime/regenerator")),s=require("./base"),l=require("./constants");function u(e){return e&&e.__esModule?e:{default:e}}function d(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}function f(t){for(var r=1;r<arguments.length;r++){var n=null!=arguments[r]?arguments[r]:{};r%2?d(Object(n),!0).forEach(function(r){(0,e.default)(t,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):d(Object(n)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))})}return t}function h(e,t,r){return t=(0,o.default)(t),(0,a.default)(e,p()?Reflect.construct(t,r||[],(0,o.default)(e).constructor):t.apply(e,r))}function p(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(p=function(){return!!e})()}var m=exports.ADD_FIELD="middleName",v="contact_form",b=["name","firstName","lastName",m,"email","phone","phoneNumber","source","message","mlsId","sourceUrl"],g=exports.ContactFormController=function(e){function a(e,t,n){var o;return(0,r.default)(this,a),(o=h(this,a,[e,t,n])).forms=[],o}return(0,c.default)(a,e),(0,n.default)(a,[{key:"initialize",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};try{var r=this.document,n=t.selector,a=[];(a=n?r.querySelectorAll("".concat(n,' form[data-type="contact-form"]')):r.querySelectorAll('form[data-type="contact-form"]')).forEach(function(t){e._attachSubmitHandler(t)}),this.forms=this.forms.concat(a)}catch(o){console.log(o)}}},{key:"destroy",value:function(){this.forms=[]}},{key:"submitForm",value:function(e){this._handleSubmit(null,e).catch(function(e){return console.error(e)})}},{key:"_attachValidation",value:function(e){var t=this.window;e.querySelectorAll("input, select, textarea").forEach(function(e){t.luxuryPresence.validation.applyFieldValidation(e)})}},{key:"_attachSubmitHandler",value:function(e){var t=this;e.addEventListener("submit",function(r){return t._handleSubmit(r,e)})}},{key:"_handleSubmit",value:function(){var e=(0,t.default)(i.default.mark(function e(t,r){var n,a,o,c,s,u,d,h,p,m,g,y,_,E,O,k,I,S;return i.default.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.window,a=this.config,t&&t.preventDefault(),!r.classList.contains("loading")){e.next=4;break}return e.abrupt("return");case 4:if(r.classList.add("loading"),o="",!a.recaptcha.enabled){e.next=10;break}return e.next=9,this._recaptchaToken();case 9:o=e.sent;case 10:if(c=new FormData(r),s={},u=[],d=/^name(?:-\d+)?$/,c.forEach(function(e,t){if("string"==typeof e){var r=e.trim();d.test(t)&&r&&u.push(r);var n=s[t];s[t]=n?"".concat(n," ").concat(r):r}else s[t]=e}),u.length?s.name=u.join(" ").trim():!s.name&&s.firstName&&(s.name=s.firstName,s.lastName&&(s.name+=" ".concat(s.lastName))),h=this._getFields(r),p=Object.keys(s).filter(function(e){return!b.includes(e)}).reduce(function(e,t){return e[t]=s[t],e},{}),m=a.pageId,g=a.companyId,y=a.websiteId,_=a.pageMeta,E=n.localStorage.getItem("utm_vars")||"{}",O=n.localStorage.getItem("referrer")||"",k=this._getFormId(r),I={g_recaptcha_response:o,g_recaptcha_action:v,activity:{author_email:s.email,author_name:s.name,author_phone:s.phone||s.phoneNumber,activity_source:s.source||"CONTACT_INQUIRY",comments_attributes:[{text:s.message||void 0}],source_url:n.location.href,content:f(f({},p),JSON.parse(E))},page:{pageId:m,companyId:g,websiteId:y,pageMeta:f(f({},_),{},{formId:k})},companyId:g,referrer:O,fields:h},!s.middleName){e.next=26;break}return e.abrupt("return");case 26:return e.prev=26,e.next=29,this._submitLeadRequest(I);case 29:this._sendGAEvent(I),S=r.dataset.delay||l.MODAL_CLOSE_DELAY,r.classList.remove("loading"),r.classList.add("success"),r.querySelectorAll(".success").forEach(function(e){return e.classList.remove("hide")}),r.dispatchEvent(new Event("formsubmitted")),setTimeout(function(){n.lpUI.hideClosestModal(r),r.reset(),n.lpUI.sideMenuHide(),r.querySelectorAll(".success").forEach(function(e){return e.classList.add("hide")}),r.classList.remove("success")},S),e.next=44;break;case 38:e.prev=38,e.t0=e.catch(26),console.log(e.t0),r.dispatchEvent(new Event("formsubmiterror")),r.classList.remove("loading"),r.classList.add("error");case 44:case"end":return e.stop()}},e,this,[[26,38]])}));return function(t,r){return e.apply(this,arguments)}}()},{key:"_recaptchaToken",value:function(){var e=this.window,t=this.config;if(t.recaptcha.recaptchaSiteId)return new Promise(function(r,n){e.grecaptcha.enterprise.ready(function(){e.grecaptcha.enterprise.execute(t.recaptcha.recaptchaSiteId,{action:v}).then(function(e){return r(e)}).catch(function(e){return n(e)})})});console.log("No recaptchaSiteId provided")}},{key:"_submitLeadRequest",value:function(e){var t,r=this.config;return t=r.leadIngesterEnabled?"".concat(r.leadIngesterUrl,"/api/v1/leads"):"/home-search/activities",fetch(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}).then(function(e){return e.ok?e.json():e.json().then(function(e){throw e})})}},{key:"_sendGAEvent",value:function(e){var t=this.document,r={hitType:"event",eventCategory:"button",eventAction:"click"};switch(e.activity.activity_source){case"NEWSLETTER_SIGNUP":r.eventLabel="Newsletter",t.sendGoogleTagManagerEvent("event","newsletter_signup");break;case"HOME_SEARCH":r.eventLabel="HomeSearch",t.sendGoogleTagManagerEvent("event","home_search");break;case"HOME_VALUE":case"HOME_VALUATION":r.eventLabel="HomeValue",t.sendGoogleTagManagerEvent("event","home_valuation");break;case"EBOOK":r.eventLabel="Ebook",t.sendGoogleTagManagerEvent("event","ebook_download");break;case"CONTACT_INQUIRY":default:r={hitType:"pageview",page:"/thank-you"},t.sendGoogleTagManagerEvent("event","contact_inquiry")}t.sendGoogleAnalyticsEvent(r)}},{key:"_getFields",value:function(e){var t=e.querySelectorAll("input, select, textarea"),r={};return t.forEach(function(t){var n=t.id,a=t.name,o=t.type;if(a===m)return!0;var c="";if(n){var i=e.querySelector("label[for='".concat(n,"']"));i?c=i.textContent.trim():t.placeholder&&(c=t.placeholder.trim())}r[a]={label:c,type:t.tagName,inputType:"INPUT"===t.tagName?o:"text"}}),r}},{key:"_getFormId",value:function(e){var t=e.closest("section[id^='section-'], footer[id], .modal[id^='modal-']");return null!=t&&t.id?this._cleanFormId(t.id):""}},{key:"_cleanFormId",value:function(e){for(var t=0,r=["section-","modal-"];t<r.length;t++){var n=r[t];if(e.startsWith(n))return e.substring(n.length)}return e}}])}(s.BaseController);
},{"@babel/runtime/helpers/defineProperty":"lsuE","@babel/runtime/helpers/asyncToGenerator":"wUzc","@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","@babel/runtime/regenerator":"loFk","./base":"dIju","./constants":"zI87"}],"VZOD":[function(require,module,exports) {
function e(e,o){if(null==e)return{};var r={};for(var u in e)if({}.hasOwnProperty.call(e,u)){if(o.indexOf(u)>=0)continue;r[u]=e[u]}return r}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"XK02":[function(require,module,exports) {
var e=require("./objectWithoutPropertiesLoose.js");function r(r,o){if(null==r)return{};var t,l,u=e(r,o);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(r);for(l=0;l<s.length;l++)t=s[l],o.indexOf(t)>=0||{}.propertyIsEnumerable.call(r,t)&&(u[t]=r[t])}return u}module.exports=r,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./objectWithoutPropertiesLoose.js":"VZOD"}],"auLy":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.STATIC_MAP_MAX_DIM=exports.MapApiLoaderController=void 0;var e=h(require("@babel/runtime/helpers/defineProperty")),t=h(require("@babel/runtime/helpers/objectWithoutProperties")),r=h(require("@babel/runtime/helpers/slicedToArray")),n=h(require("@babel/runtime/helpers/asyncToGenerator")),a=h(require("@babel/runtime/helpers/classCallCheck")),i=h(require("@babel/runtime/helpers/createClass")),c=h(require("@babel/runtime/helpers/possibleConstructorReturn")),o=h(require("@babel/runtime/helpers/getPrototypeOf")),s=h(require("@babel/runtime/helpers/inherits")),u=h(require("@babel/runtime/regenerator")),l=require("./base"),p=["srcWidth","srcHeight","theme"];function h(e){return e&&e.__esModule?e:{default:e}}function f(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}function d(t){for(var r=1;r<arguments.length;r++){var n=null!=arguments[r]?arguments[r]:{};r%2?f(Object(n),!0).forEach(function(r){(0,e.default)(t,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):f(Object(n)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))})}return t}function y(e,t,r){return t=(0,o.default)(t),(0,c.default)(e,b()?Reflect.construct(t,r||[],(0,o.default)(e).constructor):t.apply(e,r))}function b(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(b=function(){return!!e})()}var v="__googleMapsCallback",g="https://maps.googleapis.com/maps/api/js",m=exports.STATIC_MAP_MAX_DIM=1024,k=exports.MapApiLoaderController=function(e){function c(e,t,r){var n;return(0,a.default)(this,c),(n=y(this,c,[e,t,r])).retries=3,n.callbacks=[],n.id="__googleMapsScriptId".concat(Date.now()),n._apiKey="",n.reset(),n}return(0,s.default)(c,e),(0,i.default)(c,[{key:"apiKey",get:function(){return this._apiKey},set:function(e){this._apiKey=e,this.config.setGoogleMapsAPIKey(e)}},{key:"reset",value:function(){this.deleteScript(),this.done=!1,this.loading=!1,this.errors=[],this.onerrorEvent=null}},{key:"destroy",value:function(){this.reset()}},{key:"getMapApiKey",value:function(){var e=(0,n.default)(u.default.mark(function e(){var t,r;return u.default.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.apiKey){e.next=2;break}return e.abrupt("return",this.apiKey);case 2:return e.prev=2,e.next=5,fetch("".concat(this._getBaseUrl(),"/api/v1/map"));case 5:if((t=e.sent).ok){e.next=8;break}throw new Error("Failed to fetch API key");case 8:return e.next=10,t.text();case 10:return r=e.sent,this.apiKey=r,e.abrupt("return",this.apiKey);case 15:return e.prev=15,e.t0=e.catch(2),console.error(e.t0),e.abrupt("return","");case 19:case"end":return e.stop()}},e,this,[[2,15]])}));return function(){return e.apply(this,arguments)}}()},{key:"createUrl",value:function(){var e=(0,n.default)(u.default.mark(function e(){var t,r;return u.default.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return t=g,t+="?callback=".concat(v),e.next=4,this.getMapApiKey();case 4:return(r=e.sent)&&(t+="&key=".concat(r)),t+="&libraries=places",e.abrupt("return",t);case 8:case"end":return e.stop()}},e,this)}));return function(){return e.apply(this,arguments)}}()},{key:"setScript",value:function(){var e=(0,n.default)(u.default.mark(function e(){var t,r;return u.default.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.document.getElementById(this.id)){e.next=3;break}return this.callback(),e.abrupt("return");case 3:return e.next=5,this.createUrl();case 5:t=e.sent,(r=this.document.createElement("script")).id=this.id,r.type="text/javascript",r.src=t,r.onerror=this.loadErrorCallback.bind(this),r.defer=!0,r.async=!0,this.document.head.appendChild(r);case 14:case"end":return e.stop()}},e,this)}));return function(){return e.apply(this,arguments)}}()},{key:"loadErrorCallback",value:function(e){var t=this;if(this.errors.push(e),this.errors.length<=this.retries){var r=this.errors.length*Math.pow(2,this.errors.length);console.log("Failed to load Google Maps script, retrying in ".concat(r," ms.")),setTimeout(function(){t.deleteScript(),t.setScript().catch(function(e){return console.error(e)})},r)}else this.onerrorEvent=e,this.callback()}},{key:"deleteScript",value:function(){var e=this.document.getElementById(this.id);e&&e.remove()}},{key:"load",value:function(){return this.loadPromise()}},{key:"loadPromise",value:function(){var e=this;return new Promise(function(t,r){e.loadCallback(function(e){e?r(e):t()})})}},{key:"loadCallback",value:function(e){this.callbacks.push(e),this.execute()}},{key:"setCallback",value:function(){this.window.__googleMapsCallback=this.callback.bind(this)}},{key:"resetIfRetryingFailed",value:function(){this.failed&&this.reset()}},{key:"callback",value:function(){var e=this;this.done=!0,this.loading=!1,this.callbacks.forEach(function(t){t(e.onerrorEvent)}),this.callbacks=[]}},{key:"execute",value:function(){this.window.google&&this.window.google.maps&&this.window.google.maps.version&&this.callback(),this.resetIfRetryingFailed(),this.done?this.callback():this.loading||(this.loading=!0,this.setCallback(),this.setScript().catch(function(e){return console.error(e)}))}},{key:"_getBaseUrl",value:function(){var e=this.config,t=e.isBuilder,r=e.websiteApiGatewayUrl;return t?r:""}},{key:"resizeStaticMapDimensions",value:function(e,t){if(e<=m&&t<=m)return{width:e,height:t};var r=Math.min(m/e,m/t);return{width:parseInt(e*r),height:parseInt(t*r)}}},{key:"convertThemeToStaticApiUrl",value:function(e){return e.map(function(e){var t=e.stylers.reduce(function(e,t){var r=t.visibility?"visibility:".concat(t.visibility):"",n=t.color?"color:".concat(t.color.replace("#","0x")):"",a=t.lightness?"lightness:".concat(t.lightness):"";return"".concat(e,"|").concat(r).concat(n).concat(a)},""),r=e.elementType?"|element:".concat(e.elementType):"";return"feature:".concat(e.featureType).concat(r).concat(t)})}},{key:"getMapApiSignedUrl",value:function(){var e=(0,n.default)(u.default.mark(function e(t){var r,n,a;return u.default.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,fetch("".concat(this._getBaseUrl(),"/api/v1/map/signature?").concat(t));case 3:if((r=e.sent).ok){e.next=6;break}throw new Error("Failed to fetch signed URL");case 6:return e.next=8,r.json();case 8:return n=e.sent,a=n.url,e.abrupt("return",a);case 13:return e.prev=13,e.t0=e.catch(0),console.error(e.t0),e.abrupt("return","");case 17:case"end":return e.stop()}},e,this,[[0,13]])}));return function(t){return e.apply(this,arguments)}}()},{key:"generateStaticMapUrl",value:function(e,t,n,a,i,c){var o=this.resizeStaticMapDimensions(i,c),s=o.width,u=o.height,l={center:"".concat(e,",").concat(t),zoom:n,scale:2,size:"".concat(s,"x").concat(u),key:this.apiKey};a&&(l.style=this.convertThemeToStaticApiUrl(a));var p=new URLSearchParams;return Object.entries(l).forEach(function(e){var t=(0,r.default)(e,2),n=t[0],a=t[1];Array.isArray(a)?a.forEach(function(e){return p.append(n,e.toString())}):p.append(n,a.toString())}),"".concat("https://maps.googleapis.com/maps/api/staticmap","?").concat(p.toString())}},{key:"generateDigitallySignedStaticMapUrl",value:function(){var e=(0,n.default)(u.default.mark(function e(n){var a,i,c,o,s,l,h,f,y,b;return u.default.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.srcWidth,i=n.srcHeight,c=n.theme,o=(0,t.default)(n,p),s=this.resizeStaticMapDimensions(a,i),l=s.width,h=s.height,f=d(d({},o),{},{size:"".concat(l,"x").concat(h)}),c&&(f.style=this.convertThemeToStaticApiUrl(c)),y=new URLSearchParams,Object.entries(f).forEach(function(e){var t=(0,r.default)(e,2),n=t[0],a=t[1];Array.isArray(a)?a.forEach(function(e){return y.append(n,e.toString())}):y.append(n,a.toString())}),b=y.toString(),e.prev=7,e.next=10,this.getMapApiSignedUrl(b);case 10:return e.abrupt("return",e.sent);case 13:return e.prev=13,e.t0=e.catch(7),console.error(e.t0),e.abrupt("return","");case 17:case"end":return e.stop()}},e,this,[[7,13]])}));return function(t){return e.apply(this,arguments)}}()}])}(l.BaseController);
},{"@babel/runtime/helpers/defineProperty":"lsuE","@babel/runtime/helpers/objectWithoutProperties":"XK02","@babel/runtime/helpers/slicedToArray":"Bt1D","@babel/runtime/helpers/asyncToGenerator":"wUzc","@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","@babel/runtime/regenerator":"loFk","./base":"dIju"}],"alUq":[function(require,module,exports) {
var r=require("./arrayLikeToArray.js");function e(e){if(Array.isArray(e))return r(e)}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./arrayLikeToArray.js":"Bt3O"}],"AZzA":[function(require,module,exports) {
function e(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"OMtq":[function(require,module,exports) {
function e(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=e,module.exports.__esModule=!0,module.exports.default=module.exports;
},{}],"DRof":[function(require,module,exports) {
var e=require("./arrayWithoutHoles.js"),r=require("./iterableToArray.js"),o=require("./unsupportedIterableToArray.js"),u=require("./nonIterableSpread.js");function t(t){return e(t)||r(t)||o(t)||u()}module.exports=t,module.exports.__esModule=!0,module.exports.default=module.exports;
},{"./arrayWithoutHoles.js":"alUq","./iterableToArray.js":"AZzA","./unsupportedIterableToArray.js":"wy3R","./nonIterableSpread.js":"OMtq"}],"Igw1":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.PaginationController=void 0;var e=u(require("@babel/runtime/helpers/toConsumableArray")),t=u(require("@babel/runtime/helpers/typeof")),r=u(require("@babel/runtime/helpers/classCallCheck")),a=u(require("@babel/runtime/helpers/createClass")),n=u(require("@babel/runtime/helpers/possibleConstructorReturn")),o=u(require("@babel/runtime/helpers/getPrototypeOf")),i=u(require("@babel/runtime/helpers/inherits")),l=require("./base"),c=require("../utils/navigation");function u(e){return e&&e.__esModule?e:{default:e}}function s(e,t,r){return t=(0,o.default)(t),(0,n.default)(e,f()?Reflect.construct(t,r||[],(0,o.default)(e).constructor):t.apply(e,r))}function f(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(f=function(){return!!e})()}var p=exports.PaginationController=function(n){function o(){return(0,r.default)(this,o),s(this,o,arguments)}return(0,i.default)(o,n),(0,a.default)(o,[{key:"destroy",value:function(){}},{key:"updateQueryString",value:function(e,r,a){a||(a=this.window.location.href);var n=new RegExp("([?&])".concat(e,"=.*?(&|#|$)"),"i"),o="";null!=r&&(Array.isArray(r)?r.length&&(o=this.serializeArray(e,r)):"object"===(0,t.default)(r)?(n=new RegExp("([?&])".concat(e,"\\[[^=]*\\]=.*?(&|#|$)"),"i"),o=this.serializeObj(r,"",e)):o="".concat(e,"=").concat(encodeURIComponent(r)));var i=a.split("#"),l=i[0];if(n.test(a)){var c=l;for(o=o?"$1".concat(o,"$2"):"$1";n.test(c);)l=c.replace(n,o),c=c.replace(n,"$1");l=l.replace(/(&|\?)$/,"")}else if(o){var u=-1!==l.indexOf("?")?"&":"?";l+="".concat(u).concat(o)}return void 0!==i[1]&&null!==i[1]&&(l+="#".concat(i[1])),l}},{key:"getParameterByName",value:function(e,t){t||(t=this.window.location.href),e=e.replace(/[[\]]/g,"\\$&");var r=new RegExp("[?&]".concat(e,"(=([^&#]*)|&|#|$)")),a=Array.from(RegExp.prototype[Symbol.matchAll].call(r,t)).flat();if(!a.length){var n=new RegExp("[?&]".concat(e,"(\\[.*?\\])=(.*?)(?=&|#|$)"),"g");return a=Array.from(RegExp.prototype[Symbol.matchAll].call(n,t)).flat(),this._parseParamToObject(a,"advancedFilters"===e)}return a.length>3?a.reduce(function(e,t,r){return(r+1)%3==0&&e.push(decodeURIComponent(t.replace(/\+/g," "))),e},[]):a[2]?decodeURIComponent(a[2].replace(/\+/g," ")):""}},{key:"makePageKey",value:function(e){return e.replace("section-","").replace(/-/g,"")}},{key:"makeParamKey",value:function(e,t){return e.global?e.urlKey:"".concat(t,"-").concat(e.urlKey)}},{key:"deserializeParams",value:function(e,t){var r=this,a={},n=this.makePageKey(t),o=this.getParameterByName(n);return o&&(a.page=parseInt(o)),Array.isArray(e)&&e.forEach(function(e){var t=r.makeParamKey(e,n),o=r.getParameterByName(t);if("int"===e.type)o=parseInt(o),isFinite(o)||(o=null);else if("bool"===e.type||"boolean"===e.type)o="true"===o||"false"!==o&&null;else if("json"===e.type)try{o=JSON.parse(o)}catch(i){}a[e.formKey||e.param]=o}),a}},{key:"serializeParams",value:function(e,t,r){var a=this,n=this.window.location.href,o=this.makePageKey(t);return n=this.updateQueryString(o,r.page,n),Array.isArray(e)&&e.forEach(function(e){var t=a.makeParamKey(e,o),i=r[e.formKey||e.param];"json"===e.type&&null!=i&&(i=JSON.stringify(i)),n=a.updateQueryString(t,i,n)}),n}},{key:"formatSliderAtom",value:function(e){return(arguments.length>1&&void 0!==arguments[1]?arguments[1]:"")+(Number.isInteger(e)?e:e.toFixed(2))}},{key:"formatSliderValue",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";return e<1e3?this.formatSliderAtom(e,t):e<1e6?"".concat(this.formatSliderAtom(e/1e3,t)).concat(r,"K"):"".concat(this.formatSliderAtom(e/1e6,t)).concat(r,"M")}},{key:"formatSliderPriceRange",value:function(e,t,r,a){return t.min===e&&0!==e?"".concat(a.lowPrefix).concat(this.formatSliderValue(e,r," ")):t.max===e?"".concat(this.formatSliderValue(e,r," ")).concat(a.highSuffix):"".concat(this.formatSliderValue(e,r," "))}},{key:"formatSliderAreaRange",value:function(e,t,r,a){return t.min===e&&0!==e?"".concat(a.lowPrefix).concat(this.formatSliderValue(e)," ").concat(r):t.max===e?"".concat(this.formatSliderValue(e)).concat(a.highSuffix," ").concat(r):"".concat(this.formatSliderValue(e)," ").concat(r)}},{key:"getSearchFormValues",value:function(e){var t=e.queryElement,r=e.priceSliderElement,a=e.areaSliderElement,n=e.neighborhoodSelect,o={};if(t&&(o.search=t.value||null),r){var i=r.value.split(";"),l=parseInt(r.dataset.min),c=parseInt(r.dataset.max),u=parseInt(i[0]),s=parseInt(i[1]);o.priceMin=u!==l?u:null,o.priceMax=s!==c?s:null}if(a){var f=a.value.split(";"),p=parseInt(a.dataset.min),h=parseInt(a.dataset.max),m=parseInt(f[0]),d=parseInt(f[1]);o.areaMin=m!==p?m:null,o.areaMax=d!==h?d:null}return n&&(o.neighborhoodId=n.value||null),o}},{key:"serializeObj",value:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",n=[];for(var o in e)if(e.hasOwnProperty(o)){var i=e[o],l=void 0;if(a){var c=r?"[".concat(r,"][").concat(o,"]"):"[".concat(o,"]");l="".concat(a).concat(c)}else l=r?"".concat(r,"[").concat(o,"]"):o;null!==i&&Array.isArray(i)?i.length&&n.push(this.serializeArray(l,i)):null!==i&&"object"===(0,t.default)(i)?n.push(this.serializeObj(i,l)):n.push("".concat(l,"=").concat(encodeURIComponent(i)))}return n.join("&")}},{key:"serializeArray",value:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",a=[];return t.forEach(function(t){var n=r?"".concat(r).concat(e):e;a.push("".concat(n,"=").concat(encodeURIComponent(t)))}),a.join("&")}},{key:"_parseParamToObject",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(!e.length)return null;for(var r={},a=0;a<e.length;a++)if((a+1)%3==0){var n=decodeURIComponent(e[a].replace(/\+/g," ")),o=e[a-1];Object.assign(r,this._setObjectPath(o,n,r,t))}return r}},{key:"_setObjectPath",value:function(t,r,a){var n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],o=t.split(/[\[\]]/).filter(Boolean),i=["in","nin","btw","ciin","cinin"],l={},u=l,s=(0,c.loGet)(a,o.join("."));return o.forEach(function(t,l){l===o.length-1?u[t]=s?Array.isArray(s)?[].concat((0,e.default)(s),[r]):[s,r]:n&&i.includes(t)?[r]:r:(u[t]=a[t]?a[t]:{},u=u[t])}),l}}])}(l.BaseController);
},{"@babel/runtime/helpers/toConsumableArray":"DRof","@babel/runtime/helpers/typeof":"tlMJ","@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","./base":"dIju","../utils/navigation":"DEGM"}],"txJo":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ExpandSliderController=void 0;var e=n(require("@babel/runtime/helpers/classCallCheck")),l=n(require("@babel/runtime/helpers/createClass")),t=n(require("@babel/runtime/helpers/possibleConstructorReturn")),r=n(require("@babel/runtime/helpers/getPrototypeOf")),i=n(require("@babel/runtime/helpers/inherits")),o=require("./base");function n(e){return e&&e.__esModule?e:{default:e}}function s(e,l,i){return l=(0,r.default)(l),(0,t.default)(e,a()?Reflect.construct(l,i||[],(0,r.default)(e).constructor):l.apply(e,i))}function a(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(a=function(){return!!e})()}var c=exports.ExpandSliderController=function(t){function r(l,t,i){var o;return(0,e.default)(this,r),(o=s(this,r,[l,t,i]))._createLightbox=o._createLightbox.bind(o),o.expandSliders=[],o}return(0,i.default)(r,t),(0,l.default)(r,[{key:"initialize",value:function(){var e=this;arguments.length>0&&void 0!==arguments[0]&&arguments[0];try{var l=this.document.querySelectorAll(".has-mobile-expand");l.forEach(function(l){e._addExpandButton(l)}),this.expandSliders=this.expandSliders.concat(l)}catch(t){console.log(t)}}},{key:"destroy",value:function(){this.document.querySelectorAll(".lp-expand-btn, .lp-expand-btn-wrapper").forEach(function(e){return e.remove()}),this.expandSliders=[]}},{key:"_addExpandButton",value:function(e){var l=this,t=this.document,r=e.closest("section[id]"),i=e.dataset.append,o=r.querySelector(".lp-expand-btn");if(!o)if((o=t.createElement("button")).className="lp-expand-btn",o.setAttribute("aria-label","Open a lightbox"),o.innerHTML='<span class="lp-i lp-i--expand-alt" aria-hidden="true"></span>',i){var n=r.querySelector(i);n&&n.appendChild(o)}else{var s=t.createElement("div");s.className="lp-expand-btn-wrapper",s.style.position="relative",s.appendChild(o),e.parentNode.insertBefore(s,e.nextSibling)}o.addEventListener("click",function(){l._createLightbox({slider:e,section:r})})}},{key:"_createLightbox",value:function(e){var l=e.slider,t=e.section,r=this.window,i=this.document,o="lightbox-for-".concat(null==t?void 0:t.id),n=r.$&&r.$.fn.slick,s=n&&l.slick,a="function"==typeof r.Splide,c=l.classList.contains("is-initialized")&&l.classList.contains("splide");function d(){var e=i.createElement("div");e.id=o,e.className="lp-lightbox",e.innerHTML='\n      <button class="lp-lightbox__close" aria-label="close modal"></button>\n      <div class="lp-lightbox__content">\n        <div class="lp-lightbox__carousel splide" role="group" aria-label="Image Gallery">\n          <div class="splide__arrows">\n            <button class="splide__arrow splide__arrow--prev lp-lightbox-arrow lp-lightbox-arrow--prev"></button>\n            <button class="splide__arrow splide__arrow--next lp-lightbox-arrow lp-lightbox-arrow--next"></button>\n          </div>\n          <div class="splide__track">\n            <ul class="splide__list"></ul>\n          </div>\n        </div>\n      </div>\n    ',"function"==typeof r.lpUI.requestScrollLock?r.lpUI.requestScrollLock(o):i.body.style.overflow="hidden",i.body.appendChild(e);var t=e.querySelector(".lp-lightbox__carousel"),n=t.querySelector(".splide__list");e.classList.add("show"),(c?l.querySelectorAll(".splide__slide:not(.splide__slide--clone) img"):l.querySelectorAll("img")).forEach(function(e){var l=e.cloneNode(!0);l.removeAttribute("style");var t=i.createElement("li");t.className="lp-lightbox__slide splide__slide",t.appendChild(l),n.appendChild(t)});var s=new r.Splide(t,{rewind:!0,arrows:!0,arrowPath:"",type:"loop",clones:1,pagination:!1,perPage:1,perMove:1});s.mount(),e.querySelector(".lp-lightbox__close").addEventListener("click",function(){e.classList.remove("show"),s&&s.destroy(),"function"==typeof r.lpUI.releaseScrollLock?r.lpUI.releaseScrollLock(o):i.body.style.overflow="",e.remove()})}"function"==typeof r.lpUI.requestScrollLock?r.lpUI.requestScrollLock(o):i.body.style.overflow="hidden",n?function(){var e={arrows:!0,dots:!1,infinite:!0,draggable:!0,prevArrow:'<button type="button" class="lp-lightbox-arrow--prev lp-lightbox-arrow" aria-label="Previous"></button>',nextArrow:'<button type="button" class="lp-lightbox-arrow--next lp-lightbox-arrow" aria-label="Next"></button>'},t=i.createElement("div");t.id=o,t.className="lp-lightbox",t.innerHTML='\n        <button class="lp-lightbox__close" aria-label="close modal"></button>\n        <div class="lp-lightbox__content">\n          <div class="lp-lightbox__carousel"></div>\n        </div>\n      ',i.body.appendChild(t);var n,a,c=t.querySelector(".lp-lightbox__carousel");t.classList.add("show"),s?(n=l.slick.$slides.find("img"),e.initialSlide=(null===(a=l.slick)||void 0===a?void 0:a.currentSlide)||0,n.each(function(){r.$(".lp-lightbox__carousel").append(r.$(this).clone(!1).removeAttr("style").wrap('<div class="lp-lightbox__slide"></div>').parent())})):(n=l.querySelectorAll("img")).forEach(function(e){var l=e.cloneNode(!0);l.removeAttribute("style");var t=i.createElement("div");t.className="lp-lightbox__slide",t.appendChild(l),c.appendChild(t)}),r.$(c).slick(e),t.querySelector(".lp-lightbox__close").addEventListener("click",function(){t.classList.remove("show");var e=null!=c&&c.slick?r.$(c).slick("slickCurrentSlide"):0;null!=c&&c.slick&&r.$(c).slick("unslick"),s&&r.$(l).slick("slickGoTo",e),"function"==typeof r.lpUI.releaseScrollLock?r.lpUI.releaseScrollLock(o):i.body.style.overflow="",t.remove()})}():a?d():(r.luxuryPresence.libs.loadCss(r.luxuryPresence.libs.jsLibsMap.splide.cssSrc),r.luxuryPresence.libs.loadJs(r.luxuryPresence.libs.jsLibsMap.splide.jsSrc,function(){d(),r.luxuryPresence.libs.jsLibsMap.splide.isLoaded=!0}))}}])}(o.BaseController);
},{"@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","./base":"dIju"}],"mZMu":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.DivolteController=void 0;var e=a(require("@babel/runtime/helpers/slicedToArray")),t=a(require("@babel/runtime/helpers/classCallCheck")),i=a(require("@babel/runtime/helpers/createClass")),n=a(require("@babel/runtime/helpers/possibleConstructorReturn")),o=a(require("@babel/runtime/helpers/getPrototypeOf")),r=a(require("@babel/runtime/helpers/inherits")),l=require("./base");function a(e){return e&&e.__esModule?e:{default:e}}function s(e,t,i){return t=(0,o.default)(t),(0,n.default)(e,u()?Reflect.construct(t,i||[],(0,o.default)(e).constructor):t.apply(e,i))}function u(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(u=function(){return!!e})()}var c=exports.DivolteController=function(n){function o(){return(0,t.default)(this,o),s(this,o,arguments)}return(0,r.default)(o,n),(0,i.default)(o,[{key:"destroy",value:function(){this.window.divolte||(this.window.divolteLp=function(){(this.window.divolteLp.q=this.window.divolteLp.q||[]).push(arguments)})}},{key:"initialize",value:function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.config.divolteServiceUrl&&!this.window.divolte&&this.loadScript()}},{key:"loadScript",value:function(){var e=this.config.divolteServiceUrl,t=this.document.createElement("script");t.type="text/javascript",t.defer=!0,t.async=!0,t.src="".concat(e,"/divolte.js"),this.document.head.appendChild(t),t.addEventListener("load",this.executeQueue.bind(this))}},{key:"executeQueue",value:function(){var t=this;(this.window.divolteLp.q||[]).forEach(function(i){var n=(0,e.default)(i,2),o=n[0],r=n[1];t[o](r)}),this.window.divolteLp=this.divolteLp.bind(this)}},{key:"divolteLp",value:function(e,t){try{this[e](t)}catch(i){console.log(i)}}},{key:"sendLpEvent",value:function(e,t){if(e.includes("pageView")){var i=this.config,n={companyId:i.companyId,templateId:i.templateId,websiteId:i.websiteId,pageId:i.pageId,shareId:i.shareId,pageMeta:i.pageMeta};this.window.divolte.signal(e,Object.assign(n,t))}else console.log("".concat(e," IS NOT SUPPORTED"))}},{key:"sendLpPageView",value:function(){this.sendLpEvent("pageView",{})}}])}(l.BaseController);
},{"@babel/runtime/helpers/slicedToArray":"Bt1D","@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","./base":"dIju"}],"U6I1":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.PostHogController=void 0;var e=a(require("@babel/runtime/helpers/classCallCheck")),t=a(require("@babel/runtime/helpers/createClass")),o=a(require("@babel/runtime/helpers/possibleConstructorReturn")),r=a(require("@babel/runtime/helpers/getPrototypeOf")),n=a(require("@babel/runtime/helpers/inherits")),s=require("./base");function a(e){return e&&e.__esModule?e:{default:e}}function i(e,t,n){return t=(0,r.default)(t),(0,o.default)(e,u()?Reflect.construct(t,n||[],(0,r.default)(e).constructor):t.apply(e,n))}function u(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(u=function(){return!!e})()}var l=exports.PostHogController=function(o){function r(t,o,n){var s;return(0,e.default)(this,r),(s=i(this,r,[t,o,n])).window.posthogLp=s.posthogLp.bind(s),s}return(0,n.default)(r,o),(0,t.default)(r,[{key:"destroy",value:function(){this.window.posthog&&this.window.posthog.shutdown()}},{key:"sendLpEvent",value:function(e,t){if(e.includes("pageView")){if(this.window.posthog){var o=this.config,r={companyId:o.companyId,templateId:o.templateId,websiteId:o.websiteId,pageId:o.pageId,shareId:o.shareId,pageMeta:o.pageMeta};this.window.posthog.capture(e,Object.assign(r,t))}}else console.log("".concat(e," IS NOT SUPPORTED"))}},{key:"posthogLp",value:function(e,t){try{this[e](t)}catch(o){console.log(o)}}},{key:"sendLpPageView",value:function(){this.sendLpEvent("pageView",{})}}])}(s.BaseController);
},{"@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","./base":"dIju"}],"B1Y1":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.OAuthController=void 0;var e=s(require("@babel/runtime/helpers/classCallCheck")),t=s(require("@babel/runtime/helpers/createClass")),a=s(require("@babel/runtime/helpers/possibleConstructorReturn")),n=s(require("@babel/runtime/helpers/getPrototypeOf")),i=s(require("@babel/runtime/helpers/inherits")),o=require("./base");function s(e){return e&&e.__esModule?e:{default:e}}function r(e,t,i){return t=(0,n.default)(t),(0,a.default)(e,l()?Reflect.construct(t,i||[],(0,n.default)(e).constructor):t.apply(e,i))}function l(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(l=function(){return!!e})()}var c="oauthSuccess",u=exports.OAuthController=function(a){function n(t,a,i){var o;return(0,e.default)(this,n),(o=r(this,n,[t,a,i])).successListeners=[],o._listenToMessages=o._listenToMessages.bind(o),o._listenToOneTapMessage=o._listenToOneTapMessage.bind(o),o}return(0,i.default)(n,a),(0,t.default)(n,[{key:"initialize",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};try{t.googleSignOnEnabled&&!t.iframe&&this._renderGoogleOneTap(),this.document.querySelectorAll('div[data-signin-type="google-sign-in"]').forEach(function(t){return e._convertGoogleSignIn(t)}),this.document.querySelectorAll('div[data-signin-type="facebook-sign-in"]').forEach(function(t){return e._convertFacebookSignIn(t)})}catch(a){console.log(a)}}},{key:"destroy",value:function(){var e=this;this.successListeners.forEach(function(t){e.window.removeEventListener("message",e._listenToMessages),e.window.removeEventListener("message",e._listenToOneTapMessage),e.window.removeEventListener(c,e.window[t])})}},{key:"_renderGoogleOneTap",value:function(){if(!this._isGoogleOneTapOnCooldown()){var e=this.document.createElement("div");google.accounts.id.initializeIntermediate({src:this._buildUrlAndCopyAttributes(e,e,"googleOneTap")}),this.window.localStorage.removeItem("googleOneTapExpiration"),this.window.addEventListener("message",this._listenToOneTapMessage)}}},{key:"_listenToOneTapMessage",value:function(e){var t="show_intermediate_iframe",a="hide_intermediate_iframe",n=this.config.buyerSellerServiceUrl,i=e.data,o=e.origin,s=i.type,r=i.height,l=i.event,c=i.source;if(s===t||s===a){var u=this.document.getElementById("onetap_google_intermediate_iframe");u&&(u.style.height=r,u.style.display=s===t?"unset":"none")}o===n&&"GOOGLE_SIGN_ON"===c&&("success"===l?this._setExpirationLsItem(864e5):"cancel"===l&&this._setExpirationLsItem(72e5))}},{key:"_setExpirationLsItem",value:function(e){var t=(new Date).getTime()+e;this.window.localStorage.setItem("googleOneTapExpiration",t)}},{key:"_isGoogleOneTapOnCooldown",value:function(){var e=this.window.localStorage.getItem("googleOneTapExpiration");return Number(e)>(new Date).getTime()}},{key:"_convertGoogleSignIn",value:function(e){this._replaceWithIframe("googleSignIn",e)}},{key:"_convertFacebookSignIn",value:function(e){this._replaceWithIframe("facebookSignIn",e)}},{key:"_replaceWithIframe",value:function(e,t){this._attachSuccessCallback(t);var a=this.document.createElement("iframe");a.src=this._buildUrlAndCopyAttributes(t,a,e),a.dataset.isSocialOauthButton=!0,t.replaceWith(a)}},{key:"_listenToMessages",value:function(e){var t=this,a=this.config.buyerSellerServiceUrl;if(e.origin===a&&"success"===e.data.event){var n=new Event(c);this.window.dispatchEvent(n),this.successListeners.forEach(function(e){t.window[e]?t.window[e](n):console.error("Callback function ".concat(e," not found on window object"))}),this.document.documentElement.classList.add("is-login-success")}}},{key:"_attachSuccessCallback",value:function(e){this.window.addEventListener("message",this._listenToMessages);var t=e.dataset.onSuccessFunctionName;t&&this.successListeners.push(t)}},{key:"_buildUrlAndCopyAttributes",value:function(e,t,a){var n=this.config,i=n.buyerSellerServiceUrl,o=n.companyId,s=n.websiteId,r=n.pageId,l=n.pageMeta,c=this.window.location,u=c.origin+c.pathname,d=new URL("".concat(i,"/buttons/").concat(a)),h=this.window.localStorage.getItem("utm_vars"),g=this.window.localStorage.getItem("referrer");d.searchParams.append("companyId",o),d.searchParams.append("websiteId",s),d.searchParams.append("pageId",r),d.searchParams.append("sourceUrl",u),d.searchParams.append("pageMeta",JSON.stringify(l)),h&&d.searchParams.append("utm",h),g&&d.searchParams.append("referrer",g);var p=["data-size","data-width","data-text","data-button-type","data-shape","data-layout","data-max-rows","data-use-continue-as","data-type","data-theme","data-logo_alignment","data-locale"];return Array.from(e.attributes).forEach(function(e){p.includes(e.nodeName)?d.searchParams.append(e.nodeName,e.nodeValue):t.setAttribute("id"===e.nodeName?"data-id":e.nodeName,e.nodeValue)}),d.toString()}}])}(o.BaseController);
},{"@babel/runtime/helpers/classCallCheck":"F977","@babel/runtime/helpers/createClass":"qjdW","@babel/runtime/helpers/possibleConstructorReturn":"VojR","@babel/runtime/helpers/getPrototypeOf":"tv1K","@babel/runtime/helpers/inherits":"jhNH","./base":"dIju"}],"nM9j":[function(require,module,exports) {
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.validationController=exports.posthogController=exports.paginationController=exports.oauthController=exports.modalController=exports.mapApiLoaderController=exports.expandSliderController=exports.divolteController=exports.contactFormController=exports.configController=exports.buttonController=void 0;var o=require("./config"),r=require("./modals"),e=require("./buttons"),t=require("./validation"),n=require("./contactForms"),l=require("./mapApiLoader"),i=require("./pagination"),d=require("./expandSlider"),p=require("./divolte"),a=require("./posthog"),C=require("./oauth"),s=exports.configController=new o.ConfigController({}),u=exports.modalController=new r.ModalController(s,window,document),w=exports.buttonController=new e.ButtonController(s,window,document),x=exports.validationController=new t.ValidationController(s,window,document),c=exports.contactFormController=new n.ContactFormController(s,window,document),m=exports.mapApiLoaderController=new l.MapApiLoaderController(s,window,document),g=exports.paginationController=new i.PaginationController(s,window,document),q=exports.expandSliderController=new d.ExpandSliderController(s,window,document),v=exports.divolteController=new p.DivolteController(s,window,document),h=exports.posthogController=new a.PostHogController(s,window,document),f=exports.oauthController=new C.OAuthController(s,window,document);
},{"./config":"EtW1","./modals":"Y3TA","./buttons":"kToa","./validation":"a3AZ","./contactForms":"kqOT","./mapApiLoader":"auLy","./pagination":"Igw1","./expandSlider":"txJo","./divolte":"mZMu","./posthog":"U6I1","./oauth":"B1Y1"}],"Focm":[function(require,module,exports) {
"use strict";var r=o(require("../../utils/HandlebarsHelpersFactory")),e=require("./controllers");function o(r){return r&&r.__esModule?r:{default:r}}function n(r,e){if(window.luxuryPresence[r])try{window.luxuryPresence[r].destroy()}catch(o){console.log(o)}window.luxuryPresence[r]=e}n("config",e.configController),n("modals",e.modalController),n("buttons",e.buttonController),n("validation",e.validationController),n("contactForms",e.contactFormController),n("mapApiLoader",e.mapApiLoaderController),n("pagination",e.paginationController),n("expandSliders",e.expandSliderController),n("divolte",e.divolteController),n("oauth",e.oauthController),window.luxuryPresence.formatSliderPriceRange=e.paginationController.formatSliderPriceRange.bind(e.paginationController),window.luxuryPresence.formatSliderAreaRange=e.paginationController.formatSliderAreaRange.bind(e.paginationController),window.luxuryPresence.getSearchFormValues=e.paginationController.getSearchFormValues.bind(e.paginationController),window.luxuryPresence.handlebarsHelpersFactory=function(e){return(0,r.default)(e,{isEqual:function(r,e){return r==e}})};
},{"../../utils/HandlebarsHelpersFactory":"KEHU","./controllers":"nM9j"}]},{},["Focm"], null)
//# sourceMappingURL=/lp-sdk.js.map
    

    
        var lpGlobalInitialized = false;

        function lpGlobalInit () {
          if (lpGlobalInitialized) {
            return;
          }
            lpGlobalInitialized = true;
            // Initialize wow animation plugin only according to turbolinks
            var wow;
            if (window.WOW) {
                wow = new WOW({
                    animateClass: 'animated',
                    offset: wowOffset,
                    live: false,
                    callback: function(box) {}
                });
            }
            // Initialize handlebar helpers only once
            function handlebarsInit() {
              if (!window.Handlebars) {
                return;
              }
              HandlebarsIntl.registerWith(Handlebars);
              Handlebars.registerHelper(window.luxuryPresence.handlebarsHelpersFactory(Handlebars));
            }

            handlebarsInit();

              var modalContentUrl = "/modals.html";
                const modalsContainer = document.getElementById('modals');
                if (modalsContainer) {
                  fetch(modalContentUrl).then(function(res) {
                    if (!res.ok) {
                      throw new Error(`HTTP error! Status: ${res.status}`);
                    }
                    return res.text();
                  }).then(function(resultText) {
                    modalsContainer.innerHTML = resultText;

                    // now we need to execute all script elements
                    Array.from(modalsContainer.getElementsByTagName('script')).forEach(function (s) {
                      const script  = document.createElement("script");
                      script.text = s.innerHTML;
                      Array.from(s.attributes).forEach(function (a) {
                        script.setAttribute(a.name, a.value);
                      })
                      s.parentNode.replaceChild(script, s);
                    });

                    try {
                      window.luxuryPresence.modals.initialize(window.luxuryPresence._modalIncludes);
                      window.luxuryPresence.contactForms.initialize({ selector: '#modals' });
                      window.luxuryPresence.validation.initialize({ selector: '#modals' });
                      window.luxuryPresence.oauth.initialize({
                        googleSignOnEnabled: false,
                        iframe: false });
                    } catch (e) {
                      console.log(e);
                    }
                    document.querySelectorAll('.modals > .modal .close').forEach(closeModalBtn => {
                      closeModalBtn.addEventListener('click', function() {
                        window.lpUI.hideClosestModal(closeModalBtn);
                      });
                    });
                  }).catch((e) => console.log(e));
                }
            /* Initialize Luxury Presence SDK */
            try {
                window.luxuryPresence.config.setCompany("b26ab618-2b1e-4a17-8868-498b96b52dc0", {});
                window.luxuryPresence.config.setWebsite("49cfea01-3b8b-4577-9eaa-89291a4ca531", {
                    recaptchaSiteId: "",
                    leadIngesterEnabled: true
                });
                const url = new URL(window.location.href);
                const shareId = url.searchParams.get('shareId');
                window.luxuryPresence.config.setPage("7f0364e8-2a30-4204-be34-494096bfc492", {
                    sourceResource: "",
                    pageElementId: "",
                    pageQueryVariables: {},
                    shareId: "",
                });
                window.luxuryPresence.config.setWebsiteApiGatewayUrl("https://wgw.luxurypresence.com", {});
                window.luxuryPresence.config.setBuyerSellerServiceUrl("https://bss.luxurypresence.com", {});
                  window.luxuryPresence.config.setDivolteServiceUrl("https://t.luxurypresence.com", {});
                  window.luxuryPresence.config.setPosthog({
                    enabled: true,
                    apiKey: "phc_PMYT31xlmXBaTCwpIRx1v6RrpLVZIuP47N3mOT6KLnr",
                    url: "https://us.i.posthog.com",
                  });
                window.luxuryPresence.config.setTemplateId("7ed9a93e-3c61-11ee-be56-0242ac120002", {});
                window.luxuryPresence.config.setLeadIngesterUrl("https://leads.luxurypresence.com", {});
                window.luxuryPresence.buttons.initialize({});
                window.luxuryPresence.contactForms.initialize({});
                window.luxuryPresence.validation.initialize({});
                window.luxuryPresence.expandSliders.initialize({});
                window.luxuryPresence.oauth.initialize({ googleSignOnEnabled: false, iframe: false });
                  window.luxuryPresence.divolte.initialize({});
            } catch (e) {
                console.log(e);
            }

            /* Inject Section Specific Javascript */
                try {
(function init(sectionDomId) {
  const $section = $('#' + sectionDomId);
  function setHttp(link) {
    if (link.search(/^http[s]?\:\/\/|\//) == -1) {
      link = 'https://' + link;
    }
    return link;
  }
  const socialLinks = document.querySelectorAll('#' + sectionDomId + ' .lp-socials__link');
  socialLinks.forEach(linkElement => {
    const href = linkElement.getAttribute('href');
    if (href) {
      linkElement.setAttribute('href', setHttp(href));
    }
  });
  $section.find('.modal-content').css('background-color', $section.find('.background').css('background-color'));
  let previousOption = '';
  function updateDropdown(select, value) {
    let $dropdown = $(select).next();
    let $dropdownToggle = $dropdown.find(".custom-select-toggle");
    let $dropdownContent = $dropdown.find(".custom-select-content");
    let $selectedOption = $dropdownContent.find(`button[value="${value}"]`);
    function unselectOption() {
      $linkedOption = $originalSelect.find("option").eq(0);
      $linkedOption.prop("selected", true);
      $dropdownToggle.html($linkedOption.html());
      $dropdownContent.find(".custom-select-item").removeClass("is-selected");
      $originalSelect.change();
      previousOption = "";
    }
    if (!$selectedOption) return;
    if ($selectedOption.hasClass("is-disabled")) return;
    let elementNumber = $selectedOption.index();
    let $originalSelect = $selectedOption.closest(".custom-select").siblings("select");
    let $linkedOption = $originalSelect.find("option").eq(elementNumber);
    if (previousOption === value) {
      unselectOption();
      return;
    }
    if (!$linkedOption.prop("selected")) {
      $linkedOption.prop("selected", true);
      previousOption = value;
      $originalSelect.change();
      $selectedOption.addClass("is-selected").siblings(".custom-select-item").removeClass("is-selected");
      closeSelectMenu($selectedOption.closest(".custom-select-menu"));
      $dropdownToggle.html($linkedOption.html());
      if ($linkedOption.val()) {
        $dropdownToggle.removeClass("is-placeholder");
        $dropdown[$linkedOption.val() !== "" ? "addClass" : "removeClass"]("has-selection");
      } else {
        $dropdown.removeClass("has-selection");
        $dropdownToggle.addClass("is-placeholder");
      }
    }
  }
  function convertSelectToDropdown(selectItem) {
    let customDropdown = `
    <div class="custom-select" role="presentation">
    <button class="custom-select-toggle" type="button" aria-haspopup="true" aria-expanded="false"></button>
    <div class="custom-select-menu">
    <div class="custom-select-content">
    </div>
    </div>
    </div>`;
    $(customDropdown).insertAfter(selectItem);
    let $dropdown = $(selectItem).next();
    let $dropdownToggle = $dropdown.find(".custom-select-toggle");
    let $dropdownMenu = $dropdown.find(".custom-select-menu");
    let $dropdownContent = $dropdown.find(".custom-select-content");
    $dropdownToggle.addClass($(selectItem).attr("class")).removeClass("dropdown-select");
    $dropdownToggle.attr("id", $(selectItem).attr("id") + "custom");
    $dropdownToggle.attr("data-name", $(selectItem).attr("name"));
    $dropdownMenu.attr("aria-labelledby", $dropdownToggle.attr("id"));
    appendOptionButtons(selectItem, $dropdownContent);
    $(selectItem).removeClass().addClass("sr-only");
    $(selectItem).on("focus", function () {
      showSelectMenu($dropdownMenu[0]);
      $dropdownToggle.focus();
    });
    var toggleText = $(selectItem).find(":selected").first().text() || $(selectItem).children().first().text();
    $dropdownToggle.addClass("is-placeholder").html(toggleText);
    $dropdown.on("click", ".custom-select-item", function (e) {
      updateDropdown($(this).closest('.lp-input-group').find('select'), $(this).attr('value'));
    });
    function convertOptionToButton(option) {
      var optionText = $(option).text();
      var optionValue = $(option).attr("value") || $(option).text();
      var optionIsDisabled = $(option).prop("disabled");
      var outputButton = `<button value="${optionValue}" class="custom-select-item" type="button" ${optionIsDisabled ? "disabled" : ""}>${optionText}</button>`;
      return outputButton;
    }
    function appendOptionButtons(selectItem, appendTarget) {
      $(selectItem).find("option").each(function () {
        let currentButton = convertOptionToButton(this);
        $(appendTarget).append(currentButton);
      });
    }
    function showSelectMenu(selectMenu) {
      var customSelect = $(selectMenu).closest(".custom-select")[0];
      $(customSelect).addClass("open");
      $(selectMenu).slideDown();
    }
    $dropdown.on("click", ".custom-select-toggle", function (e) {
      var $customSelect = $(this).closest(".custom-select");
      var selectMenu = $customSelect.find(".custom-select-menu")[0];
      if ($customSelect.hasClass("open")) {
        closeSelectMenu(selectMenu);
      } else {
        showSelectMenu(selectMenu);
      }
    });
    $(document.body).on("click", function (e) {
      if ($(e.target).closest("form").length < 1 && $(`#${sectionDomId} .custom-select`).hasClass("open")) {
        $(`#${sectionDomId} .custom-select.open`).each(function () {
          var selectMenu = $(this).find(".custom-select-menu")[0];
          closeSelectMenu(selectMenu);
        });
      }
    });
  }
  function closeSelectMenu(selectMenu) {
    var customSelect = $(selectMenu).closest(".custom-select")[0];
    $(customSelect).removeClass("open");
    $(selectMenu).slideUp();
  }
  $section.find(".select").each(function () {
    convertSelectToDropdown(this);
  });
  $section.find("form").on("reset", function () {
    $(this).find(".custom-select").each(function () {
      let linkedSelect = $(this).siblings("select");
      $(this).find(".custom-select-toggle").text(linkedSelect.children().first()[0].innerText);
      $(this).find(".custom-select-item").removeClass("is-selected");
    });
  });
})('modal-global-contact-us');
} catch(e) {
console.log(e);
}
                
                try {
(function init(sectionDomId) {})('global-navbar');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId, options) {
  var elementSelector = options.elementSelector || 'nav';
  var element = document.querySelector(elementSelector);
  var sections = document.querySelectorAll('body > section');
  var subNavContainers = element.querySelectorAll('.sub-nav');
  var initialBackgroundColor = options.initialBackgroundColor || element.style.backgroundColor;
  var backgroundColorScroll = options.backgroundColorScroll || '#191919';
  var fontColor = options.fontColor || '#fff';
  var fontColorScroll = options.fontColorScroll || '#000';
  var didScroll = false;
  var lastScrollTop = 0;
  var delta = 5;

  // eslint-disable-next-line sonarjs/no-collapsible-if
  if (wow) {
    // Wowjs might not trigger for position fixed elements
    if (window.scrollY > 0) {
      element.querySelectorAll('.wow').forEach(el => wow.show(el));
    }
  }
  function adjustNavPinState() {
    // Remove 'visible' class from all subNavContainers
    for (let i = 0; i < subNavContainers.length; i++) {
      subNavContainers[i].classList.remove('visible');
    }
    if (window.scrollY > 0) {
      element.style.backgroundColor = backgroundColorScroll;
      element.style.color = fontColorScroll;
      element.classList.add('scroll');
    } else {
      element.style.backgroundColor = initialBackgroundColor;
      element.style.color = fontColor;
      element.classList.remove('scroll');
    }
  }
  adjustNavPinState();
  function onScroll() {
    didScroll = true;
  }
  window.addEventListener('scroll', onScroll);

  // eslint-disable-next-line
  var debounceInterval = setInterval(() => {
    if (didScroll) {
      // eslint-disable-next-line
      hasScrolled();
      didScroll = false;
    }
  }, 250);
  function hasScrolled() {
    adjustNavPinState();
    // eslint-disable-next-line
    var navbarHeight = element.offsetHeight;
    // eslint-disable-next-line
    var st = window.scrollY;

    // Make sure they scroll more than delta
    if (Math.abs(lastScrollTop - st) <= delta) {
      return;
    }
    if (st > lastScrollTop && st > navbarHeight) {
      // Scroll Down
      element.style.transform = `translateY(-${navbarHeight}px) scaleY(0)`;
      document.documentElement.style.setProperty('--global-header-height', '0px');

      // Some sections "follow" the navbar with class sticky (i.e. Producer search)
      sections.forEach(section => {
        if (section.classList.contains('sticky')) {
          section.style.top = '0px';
        }
      });
    } else {
      // Scroll Up
      // eslint-disable-next-line
      if (st + window.innerHeight < document.documentElement.scrollHeight) {
        element.style.transform = `translateY(0) scaleY(1)`;
        document.documentElement.style.setProperty('--global-header-height', `${navbarHeight}px`);
        sections.forEach(section => {
          if (section.classList.contains('sticky')) {
            section.style.top = `${navbarHeight}px`;
          }
        });
      }
    }
    lastScrollTop = st;
  }
})('NAVBAR', JSON.parse("{\"fontColor\":\"#ffffff\",\"elementSelector\":\".header\",\"fontColorScroll\":\"#001a72\",\"backgroundColorScroll\":\"#ffffff\",\"initialBackgroundColor\":\"rgba(0,0,0,0)\"}"));
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  const $section = $(`#${sectionDomId}`);
  const subNavContainer = $section.find('.sub-nav-container > a');
  const hyperlinkStyle = $section.find('.sidemenu').data().linkstyle;
  const columnHyperlinks = $section.find('.js-column-content a');
  columnHyperlinks.addClass(hyperlinkStyle);
  const onShow = () => {
    window.lpUI.requestScrollLock(sectionDomId);
  };
  const onHide = () => {
    window.lpUI.releaseScrollLock(sectionDomId);
  };
  $section.on('lpui-show', onShow);
  $section.on('lpui-hide', onHide);
  subNavContainer.on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $(this).toggleClass('open');
    var subNav = $(this).siblings('.sub-nav');
    subNav.slideToggle();
  });
})('global-sidemenu');
} catch(e) {
console.log(e);
}
                
                try {
(function init(sectionDomId) {
  const section = $(`#global-footer`);
  const hyperlinkStyle = section.find('.footer').data().linkstyle;
  const columnHyperlinks = section.find('.js-column-content a');
  const newsletterDisclaimer = section.find('.js-newsletter-disclaimer');
  const ndText = newsletterDisclaimer.data('text');
  const ndMessage = newsletterDisclaimer.find('.lp-tcr-message');
  ndMessage.addClass('visible');
  if (ndText) {
    ndMessage.html(ndText);
  }
  columnHyperlinks.addClass(hyperlinkStyle);
})('global-footer');
} catch(e) {
console.log(e);
}
                
                try {
(function init(sectionDomId) {
  const $section = $(`#${sectionDomId}`);
  const $marquee = $section.find('.marquee');
  const PIXELS_PER_SECOND = 120;
  const $spans = $marquee.find('span');
  function calculateSeconds() {
    if (window.innerWidth > 768) {
      $marquee.css("display", "block");
      return;
    }
    $marquee.css("display", "flex");
    let spanSize = $spans[0].clientWidth + $spans[1].clientWidth + 4;
    let distance = window.innerWidth + spanSize;
    let time = distance / PIXELS_PER_SECOND;
    if (window.innerWidth < spanSize) {
      let transform = spanSize / window.innerWidth * 100 + 150;
      $marquee[0].style.setProperty('--transformSize', `-${transform}%`);
    }
    $marquee.css("animation-duration", `${time}s`);
  }
  const debouncedCalc = window.luxuryPresence.debounce(calculateSeconds, 200);
  calculateSeconds();
  $(window).on("resize.lpui-auto-clean", debouncedCalc);
})('section-fd438854-5571-49be-9b78-77eefe20563f', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {})('section-c008e2e1-0e21-48e2-b41f-743f48d76b16', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {})('section-4a22cd7d-237f-4f55-a358-f18a0817d069', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId, options) {
  let section = null;
  switch (sectionDomId) {
    case 'NAVBAR':
      section = document.querySelector('body > nav, #global-navbar');
      break;
    case 'FOOTER':
      section = document.querySelector('body > footer, #global-footer');
      break;
    case 'SIDEMENU':
      section = document.querySelector('body > div.sidemenu, #global-sidemenu');
      break;
    case 'CONTACT':
      section = document.querySelector('#modal-global-contact-us');
      break;
    case 'MOBILE_CONTACT':
      section = document.querySelector('body > div.mobile-contact-wrapper, #global-mobile-contact');
      break;
    case 'SUBSCRIBE':
      // Subscribe Not Implemented
      section = null;
      break;
    case 'ACCOUNT':
      // Account Not Implemented
      section = null;
      break;
    default:
      section = document.querySelector('#' + sectionDomId);
  }
  if (!section) {
    return;
  }

  // Where content / items are rendered
  const dataContainer = section.querySelector('.data-container');
  if (!dataContainer) {
    // no place to render items = no need to query server or do anything else
    return;
  }
  let variables = options.variables || {};

  // Some variables in options may not have been injected - remove
  Object.keys(variables).forEach(function (variableName) {
    if (typeof variables[variableName] === 'string' && variables[variableName].match(/^{{.*}}$/)) {
      delete variables[variableName];
    }
  });

  // Merge page query variables
  if (options.usePageResource) {
    variables = {
      ...variables,
      ...window.luxuryPresence.config.pageMeta.pageQueryVariables[options.resource]
    };
  }

  // Pagination Executes on a Numbered Pagination Container
  //  Or via a load more button
  let mode = 'BUTTONLESS_PAGINATION';
  const container = section.querySelector('.pagination-container');
  const loadMoreButton = section.querySelector(options?.loadMoreSelector);
  if (container) {
    mode = 'NUMBERED_PAGINATION';
  }
  if (loadMoreButton) {
    mode = 'LOAD_MORE_BUTTON';
  }
  let searchContainer = section.querySelector('.search-container');
  const hidePaginationOnFirstPage = options.hidePaginationOnFirstPage || false;
  const eventPrefix = '__pagination-';
  const searchFormParams = options.searchFormParams || (options.resource === 'properties' ? [{
    param: 'neighborhoodId',
    urlKey: 'neighborhood'
  }, {
    param: 'search',
    urlKey: 'search'
  }, {
    param: 'salesPriceGTE',
    urlKey: 'pricemin',
    formKey: 'priceMin',
    type: 'int'
  }, {
    param: 'salesPriceLTE',
    urlKey: 'pricemax',
    formKey: 'priceMax',
    type: 'int'
  }, {
    param: 'livingSpaceSizeGTE',
    urlKey: 'areamin',
    formKey: 'areaMin',
    type: 'int'
  }, {
    param: 'livingSpaceSizeLTE',
    urlKey: 'areamax',
    formKey: 'areaMax',
    type: 'int'
  }] : []);

  // Total entries - initialized in first render
  let totalNumber = 0;
  const DefaultSearchParams = {
    page: 1
  };
  searchFormParams.forEach(function (formParam) {
    DefaultSearchParams[formParam.formKey || formParam.param] = null;
  });
  let searchParams = {
    ...DefaultSearchParams
  };
  const offset = options.variables?.offset || 0;
  let scrollTarget = options.scrollTargetSelector ? section.querySelector(options.scrollTargetSelector) || section : section;
  let scrollOffset = (parseInt(options.scrollOffset, 10) || 0) ?? 100;

  // entries of per page
  // when query variables for a given section would't be filled options.pageSize can store
  // template string, ex: "{{variables.limit}}", below code handles that case and set 9 as a default value
  let pageSize = parseInt(options.pageSize, 10) || 9;

  // Adding mobile pageRange support
  var NARROW_BREAKPOINT = 600;
  var mobileBreakpoint = options.mobileBreakpoint > 0 ? options.mobileBreakpoint : NARROW_BREAKPOINT;
  var paginationMql = window.matchMedia(`(max-width: ${mobileBreakpoint}px)`);

  // Page range (pages on both sides of the current page)
  var mobilePageRange = options.mobilePageRange > 0 ? options.mobilePageRange : 0;
  var desktopPageRange = options.pageRange >= 0 ? options.pageRange : 2;
  var pageRange = paginationMql.matches ? mobilePageRange : desktopPageRange;

  // Whether to display the 'Previous' button
  var showPrevious = true;

  // Whether to display the 'Next' button
  var showNext = true;

  // Whether to display the page buttons
  var showPageNumbers = true;

  // 'Previous' text
  var prevText = options.prevText || '&laquo;';

  // 'Next' text
  var nextText = options.nextText || '&raquo;';

  // Ellipsis text
  var ellipsisText = '&hellip;';
  var classPrefix = 'paginationjs';

  // Default active class
  var activeClassName = 'active';

  // Default disable class
  var disableClassName = 'disabled';

  // Pagination element's position in the container
  var position = 'bottom';

  // Whether to trigger pagination at initialization
  var triggerPagingOnInit = !options.skipInitialLoad;
  var showFirstOnEllipsisShow = true;
  var showLastOnEllipsisShow = true;

  // Instantiated in init()
  var el = null;

  // Controls scrollTop logic
  var firstRender = true;
  var renderBySearch = false;
  var disabled = false;

  // Pagination script class selector
  var paginationScriptSelector = options.paginationPartialName ? `.${options.paginationPartialName}` : '.pagination-script';

  // Property Specific Image Override if No Image
  var propertyPlaceholderImage = window.luxuryPresence.defaults.propertyPlaceholderImage;

  // Construct template
  var templateHTML = section.querySelector(`script${paginationScriptSelector}`)?.innerHTML || '';
  var template = Handlebars.compile(templateHTML);

  // Initialize
  init();
  function init() {
    Object.assign(searchParams, window.luxuryPresence.pagination.deserializeParams(searchFormParams, sectionDomId));

    // Append/prepend pagination element to the pagination container
    if (mode === 'NUMBERED_PAGINATION') {
      el = document.createElement('div');
      el.className = 'paginationjs';
      container[position === 'bottom' ? 'append' : 'prepend'](el);
    }
    if (searchContainer) {
      initSearchContainer({
        fetchNeighborhoods: searchContainer.dataset.fetchNeighborhoods === 'true',
        fetchPostCategories: searchContainer.dataset.fetchPostCategories === 'true',
        fetchOffices: searchContainer.dataset.fetchOffices === 'true',
        fetchRentalRates: searchContainer.dataset.fetchRentalRates === 'true'
      }, function () {
        syncSearchFormState(searchParams);
      });
    }

    // Bind events
    observer();
  }
  function syncSearchFormState(params) {
    searchContainer.dispatchEvent(new CustomEvent('sync', {
      detail: params
    }));
  }
  function initSearchContainer(options, done) {
    var promises = [];
    if (options.fetchNeighborhoods) {
      promises.push(fetchAllNeighborhoods(function (neighborhoods) {
        searchContainer.dispatchEvent(new CustomEvent('neighborhoods-data', {
          detail: {
            data: neighborhoods.map(function (item) {
              return {
                value: item.id,
                label: item.name
              };
            })
          }
        }));
      }));
    }
    if (options.fetchPostCategories) {
      promises.push(fetchPostCategories(function (categories) {
        searchContainer.dispatchEvent(new CustomEvent('post-categories-data', {
          detail: {
            data: categories
          }
        }));
      }));
    }
    if (options.fetchOffices) {
      promises.push(fetchOffices(function (offices) {
        searchContainer.dispatchEvent(new CustomEvent('offices-data', {
          detail: {
            data: offices
          }
        }));
      }));
    }
    if (options.fetchRentalRates) {
      promises.push(fetchAllRentalRates(function (rentalRates) {
        searchContainer.dispatchEvent(new CustomEvent('rental-rates-data', {
          detail: {
            data: rentalRates
          }
        }));
      }));
    }
    if (promises.length > 0) {
      Promise.all(promises).then(function () {
        done();
      });
    } else {
      // element's custom code is not executed yet, so we're scheduling callback to after element's code
      setTimeout(done);
    }
  }
  function fetchAllNeighborhoods(done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var gqlQuery = 'query ($companyId: String, $withProperties: NeighborhoodPropertiesFilter, $withBlogPosts: NeighborhoodBlogPostsFilter, $offset: Int, $limit: Int) {' + 'neighborhoods (companyId: $companyId, withProperties: $withProperties, withBlogPosts: $withBlogPosts, offset: $offset, limit: $limit) {id, name}}';
    var payload = {};
    payload.offset = 0;
    payload.limit = 100;
    payload.companyId = variables.companyId;
    if (options.resource === 'properties') {
      payload.withProperties = {
        active: true
      };
      ['agentIds', 'tag', 'propertyTypeId', 'statusIds', 'architectureStyle', 'lifestyle', 'salesPriceGTE', 'salesPriceLTE', 'leasePriceGTE', 'leasePriceLTE', 'livingSpaceSizeGTE', 'livingSpaceSizeLTE', 'bathCountGTE', 'bathCountLTE', 'bedroomCountGTE', 'bedroomCountLTE', 'bathCountGTE', 'bathCountLTE', 'bedroomCountGTE', 'bedroomCountLTE', 'featuredListing', 'leaseProperty', 'neighborhoodId', 'developmentId', 'openHouse'].forEach(function (field) {
        if (variables[field] !== undefined && variables[field] !== null) {
          payload.withProperties[field] = variables[field];
        }
      });
    }
    if (options.resource === 'posts') {
      payload.withBlogPosts = {
        active: true
      };
      ['search', 'postStatusId', 'featured', 'categoryId', 'categoryIds', 'neighborhoodId', 'slug'].forEach(function (field) {
        if (variables[field] !== undefined && variables[field] !== null) {
          payload.withBlogPosts[field] = variables[field];
        }
      });
    }
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      var items = res.body.data && res.body.data.neighborhoods || [];
      done(items, items.length);
    });
  }
  function fetchPostCategories(done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var featured = options.resource === 'posts' && !!variables.featured;
    var gqlQuery = 'query ($companyId: String, $offset: Int, $limit: Int) {' + 'postCategories (companyId: $companyId, offset: $offset, limit: $limit ' + (featured ? ' withFeaturedPublishedOnly: true' : ' withPublishedOnly: true') + ') {id, name, publishedCount, featuredPublishedCount}}';
    var payload = {};
    payload.offset = 0;
    payload.limit = 100;
    payload.companyId = variables.companyId;
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      var items = res.body.data && res.body.data.postCategories || [];
      done(items.map(function (item) {
        item.count = featured ? item.featuredPublishedCount : item.publishedCount;
        return item;
      }), items.length);
    });
  }
  function fetchOffices(done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var gqlQuery = 'query ($companyId: String, $offset: Int, $limit: Int) {' + 'offices (companyId: $companyId, offset: $offset, limit: $limit) {' + 'id, name, tags}}';
    var payload = {
      offset: 0,
      limit: 100,
      companyId: variables.companyId
    };
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      var items = res.body.data && res.body.data.offices || [];
      done(items, items.length);
    });
  }
  function fetchAllRentalRates(done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var gqlQuery = 'query ($companyId: String, $offset: Int, $limit: Int) {' + 'rentalRates (companyId: $companyId, offset: $offset, limit: $limit) {rentalRateId, label}}';
    var payload = {
      offset: 0,
      limit: 100,
      companyId: variables.companyId
    };
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      var items = res.body.data && res.body.data.rentalRates || [];
      done(items, items.length);
    }).catch(function (err) {
      console.error('Error fetching rental rates:', err);
      done([], 0);
    });
  }
  function fetchData(params, done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var resource = options.resource;
    var gqlQuery = options.query || window.luxuryPresence.defaults.gql[resource];
    var payload = {};
    try {
      payload = JSON.parse(JSON.stringify(variables));
    } catch (e) {
      Object.keys(variables).forEach(function (variableName) {
        payload[variableName] = variables[variableName];
      });
    }
    payload.offset = (params.page - 1) * pageSize + offset;
    payload.limit = pageSize;
    payload.companyId = options.companyId;
    searchFormParams.forEach(function (formParam) {
      var val = params[formParam.formKey || formParam.param];
      if (val !== null && val !== undefined) {
        objSet(payload, formParam.param, val);
      }
    });

    // TODO: Disabled loading due to jarring effect
    // dataContainer.html('Loading...');
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      if (res.body.errors) {
        done(res.body.errors);
        return;
      }
      var data = res.body.data || {};
      var resources = data[resource] || [];
      var resourceCount = data[resource + 'Count'] && data[resource + 'Count'].count ? data[resource + 'Count'].count : 0;
      if (resource === 'properties' && propertyPlaceholderImage?.id) {
        resources = resources.map(resource => {
          if (resource.media?.length === 0) {
            return Object.assign(resource, {
              media: [propertyPlaceholderImage]
            });
          }
          return resource;
        });
      }
      done(null, resources, resourceCount);
    });
  }
  function getTotalPage() {
    return Math.ceil(totalNumber / pageSize);
  }
  function renderPaginationList() {
    var totalPages = getTotalPage();
    var rangeStart = searchParams.page - pageRange;
    var rangeEnd = searchParams.page + pageRange;
    if (rangeEnd > totalPages) {
      rangeEnd = totalPages;
      rangeStart = totalPages - pageRange * 2;
      rangeStart = rangeStart < 1 ? 1 : rangeStart;
    }
    if (rangeStart <= 1) {
      rangeStart = 1;
      rangeEnd = Math.min(pageRange * 2 + 1, totalPages);
    }

    // Making sure that 1 more page button is shown in edge positions
    if (pageRange === 0) {
      if (searchParams.page === totalPages) {
        rangeStart = totalPages <= 1 ? 1 : totalPages - 1;
      }
      if (searchParams.page === 1) {
        rangeEnd = Math.min(2, totalPages);
      }
    }

    // Render pagination list
    if (mode === 'NUMBERED_PAGINATION') {
      el.innerHTML = generateHTML({
        currentPage: searchParams.page,
        pageRange: pageRange,
        rangeStart: rangeStart,
        rangeEnd: rangeEnd
      });
      if (totalPages < 2 && hidePaginationOnFirstPage) {
        container.style.display = 'none';
      } else {
        container.style.display = '';
      }
    } else if (mode === 'LOAD_MORE_BUTTON') {
      if (searchParams.page >= totalPages) {
        loadMoreButton.style.display = 'none';
      } else {
        loadMoreButton.style.display = '';
      }
    }
  }
  function render(data) {
    renderPaginationList();

    // Render new content with handlebars
    var html = '';
    if (mode === 'LOAD_MORE_BUTTON' && searchParams.page > 1) {
      // If using load more, append search results to existing results
      html = dataContainer.innerHTML;
    }
    for (var i = 0; i < data.length; i++) {
      var itemData = recursivelyParse(data[i]);
      itemData.sectionIndex = options.sectionIndex;
      itemData.renderOptions = options.renderOptions;
      html += template(itemData);
    }
    dataContainer.innerHTML = html;

    // Scroll Top
    if (!firstRender && mode === 'NUMBERED_PAGINATION' && (!renderBySearch || !options.skipScrollOnSearch)) {
      // Only animate to the top if we replace dataContainer (numbered pagination)
      setTimeout(() => {
        const scrollTargetOffsetTop = scrollTarget.getBoundingClientRect().top + window.scrollY - scrollOffset;
        window.scrollTo({
          top: scrollTargetOffsetTop,
          behavior: 'smooth'
        });
      }, 250);
    }
    return true;
  }
  function generateHTML(args) {
    const totalPages = getTotalPage();
    const {
      rangeStart,
      rangeEnd
    } = args;
    const makeLnk = page => window.luxuryPresence.pagination.serializeParams(searchFormParams, sectionDomId, {
      ...searchParams,
      page
    });
    let html = '';
    if (showPrevious || showPageNumbers || showNext) {
      html += '<div class="paginationjs-pages"><ul>';

      // Previous button
      if (showPrevious) {
        if (searchParams.page <= 1) {
          html += `<li class="${classPrefix}-prev ${disableClassName}"><a>${prevText}</a></li>`;
        } else {
          html += `<li class="${classPrefix}-prev J-paginationjs-previous" data-num="${searchParams.page - 1}" title="Previous page"><a href="${makeLnk(searchParams.page - 1)}">${prevText}</a></li>`;
        }
      }

      // Pages
      if (showPageNumbers) {
        if (rangeStart <= 3) {
          for (let i = 1; i < rangeStart; i++) {
            html += `<li class="${classPrefix}-page J-paginationjs-page ${i === searchParams.page ? activeClassName : ''}" data-num="${i}"><a ${i === searchParams.page ? '' : `href="${makeLnk(i)}"`}>${i}</a></li>`;
          }
        } else {
          if (showFirstOnEllipsisShow) {
            html += `<li class="${classPrefix}-page ${classPrefix}-first J-paginationjs-page" data-num="1"><a href="${makeLnk(1)}">1</a></li>`;
          }
          html += `<li class="${classPrefix}-ellipsis ${disableClassName}"><a>${ellipsisText}</a></li>`;
        }
        for (let i = rangeStart; i <= rangeEnd; i++) {
          html += `<li class="${classPrefix}-page J-paginationjs-page ${i === searchParams.page ? activeClassName : ''}" data-num="${i}"><a ${i === searchParams.page ? '' : `href="${makeLnk(i)}"`}>${i}</a></li>`;
        }
        if (rangeEnd < totalPages - 2) {
          html += `<li class="${classPrefix}-ellipsis ${disableClassName}"><a>${ellipsisText}</a></li>`;
          if (showLastOnEllipsisShow) {
            html += `<li class="${classPrefix}-page ${classPrefix}-last J-paginationjs-page" data-num="${totalPages}"><a href="${makeLnk(totalPages)}">${totalPages}</a></li>`;
          }
        } else {
          for (let i = rangeEnd + 1; i <= totalPages; i++) {
            html += `<li class="${classPrefix}-page J-paginationjs-page" data-num="${i}"><a href="${makeLnk(i)}">${i}</a></li>`;
          }
        }
      }

      // Next button
      if (showNext) {
        if (searchParams.page >= totalPages) {
          html += `<li class="${classPrefix}-next ${disableClassName}"><a>${nextText}</a></li>`;
        } else {
          html += `<li class="${classPrefix}-next J-paginationjs-next" data-num="${searchParams.page + 1}" title="Next page"><a href="${makeLnk(searchParams.page + 1)}">${nextText}</a></li>`;
        }
      }
      html += '</ul></div>';
    }
    return html;
  }
  function go(newSearchParams, callback, restorationVisit) {
    if (disabled) return;
    var goToPageNumber = newSearchParams.page;

    // Page number is out of bounds
    if (!goToPageNumber || goToPageNumber < 1) return;
    var totalPage = getTotalPage();

    // Page number is out of bounds
    if (!restorationVisit && totalNumber > 0) {
      if (goToPageNumber > totalPage) return;
    }
    if (!options.skipSerialization && (mode === 'NUMBERED_PAGINATION' || searchContainer)) {
      var newURL = window.luxuryPresence.pagination.serializeParams(searchFormParams, sectionDomId, {
        ...newSearchParams,
        page: goToPageNumber !== 1 && mode === 'NUMBERED_PAGINATION' ? newSearchParams.page : null
      });
      if (!areQueryParamsEqual(newSearchParams, searchParams) && !restorationVisit) {
        window.history.pushState({}, '', window.luxuryPresence.getPath(newURL, {
          queryString: true
        }));
      }
    }

    // Fetch and update page
    fetchData(newSearchParams, renderWithData);
    disabled = true;
    function renderWithData(err, data, count) {
      if (err) {
        dataContainer.dispatchEvent(new Event('error'));
      } else {
        searchParams = {
          ...newSearchParams
        };
        totalNumber = count - offset;
        if (data.length === 0) {
          dataContainer.dispatchEvent(new Event('no-data'));
        } else {
          dataContainer.dispatchEvent(new Event('data'));
        }
        render(data);
        firstRender = false;
      }
      disabled = false;
      renderBySearch = false;
    }
  }
  function areQueryParamsEqual(first, second) {
    var differ = Object.keys(first).find(function (key) {
      return first[key] !== undefined && first[key] !== null && first[key] !== second[key];
    });
    if (differ) {
      return false;
    }
    differ = Object.keys(second).find(function (key) {
      return second[key] !== undefined && second[key] !== null && second[key] !== first[key];
    });
    return !differ;
  }
  function next(callback) {
    go({
      ...searchParams,
      page: searchParams.page + 1
    }, callback);
  }
  function previous(callback) {
    go({
      ...searchParams,
      page: searchParams.page - 1
    }, callback);
  }
  function refresh(callback) {
    go(searchParams, callback);
  }
  function update(params, callback) {
    renderBySearch = true;
    go(params, callback);
  }
  function observer() {
    if (searchContainer) {
      searchContainer.addEventListener('search', function (event, newSearchParams) {
        newSearchParams = event.detail || newSearchParams;
        update({
          ...searchParams,
          ...newSearchParams,
          page: 1
        });
      });
      searchContainer.addEventListener('clear-search', function () {
        const defaultSearchParams = {
          ...DefaultSearchParams
        };
        const isCurrentSearchFormStateDefault = areQueryParamsEqual({
          ...defaultSearchParams,
          page: null
        }, {
          ...searchParams,
          page: null
        });

        // if mode is LOAD_MORE_BUTTON we should't make anything on clear
        // when search form have default state
        if (isCurrentSearchFormStateDefault && mode !== 'NUMBERED_PAGINATION') {
          return;
        }

        // if someone initially go to some page and click 'Clear' on search from
        // we should't navigate to first page. We should preserve page value
        if (isCurrentSearchFormStateDefault) {
          defaultSearchParams.page = searchParams.page;
        }
        syncSearchFormState(defaultSearchParams);
        update(defaultSearchParams);
      });
    }
    if (mode === 'LOAD_MORE_BUTTON') {
      loadMoreButton.addEventListener('click', function (event) {
        go({
          ...searchParams,
          page: searchParams.page + 1
        });
        return false;
      });
    }
    if (mode === 'LOAD_MORE_BUTTON' || mode === 'BUTTONLESS_PAGINATION') {
      // Do initial render
      go(Object.assign({}, searchParams, {
        page: 1
      }));
      return;
    }
    if (mode === 'NUMBERED_PAGINATION') {
      // Go to specified page number
      container.addEventListener(eventPrefix + 'go', function (event) {
        let {
          pageNumber,
          done
        } = event.detail || {};
        pageNumber = parseInt(pageNumber, 10);
        if (!pageNumber) {
          return;
        }
        go({
          ...searchParams,
          page: pageNumber
        }, done);
      });

      // Page number button click
      el.addEventListener('click', function (event) {
        let clickTarget = event.target;
        let current = clickTarget.closest('.J-paginationjs-page, .J-paginationjs-previous, .J-paginationjs-next');
        let pageNumber = current?.getAttribute('data-num');
        if (!pageNumber || current.classList.contains(disableClassName) || current.classList.contains(activeClassName)) {
          return;
        } else {
          go({
            ...searchParams,
            page: parseInt(pageNumber, 10)
          });
        }
        event.preventDefault();
      });

      // Whether to load the default page
      var defaultPageNumber = searchParams.page;
      if (triggerPagingOnInit) {
        container.dispatchEvent(new CustomEvent(eventPrefix + 'go', {
          detail: {
            pageNumber: defaultPageNumber
          }
        }));
      }
    }
    window.addEventListener('popstate', function (event) {
      var newParams = Object.assign({}, DefaultSearchParams, window.luxuryPresence.pagination.deserializeParams(searchFormParams, sectionDomId));
      if (!areQueryParamsEqual(newParams, searchParams)) {
        go(newParams, null, true);
        if (searchContainer) {
          syncSearchFormState(newParams);
        }
      }
    });
  }
  function replaceVariables(template, variables) {
    var formattedString;
    for (var key in variables) {
      var value = variables[key];
      var regexp = new RegExp('<%=\\s*' + key + '\\s*%>', 'img');
      formattedString = (formattedString || template).replace(regexp, value);
    }
    return formattedString;
  }
  function isTextEditorValue(obj) {
    return 'raw' in obj || 'gjs' in obj;
  }
  function getTextEditorValue(obj) {
    if (!obj.html) {
      return '';
    }
    var data = obj.html;
    var css = (obj.raw || obj.gjs || {}).css;
    if (css) {
      data = data + '<style>' + css + '</style>';
    }
    return data;
  }

  /**
   * check rendered resources for html and raw properties that could indicate if resource is from an advanced text editor.
   * strips out raw proprties and returns only HTML if it exists.
   * @param {Object} resources a collection retrieved from the database
   * @return {Object} the newly modified object.
   */
  function recursivelyParse(resources) {
    forEach(resources, function (value, key) {
      if (!value) {
        return;
      }
      if (value instanceof Object) {
        if (isTextEditorValue(value)) {
          resources[key] = getTextEditorValue(value);
          return;
        } else {
          return recursivelyParse(value);
        }
      }
      try {
        var parsedData = JSON.parse(value);
        if (isTextEditorValue(parsedData)) {
          resources[key] = getTextEditorValue(parsedData);
        }
      } catch (e) {
        // do nothing if we failed to parse value as JSON
      }
    });
    return resources;
  }
  function forEach(collection, iteratee) {
    var func = Array.isArray(collection) ? arrayEach : baseFor;
    return func(collection, iteratee);
  }
  function baseFor(object, iteratee) {
    if (!object) {
      return;
    }
    var iterable = Object(object);
    var props = Object.keys(object);
    var length = props.length;
    var index = -1;
    while (length--) {
      var key = props[++index];
      if (iteratee(iterable[key], key, iterable) === false) {
        break;
      }
    }
    return object;
  }
  function objSet(obj, path, value) {
    const pathArray = Array.isArray(path) ? path : path.match(/([^[.\]])+/g);
    pathArray.reduce((acc, key, i) => {
      if (acc[key] === undefined) acc[key] = {};
      if (i === pathArray.length - 1) acc[key] = value;
      return acc[key];
    }, obj);
  }
  function arrayEach(array, iteratee) {
    var index = -1;
    var length = array.length;
    while (++index < length) {
      if (iteratee(array[index], index, array) === false) {
        break;
      }
    }
    return array;
  }
  function selectPageRangeMode(e) {
    pageRange = e.matches ? mobilePageRange : desktopPageRange;
    renderPaginationList();
  }
  paginationMql.addEventListener('change', selectPageRangeMode);
})('section-02d3031e-cf2b-47f6-9455-c7a67dd3539e', JSON.parse("{\"pageSize\":\"9\",\"resource\":\"properties\",\"pageRange\":1,\"variables\":{\"sort\":\"{{variables.sort}}\",\"limit\":9,\"order\":\"{{variables.sort}}\",\"offset\":0,\"sortDir\":\"DESC\",\"statusId\":\"{{variables.statusId}}\",\"companyId\":\"b26ab618-2b1e-4a17-8868-498b96b52dc0\",\"backfillMLSResults\":\"{{variables.backfillMLSResults}}\",\"propertyIds\":[\"712e84ea-8a30-4604-ba65-249d3a7171b1\",\"a8978587-964d-41c7-82af-d74fc46f41bf\",\"e1303f4e-7f9e-459f-9c09-e7a51ffa1cd8\",\"8fcfdc85-f08b-4304-829a-15453fa56daf\",\"68bb2a43-fc9c-4ac6-9c15-de058effd5c1\",\"44ffe0f3-49fe-4f81-a74b-06fa0cbb78d2\",\"e17ce8be-c107-4cba-94f3-4bd9175d256f\",\"8e6d0e17-68dc-49b1-9fdb-e6db52f701c4\",\"55a80418-8319-4282-9bb7-8c0496e56751\"],\"websiteId\":\"49cfea01-3b8b-4577-9eaa-89291a4ca531\"},\"searchFormParams\":[{\"param\":\"search\",\"global\":true,\"urlKey\":\"search\"},{\"type\":\"int\",\"param\":\"salesPriceGTE\",\"global\":true,\"urlKey\":\"pricemin\"},{\"type\":\"int\",\"param\":\"salesPriceLTE\",\"global\":true,\"urlKey\":\"pricemax\"},{\"type\":\"int\",\"param\":\"leasePriceGTE\",\"global\":true,\"urlKey\":\"priceminlease\"},{\"type\":\"int\",\"param\":\"leasePriceLTE\",\"global\":true,\"urlKey\":\"pricemaxlease\"},{\"type\":\"int\",\"param\":\"livingSpaceSizeGTE\",\"global\":true,\"urlKey\":\"areamin\"},{\"type\":\"int\",\"param\":\"livingSpaceSizeLTE\",\"global\":true,\"urlKey\":\"areamax\"},{\"type\":\"int\",\"param\":\"bedroomCountGTE\",\"global\":true,\"urlKey\":\"bedmin\"},{\"type\":\"int\",\"param\":\"bathCountGTE\",\"global\":true,\"urlKey\":\"bathmin\"},{\"type\":\"string\",\"param\":\"neighborhoodId\",\"global\":true,\"urlKey\":\"neighborhoodId\"},{\"type\":\"bool\",\"param\":\"leaseProperty\",\"global\":true,\"urlKey\":\"leaseProperty\"},{\"param\":\"propertyTypeIds\",\"global\":true,\"urlKey\":\"propertyTypeId\"},{\"type\":\"bool\",\"param\":\"featuredListing\",\"global\":true,\"urlKey\":\"featuredListing\"}],\"skipScrollOnSearch\":true,\"resourceQueryOption\":\"query\",\"hidePaginationOnFirstPage\":true,\"query\":\"query Properties($agentIds: [ID!], $teamIds: [ID!], $neighborhoodIds: [ID!], $officeIds: [ID!], $propertyId: ID, $companyId: String, $networkId: String, $network: Boolean, $statusId: String, $propertyIds: [ID!], $prioritizeIds: Boolean, $statusIds: [String!], $excludeStatusId: [String!], $neighborhoodId: String, $addressState: [String!], $addressCity: [String!], $relatedNeighborhoodPropertyId: String, $developmentId: String, $featuredListing: Boolean, $leaseProperty: Boolean, $search: String, $searchTermMode: SearchTermModeEnum, $globalProperty: Boolean, $archived: Boolean, $salesPriceGTE: Float, $salesPriceLTE: Float, $leasePriceGTE: Float, $leasePriceLTE: Float, $livingSpaceSizeGTE: Float, $livingSpaceSizeLTE: Float, $bathCountGTE: Float, $bathCountLTE: Float, $bedroomCountGTE: Float, $bedroomCountLTE: Float, $architectureStyle: String, $lifestyle: String, $propertyTypeId: String, $propertyTypeIds: [String!], $tag: String, $backfillMLSResults: Boolean, $displayMLSListings: String, $hostname: String, $websiteId: ID, $backfillProviders: [String!], $backfillMLSListingIds: [String!], $backfillMLSAgentIds: [String!], $backfillMLSOfficeIds: [String!], $backfillBoundary: JSON, $openHouse: Boolean, $withGeo: Boolean, $advancedFilters: JSON, $seasonalPriceId: ID, $offset: Int, $limit: Int, $sort: String, $sortDir: SortDirectionEnum) {\\n  properties(\\n    agentIds: $agentIds\\n    teamIds: $teamIds\\n    propertyId: $propertyId\\n    propertyIds: $propertyIds\\n    prioritizeIds: $prioritizeIds\\n    companyId: $companyId\\n    network: $network\\n    networkId: $networkId\\n    statusId: $statusId\\n    statusIds: $statusIds\\n    excludeStatusId: $excludeStatusId\\n    neighborhoodId: $neighborhoodId\\n    neighborhoodIds: $neighborhoodIds\\n    officeIds: $officeIds\\n    addressState: $addressState\\n    addressCity: $addressCity\\n    developmentId: $developmentId\\n    featuredListing: $featuredListing\\n    leaseProperty: $leaseProperty\\n    search: $search\\n    searchTermMode: $searchTermMode\\n    salesPriceGTE: $salesPriceGTE\\n    salesPriceLTE: $salesPriceLTE\\n    leasePriceGTE: $leasePriceGTE\\n    leasePriceLTE: $leasePriceLTE\\n    livingSpaceSizeGTE: $livingSpaceSizeGTE\\n    livingSpaceSizeLTE: $livingSpaceSizeLTE\\n    bathCountGTE: $bathCountGTE\\n    bathCountLTE: $bathCountLTE\\n    bedroomCountGTE: $bedroomCountGTE\\n    bedroomCountLTE: $bedroomCountLTE\\n    architectureStyle: $architectureStyle\\n    lifestyle: $lifestyle\\n    propertyTypeId: $propertyTypeId\\n    propertyTypeIds: $propertyTypeIds\\n    tag: $tag\\n    archived: $archived\\n    globalProperty: $globalProperty\\n    withGeo: $withGeo\\n    openHouse: $openHouse\\n    displayMLSListings: $displayMLSListings\\n    advancedFilters: $advancedFilters\\n    seasonalPriceId: $seasonalPriceId\\n    relatedNeighborhoodPropertyId: $relatedNeighborhoodPropertyId\\n    backfillMLSResults: $backfillMLSResults\\n    hostname: $hostname\\n    websiteId: $websiteId\\n    backfillProviders: $backfillProviders\\n    backfillMLSListingIds: $backfillMLSListingIds\\n    backfillMLSAgentIds: $backfillMLSAgentIds\\n    backfillMLSOfficeIds: $backfillMLSOfficeIds\\n    backfillBoundary: $backfillBoundary\\n    offset: $offset\\n    limit: $limit\\n    sort: $sort\\n    sortDir: $sortDir\\n  ) {\\n    id\\n    slug\\n    name\\n    status\\n    priceUponRequest\\n    currency\\n    salesPrice\\n    reducedPrice\\n    isPasswordProtected\\n    leaseProperty\\n    leasePrice\\n    leasePeriod\\n    privateAddress\\n    fromMLS\\n    mlsId\\n    bedroomCount\\n    bathCount\\n    fullBathCount\\n    halfBathCount\\n    threeQuarterBathCount\\n    fullAddress\\n    addressLine1\\n    addressLine2\\n    addressCity\\n    addressState\\n    addressCountry\\n    postalCode\\n    description\\n    neighborhood {\\n      id\\n    }\\n    media {\\n      smallUrl\\n      mediumUrl\\n      largeUrl\\n      xLargeUrl\\n      xxLargeUrl\\n      height\\n      width\\n    }\\n    seoTitle\\n    seoDescription\\n    garageSpace\\n    openHouse\\n    openHouseHours\\n    leaseTermFrequencyInterval\\n    leaseTermFrequencyCount\\n    livingSpaceSize\\n    livingSpaceUnits\\n    lotAreaSize\\n    lotAreaUnits\\n    tags\\n    latitude\\n    longitude\\n    mlsAttribution\\n    mlsLogo\\n    cardHtml\\n    noIndex\\n    updatedAt\\n    videoUrl\\n    featuredListing\\n    openHouses {\\n      startAt\\n      endAt\\n    }\\n    types {\\n      id\\n      name\\n    }\\n    zoning\\n    totalAreaSize\\n    totalAreaUnits\\n    timeZone\\n  }\\n  propertiesCount(\\n    agentIds: $agentIds\\n    teamIds: $teamIds\\n    propertyId: $propertyId\\n    propertyIds: $propertyIds\\n    prioritizeIds: $prioritizeIds\\n    companyId: $companyId\\n    network: $network\\n    networkId: $networkId\\n    statusId: $statusId\\n    statusIds: $statusIds\\n    excludeStatusId: $excludeStatusId\\n    neighborhoodId: $neighborhoodId\\n    neighborhoodIds: $neighborhoodIds\\n    officeIds: $officeIds\\n    addressState: $addressState\\n    addressCity: $addressCity\\n    developmentId: $developmentId\\n    featuredListing: $featuredListing\\n    leaseProperty: $leaseProperty\\n    search: $search\\n    searchTermMode: $searchTermMode\\n    salesPriceGTE: $salesPriceGTE\\n    salesPriceLTE: $salesPriceLTE\\n    leasePriceGTE: $leasePriceGTE\\n    leasePriceLTE: $leasePriceLTE\\n    livingSpaceSizeGTE: $livingSpaceSizeGTE\\n    livingSpaceSizeLTE: $livingSpaceSizeLTE\\n    bathCountGTE: $bathCountGTE\\n    bathCountLTE: $bathCountLTE\\n    bedroomCountGTE: $bedroomCountGTE\\n    bedroomCountLTE: $bedroomCountLTE\\n    architectureStyle: $architectureStyle\\n    lifestyle: $lifestyle\\n    propertyTypeId: $propertyTypeId\\n    propertyTypeIds: $propertyTypeIds\\n    tag: $tag\\n    archived: $archived\\n    globalProperty: $globalProperty\\n    withGeo: $withGeo\\n    openHouse: $openHouse\\n    displayMLSListings: $displayMLSListings\\n    advancedFilters: $advancedFilters\\n    seasonalPriceId: $seasonalPriceId\\n  ) {\\n    count\\n  }\\n}\",\"companyId\":\"b26ab618-2b1e-4a17-8868-498b96b52dc0\",\"usePageResource\":true,\"sectionIndex\":4}"));
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  const $section = $("#" + sectionDomId);
  const $searchContainer = $section.find(".search-container");
  const $featuredProperties = $section.find(".featured-properties");
  if (!$searchContainer.length) {
    return;
  }
  const filters = $section.find(".js-filters");
  const filtersClose = $searchContainer.find(".filters__close");
  const filtersSubmit = $searchContainer.find(".filters__submit");
  const btnFilters = $section.find(".js-filters-btn");
  const btnCustom = $section.find(".js-custom-btn");
  const includeFeatured = $searchContainer.hasClass("include-featured");
  let neighborhoodsOrder = $featuredProperties.data("neighborhoods-order").split(",");
  btnFilters.on("click", function (event) {
    event.preventDefault();
    showFilterModal();
  });
  $searchContainer.submit(function (e) {
    e.preventDefault();
  });
  const emptyResultElement = $("#" + sectionDomId + " .empty-result");
  const dataContainer = $("#" + sectionDomId + " .data-container");
  const priceSliderWrapper = $section.find('.js-price-slider-wrapper');
  const leaseSliderWrapper = $section.find('.js-lease-slider-wrapper');
  const priceSlider = $searchContainer.find('input[name="price-slider"]');
  const leaseSlider = $searchContainer.find('input[name="lease-slider"]');
  const areaSlider = $searchContainer.find('input[name="area-slider"]');
  const propertyTypeSelect = $searchContainer.find('select[name="property-type-select"]');
  const bedroomSwitcher = $searchContainer.find('.js-switcher-bedrooms');
  const bathroomSwitcher = $searchContainer.find('.js-switcher-bathrooms');
  const neighborhoodSwitcher = $searchContainer.find('.js-switcher-neighborhood');
  const leaseSwitcher = $searchContainer.find('.js-switcher-lease');
  const leaseMainSwitcher = $section.find('.js-switcher-lease-main');
  const searchInput = $searchContainer.find('input[name="search-input"]');
  const resetSearch = $searchContainer.find(".lp-btn-reset");
  const priceMin = parseInt(priceSlider.attr("data-min"));
  const priceMax = parseInt(priceSlider.attr("data-max"));
  const priceMinLease = parseInt(leaseSlider.attr("data-min"));
  const priceMaxLease = parseInt(leaseSlider.attr("data-max"));
  const leaseSliderInitialized = $section.find(".lease-slider .irs").length >= 1;
  const priceSliderInitialized = $section.find(".price-slider .irs").length >= 1;
  const areaSliderInitialized = $section.find(".area-slider .irs").length >= 1;
  var propertyTypes = [];
  function showFilterModal() {
    filters.addClass("visible");
    window.lpUI.requestScrollLock();
  }
  function hideFilterModal() {
    window.lpUI.releaseScrollLock();
    filters.removeClass("visible");
  }
  function resetForm() {
    searchInput.val("");
    if (leaseSwitcher.length) updateSwitcher(leaseSwitcher, 0);
    if (leaseMainSwitcher.length) updateSwitcher(leaseMainSwitcher, 0);
    if (bathroomSwitcher.length) updateSwitcher(bathroomSwitcher, 0);
    if (bedroomSwitcher.length) updateSwitcher(bedroomSwitcher, 0);
    if (propertyTypeSelect.length) updateDropdown(propertyTypeSelect, "");
    if (neighborhoodSwitcher.length) updateSwitcher(neighborhoodSwitcher, 0);
    priceSlider.data("ionRangeSlider").reset();
    leaseSlider.data("ionRangeSlider").reset();
    areaSlider.data("ionRangeSlider").update({
      from: 500,
      to: 10000
    });
  }
  resetSearch.on("click", function (event) {
    event.preventDefault();
    resetForm();
    onSearch();
    hideFilterModal();
  });
  function onSearch() {
    const params = {};
    params.leaseProperty = leaseSwitcher.length ? Boolean(Number(getSwitcherValue(leaseSwitcher))) : null;
    params.leasePriceGTE = leaseSlider.data("from") !== leaseSlider.data("min") && leaseSlider.data("min") ? leaseSlider.data("from") : null;
    params.leasePriceLTE = leaseSlider.data('to') !== leaseSlider.data('max') && leaseSlider.data('max') ? leaseSlider.data('to') : null;
    params.salesPriceGTE = priceSlider.data("from") !== priceSlider.data("min") ? priceSlider.data("from") : null;
    params.salesPriceLTE = priceSlider.data('to') !== priceSlider.data('max') ? priceSlider.data('to') : null;
    params.livingSpaceSizeGTE = areaSlider.data('from') !== areaSlider.data('min') ? areaSlider.data('from') : null;
    params.livingSpaceSizeLTE = areaSlider.data("to") !== areaSlider.data("max") ? areaSlider.data("to") : null;
    params.bedroomCountGTE = Number(getSwitcherValue(bedroomSwitcher)) || null;
    params.bathCountGTE = Number(getSwitcherValue(bathroomSwitcher)) || null;
    params.propertyTypeIds = Array.isArray(propertyTypes) && propertyTypes.length ? propertyTypes : null;
    params.neighborhoodId = getSwitcherValue(neighborhoodSwitcher) || null;
    params.featuredListing = includeFeatured ? null : false;
    params.search = searchInput.val() || null;
    $searchContainer[0]?.dispatchEvent(new CustomEvent('search', {
      detail: params
    }));
  }
  dataContainer.on('no-data', function () {
    emptyResultElement.show();
    if (btnCustom.length) btnCustom.hide();
  });
  dataContainer.on('data', function () {
    emptyResultElement.hide();
    if (btnCustom.length) btnCustom.show();
  });
  filtersSubmit.on("click", function (event) {
    onSearch();
    hideFilterModal();
  });
  filtersClose.on("click", function (event) {
    onSearch();
    hideFilterModal();
  });
  if (leaseMainSwitcher.length) {
    leaseMainSwitcher[0].addEventListener("change", function (event) {
      onSearch();
    });
  }
  $searchContainer.on('neighborhoods-data', function (ev, neighborhoods) {
    neighborhoods = ev.detail || neighborhoods;
    let consistentOrder = Object.fromEntries(neighborhoodsOrder.map((N, i) => [N.toLowerCase(), i + 1]));
    let sortedData = neighborhoods.data.slice().sort((a, b) => {
      return (consistentOrder[a.label.toLowerCase()] || Number.MAX_VALUE) - (consistentOrder[b.label.toLowerCase()] || Number.MAX_VALUE);
    });
    sortedData = sortedData.filter(N => {
      return Object.keys(consistentOrder).indexOf(N.label.toLowerCase()) !== -1;
    });
    neighborhoodSwitcher.append(sortedData.map(item => `<button data-val="${item.value}" type="button" class="lp-btn lp-btn--medium lp-btn--select switcher-list__item">${item.label}</button>`).join("\n"));
    if (sortedData.length) {
      initSwitcher(neighborhoodSwitcher);
      $section.find('.region-filter').show();
    }
  });
  if (priceSliderInitialized) {
    if (!priceSlider.destroy) {
      $(`#${sectionDomId} .range-slider.price-slider >.irs`).remove();
      initPriceSlider();
    }
  } else {
    initPriceSlider();
  }
  if (leaseSliderInitialized) {
    if (!leaseSlider.destroy) {
      $(`#${sectionDomId} .range-slider.lease-slider >.irs`).remove();
      initLeaseSlider();
    }
  } else {
    initLeaseSlider();
  }
  if (areaSliderInitialized) {
    if (!areaSlider.destroy) {
      $(`#${sectionDomId} .range-slider.area-slider >.irs`).remove();
      initAreaSlider();
    }
  } else {
    initAreaSlider();
  }
  function updateDropdown(select, value) {
    let $dropdown = $(select).next();
    let $dropdownToggle = $dropdown.find(".custom-select-toggle");
    let $dropdownMenu = $dropdown.find(".custom-select-menu");
    let $dropdownContent = $dropdown.find(".custom-select-content");
    let $selectedOption = $dropdownContent.find(`button[value="${value}"]`);
    function updatePlaceholder() {
      if (propertyTypes.length) {
        let placeholder = $dropdownContent.find(`button[value="${propertyTypes[0]}"]`).text();
        if (propertyTypes.length > 1) {
          placeholder += `+${propertyTypes.length - 1}`;
        }
        $dropdownToggle.html(placeholder);
      } else {
        $selectedOption = $dropdownContent.find(`button[value="All"]`);
        $dropdownToggle.html($selectedOption.html());
      }
    }
    if (!$selectedOption.length) {
      $selectedOption = $dropdownContent.find(":first-child");
    }
    if ($selectedOption.hasClass("is-disabled")) {
      return;
    }
    if ($selectedOption.val() === 'All') {
      $dropdown.find('.custom-select-item').removeClass('is-selected');
      propertyTypes = [];
    }
    if ($selectedOption.val() !== 'All') {
      $dropdown.find('.custom-select-item:first-child').removeClass('is-selected');
    }
    let elementNumber = $selectedOption.index();
    let $originalSelect = $selectedOption.closest(".custom-select").siblings("select");
    let $linkedOption = $originalSelect.find("option").eq(elementNumber);
    if (propertyTypes.includes($selectedOption.val())) {
      $selectedOption.removeClass('is-selected');
      $linkedOption.prop("selected", false);
      propertyTypes = propertyTypes.filter(val => val !== $selectedOption.val());
      updatePlaceholder();
      return;
    }
    if (!propertyTypes.includes($selectedOption.val()) && $selectedOption.val() !== 'All') {
      propertyTypes.push($selectedOption.val());
    }
    if (!$linkedOption.prop("selected")) {
      $linkedOption.prop("selected", true);
      $originalSelect.change();
      $selectedOption.addClass("is-selected");
      updatePlaceholder();
      if ($linkedOption.val()) {
        $dropdownToggle.removeClass("is-placeholder");
        $dropdown[$linkedOption.val() !== "" ? "addClass" : "removeClass"]("has-selection");
      } else {
        $dropdown.removeClass("has-selection");
        $dropdownToggle.addClass("is-placeholder");
      }
    }
  }
  function initPriceSlider() {
    priceSlider.ionRangeSlider({
      type: "double",
      skin: "round",
      grid: false,
      force_edges: false,
      hide_min_max: true,
      hide_from_to: false,
      block: false,
      prettify: function (val) {
        return window.luxuryPresence.formatSliderPriceRange(val, {
          min: priceMin,
          max: priceMax
        }, "$", {
          lowPrefix: "<",
          highSuffix: "+"
        });
      }
    });
  }
  function initLeaseSlider() {
    leaseSlider.ionRangeSlider({
      type: "double",
      skin: "round",
      grid: false,
      force_edges: false,
      hide_min_max: true,
      hide_from_to: false,
      block: false,
      prettify: function (val) {
        return window.luxuryPresence.formatSliderPriceRange(val, {
          min: priceMinLease,
          max: priceMaxLease
        }, "$", {
          lowPrefix: "<",
          highSuffix: "+"
        });
      }
    });
  }
  function initAreaSlider() {
    areaSlider.ionRangeSlider({
      type: "double",
      skin: "round",
      grid: false,
      force_edges: false,
      hide_min_max: true,
      hide_from_to: false,
      block: false,
      prettify: function (val) {
        return window.luxuryPresence.formatSliderAreaRange(val, {
          min: 500,
          max: 10000
        }, "Sq.Ft.", {
          lowPrefix: "<",
          highSuffix: "+"
        });
      }
    });
  }
  function convertSelectToDropdown(selectItem) {
    let customDropdown = `
    <div class="custom-select" role="presentation">
    <button class="custom-select-toggle" type="button" aria-haspopup="true" aria-expanded="false"></button>
    <div class="custom-select-menu">
    <div class="custom-select-content">
    </div>
    </div>
    </div>`;
    $(customDropdown).insertAfter(selectItem);
    let $dropdown = $(selectItem).next();
    let $dropdownToggle = $dropdown.find(".custom-select-toggle");
    let $dropdownMenu = $dropdown.find(".custom-select-menu");
    let $dropdownContent = $dropdown.find(".custom-select-content");
    $dropdownToggle.addClass($(selectItem).attr("class")).removeClass("dropdown-select");
    $dropdownToggle.attr("id", $(selectItem).attr("id") + "custom");
    $dropdownToggle.attr("data-name", $(selectItem).attr("name"));
    $dropdownMenu.attr("aria-labelledby", $dropdownToggle.attr("id"));
    appendOptionButtons(selectItem, $dropdownContent);
    $(selectItem).removeClass().addClass("sr-only");
    $(selectItem).on("focus", function () {
      showSelectMenu($dropdownMenu[0]);
      $dropdownToggle.focus();
    });
    var toggleText = $(selectItem).find(":selected").first().text() || $(selectItem).children().first().text();
    $dropdownToggle.addClass("is-placeholder").html(toggleText);
    $dropdown.on("click", ".custom-select-item", function (e) {
      updateDropdown($(this).closest(".lp-input-group").find("select"), $(this).attr("value"));
    });
    function convertOptionToButton(option) {
      var optionText = $(option).text();
      var optionValue = $(option).attr("value") || $(option).text();
      var optionIsDisabled = $(option).prop("disabled");
      var outputButton = `<button value="${optionValue}" class="custom-select-item" type="button" ${optionIsDisabled ? "disabled" : ""}>${optionText}</button>`;
      return outputButton;
    }
    function appendOptionButtons(selectItem, appendTarget) {
      $(selectItem).find("option").each(function () {
        let currentButton = convertOptionToButton(this);
        $(appendTarget).append(currentButton);
      });
    }
    function showSelectMenu(selectMenu) {
      var customSelect = $(selectMenu).closest(".custom-select")[0];
      $(customSelect).addClass("open");
      $(selectMenu).slideDown();
    }
    $dropdown.on("click", ".custom-select-toggle", function (e) {
      var $customSelect = $(this).closest(".custom-select");
      var selectMenu = $customSelect.find(".custom-select-menu")[0];
      if ($customSelect.hasClass("open")) {
        closeSelectMenu(selectMenu);
      } else {
        showSelectMenu(selectMenu);
      }
    });
    $(document.body).on("click", function (e) {
      if ($(e.target).closest("form").length < 1 && $(`#${sectionDomId} .custom-select`).hasClass("open")) {
        $(`#${sectionDomId} .custom-select.open`).each(function () {
          var selectMenu = $(this).find(".custom-select-menu")[0];
          closeSelectMenu(selectMenu);
        });
        filters.removeClass("visible");
      }
      if ($(e.target).closest(".filters").length < 1 && filters.hasClass("visible") && $(e.target).closest(".js-filters-btn").length < 1) {
        hideFilterModal();
      }
    });
  }
  function closeSelectMenu(selectMenu) {
    var customSelect = $(selectMenu).closest(".custom-select")[0];
    $(customSelect).removeClass("open");
    $(selectMenu).slideUp();
  }
  function destroyCustomSelects(selectItem) {
    let selectClasses = $(selectItem).find(".custom-select-toggle").removeClass("custom-select-toggle").removeClass("is-placeholder").addClass("dropdown-select").attr("class");
    $(selectItem).prev("select").removeClass().addClass(selectClasses);
    $(selectItem).remove();
  }
  $section.find(".dropdown-select:not([name='neighborhood-select'])").each(function () {
    convertSelectToDropdown(this);
  });
  $section.find("form").on("reset", function () {
    $(this).find(".custom-select").each(function () {
      let linkedSelect = $(this).siblings("select");
      $(this).find(".custom-select-toggle").text(linkedSelect.children().last()[0].innerText);
      $(this).find(".custom-select-item").removeClass("is-selected");
    });
  });
  const changeEvent = new Event("change");
  if (bedroomSwitcher.length) initSwitcher(bedroomSwitcher);
  if (bathroomSwitcher.length) initSwitcher(bathroomSwitcher);
  if (leaseSwitcher.length) initSwitcher(leaseSwitcher, true);
  if (leaseMainSwitcher.length) initSwitcher(leaseMainSwitcher, true);
  function initSwitcher(switcher) {
    let dispatch = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    switcher.find("button").on("click", function (event) {
      const switcherName = $(this).parent()[0].dataset.name;
      const switcher = switcherName ? $section.find(`.js-switcher[data-name=${switcherName}]`) : $(this).parent();
      updateSwitcher(switcher, this.dataset.val);
      if (switcherName === "lease") updateRentSwitcher(this);
      if (dispatch) $(this).parent()[0].dispatchEvent(changeEvent);
    });
  }
  function updateSwitcher(switcher, value) {
    switcher.find(".active").removeClass("active");
    const active = switcher.find(`[data-val=${value}]`);
    if (active.length) active.addClass("active");else switcher.find(":first-child").addClass("active");
  }
  function getSwitcherValue(switcher) {
    const active = switcher.find('.active');
    let value = null;
    if (active.length) value = active[0].dataset.val;
    if (value == "-1") value = null;
    return value;
  }
  function updateRentSwitcher(switcher) {
    priceSlider.data("ionRangeSlider").reset();
    leaseSlider.data("ionRangeSlider").reset();
    if (switcher.dataset.val === "1") {
      priceSliderWrapper.hide();
      leaseSliderWrapper.show();
    } else {
      leaseSliderWrapper.hide();
      priceSliderWrapper.show();
    }
  }
  function setOpenHouses() {
    const $openDates = $section.find(".js-open-date");
    const getDate = date => {
      return date.getMonth() + 1 + '/' + date.getDate();
    };
    const getTime = date => {
      let hours = date.getHours();
      if (hours > 12) {
        hours -= 12;
      }
      let time = `${hours}:${date.getMinutes() > 9 ? date.getMinutes() : '0' + date.getMinutes()}`;
      if (date.getHours() > 11) time += "PM";else time += "AM";
      return time;
    };
    $openDates.each(function () {
      if (this.dataset.start && this.dataset.end) {
        let startDate = this.dataset.start;
        let endDate = this.dataset.end;
        if (this.dataset.timezone) {
          startDate = new Date(this.dataset.start).toLocaleString("en-US", {
            timeZone: this.dataset.timezone
          });
          endDate = new Date(this.dataset.end).toLocaleString("en-US", {
            timeZone: this.dataset.timezone
          });
        }
        const date = new Date(startDate);
        const openHouseDate = getDate(date);
        const time1 = getTime(date);
        const date2 = new Date(endDate);
        const time2 = getTime(date2);
        this.innerText = `OPEN HOUSE: ${openHouseDate} ${time1} - ${time2}`;
      } else $(this).hide();
    });
  }
  var dataRenderedEvent = new Event("dataRendered");
  dataContainer[0].addEventListener("dataRendered", function (event) {
    setOpenHouses();
  });
  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.type === 'childList') {
        dataContainer[0].dispatchEvent(dataRenderedEvent);
      }
    });
  });
  observer.observe(dataContainer[0], {
    childList: true
  });
})('section-02d3031e-cf2b-47f6-9455-c7a67dd3539e', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {})('section-011ec1c8-c6f6-482c-a74d-e3f21b5c6384', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  const opening = document.querySelector(".opening-with-search");
  window.luxuryPresence.mapApiLoader.load().then(() => {
    const $section = $('#' + sectionDomId);
    const $imageSlider = $section.find('.js-imageGallery');
    const $arrowsContainer = $section.find('.opening-with-search');
    $imageSlider.slick({
      arrows: true,
      dots: false,
      prevArrow: "<button class='lp-arrow lp-arrow--prev lp-arrow--light'></button>",
      nextArrow: "<button class='lp-arrow lp-arrow--next lp-arrow--light'></button>",
      appendArrows: $arrowsContainer,
      autoplay: true,
      useCSS: false,
      autoplaySpeed: 5000,
      responsive: [{
        breakpoint: 768,
        settings: {
          arrows: false
        }
      }]
    });
    const $searchWrapper = $section.find('.search-wrapper');
    if (!$searchWrapper.length) {
      return;
    }
    const searchMls = $searchWrapper[0].dataset.searchMls === 'true';
    const searchProperties = $searchWrapper[0].dataset.searchProperties === 'true';
    const searchPlaces = searchMls;
    const showNeighborhoods = searchMls;
    const searchNearEnabled = searchMls;
    const $searchInput = $section.find('.search-input');
    const $searchResults = $section.find('.search-results');
    const $resultsContainer = $section.find('.results-container');
    const $loader = $section.find('.search-in-progress');
    const $predefined = $section.find('.predefined-links');
    const $searchBtn = $section.find('.search-button');
    const $leaseFalseButton = $section.find('.jsLeaseFalse');
    const $leaseTrueButton = $section.find('.jsLeaseTrue');
    const $nextSection = $section.next();
    const fixZIndex = $nextSection.length && parseInt($nextSection.css('z-index')) || 1;
    const searchDelay = 300;
    const maxPlaces = 3;
    const maxMls = 5;
    const leaseFilter = $leaseFalseButton.length > 0 && $leaseTrueButton.length > 0;
    const service = new google.maps.places.AutocompleteService();
    const geocoder = new google.maps.Geocoder();
    var keyword;
    var leasePropertyState = false;
    var leasePropertySearched;
    var searchActive = false;
    var isLoading = false;
    function showSearchResults() {
      searchActive = true;
      updateSearchDisplay();
    }
    function hideSearchResults() {
      searchActive = false;
      updateSearchDisplay();
    }
    function showLoading() {
      isLoading = true;
      updateSearchDisplay();
    }
    function hideLoading() {
      isLoading = false;
      updateSearchDisplay();
    }
    function updateSearchDisplay() {
      if (leaseFilter) {
        if (leasePropertyState) {
          $leaseTrueButton.addClass('active');
          $leaseFalseButton.removeClass('active');
        } else {
          $leaseFalseButton.addClass('active');
          $leaseTrueButton.removeClass('active');
        }
      }
      if (!searchActive) {
        $searchResults.removeClass('show');
        $searchResults.css('height', '0');
        if (fixZIndex) {
          $section.css('z-index', '');
        }
        return;
      }
      var hasResults = !!$resultsContainer.html();
      var hasPredefined = $predefined.find('a:not(.not-processed)').length > 0;
      if (hasResults) {
        $predefined.addClass('not-visible');
        $loader.addClass('not-visible');
        $resultsContainer.removeClass('not-visible');
      } else if (isLoading) {
        $resultsContainer.addClass('not-visible');
        $predefined.addClass('not-visible');
        $loader.removeClass('not-visible');
      } else if (hasPredefined) {
        $resultsContainer.addClass('not-visible');
        $loader.addClass('not-visible');
        $predefined.removeClass('not-visible');
      } else {
        $resultsContainer.addClass('not-visible');
        $loader.addClass('not-visible');
        $predefined.addClass('not-visible');
      }
      var height = 0;
      height += $predefined[0].getBoundingClientRect().height;
      height += $resultsContainer[0].getBoundingClientRect().height;
      height += $loader[0].getBoundingClientRect().height;
      if (height > 0) {
        if (fixZIndex) {
          $section.css('z-index', '' + (fixZIndex + 1));
        }
        $searchResults.addClass('show');
      } else {
        if (fixZIndex) {
          $section.css('z-index', '');
        }
        $searchResults.removeClass('show');
      }
      $searchResults.css('height', height + 'px');
    }
    function clearSelection() {
      $searchResults.find('.selected-link').removeClass('selected-link');
    }
    function moveSelection(up) {
      var $cont = $resultsContainer.html() ? $resultsContainer : $predefined;
      var $links = $cont.find('.results-link');
      if (!$links.length) {
        return;
      }
      var idx = -1;
      $links.each(function (i) {
        if (idx === -1 && $(this).is('.selected-link')) {
          idx = i;
        }
      });
      var newIdx;
      if (up) {
        newIdx = idx - 1;
        if (newIdx < 0) {
          newIdx = $links.length - 1;
        }
      } else {
        newIdx = idx + 1;
        if (newIdx > $links.length - 1) {
          newIdx = 0;
        }
      }
      if (newIdx !== idx) {
        $searchResults.find('.selected-link').removeClass('selected-link');
        $($links.get(newIdx)).addClass('selected-link');
      }
    }
    var newSearchTimer;
    function inputChanged(ev) {
      if (ev.which === 38) {
        ev.preventDefault();
        moveSelection(true);
        return false;
      }
      if (ev.which === 40) {
        ev.preventDefault();
        moveSelection();
        return false;
      }
      if (ev.which === 13) {
        $lnk = $searchResults.find('.selected-link');
        if ($lnk.length) {
          $lnk[0].click();
          hideSearchResults();
        } else {
          $searchBtn.click();
        }
      }
      window.clearTimeout(newSearchTimer);
      newSearchTimer = window.setTimeout(startSearch, searchDelay);
    }
    function startSearch() {
      const term = $searchInput.val();
      if (term === keyword && leasePropertySearched === leasePropertyState) {
        return;
      }
      leasePropertySearched = leasePropertyState;
      keyword = term;
      if (term) {
        doSearch(term, leasePropertySearched);
      } else {
        setResults(null);
      }
    }
    function mlsSearch(term, leaseProperty) {
      var query = {
        keyword_search: term,
        limit: maxMls
      };
      if (leaseFilter && leaseProperty) {
        query.lease_property = true;
      }
      return superagent.get(window.location.protocol + '//' + window.location.host + '/home-search/listings.json').query(query).then(function (res) {
        if (!Array.isArray(res.body)) {
          return [];
        }
        return res.body.map(function (item) {
          return {
            id: item.id,
            display_address: [item.address_1, item.city, [item.state, item.postal_code].filter(function (i) {
              return i;
            }).join(' ')].filter(function (i) {
              return i;
            }).join(', ')
          };
        });
      }, function (e) {
        console.log(e);
        return [];
      });
    }
    function resolveGeoBounds(placeId, description, terms) {
      return new Promise(function (resolve, reject) {
        geocoder.geocode({
          'placeId': placeId
        }, function (results, status) {
          if (status != 'OK') {
            return resolve(null);
          }
          var result = results[0];
          var bounds = new google.maps.LatLngBounds();
          bounds.extend(result.geometry.viewport.getSouthWest());
          bounds.extend(result.geometry.viewport.getNorthEast());
          result.geometry.bounds = bounds.toJSON();
          var placeUrl = window.luxuryPresence.makeMlsLink(result);
          return resolve({
            placeUrl: placeUrl,
            description: description,
            cityName: terms[0].value,
            stateName: terms[1].value
          });
        });
      });
    }
    function resolveAutocomplete(term, deeper) {
      var request = {
        input: term,
        componentRestrictions: {
          country: 'us'
        },
        types: deeper ? ['geocode'] : ['(regions)'],
        limit: 1
      };
      return new Promise(function (resolve, reject) {
        service.getPlacePredictions(request, function (results, status) {
          if (status !== google.maps.places.PlacesServiceStatus.OK) {
            resolve(null);
            return;
          }
          if (!Array.isArray(results)) {
            resolve(null);
            return;
          }
          if (deeper) {
            var allowedTypes = {
              'neighborhood': true,
              'administrative_area_level_3': true,
              'administrative_area_level_4': true,
              'administrative_area_level_5': true,
              'sublocality_level_1': true,
              'sublocality_level_2': true,
              'sublocality_level_3': true
            };
            results = results.filter(function (res) {
              return res.types.find(t => allowedTypes[t]);
            });
          }
          if (!results.length) {
            resolve(null);
            return;
          }
          resolve(results);
        });
      });
    }
    var placesResult = {};
    function placesSearch(term, ignoreInput) {
      if (placesResult.term !== term) {
        placesResult = {
          term: term,
          result: resolveAutocomplete(term).then(function (results) {
            if (!ignoreInput && term !== keyword) {
              return null;
            }
            if (ignoreInput && !results) {
              return resolveAutocomplete(term, true);
            }
            return results;
          }).then(function (results) {
            if (!ignoreInput && term !== keyword) {
              return [];
            }
            if (!results) {
              return [];
            }
            var geoResultPromises = results.map(function (result) {
              return resolveGeoBounds(result.place_id, result.description, result.terms);
            });
            return Promise.all(geoResultPromises).then(function (geoLinks) {
              return geoLinks.filter(function (i) {
                return i;
              }).slice(0, maxPlaces);
            });
          })
        };
      }
      return placesResult.result;
    }
    function propertiesSearch(term, leaseProperty) {
      var payload = {
        companyId: window.luxuryPresence.defaults.companyId,
        search: term,
        offset: 0,
        limit: 6,
        statusIds: ["5f528253-abb7-484e-95c3-330269ac1105", "959c11cf-8655-4f91-874c-292b0ab7ea6b", "a0012964-4f51-4430-abf8-6547c5ab6441", "df04ccbe-4621-4140-a504-ee1a17430bb7", "88b4ace6-f39b-4b25-a051-8f6dba976833", "96031d77-bbe5-4de3-90d8-1e4e70de8ca8"]
      };
      if (leaseFilter) {
        payload.leaseProperty = !!leaseProperty;
      }
      return superagent.post(window.luxuryPresence.defaults.apiGatewayUrl + '/graphql').send({
        query: window.luxuryPresence.defaults.gql.properties,
        variables: payload
      }).then(function (res) {
        return (res.body.data || {}).properties || [];
      }, function (err) {
        return [];
      });
    }
    function doSearch(term, leaseProperty) {
      showLoading();
      Promise.all([searchMls ? mlsSearch(term, leaseProperty) : [], searchPlaces ? placesSearch(term) : [], searchProperties ? propertiesSearch(term, leaseProperty) : []]).then(function (res) {
        if (term !== keyword) {
          return;
        }
        setResults(res[0], res[1], res[2], leaseProperty);
      });
    }
    function makeResultsBlockHtml(title, links) {
      if (!links || !links.length) {
        return '';
      }
      var html = '<div class="results-block">';
      html += '<div class="results-block-title">';
      if (searchNearEnabled) {
        html += '<div class="search-near-container"><a class="search-near lp-link lp-link--light">Search Near Me</a></div>';
      }
      html += '<div class="results-title-label">' + title + '</div></div>';
      html += links.join('') + '</div>';
      return html;
    }
    function setResults(mlsResults, placesResults, propertiesResults, leaseProperty) {
      clearSelection();
      hideLoading();
      if (!mlsResults) {
        $resultsContainer.html('');
        updateSearchDisplay();
        return;
      }
      if (!mlsResults.length && !placesResults.length && !propertiesResults.length) {
        $resultsContainer.html('<div class="nothing-found">No results found</div>');
        updateSearchDisplay();
        return;
      }
      var propertiesHtml = makeResultsBlockHtml('Featured Properties', propertiesResults.map(function (result) {
        return `<a href="/properties/${result.slug}" class="results-link">${result.privateAddress ? result.name : result.fullAddress}</a>`;
      }));
      var placesHtml = makeResultsBlockHtml('Locations', placesResults.map(function (result) {
        return `<a class="results-link" href="${result.placeUrl}${leaseProperty ? '&lease_property=true' : ''}&cityName=${result.cityName}&stateName=${result.stateName}">${result.description}</a>`;
      }));
      var mlsHtml = makeResultsBlockHtml('Address', mlsResults.map(function (result) {
        return `<a href="/home-search/listings/${result.id}" class="results-link">${result.display_address}</a>`;
      }));
      $resultsContainer.html(propertiesHtml + placesHtml + mlsHtml);
      updateSearchDisplay();
    }
    function searchBtnClicked() {
      var resultsBlockHref = $("#" + sectionDomId + " .results-block .results-link").attr("href");
      const term = $searchInput.val();
      if (!term) {
        return;
      }
      if (searchMls) {
        window.location.href = resultsBlockHref;
        return;
      }
      if (searchProperties) {
        window.location.href = "/properties/sale";
      }
    }
    var neighborhoods = null;
    function fetchNeighborhoods() {
      var url = window.luxuryPresence.defaults.apiGatewayUrl;
      var gqlQuery = 'query ($companyId: String, $offset: Int, $limit: Int) {' + 'neighborhoods (companyId: $companyId, offset: $offset, limit: $limit) {id, name, mlsLink, googlePlaceData}}';
      var payload = {};
      payload.offset = 0;
      payload.limit = 100;
      payload.companyId = window.luxuryPresence.defaults.companyId;
      return superagent.post(url + '/graphql').withCredentials().send({
        query: gqlQuery,
        variables: payload
      }).then(function (res) {
        neighborhoods = res.body.data && res.body.data.neighborhoods;
        if (neighborhoods && !neighborhoods.length) {
          neighborhoods = null;
        }
      });
    }
    function setPredefinedNeighborhoods() {
      return fetchNeighborhoods().then(function () {
        if (!neighborhoods) {
          return;
        }
        var leaseProperty = leaseFilter && leasePropertyState;
        var placesHtml = makeResultsBlockHtml('Locations', neighborhoods.map(function (item) {
          return `<a class="results-link" href="${item.mlsLink}${leaseProperty ? '&lease_property=true' : ''}">${item.googlePlaceData && item.googlePlaceData.formatted_address || item.name}</a>`;
        }));
        $predefined.html(placesHtml);
        updateSearchDisplay();
      });
    }
    if (showNeighborhoods) {
      setPredefinedNeighborhoods();
    }
    $searchInput.on('focus', showSearchResults);
    $searchInput.on('keyup focus', inputChanged);
    $searchResults.on('mouseenter', '.results-link', function (ev) {
      clearSelection();
    });
    $searchBtn.on('click', searchBtnClicked);
    $leaseFalseButton.on('click', function () {
      if (leasePropertyState) {
        leasePropertyState = false;
        if (showNeighborhoods) {
          setPredefinedNeighborhoods();
        }
        updateSearchDisplay();
        setResults(null);
        startSearch();
      }
    });
    $leaseTrueButton.on('click', function () {
      if (!leasePropertyState) {
        leasePropertyState = true;
        if (showNeighborhoods) {
          setPredefinedNeighborhoods();
        }
        updateSearchDisplay();
        setResults(null);
        startSearch();
      }
    });
    function createPolygonUrl(center, radius, n) {
      var step = Math.PI * 2 / n;
      var angle = 0 - step / 2;
      var points = [];
      var kx = 1.0 / Math.cos(center[1] * Math.PI / 180);
      for (var i = 0; i < n; i++) {
        points.push('[' + (center[0] + radius * Math.sin(angle) * kx).toFixed(5) + ',' + (center[1] - radius * Math.cos(angle)).toFixed(5) + ']');
        angle += step;
      }
      points.push(points[0]);
      var str = '[[' + points.join(',') + ']]';
      return '&polygon=' + encodeURIComponent(str);
    }
    function makeNearMeUrl(center, leaseProperty) {
      var url = '/home-search/listings?search_type=envelope';
      if (leaseProperty) {
        url += '&lease_property=true';
      }
      var distance = 0.11;
      var lat = center[1];
      var lng = center[0];
      url += '&south=' + (lat - distance);
      url += '&north=' + (lat + distance);
      url += '&west=' + (lng - distance);
      url += '&east=' + (lng + distance);
      url += createPolygonUrl(center, distance, 54);
      return url;
    }
    var $locMsg = null;
    $section.on('click', '.search-near', function () {
      showLoading();
      navigator.geolocation.getCurrentPosition(function (position) {
        hideLoading();
        hideSearchResults();
        if (!position || !position.coords || !position.coords.latitude || !position.coords.longitude) {
          showLocationMessage('Unknown Location', '<p>Getting position of your device failed.</p><p>You can type your address manually in the search field</p>');
          return;
        }
        var url = makeNearMeUrl([position.coords.longitude, position.coords.latitude], leaseFilter && leasePropertyState);
        var link = document.createElement('a');
        link.href = url;
        link.class = 'lp-visually-hidden';
        $section[0].appendChild(link);
        link.click();
        setTimeout(function () {
          $section[0].removeChild(link);
        }, 100);
      }, function (geoError) {
        hideLoading();
        hideSearchResults();
        var title = 'Unknown Location';
        var msg;
        if (geoError.code === 1) {
          msg = '<p>To be able to search near you we need to know your current location.</p><p>If you don\'t want to give access to your device\'s location, you can type your address in the search field</p>';
        } else {
          msg = '<p>Getting position of your device failed.</p><p>You can type your address manually in the search field</p>';
        }
        showLocationMessage(title, msg);
      });
    });
    var locHideTimer = null;
    function showLocationMessage(title, message) {
      clearTimeout(locHideTimer);
      if (!$locMsg) {
        var html = `<div class="loc-msg-backdrop">
        <div class="loc-msg-wrap">
        <div class="loc-msg-modal">
        <div class="loc-msg-close"></div>
        <h4 class="loc-msg-title lp-h4"></h4>
        <div class="loc-msg-container"></div>
        </div>
        </div>
        </div>
        `;
        $locMsg = $(html);
        $locMsg.on('click', hideLocationMessage);
        $section.append($locMsg);
      }
      $locMsg.find('.loc-msg-container').html(message);
      $locMsg.find('.loc-msg-title').html(title);
      setTimeout(function () {
        if ($locMsg) {
          $section.addClass('visible-loc-msg');
        }
      });
    }
    function hideLocationMessage() {
      $section.removeClass('visible-loc-msg');
      locHideTimer = setTimeout(function () {
        $locMsg.remove();
        $locMsg = null;
      }, 400);
    }
    function outsideClickHandler(e) {
      if ($searchWrapper.find($(e.target)).length > 0) {
        return;
      }
      hideSearchResults();
    }
    $(document).on('click', outsideClickHandler);
    if ('geolocation' in navigator) {
      $searchWrapper.removeClass('search-near-hidden');
    }
    updateSearchDisplay();
  });
})('section-e684c59e-ddb2-4f8d-88f4-3fdfbc11d0c5', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId, options) {
  let section = null;
  switch (sectionDomId) {
    case 'NAVBAR':
      section = document.querySelector('body > nav, #global-navbar');
      break;
    case 'FOOTER':
      section = document.querySelector('body > footer, #global-footer');
      break;
    case 'SIDEMENU':
      section = document.querySelector('body > div.sidemenu, #global-sidemenu');
      break;
    case 'CONTACT':
      section = document.querySelector('#modal-global-contact-us');
      break;
    case 'MOBILE_CONTACT':
      section = document.querySelector('body > div.mobile-contact-wrapper, #global-mobile-contact');
      break;
    case 'SUBSCRIBE':
      // Subscribe Not Implemented
      section = null;
      break;
    case 'ACCOUNT':
      // Account Not Implemented
      section = null;
      break;
    default:
      section = document.querySelector('#' + sectionDomId);
  }
  if (!section) {
    return;
  }

  // Where content / items are rendered
  const dataContainer = section.querySelector('.data-container');
  if (!dataContainer) {
    // no place to render items = no need to query server or do anything else
    return;
  }
  let variables = options.variables || {};

  // Some variables in options may not have been injected - remove
  Object.keys(variables).forEach(function (variableName) {
    if (typeof variables[variableName] === 'string' && variables[variableName].match(/^{{.*}}$/)) {
      delete variables[variableName];
    }
  });

  // Merge page query variables
  if (options.usePageResource) {
    variables = {
      ...variables,
      ...window.luxuryPresence.config.pageMeta.pageQueryVariables[options.resource]
    };
  }

  // Pagination Executes on a Numbered Pagination Container
  //  Or via a load more button
  let mode = 'BUTTONLESS_PAGINATION';
  const container = section.querySelector('.pagination-container');
  const loadMoreButton = section.querySelector(options?.loadMoreSelector);
  if (container) {
    mode = 'NUMBERED_PAGINATION';
  }
  if (loadMoreButton) {
    mode = 'LOAD_MORE_BUTTON';
  }
  let searchContainer = section.querySelector('.search-container');
  const hidePaginationOnFirstPage = options.hidePaginationOnFirstPage || false;
  const eventPrefix = '__pagination-';
  const searchFormParams = options.searchFormParams || (options.resource === 'properties' ? [{
    param: 'neighborhoodId',
    urlKey: 'neighborhood'
  }, {
    param: 'search',
    urlKey: 'search'
  }, {
    param: 'salesPriceGTE',
    urlKey: 'pricemin',
    formKey: 'priceMin',
    type: 'int'
  }, {
    param: 'salesPriceLTE',
    urlKey: 'pricemax',
    formKey: 'priceMax',
    type: 'int'
  }, {
    param: 'livingSpaceSizeGTE',
    urlKey: 'areamin',
    formKey: 'areaMin',
    type: 'int'
  }, {
    param: 'livingSpaceSizeLTE',
    urlKey: 'areamax',
    formKey: 'areaMax',
    type: 'int'
  }] : []);

  // Total entries - initialized in first render
  let totalNumber = 0;
  const DefaultSearchParams = {
    page: 1
  };
  searchFormParams.forEach(function (formParam) {
    DefaultSearchParams[formParam.formKey || formParam.param] = null;
  });
  let searchParams = {
    ...DefaultSearchParams
  };
  const offset = options.variables?.offset || 0;
  let scrollTarget = options.scrollTargetSelector ? section.querySelector(options.scrollTargetSelector) || section : section;
  let scrollOffset = (parseInt(options.scrollOffset, 10) || 0) ?? 100;

  // entries of per page
  // when query variables for a given section would't be filled options.pageSize can store
  // template string, ex: "{{variables.limit}}", below code handles that case and set 9 as a default value
  let pageSize = parseInt(options.pageSize, 10) || 9;

  // Adding mobile pageRange support
  var NARROW_BREAKPOINT = 600;
  var mobileBreakpoint = options.mobileBreakpoint > 0 ? options.mobileBreakpoint : NARROW_BREAKPOINT;
  var paginationMql = window.matchMedia(`(max-width: ${mobileBreakpoint}px)`);

  // Page range (pages on both sides of the current page)
  var mobilePageRange = options.mobilePageRange > 0 ? options.mobilePageRange : 0;
  var desktopPageRange = options.pageRange >= 0 ? options.pageRange : 2;
  var pageRange = paginationMql.matches ? mobilePageRange : desktopPageRange;

  // Whether to display the 'Previous' button
  var showPrevious = true;

  // Whether to display the 'Next' button
  var showNext = true;

  // Whether to display the page buttons
  var showPageNumbers = true;

  // 'Previous' text
  var prevText = options.prevText || '&laquo;';

  // 'Next' text
  var nextText = options.nextText || '&raquo;';

  // Ellipsis text
  var ellipsisText = '&hellip;';
  var classPrefix = 'paginationjs';

  // Default active class
  var activeClassName = 'active';

  // Default disable class
  var disableClassName = 'disabled';

  // Pagination element's position in the container
  var position = 'bottom';

  // Whether to trigger pagination at initialization
  var triggerPagingOnInit = !options.skipInitialLoad;
  var showFirstOnEllipsisShow = true;
  var showLastOnEllipsisShow = true;

  // Instantiated in init()
  var el = null;

  // Controls scrollTop logic
  var firstRender = true;
  var renderBySearch = false;
  var disabled = false;

  // Pagination script class selector
  var paginationScriptSelector = options.paginationPartialName ? `.${options.paginationPartialName}` : '.pagination-script';

  // Property Specific Image Override if No Image
  var propertyPlaceholderImage = window.luxuryPresence.defaults.propertyPlaceholderImage;

  // Construct template
  var templateHTML = section.querySelector(`script${paginationScriptSelector}`)?.innerHTML || '';
  var template = Handlebars.compile(templateHTML);

  // Initialize
  init();
  function init() {
    Object.assign(searchParams, window.luxuryPresence.pagination.deserializeParams(searchFormParams, sectionDomId));

    // Append/prepend pagination element to the pagination container
    if (mode === 'NUMBERED_PAGINATION') {
      el = document.createElement('div');
      el.className = 'paginationjs';
      container[position === 'bottom' ? 'append' : 'prepend'](el);
    }
    if (searchContainer) {
      initSearchContainer({
        fetchNeighborhoods: searchContainer.dataset.fetchNeighborhoods === 'true',
        fetchPostCategories: searchContainer.dataset.fetchPostCategories === 'true',
        fetchOffices: searchContainer.dataset.fetchOffices === 'true',
        fetchRentalRates: searchContainer.dataset.fetchRentalRates === 'true'
      }, function () {
        syncSearchFormState(searchParams);
      });
    }

    // Bind events
    observer();
  }
  function syncSearchFormState(params) {
    searchContainer.dispatchEvent(new CustomEvent('sync', {
      detail: params
    }));
  }
  function initSearchContainer(options, done) {
    var promises = [];
    if (options.fetchNeighborhoods) {
      promises.push(fetchAllNeighborhoods(function (neighborhoods) {
        searchContainer.dispatchEvent(new CustomEvent('neighborhoods-data', {
          detail: {
            data: neighborhoods.map(function (item) {
              return {
                value: item.id,
                label: item.name
              };
            })
          }
        }));
      }));
    }
    if (options.fetchPostCategories) {
      promises.push(fetchPostCategories(function (categories) {
        searchContainer.dispatchEvent(new CustomEvent('post-categories-data', {
          detail: {
            data: categories
          }
        }));
      }));
    }
    if (options.fetchOffices) {
      promises.push(fetchOffices(function (offices) {
        searchContainer.dispatchEvent(new CustomEvent('offices-data', {
          detail: {
            data: offices
          }
        }));
      }));
    }
    if (options.fetchRentalRates) {
      promises.push(fetchAllRentalRates(function (rentalRates) {
        searchContainer.dispatchEvent(new CustomEvent('rental-rates-data', {
          detail: {
            data: rentalRates
          }
        }));
      }));
    }
    if (promises.length > 0) {
      Promise.all(promises).then(function () {
        done();
      });
    } else {
      // element's custom code is not executed yet, so we're scheduling callback to after element's code
      setTimeout(done);
    }
  }
  function fetchAllNeighborhoods(done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var gqlQuery = 'query ($companyId: String, $withProperties: NeighborhoodPropertiesFilter, $withBlogPosts: NeighborhoodBlogPostsFilter, $offset: Int, $limit: Int) {' + 'neighborhoods (companyId: $companyId, withProperties: $withProperties, withBlogPosts: $withBlogPosts, offset: $offset, limit: $limit) {id, name}}';
    var payload = {};
    payload.offset = 0;
    payload.limit = 100;
    payload.companyId = variables.companyId;
    if (options.resource === 'properties') {
      payload.withProperties = {
        active: true
      };
      ['agentIds', 'tag', 'propertyTypeId', 'statusIds', 'architectureStyle', 'lifestyle', 'salesPriceGTE', 'salesPriceLTE', 'leasePriceGTE', 'leasePriceLTE', 'livingSpaceSizeGTE', 'livingSpaceSizeLTE', 'bathCountGTE', 'bathCountLTE', 'bedroomCountGTE', 'bedroomCountLTE', 'bathCountGTE', 'bathCountLTE', 'bedroomCountGTE', 'bedroomCountLTE', 'featuredListing', 'leaseProperty', 'neighborhoodId', 'developmentId', 'openHouse'].forEach(function (field) {
        if (variables[field] !== undefined && variables[field] !== null) {
          payload.withProperties[field] = variables[field];
        }
      });
    }
    if (options.resource === 'posts') {
      payload.withBlogPosts = {
        active: true
      };
      ['search', 'postStatusId', 'featured', 'categoryId', 'categoryIds', 'neighborhoodId', 'slug'].forEach(function (field) {
        if (variables[field] !== undefined && variables[field] !== null) {
          payload.withBlogPosts[field] = variables[field];
        }
      });
    }
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      var items = res.body.data && res.body.data.neighborhoods || [];
      done(items, items.length);
    });
  }
  function fetchPostCategories(done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var featured = options.resource === 'posts' && !!variables.featured;
    var gqlQuery = 'query ($companyId: String, $offset: Int, $limit: Int) {' + 'postCategories (companyId: $companyId, offset: $offset, limit: $limit ' + (featured ? ' withFeaturedPublishedOnly: true' : ' withPublishedOnly: true') + ') {id, name, publishedCount, featuredPublishedCount}}';
    var payload = {};
    payload.offset = 0;
    payload.limit = 100;
    payload.companyId = variables.companyId;
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      var items = res.body.data && res.body.data.postCategories || [];
      done(items.map(function (item) {
        item.count = featured ? item.featuredPublishedCount : item.publishedCount;
        return item;
      }), items.length);
    });
  }
  function fetchOffices(done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var gqlQuery = 'query ($companyId: String, $offset: Int, $limit: Int) {' + 'offices (companyId: $companyId, offset: $offset, limit: $limit) {' + 'id, name, tags}}';
    var payload = {
      offset: 0,
      limit: 100,
      companyId: variables.companyId
    };
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      var items = res.body.data && res.body.data.offices || [];
      done(items, items.length);
    });
  }
  function fetchAllRentalRates(done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var gqlQuery = 'query ($companyId: String, $offset: Int, $limit: Int) {' + 'rentalRates (companyId: $companyId, offset: $offset, limit: $limit) {rentalRateId, label}}';
    var payload = {
      offset: 0,
      limit: 100,
      companyId: variables.companyId
    };
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      var items = res.body.data && res.body.data.rentalRates || [];
      done(items, items.length);
    }).catch(function (err) {
      console.error('Error fetching rental rates:', err);
      done([], 0);
    });
  }
  function fetchData(params, done) {
    var url = options.url || window.luxuryPresence.defaults.apiGatewayUrl;
    var resource = options.resource;
    var gqlQuery = options.query || window.luxuryPresence.defaults.gql[resource];
    var payload = {};
    try {
      payload = JSON.parse(JSON.stringify(variables));
    } catch (e) {
      Object.keys(variables).forEach(function (variableName) {
        payload[variableName] = variables[variableName];
      });
    }
    payload.offset = (params.page - 1) * pageSize + offset;
    payload.limit = pageSize;
    payload.companyId = options.companyId;
    searchFormParams.forEach(function (formParam) {
      var val = params[formParam.formKey || formParam.param];
      if (val !== null && val !== undefined) {
        objSet(payload, formParam.param, val);
      }
    });

    // TODO: Disabled loading due to jarring effect
    // dataContainer.html('Loading...');
    superagent.post(url + '/graphql').withCredentials().send({
      query: gqlQuery,
      variables: payload
    }).then(function (res) {
      if (res.body.errors) {
        done(res.body.errors);
        return;
      }
      var data = res.body.data || {};
      var resources = data[resource] || [];
      var resourceCount = data[resource + 'Count'] && data[resource + 'Count'].count ? data[resource + 'Count'].count : 0;
      if (resource === 'properties' && propertyPlaceholderImage?.id) {
        resources = resources.map(resource => {
          if (resource.media?.length === 0) {
            return Object.assign(resource, {
              media: [propertyPlaceholderImage]
            });
          }
          return resource;
        });
      }
      done(null, resources, resourceCount);
    });
  }
  function getTotalPage() {
    return Math.ceil(totalNumber / pageSize);
  }
  function renderPaginationList() {
    var totalPages = getTotalPage();
    var rangeStart = searchParams.page - pageRange;
    var rangeEnd = searchParams.page + pageRange;
    if (rangeEnd > totalPages) {
      rangeEnd = totalPages;
      rangeStart = totalPages - pageRange * 2;
      rangeStart = rangeStart < 1 ? 1 : rangeStart;
    }
    if (rangeStart <= 1) {
      rangeStart = 1;
      rangeEnd = Math.min(pageRange * 2 + 1, totalPages);
    }

    // Making sure that 1 more page button is shown in edge positions
    if (pageRange === 0) {
      if (searchParams.page === totalPages) {
        rangeStart = totalPages <= 1 ? 1 : totalPages - 1;
      }
      if (searchParams.page === 1) {
        rangeEnd = Math.min(2, totalPages);
      }
    }

    // Render pagination list
    if (mode === 'NUMBERED_PAGINATION') {
      el.innerHTML = generateHTML({
        currentPage: searchParams.page,
        pageRange: pageRange,
        rangeStart: rangeStart,
        rangeEnd: rangeEnd
      });
      if (totalPages < 2 && hidePaginationOnFirstPage) {
        container.style.display = 'none';
      } else {
        container.style.display = '';
      }
    } else if (mode === 'LOAD_MORE_BUTTON') {
      if (searchParams.page >= totalPages) {
        loadMoreButton.style.display = 'none';
      } else {
        loadMoreButton.style.display = '';
      }
    }
  }
  function render(data) {
    renderPaginationList();

    // Render new content with handlebars
    var html = '';
    if (mode === 'LOAD_MORE_BUTTON' && searchParams.page > 1) {
      // If using load more, append search results to existing results
      html = dataContainer.innerHTML;
    }
    for (var i = 0; i < data.length; i++) {
      var itemData = recursivelyParse(data[i]);
      itemData.sectionIndex = options.sectionIndex;
      itemData.renderOptions = options.renderOptions;
      html += template(itemData);
    }
    dataContainer.innerHTML = html;

    // Scroll Top
    if (!firstRender && mode === 'NUMBERED_PAGINATION' && (!renderBySearch || !options.skipScrollOnSearch)) {
      // Only animate to the top if we replace dataContainer (numbered pagination)
      setTimeout(() => {
        const scrollTargetOffsetTop = scrollTarget.getBoundingClientRect().top + window.scrollY - scrollOffset;
        window.scrollTo({
          top: scrollTargetOffsetTop,
          behavior: 'smooth'
        });
      }, 250);
    }
    return true;
  }
  function generateHTML(args) {
    const totalPages = getTotalPage();
    const {
      rangeStart,
      rangeEnd
    } = args;
    const makeLnk = page => window.luxuryPresence.pagination.serializeParams(searchFormParams, sectionDomId, {
      ...searchParams,
      page
    });
    let html = '';
    if (showPrevious || showPageNumbers || showNext) {
      html += '<div class="paginationjs-pages"><ul>';

      // Previous button
      if (showPrevious) {
        if (searchParams.page <= 1) {
          html += `<li class="${classPrefix}-prev ${disableClassName}"><a>${prevText}</a></li>`;
        } else {
          html += `<li class="${classPrefix}-prev J-paginationjs-previous" data-num="${searchParams.page - 1}" title="Previous page"><a href="${makeLnk(searchParams.page - 1)}">${prevText}</a></li>`;
        }
      }

      // Pages
      if (showPageNumbers) {
        if (rangeStart <= 3) {
          for (let i = 1; i < rangeStart; i++) {
            html += `<li class="${classPrefix}-page J-paginationjs-page ${i === searchParams.page ? activeClassName : ''}" data-num="${i}"><a ${i === searchParams.page ? '' : `href="${makeLnk(i)}"`}>${i}</a></li>`;
          }
        } else {
          if (showFirstOnEllipsisShow) {
            html += `<li class="${classPrefix}-page ${classPrefix}-first J-paginationjs-page" data-num="1"><a href="${makeLnk(1)}">1</a></li>`;
          }
          html += `<li class="${classPrefix}-ellipsis ${disableClassName}"><a>${ellipsisText}</a></li>`;
        }
        for (let i = rangeStart; i <= rangeEnd; i++) {
          html += `<li class="${classPrefix}-page J-paginationjs-page ${i === searchParams.page ? activeClassName : ''}" data-num="${i}"><a ${i === searchParams.page ? '' : `href="${makeLnk(i)}"`}>${i}</a></li>`;
        }
        if (rangeEnd < totalPages - 2) {
          html += `<li class="${classPrefix}-ellipsis ${disableClassName}"><a>${ellipsisText}</a></li>`;
          if (showLastOnEllipsisShow) {
            html += `<li class="${classPrefix}-page ${classPrefix}-last J-paginationjs-page" data-num="${totalPages}"><a href="${makeLnk(totalPages)}">${totalPages}</a></li>`;
          }
        } else {
          for (let i = rangeEnd + 1; i <= totalPages; i++) {
            html += `<li class="${classPrefix}-page J-paginationjs-page" data-num="${i}"><a href="${makeLnk(i)}">${i}</a></li>`;
          }
        }
      }

      // Next button
      if (showNext) {
        if (searchParams.page >= totalPages) {
          html += `<li class="${classPrefix}-next ${disableClassName}"><a>${nextText}</a></li>`;
        } else {
          html += `<li class="${classPrefix}-next J-paginationjs-next" data-num="${searchParams.page + 1}" title="Next page"><a href="${makeLnk(searchParams.page + 1)}">${nextText}</a></li>`;
        }
      }
      html += '</ul></div>';
    }
    return html;
  }
  function go(newSearchParams, callback, restorationVisit) {
    if (disabled) return;
    var goToPageNumber = newSearchParams.page;

    // Page number is out of bounds
    if (!goToPageNumber || goToPageNumber < 1) return;
    var totalPage = getTotalPage();

    // Page number is out of bounds
    if (!restorationVisit && totalNumber > 0) {
      if (goToPageNumber > totalPage) return;
    }
    if (!options.skipSerialization && (mode === 'NUMBERED_PAGINATION' || searchContainer)) {
      var newURL = window.luxuryPresence.pagination.serializeParams(searchFormParams, sectionDomId, {
        ...newSearchParams,
        page: goToPageNumber !== 1 && mode === 'NUMBERED_PAGINATION' ? newSearchParams.page : null
      });
      if (!areQueryParamsEqual(newSearchParams, searchParams) && !restorationVisit) {
        window.history.pushState({}, '', window.luxuryPresence.getPath(newURL, {
          queryString: true
        }));
      }
    }

    // Fetch and update page
    fetchData(newSearchParams, renderWithData);
    disabled = true;
    function renderWithData(err, data, count) {
      if (err) {
        dataContainer.dispatchEvent(new Event('error'));
      } else {
        searchParams = {
          ...newSearchParams
        };
        totalNumber = count - offset;
        if (data.length === 0) {
          dataContainer.dispatchEvent(new Event('no-data'));
        } else {
          dataContainer.dispatchEvent(new Event('data'));
        }
        render(data);
        firstRender = false;
      }
      disabled = false;
      renderBySearch = false;
    }
  }
  function areQueryParamsEqual(first, second) {
    var differ = Object.keys(first).find(function (key) {
      return first[key] !== undefined && first[key] !== null && first[key] !== second[key];
    });
    if (differ) {
      return false;
    }
    differ = Object.keys(second).find(function (key) {
      return second[key] !== undefined && second[key] !== null && second[key] !== first[key];
    });
    return !differ;
  }
  function next(callback) {
    go({
      ...searchParams,
      page: searchParams.page + 1
    }, callback);
  }
  function previous(callback) {
    go({
      ...searchParams,
      page: searchParams.page - 1
    }, callback);
  }
  function refresh(callback) {
    go(searchParams, callback);
  }
  function update(params, callback) {
    renderBySearch = true;
    go(params, callback);
  }
  function observer() {
    if (searchContainer) {
      searchContainer.addEventListener('search', function (event, newSearchParams) {
        newSearchParams = event.detail || newSearchParams;
        update({
          ...searchParams,
          ...newSearchParams,
          page: 1
        });
      });
      searchContainer.addEventListener('clear-search', function () {
        const defaultSearchParams = {
          ...DefaultSearchParams
        };
        const isCurrentSearchFormStateDefault = areQueryParamsEqual({
          ...defaultSearchParams,
          page: null
        }, {
          ...searchParams,
          page: null
        });

        // if mode is LOAD_MORE_BUTTON we should't make anything on clear
        // when search form have default state
        if (isCurrentSearchFormStateDefault && mode !== 'NUMBERED_PAGINATION') {
          return;
        }

        // if someone initially go to some page and click 'Clear' on search from
        // we should't navigate to first page. We should preserve page value
        if (isCurrentSearchFormStateDefault) {
          defaultSearchParams.page = searchParams.page;
        }
        syncSearchFormState(defaultSearchParams);
        update(defaultSearchParams);
      });
    }
    if (mode === 'LOAD_MORE_BUTTON') {
      loadMoreButton.addEventListener('click', function (event) {
        go({
          ...searchParams,
          page: searchParams.page + 1
        });
        return false;
      });
    }
    if (mode === 'LOAD_MORE_BUTTON' || mode === 'BUTTONLESS_PAGINATION') {
      // Do initial render
      go(Object.assign({}, searchParams, {
        page: 1
      }));
      return;
    }
    if (mode === 'NUMBERED_PAGINATION') {
      // Go to specified page number
      container.addEventListener(eventPrefix + 'go', function (event) {
        let {
          pageNumber,
          done
        } = event.detail || {};
        pageNumber = parseInt(pageNumber, 10);
        if (!pageNumber) {
          return;
        }
        go({
          ...searchParams,
          page: pageNumber
        }, done);
      });

      // Page number button click
      el.addEventListener('click', function (event) {
        let clickTarget = event.target;
        let current = clickTarget.closest('.J-paginationjs-page, .J-paginationjs-previous, .J-paginationjs-next');
        let pageNumber = current?.getAttribute('data-num');
        if (!pageNumber || current.classList.contains(disableClassName) || current.classList.contains(activeClassName)) {
          return;
        } else {
          go({
            ...searchParams,
            page: parseInt(pageNumber, 10)
          });
        }
        event.preventDefault();
      });

      // Whether to load the default page
      var defaultPageNumber = searchParams.page;
      if (triggerPagingOnInit) {
        container.dispatchEvent(new CustomEvent(eventPrefix + 'go', {
          detail: {
            pageNumber: defaultPageNumber
          }
        }));
      }
    }
    window.addEventListener('popstate', function (event) {
      var newParams = Object.assign({}, DefaultSearchParams, window.luxuryPresence.pagination.deserializeParams(searchFormParams, sectionDomId));
      if (!areQueryParamsEqual(newParams, searchParams)) {
        go(newParams, null, true);
        if (searchContainer) {
          syncSearchFormState(newParams);
        }
      }
    });
  }
  function replaceVariables(template, variables) {
    var formattedString;
    for (var key in variables) {
      var value = variables[key];
      var regexp = new RegExp('<%=\\s*' + key + '\\s*%>', 'img');
      formattedString = (formattedString || template).replace(regexp, value);
    }
    return formattedString;
  }
  function isTextEditorValue(obj) {
    return 'raw' in obj || 'gjs' in obj;
  }
  function getTextEditorValue(obj) {
    if (!obj.html) {
      return '';
    }
    var data = obj.html;
    var css = (obj.raw || obj.gjs || {}).css;
    if (css) {
      data = data + '<style>' + css + '</style>';
    }
    return data;
  }

  /**
   * check rendered resources for html and raw properties that could indicate if resource is from an advanced text editor.
   * strips out raw proprties and returns only HTML if it exists.
   * @param {Object} resources a collection retrieved from the database
   * @return {Object} the newly modified object.
   */
  function recursivelyParse(resources) {
    forEach(resources, function (value, key) {
      if (!value) {
        return;
      }
      if (value instanceof Object) {
        if (isTextEditorValue(value)) {
          resources[key] = getTextEditorValue(value);
          return;
        } else {
          return recursivelyParse(value);
        }
      }
      try {
        var parsedData = JSON.parse(value);
        if (isTextEditorValue(parsedData)) {
          resources[key] = getTextEditorValue(parsedData);
        }
      } catch (e) {
        // do nothing if we failed to parse value as JSON
      }
    });
    return resources;
  }
  function forEach(collection, iteratee) {
    var func = Array.isArray(collection) ? arrayEach : baseFor;
    return func(collection, iteratee);
  }
  function baseFor(object, iteratee) {
    if (!object) {
      return;
    }
    var iterable = Object(object);
    var props = Object.keys(object);
    var length = props.length;
    var index = -1;
    while (length--) {
      var key = props[++index];
      if (iteratee(iterable[key], key, iterable) === false) {
        break;
      }
    }
    return object;
  }
  function objSet(obj, path, value) {
    const pathArray = Array.isArray(path) ? path : path.match(/([^[.\]])+/g);
    pathArray.reduce((acc, key, i) => {
      if (acc[key] === undefined) acc[key] = {};
      if (i === pathArray.length - 1) acc[key] = value;
      return acc[key];
    }, obj);
  }
  function arrayEach(array, iteratee) {
    var index = -1;
    var length = array.length;
    while (++index < length) {
      if (iteratee(array[index], index, array) === false) {
        break;
      }
    }
    return array;
  }
  function selectPageRangeMode(e) {
    pageRange = e.matches ? mobilePageRange : desktopPageRange;
    renderPaginationList();
  }
  paginationMql.addEventListener('change', selectPageRangeMode);
})('section-be836a18-a090-40f1-a00e-6307972e3edf', JSON.parse("{\"pageSize\":\"6\",\"resource\":\"properties\",\"variables\":{\"companyId\":\"b26ab618-2b1e-4a17-8868-498b96b52dc0\",\"sort\":\"salesPrice\",\"limit\":6,\"sortDir\":\"DESC\",\"propertyIds\":[\"9d87a80e-5bda-4d76-b8d8-eb13be235a26\",\"1a8d94b7-f379-4652-a9db-a960cce3da7f\",\"5abadc7b-2119-4411-a9a7-186b1c2d84f6\",\"07c1b9c3-b940-483b-8ac6-9f2ce2c3bfaa\",\"1ac61406-82fd-49b7-8931-2fc0e358b78d\",\"ea8b84b1-f855-4ae3-aa7b-98f52749684e\"],\"displayMLSListings\":\"true\",\"hostname\":\"serhant.com\",\"websiteId\":\"49cfea01-3b8b-4577-9eaa-89291a4ca531\"},\"hidePaginationOnFirstPage\":true,\"companyId\":\"b26ab618-2b1e-4a17-8868-498b96b52dc0\",\"usePageResource\":false,\"sectionIndex\":7}"));
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  var $section = $('#' + sectionDomId);
  var $dataContainer = $section.find('.data-container');
  if ($dataContainer.length) {
    $dataContainer.on('data', function (e) {
      $section.find('.properties-grid').removeClass('not-shown');
    });
  }
})('section-be836a18-a090-40f1-a00e-6307972e3edf', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  var $section = $('#' + sectionDomId);
  function slickSet() {
    var slickOprions = {
      infinite: true,
      speed: 300,
      slidesToShow: 3,
      slidesToScroll: 1,
      swipeToSlide: true,
      nextArrow: '<button aria-label="arrow next" class="lp-arrow lp-arrow--next lp-icon lp-icon--arrow ' + $('#' + sectionDomId + " .collection").attr("data-button-style") + '"></button>',
      prevArrow: '<button aria-label="arrow prev" class="lp-arrow lp-arrow--prev lp-icon lp-icon--arrow ' + $('#' + sectionDomId + " .collection").attr("data-button-style") + '"></button>',
      appendArrows: $section.find('.arrows-container'),
      centerMode: true,
      variableWidth: true,
      centerPadding: 0,
      responsive: [{
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 2
        }
      }, {
        breakpoint: 500,
        settings: {
          centerMode: false,
          slidesToShow: 2,
          variableWidth: false
        }
      }]
    };
    if ($section.find('.item').length >= 4 || $(window).width() <= 1024) {
      $section.find('.collection').slick(slickOprions);
    }
  }
  $(window).on('resize', function () {
    slickSet();
  });
  slickSet();
  $section.find(".item").on("mouseenter", function () {
    if ($(window).width() > $(this).offset().left + 600 && $(this).offset().left > 0) {
      $(this).addClass('hover');
    }
  }).on("mouseleave", function () {
    $(this).removeClass('hover');
  });
})('section-bce733b5-f5a7-42ac-b009-6a57a98fa1bc', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  const $section = $('#' + sectionDomId);
  const video = $section.find('video');
  const $videoWrap = $section.find('.full-screen-video-component > .video-wrapper');
  if ($videoWrap.length) {
    video.each(function () {
      var v = this;
      if (v.readyState > 0) {
        $videoWrap.addClass('playing');
      } else {
        v.addEventListener('canplay', function () {
          $videoWrap.addClass('playing');
        }, {
          once: true
        });
      }
    });
  }
  if (video.length) {
    $section.find('.muted').css('display', 'inline-flex');
    $section.find('.mute-icon__container').on('click.lpui-auto-clean', function (evt) {
      if (video.prop("muted")) {
        $section.find('.unmuted').css('display', 'inline-flex');
        $section.find('.muted').css('display', 'none');
      } else {
        $section.find('.muted').css('display', 'inline-flex');
        $section.find('.unmuted').css('display', 'none');
      }
      video.prop("muted", !video.prop("muted"));
    });
    function muteUponHide() {
      let videoDisplay = $('.video-wrapper .hidable').css('display');
      if (videoDisplay === 'none') {
        video.prop("muted", true);
        $section.find('.muted').css('display', 'inline-flex');
        $section.find('.unmuted').css('display', 'none');
      }
    }
    var debouncedMute = window.luxuryPresence.debounce(muteUponHide, 200);
    $(window).on('resize.lpui-auto-clean', debouncedMute);
  }
  const cards = $section.find('.services-card');
  cards.mouseover(function (event) {
    if (!event.currentTarget.classList.contains('open')) {
      cards.removeClass('open');
      event.currentTarget.classList.add('open');
    }
  });
})('section-81920a6f-2675-4677-bb49-d56eff0676e7', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  const $section = $('#' + sectionDomId);
  function getRupeesFormat(val) {
    while (/(\d+)(\d{3})/.test(val.toString())) {
      val = val.toString().replace(/(\d+)(\d{3})/, '$1' + ',' + '$2');
    }
    return val;
  }
  $section.find('.content__stat--value').on('wow', function () {
    let count = $(this).text().replace(',', '.').match(/\d+([,.])?\d*/)[0];
    const value = $(this).text().match(/\d+([,.])?\d*/)[0];
    $(this).html($(this).text().replace(value, `<span>${value}</span>`));
    let fractionalNumerals = 0;
    if (count.indexOf(".") > -1) {
      fractionalNumerals = count.slice(count.indexOf(".") + 1).length;
    }
    $(this).find("span").prop('Counter', 0).delay(parseFloat("0" + $(this).data("wowDelay").replace("s", "") + "000")).animate({
      Counter: parseFloat(value.replace(/,/g, ''))
    }, {
      duration: 3000,
      easing: 'swing',
      step: function (now) {
        if (/,/g.test(value)) {
          $(this).text(getRupeesFormat(Math.ceil(now)));
        } else {
          let step = now.toFixed(fractionalNumerals);
          $(this).text(step);
        }
      }
    });
  });
})('section-2842dce6-5739-4098-b8c9-c0296b6f6f27', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {})('section-1f0e646f-6597-4a3d-8de0-566eec631e74', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  var textBlock = $('#' + sectionDomId + ' .hoverable-image__text-wrap');
  var textBlockPaddingTop = parseInt($('#' + sectionDomId + ' .hoverable-image__text-col').css('padding-top'));
  var textBlockPaddingBottom = parseInt($('#' + sectionDomId + ' .hoverable-image__text-col').css('padding-bottom'));
  var imageBlock = $('#' + sectionDomId + ' .hoverable-image__img-col > div');
  function resizeImage() {
    if (window.matchMedia('(min-width: 993px)').matches) {
      imageBlock.css('min-height', textBlock.height() + textBlockPaddingTop + textBlockPaddingBottom);
    }
  }
  $('#' + sectionDomId + ' .hoverable-image__img-col--on-hover').click(function () {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      $(this).toggleClass('active');
    }
  });
  resizeImage();
  $(window).on('resize.lpui-auto-clean', resizeImage);
})('section-0bd01c71-4f92-4764-a514-e20ba26d6575', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  var WIDTH_TOLERANCE_PERCENT = 10;
  var isSliderInitialized = false;
  var $slider = $("#" + sectionDomId + " .carousel-container");
  var slickOptions = {
    "speed": +$slider.data("speed") || 10000,
    "cssEase": "linear",
    "autoplay": true,
    "infinite": true,
    "nextArrow": "",
    "prevArrow": "",
    "pauseOnFocus": false,
    "pauseOnHover": false,
    "slidesToShow": 1,
    "autoplaySpeed": 0,
    "variableWidth": true,
    "slidesToScroll": 1
  };
  var $slides = $("#" + sectionDomId + " .carousel-slide");
  function doSlidesFit() {
    var containerWidth = $slider.width();
    var totalSlidesWidth = 0;
    $slider.find(".carousel-slide").not(".slick-cloned").each(function () {
      totalSlidesWidth += $(this).outerWidth();
    });
    return totalSlidesWidth < containerWidth * (100 - WIDTH_TOLERANCE_PERCENT) / 100;
  }
  if ($slides.length > 0 && doSlidesFit() && !isSliderInitialized) {
    $slides.clone().appendTo($slider);
    while (doSlidesFit()) {
      $slides.clone().appendTo($slider);
    }
  }
  if ($slides.length > 0) {
    $slider.slick(slickOptions);
    isSliderInitialized = true;
    $(window).on("resize.lpui-auto-clean orientationchange.lpui-auto-clean", function () {
      if (!doSlidesFit() && !isSliderInitialized) {
        $slider.slick(slickOptions);
        isSliderInitialized = true;
      } else if (doSlidesFit() && isSliderInitialized) {
        $slider.slick("unslick");
        $slider.slick(slickOptions);
      }
    });
  }
})('section-794370e8-27a5-4abe-aa13-7d64ac4ef00a', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {})('section-da2047a0-cb1c-4566-9bc6-2f598fcbb437', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  const $section = $('#' + sectionDomId);
  const $slider = $section.find('.js-slider');
  const arrowBtnStyle = $slider.data('buttonstyle');
  $slider.slick({
    arrows: true,
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: `<button class="lp-arrow lp-arrow--next lp-icon lp-icon--arrow ${arrowBtnStyle}"></button>`,
    prevArrow: `<button class="lp-arrow lp-arrow--prev lp-icon lp-icon--arrow ${arrowBtnStyle}"></button>`,
    appendArrows: $section.find('.arrows-container'),
    responsive: [{
      breakpoint: 1200,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    }, {
      breakpoint: 768,
      settings: {
        slidesToShow: 1.4,
        slidesToScroll: 1
      }
    }]
  });
})('section-f659b720-f0dc-4ee4-9d40-272a67ae557f', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  const $section = $('#' + sectionDomId);
  const $form = $section.find('.custom-form__download-form');
  const redirectLink = $section.find('.js-redirect-link');
  function redirectPage(link) {
    if (link.length) {
      const rawHref = link.attr('href');
      link.attr('href', setHttp(rawHref));
      link[0].click();
    }
  }
  function setHttp(link) {
    if (link.search(/^http[s]?\:\/\/|\//) == -1) {
      link = 'https://' + link;
    }
    return link;
  }
  $form.on('reset', function () {
    redirectPage(redirectLink);
  });
  var backupEmailField = $section.find('.js-backup-email');
  if (backupEmailField) {
    var dynEmailField = $section.find('input.js-form-element[name="email"]:not(.js-backup-field)');
    if (dynEmailField.length === 0) {
      backupEmailField.removeClass('js-backup-email');
    } else {
      backupEmailField.remove();
    }
  }
  var $allElements = $section.find('.js-form-element');
  const putAllInMessage = false;
  var hasCustomFields = false;
  const standardFields = {
    'name': true,
    'email': true,
    'phone': true,
    'message': true,
    'interest': true
  };
  const busyFormNames = {
    'address': true,
    'city': true,
    'state': true,
    'postalCode': true,
    'mlsId': true,
    'sourceUrl': true
  };
  $allElements.each(function () {
    var $el = $(this);
    var name = this.hasAttribute('data-name') ? $el.attr('data-name') : $el.attr('name');
    if (!name) {
      return;
    }
    if (!standardFields[name]) {
      hasCustomFields = true;
    }
    let newName = /[^a-z\d-_]/.test(name) ? name.trim().toLowerCase().replace(/[^a-z\d-_]/g, '-') : name;
    if (!/^[a-z]/.test(newName)) {
      newName = 'fld-' + newName;
    }
    if (busyFormNames[newName]) {
      let idx = 1;
      while (busyFormNames[`${newName}-${idx}`] && idx < 100) {
        idx++;
      }
      newName = `${newName}-${idx}`;
    }
    busyFormNames[newName] = $el;
    if (name !== newName) {
      $el.attr('name', newName);
    }
  });
  let $customFields = [];
  if (putAllInMessage && hasCustomFields) {
    $allElements.each(function () {
      var name = this.getAttribute('name');
      if (name && (!standardFields[name] || name === 'message' && !$(this).hasClass('js-composed-message'))) {
        this.setAttribute('data-name', name);
        this.removeAttribute('name');
      }
      if (this.hasAttribute('data-name')) {
        $customFields.push($(this));
      }
    });
    if (!$form[0].elements['message']) {
      $('<input type="hidden" name="message" class="js-composed-message" value="">').appendTo($form);
    }
  }
  $selects = $section.find('select.js-select');
  let selectsInitialized = false;
  function initializeSelects() {
    if (selectsInitialized) {
      return;
    }
    selectsInitialized = true;
    $selects.each(function () {
      if (this.id) {
        $label = $section.find('[for="' + this.id + '"]');
        if ($label.length) {
          var rect = $label[0].getBoundingClientRect();
          if (rect && rect.width < 30) {
            var firstOption = $(this).find('option').first();
            firstOption.attr('label', firstOption.data('label'));
          }
        }
        $gr = $(this).closest('.lp-input-group');
        var b = $gr.css('border-left-width');
        if (b && b !== '0px') {
          $gr[0].style.setProperty('--uf-border-left', b);
        }
        b = $gr.css('border-right-width');
        if (b && b !== '0px') {
          $gr[0].style.setProperty('--uf-border-right', b);
        }
      }
    });
    var csPrefix = 'uf-cus-sel';
    function convertSelectToDropdown(selectItem) {
      const $selectItem = $(selectItem);
      const selectId = $selectItem.attr('id');
      const id = $selectItem.attr('id') + '-custom-select';
      let $dropdown = $selectItem.next();
      let initialized = true;
      if ($dropdown.attr('id') !== id) {
        $selectItem.addClass("sr-only");
        initialized = false;
        let customDropdown = `
        <div class="${csPrefix}" role="presentation">
        <button class="${csPrefix}-toggle" type="button" aria-haspopup="true" aria-expanded="false"></button>
        <div class="${csPrefix}-menu">
        <div class="${csPrefix}-content">
        </div>
        </div>
        </div>`;
        $(customDropdown).insertAfter(selectItem);
        $dropdown = $selectItem.next();
        $dropdown.attr('id', id);
      }
      let $dropdownToggle = $dropdown.find('.' + csPrefix + '-toggle');
      let $dropdownMenu = $dropdown.find('.' + csPrefix + '-menu');
      let $dropdownContent = $dropdown.find('.' + csPrefix + '-content');
      if (!initialized) {
        $dropdownToggle.addClass($selectItem.attr("class")).removeClass(['dropdown-select', 'js-select', 'js-form-element', 'sr-only']);
        $dropdownToggle.attr("id", id + '-toggle');
        $dropdownMenu.attr("aria-labelledby", $dropdownToggle.attr("id"));
        appendOptionButtons(selectItem, $dropdownContent);
      }
      $selectItem.on("focus", function () {
        showSelectMenu($dropdownMenu[0]);
        $dropdownToggle.focus();
      });
      function setInitialValue() {
        $dropdownMenu.find('.' + csPrefix + '-item').removeClass('is-selected');
        var $selectedOption = $selectItem.find(':selected').first();
        if (!$selectedOption.length) {
          $selectedOption = $selectItem.children().first();
        }
        var defaultText = '&nbsp;';
        var isPlaceholder = true;
        if ($selectedOption.length) {
          defaultText = ($selectedOption[0].hasAttribute('label') ? $selectedOption.attr('label') : $selectedOption.text()) || '&nbsp;';
          isPlaceholder = !!$selectedOption.prop("disabled");
        }
        $dropdownToggle.html(defaultText);
        if (isPlaceholder) {
          $dropdownToggle.addClass('is-placeholder');
        }
      }
      setInitialValue();
      $dropdown.on("click", '.' + csPrefix + '-item', function (e) {
        const $button = $(this);
        if ($button.hasClass("is-disabled")) return;
        let elementNumber = $button.index();
        let $linkedOption = $selectItem.find("option").eq(elementNumber);
        if (!$linkedOption.prop("selected")) {
          $linkedOption.prop("selected", true);
          $selectItem.change();
          $button.addClass("is-selected").siblings('.' + csPrefix + '-item').removeClass("is-selected");
          $dropdownToggle.removeClass("is-placeholder").html($button.html());
          closeSelectMenu($button.closest('.' + csPrefix + '-menu'));
        }
      });
      $(selectItem.form).on('reset', function () {
        setTimeout(function () {
          setInitialValue();
        });
      });
      function convertOptionToButton(option) {
        const $option = $(option);
        var optionText = $option.text();
        var optionValue = $option.attr("value");
        var optionIsDisabled = $option.prop("disabled");
        var outputButton = `<button value="${optionValue}" class="${csPrefix}-item" type="button" ${optionIsDisabled ? "disabled" : ""}>${optionText}</button>`;
        return outputButton;
      }
      function appendOptionButtons(selectItem, appendTarget) {
        const $appendTarget = $(appendTarget);
        $(selectItem).find("option").each(function () {
          let currentButton = convertOptionToButton(this);
          $appendTarget.append(currentButton);
        });
      }
      function showSelectMenu(selectMenu) {
        var $customSelect = $(selectMenu).closest('.' + csPrefix);
        $customSelect.addClass("open");
        $(selectMenu).slideDown();
      }
      function closeSelectMenu(selectMenu) {
        var $customSelect = $(selectMenu).closest('.' + csPrefix);
        $customSelect.removeClass("open");
        $(selectMenu).slideUp();
      }
      $dropdown.on("click", '.' + csPrefix + '-toggle', function (e) {
        var $customSelect = $(this).closest('.' + csPrefix);
        var selectMenu = $customSelect.find('.' + csPrefix + '-menu')[0];
        if ($customSelect.hasClass("open")) {
          closeSelectMenu(selectMenu);
        } else {
          showSelectMenu(selectMenu);
        }
      });
      $(document.body).on("click", function (e) {
        var $closestCustomSelect = $(e.target).closest('.lp-input-group').find('.' + csPrefix);
        $section.find('.' + csPrefix + '.open').not($closestCustomSelect).each(function () {
          closeSelectMenu($(this).find('.' + csPrefix + '-menu')[0]);
        });
      });
    }
    $selects.each(function () {
      convertSelectToDropdown(this);
    });
    if (putAllInMessage && hasCustomFields) {
      $allElements.on('change', function () {
        if (!this.hasAttribute('data-name')) {
          return;
        }
        var message = '';
        var customMessages = [];
        $customFields.forEach(function ($el) {
          var value = $el.val();
          if (!value) {
            return;
          }
          if ($el.attr('data-name') === 'message') {
            message = value;
            return;
          }
          var label = $section.find(`label[for='${$el[0].id}']`).text();
          customMessages.push(label + ': ' + ($el[0].tagName === 'TEXTAREA' ? '\n' : '') + value);
        });
        if (customMessages.length) {
          if (message) {
            customMessages.push('Message: \n' + message);
          }
          $form[0].elements['message'].value = customMessages.join('\n');
        } else {
          $form[0].elements['message'].value = message;
        }
      });
    }
  }
  function initModalColors() {
    try {
      if (!$section.css('--bgColor')) {
        var colorStr = $section.css('background-color');
        var bgColor = makeColor(colorStr);
        var isDark = (bgColor.rgba.r * 299 + bgColor.rgba.g * 587 + bgColor.rgba.b * 114) / 1000 < 128;
        $section[0].style.setProperty('--bgColor', colorStr);
        $section[0].style.setProperty('--bgColor_H', bgColor.hsla.h + 'deg');
        $section[0].style.setProperty('--bgColor_S', bgColor.hsla.s + '%');
        $section[0].style.setProperty('--bgColor_L', bgColor.hsla.l + '%');
        $section[0].style.setProperty('--bgColor_A', bgColor.hsla.a);
        $section[0].style.setProperty('--bgColor_darkenDir', isDark ? 1 : -1);
        $section.addClass('is-background-color-' + (isDark ? 'dark' : 'light'));
      }
    } catch (e) {}
  }
  function makeColor(str) {
    var color = {
      rgba: {
        r: 0,
        g: 0,
        b: 0,
        a: 0
      }
    };
    if (str && str.match) {
      var m = str.match(/rgba?\s*\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\.0-9]+))?\)/);
      if (m) {
        color.rgba.r = parseInt(m[1]);
        color.rgba.g = parseInt(m[2]);
        color.rgba.b = parseInt(m[3]);
        color.rgba.a = parseFloat(m[4]);
        if (isNaN(color.rgba.a)) {
          color.rgba.a = 1;
        }
      }
    }
    color.hsla = makeHSLA(color.rgba);
    return color;
  }
  function makeHSLA(rgba) {
    var r = rgba.r / 255,
      g = rgba.g / 255,
      b = rgba.b / 255,
      a = rgba.a;
    var min = Math.min(r, g, b),
      max = Math.max(r, g, b),
      l = (max + min) / 2,
      d = max - min,
      h,
      s;
    switch (max) {
      case min:
        h = 0;
        break;
      case r:
        h = 60 * (g - b) / d;
        break;
      case g:
        h = 60 * (b - r) / d + 120;
        break;
      case b:
        h = 60 * (r - g) / d + 240;
        break;
    }
    if (max == min) {
      s = 0;
    } else if (l < .5) {
      s = d / (2 * l);
    } else {
      s = d / (2 - 2 * l);
    }
    s *= 100;
    l *= 100;
    return {
      h: h,
      s: s,
      l: l,
      a: a
    };
  }
  if ($section.is('.modal')) {
    initModalColors();
    $section.on('lpui-show', function () {
      window.lpUI.requestScrollLock(sectionDomId);
    });
    $section.on('lpui-hide', function () {
      window.lpUI.releaseScrollLock(sectionDomId);
    });
  }
  initializeSelects();
})('section-5208b399-1790-4b67-a3ad-27c33c6eec24', 'undefined');
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId, options) {
  let section = null;
  switch (sectionDomId) {
    case 'NAVBAR':
      section = document.querySelector('body > nav, #global-navbar');
      break;
    case 'FOOTER':
      section = document.querySelector('body > footer, #global-footer');
      break;
    case 'SIDEMENU':
      section = document.querySelector('body > div.sidemenu, #global-sidemenu');
      break;
    case 'CONTACT':
      section = document.querySelector('#modal-global-contact-us');
      break;
    case 'MOBILE_CONTACT':
      section = document.querySelector('body > div.mobile-contact-wrapper, #global-mobile-contact');
      break;
    case 'SUBSCRIBE':
      // Subscribe Not Implemented
      section = null;
      break;
    case 'ACCOUNT':
      // Account Not Implemented
      section = null;
      break;
    default:
      section = document.querySelector('#' + sectionDomId);
  }
  if (!section) {
    return;
  }
  var url = window.luxuryPresence.defaults.apiGatewayUrl;
  var companyId = window.luxuryPresence.defaults.companyId;
  var limit = options.limit || 8;
  if (typeof limit === 'string') {
    limit = parseInt(limit, 10) || 8; // this NaN protection also filters out 0 - this is expected
  }
  var templateSelector = options.templateSelector || '.jsIGTemplate';
  var containerSelector = options.containerSelector || '.jsIGContainer';
  var hasDataClass = options.hasDataClass || 'has-data';
  var hideActivateMessage = options.hasDataClass || false;
  var payload = {
    companyId: companyId,
    limit: limit
  };
  if (options.resourceId && typeof options.resourceId === 'string' && !options.resourceId.match(/^{{.*}}$/)) {
    payload.resourceId = options.resourceId;
    payload.resource = options.resource || 'agent';
    payload.fallbackToNoResource = options.fallbackToNoResource === 'true' || options.fallbackToNoResource === true;
  }
  var query = 'query InstagramFeed (\n' + '  $companyId: String\n' + '  $instagramAuthorizationId: String\n' + '  $username: String\n' + (payload.resourceId ? '$resource: InstagramAuthResourceEnum\n $resourceId: ID\n $fallbackToNoResource: Boolean' : '') + '  $limit: Int\n' + ') {\n' + '  instagramFeed (\n' + '  companyId: $companyId\n' + '  instagramAuthorizationId: $instagramAuthorizationId\n' + '  username: $username\n' + (payload.resourceId ? 'resource: $resource\n resourceId: $resourceId\n fallbackToNoResource: $fallbackToNoResource' : '') + '  limit: $limit\n' + '  ) {\n' + '    active\n' + '    feedUrl\n' + '    username\n' + '    items {\n' + '      id\n' + '      caption\n' + '      commentsCount\n' + '      likeCount\n' + '      mediaType\n' + '      mediaUrl\n' + '      permalink\n' + '      shortcode\n' + '      thumbnailUrl\n' + '      timestamp\n' + '      username\n' + '    }\n' + '  }\n' + '}\n';
  var templateHTML = section.querySelector(templateSelector)?.innerHTML || '';
  var template = Handlebars.compile(templateHTML);
  var container = section.querySelector(containerSelector);
  if (options.variables) {
    Object.keys(options.variables).forEach(function (key) {
      if (options.variables.hasOwnProperty(key) && (typeof options.variables[key] !== 'string' || !options.variables[key].match(/^{{.*}}$/))) {
        payload[key] = options.variables[key];
      }
    });
  }
  function getData() {
    var feed = {
      error: true
    };
    superagent.post(url + '/graphql').withCredentials() // for EB
    .send({
      query: query,
      variables: payload
    }).then(res => {
      try {
        if (!res.body.errors) {
          feed = res.body.data.instagramFeed;
          if (!feed.active) {
            if (!hideActivateMessage && sectionDomId === 'section-temp' && container) {
              if (payload.resourceId) {
                container.innerHTML = '<div style="text-align: center">Instagram account is not connected to selected ' + payload.resource + '.<br /> Connect it on the ' + payload.resource + ' page</div>';
              } else {
                container.innerHTML = '<div style="text-align: center">Instagram account is not connected.<br /> Connect it on <a href="/profile">Profile page</a></div>';
              }
            }
          } else {
            if (feed.items.length) {
              if (hasDataClass) {
                section.classList.add(hasDataClass);
              }
              const feedName = feed.username;
              section.querySelectorAll('.jsIGLink').forEach(link => link.setAttribute('href', feed.feedUrl));
              section.querySelectorAll('.jsIGName').forEach(name => {
                name.textContent = '@' + feedName;
                name.setAttribute('title', '@' + feedName);
              });
              if (container && template) {
                container.innerHTML = template(feed);
              }
            }
          }
        }
      } catch (e) {}
      section.dispatchEvent(new CustomEvent('ig-data', {
        detail: feed
      }));
    }).catch(e => {
      console.log('err', e);
      section.dispatchEvent(new CustomEvent('ig-data', {
        detail: feed
      }));
    });
  }
  getData();
})('section-08879ca4-08b3-47a1-a06c-6f9691dd4e1b', JSON.parse("{\"limit\":12,\"resource\":\"agent\",\"resourceId\":\"\",\"fallbackToNoResource\":\"false\",\"companyId\":\"b26ab618-2b1e-4a17-8868-498b96b52dc0\",\"usePageResource\":false,\"sectionIndex\":17}"));
} catch(e) {
console.log(e);
}
                try {
(function init(sectionDomId) {
  const $section = $('#' + sectionDomId);
  const $slider = $section.find('.items-container');
  let slidesCount = 0;
  $section.on('ig-data', function (ev, feed) {
    feed = ev.detail || feed;
    if (feed.active && feed.items.length) {
      slidesCount = feed.items.length;
      buildSlider();
    }
  });
  function buildSlider() {
    if (slidesCount < 8) {
      $slider.css('max-width', `${slidesCount * 300}px`);
    }
    if (slidesCount < 2) {
      return;
    }
    const responsive = [{
      breakpoint: 430,
      settings: {
        slidesToShow: 1,
        arrows: true,
        autoplay: true
      }
    }];
    let items = $section.find('.ig-feed').hasClass('no-caption-tile') ? 2 : 1;
    let point = 600;
    while (point < 2500 && items < slidesCount) {
      responsive.unshift({
        breakpoint: point,
        settings: {
          slidesToShow: items,
          autoplay: true
        }
      });
      point += 300;
      items += 1;
    }
    $slider.slick({
      dots: false,
      arrows: false,
      slidesToScroll: 1,
      infinite: true,
      prevArrow: '<button class="lp-arrow lp-arrow--light lp-arrow--prev insta-arrow" aria-label="Previous"></button>',
      nextArrow: '<button class="lp-arrow lp-arrow--light lp-arrow--next" aria-label="Next"></button>',
      slidesToShow: items,
      autoplaySpeed: 3000,
      autoplay: slidesCount > items,
      responsive
    });
  }
})('section-08879ca4-08b3-47a1-a06c-6f9691dd4e1b', 'undefined');
} catch(e) {
console.log(e);
}

            var { body } = document;
            var globalNav = body.querySelector(':scope > nav');
            var globalSideMenu = body.querySelector(':scope > div.sidemenu');

            document.querySelectorAll('body > .modal .close').forEach(modalCloseBtn => {
                modalCloseBtn.addEventListener('click', function() {
                window.lpUI.hideClosestModal(modalCloseBtn);
              });
            });

            window.addEventListener('click', function() {
                document.querySelectorAll('.share-popup').forEach(sharedPopup => {
                    sharedPopup.style.display = 'none' ;
                });
            });

            /* Misc Partials / Addons */
            function initWOW() {
                if (wow) {
                    wow.init();
                    wow.scrollHandler();
                    setTimeout(function () {
                        const wowHideStyle = document.getElementById('wow-hide-elements');
                        if(wowHideStyle) {
                            wowHideStyle.disabled = true;
                        }
                    }, 1);
                }
            }

            const wowHideElements =  document.getElementById('wow-hide-elements');
            if (wowHideElements) {
               wowHideElements.disabled = false;
            }

                initWOW();

            /* Generic Navbar Handling */
            globalNav?.querySelectorAll('.hamburger-component').forEach(hamburgerComponent => {
                hamburgerComponent.addEventListener('click', function() {
                window.lpUI.sideMenuToggle();
              });
            });
            globalSideMenu?.querySelectorAll('.toggle').forEach(toggleEl => {
                toggleEl.addEventListener('click', function() {
                window.lpUI.sideMenuToggle();
              });
            });

            document.querySelectorAll('body > nav .sub-nav-container > a, body > div.sidemenu .sub-nav-container > a').forEach(linkEl => {
                linkEl.addEventListener('click', function(e) {
                  e.preventDefault();
                  e.stopPropagation();
                  var subNav = linkEl.parentElement.querySelector(':scope > .sub-nav');
                  if (subNav && subNav.classList.contains('visible')){
                    subNav.classList.remove('visible');
                  } else {
                    globalNav?.querySelectorAll('.sub-nav-container .sub-nav').forEach(globalSubNav => {
                      globalSubNav.classList.remove('visible');
                    });
                    globalSideMenu?.querySelectorAll('.sub-nav').forEach(sideMenuSubNav => {
                        sideMenuSubNav.classList.remove('visible');
                    });
                    subNav?.classList.add('visible');
                  }
                });
            });
            window.addEventListener('click', function() {
                document.querySelectorAll('nav .sub-nav.visible, .sidemenu .sub-nav.visible').forEach(subNavEl => {
                    subNavEl.classList.remove('visible');
                });
            });

        }

        document.addEventListener('DOMContentLoaded', lpGlobalInit);

    

    <script type="module">
    function selectorExists(selector) {
        return document.querySelector(selector) !== null;
    }

    // Function to initialize the third-party library
    function initParoller(selector = '.my-paroller') {
        var $parollerElements = $(selector);
        if ($parollerElements.length > 0 && typeof $parollerElements.paroller === 'function') {
            $parollerElements.paroller();
        }
    }

    const parollerSelector = '.my-paroller';

    if (selectorExists(parollerSelector)) {
        window.luxuryPresence.libs.loadJs(window.luxuryPresence.libs.jsLibsMap.paroller.jsSrc, function() {
            initParoller(parollerSelector);
            window.luxuryPresence.libs.jsLibsMap.paroller.isLoaded = true;
        });
    }
    

            // <!-- Google Tag Manager (noscript) -->
            <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W3F7DHF"
            height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
            // <!-- End Google Tag Manager -->
            // <!-- Google Tag Manager (noscript) -->
            <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T7M2KNXS"
            height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
            // <!-- End Google Tag Manager -->
            // <!-- Google Tag Manager (noscript) -->
            <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T9SFQGHZ"
            height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
            // <!-- End Google Tag Manager -->
        
    
    // REMOVES LINKS FROM EMG GSM Slider -Nico CS
    document.addEventListener("DOMContentLoaded", function () {
      var cards = document.querySelectorAll(".gallery-slider.redesign .card .link");
      cards.forEach(function (card) {
        if (card.hasAttribute("href")) {
          card.removeAttribute("href");
        }
      });
    });
    
    // DEVELOPMENT DETAILS - Read More button functionality -Nico CS 
    document.addEventListener("DOMContentLoaded", function() {
        const readMoreButton = document.querySelector(".developments-read-more");
        const readMoreContent = document.querySelector(".read-more-content");
        
        if (typeof(readMoreButton) != 'undefined' && readMoreButton != null) {
            readMoreButton.addEventListener("click", function() {
                readMoreContent.classList.toggle("hidden");
                readMoreContent.classList.toggle("active");
                readMoreButton.classList.toggle("rotated");
    
                if (readMoreContent.classList.contains("active")) {
                    readMoreButton.textContent = "Read Less";
                } else {
                    readMoreButton.textContent = "Read More";
                }
            });
        }
    });
    
        // Anchor scroll buttons - PC Creative
    document.addEventListener("DOMContentLoaded", function() {
        // Buy page
        const buyScroll = document.querySelector("#section-e11f0aef-fd0a-4370-aa32-6e5aa1965f69 .lp-icon--arrow");
        if (buyScroll != null) {
            buyScroll.href = "#section-e06f2bd3-2da3-4422-bf04-61bec8e16cc0";
        };
        
        // Careers is working by itself
        
        // New Development
        const devScroll = document.querySelector("#section-830d0cdf-4f6f-4604-b1cb-81d9f86d5d94 .custom-opening__btn");
        if (devScroll != null) {
            devScroll.href = "#section-d5f1d24d-00e8-4ec6-8de1-9b0e70261d0a";
        };

        // Teams
        const teamScroll = document.querySelector("#section-24add1d5-9646-4856-a551-c677e73f6fad .custom-opening__btn");
        if (teamScroll != null) {
            teamScroll.href = "#section-b341223e-85db-4f93-82ab-4353157afda2";
        };
        
        // Referrals
        const refScroll = document.querySelector("#section-09e0f099-ccfa-473c-b68b-643b73a8abee .custom-opening__btn");
        if (refScroll != null) {
            refScroll.href = "#section-244fc0d2-c72f-45f8-abbc-021ebc1250ac";
        };
    });
    
    // Changes HOA Dues label + link text (requested) -Nico CS 
    document.addEventListener("DOMContentLoaded", function() {
      const mortgageCalculatorLabels = document.querySelectorAll(".calc__label");
      const mortgageCalculatorLinks = document.querySelectorAll(".lp-link");
      
      mortgageCalculatorLabels.forEach(label => {
          if (label.textContent === "HOA Dues") {
              label.textContent = 'Common Charges or HOA';
          }
      });
      
      mortgageCalculatorLinks.forEach(link => {
          if (link.textContent === "HOA Dues") {
              link.textContent = 'Common Charges or HOA';
          }
      });
    });
    
    
    // PROPERTY DETAILS - REPLACES "Y" with "YES" on Features & Amenities (requested) -Nico CS 
    document.addEventListener('DOMContentLoaded', () => {
      const copyBlockValues = document.querySelectorAll('.copy-block__value');
      if (copyBlockValues.length > 0) {
        copyBlockValues.forEach(element => {
          if (element.textContent === 'Y') {
            element.textContent = 'Yes';
          }
        });
      }
    });
    
    
    /* CHANGES LP DISCLAIMER LINKS (requested) -Nico CS */
    const updateDisclaimers = function() {
        const lpDisclaimers = document.querySelectorAll(
            // contact modal
            ' #modal-global-contact-us form .lp-disclaimer, ' + 
            // custom wwu forms
            '.custom-form .lp-disclaimer, ' + 
            // property details forms
            '.agent-form .agent-form__form .lp-disclaimer, ' +
            // guides modal
            '.modal-content .ebook-download .lp-disclaimer');
        if (lpDisclaimers.length > 0) {
            lpDisclaimers.forEach(disclaimer => {
                const link = disclaimer.querySelector('a');
                if (link && link.textContent.trim() === 'Privacy Policy') {
                    link.setAttribute('href', '/privacy-policy');
                }
            });
        }
    }
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(updateDisclaimers, 200);
    });
    
    
    /* FOOTER - Removes newsletter section on Contact Us page -Nico CS  */
    if (window.location.pathname === "/contact-us") {
        const footer = document.querySelector('#global-footer .footer');
        if (typeof footer !== 'undefined') {
            footer.style.paddingTop = "var(--lp-grid-gap-large, 5rem)";
    
            const subscribeNewsletter = document.querySelector('#global-footer .footer .subscribe');
            if (typeof subscribeNewsletter !== 'undefined') {
                subscribeNewsletter.remove();
            }
        }
    };
    
     /*UPDATE CONTACT US DISCLAIMER*/    
document.addEventListener('DOMContentLoaded', function () {
    var disclaimer = document.querySelector('.lp-disclaimer .lp-tcr-message');
    if (disclaimer) {
        disclaimer.innerHTML = `
            By clicking “Submit” below, I am providing my ESIGN signature and express written consent to receive phone calls and text messages exclusively from Serhant Real Estate, Inc. (“SERHANT”), including via automated technology, SMS/MMS messages, AI generated voice, and prerecorded and/or artificial voice messages. I also agree to receive marketing emails from SERHANT and its affiliates. I acknowledge my consent is not required to obtain any good or service and to be connected with sellers that can fit my needs without providing consent I can call 1-877-SERHANT. To opt out from texts, I can reply, ‘stop’ at any time. To opt out from emails, I can click on the ‘unsubscribe’ link in the emails. Message and data rates may apply. I acknowledge that I have read and agree to the <a href="/privacy-policy" target="_blank">Privacy Policy</a> and <a href="/terms-of-use" target="_blank">Terms of Use</a>.
        `;
    }
});

/*AGENT DETAILS - HEADER STYLING*/
document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.startsWith("/agents/")) {
    const header = document.querySelector("header.header");

    if (header) {
      header.classList.add("scroll");

      const observer = new MutationObserver(() => {
        if (!header.classList.contains("scroll")) {
          header.classList.add("scroll");
        }
      });

      observer.observe(header, {
        attributes: true,
        attributeFilter: ['class']
      });
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("video");
  const btn = document.querySelector(".mute-icon__container button");

  if (btn && video) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      video.muted = !video.muted;
      video.play();

      if (video.muted) {
        btn.classList.remove("is-unmuted");
      } else {
        btn.classList.add("is-unmuted");
      }
    });
  }
});

            
                function onAccessibilityWidgetLoaded() {
                    var MS_IN_TWO_MINUTES = 120000;
                    window.setTimeout(function() {
                        var accessibilityWidget = document.querySelector('.uwy:not(.uon)');
                        if (accessibilityWidget) {
                            accessibilityWidget.style.display = 'none';
                        }
                    }, MS_IN_TWO_MINUTES);
                }