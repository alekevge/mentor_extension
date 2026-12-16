import { KomApi } from "./api";
import { Variant } from "./type";
import { waitFor } from "./utills";
import './task_bttn.css';

export function customizeTable(){
    const komApi = new KomApi();
          
    komApi.getVariants()
          .then((data)=>{
            
            console.log("data", data)
            const table = document.querySelector(".variantList")!;
            const customizer = new Customizer(data, table);
            customizer.init();

            })
          .catch((err)=>{console.log("err",err)})

}



class  Customizer{
    variants: Variant[]
    table: Element;

    constructor(data:Variant[], table: Element){
        this.variants = data;
        this.table = table;
    }

    init(){
        waitFor(`[href='/variant?kim=${this.variants[0].kim}']`, this.table).then(()=>{
            this.customize()
        })
    }

    customize(){
       for (const variant of this.variants) {
            const kim = variant['kim']
            
            const el:HTMLElement = this.table.querySelector(`[href='/variant?kim=${kim}']`)!
            console.log("el", el)
            el.parentNode?.appendChild(this.addButton())
            el.parentElement!.style.position ="relative"
        }
    }

    addButton(){
        const button = document.createElement("button")
        button.innerText = "Добавить задание"
         button.className = 'task-btn';



/*         const span = document.createElement('span');
        span.className = 'task-btn__label';
        span.textContent = 'Добавить задание';
        button.appendChild(span); */

        button.onclick = this.saveTask.bind(this);
        return  button
    }

    saveTask(){
        debugger
    }
}