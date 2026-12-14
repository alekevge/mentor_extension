import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FullScreenService {

  _isFullScreen = signal(false);

   readonly isFullScreen = this._isFullScreen.asReadonly();

  // Вызывается один раз из APP_INITIALIZER
  async init(): Promise<void> {
    // 1. Проверяем, есть ли вообще chrome API (content script / обычная страница)
    return browser.tabs.getCurrent().then((state)=>{ this._isFullScreen.set(!!state)})
  }

}