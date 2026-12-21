import { customizeTable } from "./content/variantTableCustomizer";
import { getAuthData } from "./general/func";

export default defineContentScript({
  matches: ['*://*.kompege.ru/*'],
   runAt: 'document_start', 

 async main() {
    console.log('Hello content.');
  //await injectScript('/confirm-hook.js', { keepInDom: false });

    customize();
  },
});



async function customize() {
    const {token, record, error} = await getAuthData();
    if (record?.isMentor) {
      window.onload = customizeTable;
    }
}