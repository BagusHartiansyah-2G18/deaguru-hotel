class SelOpsLiA {
    constructor({ id,data, value, url, style=false}) {
        this._ = document.getElementById(id);
        if(this._== null){
            return "";
        }
        
        this._.classList.add(`inline-block`);

        this.data = data;
        this.id = id;
        this.url = url;
        this.value = value;
        this.namez = "SelOpsLiA";
        if(style){
            this.__css();
        }

        
        this.createForm();
    }

    createForm(){
        this._.innerHTML =`
            <button  data-dropdown-toggle="${this.namez}"  class="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50">
                ${this.value}
                <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" class="-mr-1 size-5 text-gray-400">
                <path d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" fill-rule="evenodd" />
                </svg>
            </button>

            <el-menu id="${this.namez}" anchor="bottom end" popover class="w-56 origin-top-right rounded-md bg-white shadow-lg outline-1 outline-black/5 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                <div class="py-1">
                        ${this.data.map(v=>`<a href="${this.url}?change_language=${v.value}" class="block px-4 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900 focus:outline-hidden">${v.valueName}</a>`)}
                </div>
            </el-menu>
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