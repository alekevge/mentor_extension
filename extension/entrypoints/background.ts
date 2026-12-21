import { Receiver } from "./background/receiver";
import { Translator } from "./background/translator";

export default defineBackground(() => {
  console.log('Hello background!', { id: browser.runtime.id });


  const receiver = new Receiver();
  const translator = new Translator();

  receiver.on("create-update-task", (payload) => translator.createUpdateTask(payload))

});
