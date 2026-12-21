import { KomApi } from "./api";
import { Variant } from "./type";
import { waitFor } from "./utills";
import './task_bttn.css';
import { Messenger } from "./messenger";

export function customizeTable(){
    const komApi = new KomApi();
          
    komApi.getVariants()
          .then((data)=>{
            waitFor(".variantList table", document).then((table:HTMLElement) => {
                    const customizer = new Customizer(data, table);
                })
            })
          .catch((err)=>{console.log("err",err)})
}


class  Customizer{
    variants: Variant[]
    table: HTMLElement;
    observer: MutationObserver;
    messenger: Messenger;
    buttonsMap: Map<number, HTMLButtonElement> = new Map();

    constructor(data:Variant[], table: HTMLElement){
        this.variants = data;
        this.table = table;
        this.messenger = new Messenger();
        
        this.table.addEventListener("click", () => {this.update()});
        this.observer = new MutationObserver(() => {this.update()});
        this.observer.observe(this.table, { childList: true, subtree: true });
        this.update();
    }

    update(){
        try {
                this.customize()
            }
        finally 
        {
            this.observer.takeRecords()
        }     
    }

    customize(){
       for (const variant of this.variants) {
            const kim = variant['kim']
            
            const el:HTMLElement|null = this.table.querySelector<HTMLElement>(`[href='/variant?kim=${kim}']`)
            if (el==null) continue
            const hasButton = el.parentElement!.querySelector<HTMLElement>("button.task-btn")
            if (hasButton) continue

            const button = this.addButton();
            button.addEventListener('click', (ev)=>{ this.saveTask(ev, variant) })
            el.parentNode?.appendChild(button);
            this.buttonsMap.set(kim, button);
            el.parentElement!.style.position ="relative"
        }
    }

    addButton(){
        const button = document.createElement("button")
        button.innerText = "Добавить задание"
        button.className = 'task-btn';
        return  button
    }

    saveTask(event: Event, variant:Variant){
        event.stopPropagation();
        this.toggleButton(variant.kim, true)
        this.messenger.send("create-update-task", variant)
                      .then((data) => { this.responseHandler(data); })
                      .catch((err) => { console.error("create-update-task",err); })
                      .finally(() =>  { this.toggleButton(variant.kim, false); })
    }

    toggleButton(kim:number, state:boolean){
        const btn = this.buttonsMap.get(kim);
        if (!btn) return;

        if (state) {
            btn?.classList.add("is-loading");
        } else {
            btn?.classList.remove("is-loading");
        }
        btn.disabled = state;
    }

    responseHandler(response:any){
       if  (response['error'])
        alert (response['error'])
       else {
         alert(`Задание создано ${response['kim']}`)
       }
    }
}