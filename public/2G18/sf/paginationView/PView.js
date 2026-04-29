class PView{
    constructor({ id,data, generateView,style=false, cls='',pagination={}}) {
        this._ = document.getElementById(id);
        if(this._== null){
            return "";
        }
        this._.classList.add(cls.trim());

        const { dt, valPagination, totData } = data;
        this.dt = dt;
        this.valPagination = valPagination;
        this.totData = totData;

        this.generateView = generateView;
        if(style){
            this.__css();
        }
        this._.innerHTML =  this.createForm(); 
    }

    createForm(){  
        return this.paginate().map(item => this.generateView(item)).join(" ");
    }

    __css(){ 
        const style = document.createElement('style');
        style.textContent = ` `;
        document.head.appendChild(style)
    }

    paginate() {
        const start = (this.valPagination - 1) * this.totData;
        const end = start + this.totData;
        return this.dt.slice(start, end);
    }

    nextPage() {
        if (this.valPagination < Math.ceil(this.dt.length / this.totData)) {
            this.valPagination++;
            return this.createForm();
        }
    }

    prevPage() {
        if (this.valPagination > 1) {
            this.valPagination--;
            return  this.createForm();
        }
    }

}