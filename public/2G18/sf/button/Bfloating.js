class Bfloating{
    constructor({ htmlMenu}) {
        this.htmlMenu = htmlMenu;
        this.__css();
        this.createForm();
    }

    createForm(){
        document.body.innerHTML +=`
            <div class="floating-container">
                <div class="floating-button">
                    +
                </div>
                <div class="floating-menu">
                    ${this.htmlMenu}
                </div>
            </div>
        `;
        const floatingButton = document.querySelector('.floating-button');
        const floatingContainer = document.querySelector('.floating-container');

        floatingButton.addEventListener('click', function() {
            floatingContainer.classList.toggle('active');
        });
    }

    __css(){ 
        const style = document.createElement('style');
        style.textContent = `
           .floating-container {
                position: fixed;
                bottom: 20px;
                right: 20px;
                z-index: 1000;
                display: flex;
                flex-direction: column;
                align-items: center;
                }

                .floating-button {
                width: 60px;
                height: 60px;
                background-color: #007bff;
                color: white;
                border-radius: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 2em;
                cursor: pointer;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                transition: transform 0.3s ease;
                }

                .floating-menu {
                position: absolute;
                bottom: 70px; /* Jarak dari tombol utama */
                display: flex;
                flex-direction: column;
                align-items: center;
                transition: all 0.5s ease;
                }

                .menu-item {
                width: 50px;
                height: 50px;
                background-color: #6c757d;
                color: white;
                border: none;
                border-radius: 50%;
                margin-bottom: 10px;
                cursor: pointer;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                opacity: 0;
                transform: scale(0);
                transition: all 0.3s ease;
                }

                /* Kelas untuk mengontrol state aktif */
                .floating-container.active .floating-button {
                    transform: rotate(45deg); /* Mengubah ikon tombol utama */
                }

                .floating-container.active .menu-item:nth-child(1) {
                    opacity: 1;
                    transform: scale(1) translateY(0px);     
                
                }

                .floating-container.active .menu-item:nth-child(2) {
                opacity: 1;
                    transform: scale(1) translateY(0px);     
                }

                .floating-container.active .menu-item:nth-child(3) {
                opacity: 1;
                    transform: scale(1) translateY(0px);     
                }
        `;
        // transform: scale(1) translateY(-180px);
        document.head.appendChild(style)
    } 

}