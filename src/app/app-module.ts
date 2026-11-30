import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { AppComponent } from './app';
import { FormsModule } from '@angular/forms';
import { Calender } from './components/calender/calender';
import { Task } from './components/task/task';
import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeEsEc from '@angular/common/locales/es-EC';
import { Weather } from './components/weather/weather';
import { Pc } from './components/pc/pc';
import { Services } from './components/services/services';
import { Music } from './components/music/music';
import { Notes } from './components/notes/notes';
registerLocaleData(localeEsEc, 'es-EC');
@NgModule({
  declarations: [AppComponent, Calender, Task, Weather, Pc, Services, Music, Notes],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), { provide: LOCALE_ID, useValue: 'es-EC' }],
  bootstrap: [AppComponent],
})
export class AppModule {}