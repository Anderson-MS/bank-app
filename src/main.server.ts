import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appRoutes } from './app/app.routes';
import { provideServerRendering } from '@angular/ssr';
import { provideRouter } from '@angular/router';

export default function bootstrap() {
  return bootstrapApplication(AppComponent, {
    providers: [
      provideRouter(appRoutes),
      provideServerRendering()
     
      
    ]
  });
}
