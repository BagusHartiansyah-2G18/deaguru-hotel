class Bfloating{
    constructor({ id,data, generateView,style=false, cls=''}) {
        this.__css();
        this.createForm();
    }

    createForm(){
        document.body.innerHTML +=`
            <button id="floatingBtn">+</button>
            <div id="popupForm">
                <form>
                    <h3>Form Kontak</h3>
                    <input type="text" placeholder="Nama" required />
                    <input type="email" placeholder="Email" required />
                    <textarea placeholder="Pesan" required></textarea>
                    <button type="submit">Kirim</button>
                </form>
            </div>
        `;
        const btn = document.getElementById('floatingBtn');
        const form = document.getElementById('popupForm');

        btn.addEventListener('click', () => {
            form.style.display = form.style.display === 'none' ? 'block' : 'none';
        });

    }

    __css(){ 
        const style = document.createElement('style');
        style.textContent = `
            /* Tombol Melayang */
            #floatingBtn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 50%;
            width: 60px;
            height: 60px;
            font-size: 24px;
            cursor: pointer;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            z-index: 1000;
            }

            /* Form Pop-up */
            #popupForm {
            position: fixed;
            bottom: 100px;
            right: 30px;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            display: none;
            z-index: 999;
            }

            #popupForm form {
            display: flex;
            flex-direction: column;
            }

            #popupForm input,
            #popupForm textarea {
            margin-bottom: 10px;
            padding: 8px;
            font-size: 14px;
            }
        `;
        document.head.appendChild(style)
    } 

}