import { customizeTable } from "./content/variantTableCustomizer";

export default defineContentScript({
  matches: ['*://*.kompege.ru/*'],
   runAt: 'document_start', 

 async main() {
    // срабатывает когда заходишь на google.com
    console.log('Hello content.');
  //await injectScript('/confirm-hook.js', { keepInDom: false });
    window.onload = customizeTable;

  },
});



function checkMentor(){
  return true
}