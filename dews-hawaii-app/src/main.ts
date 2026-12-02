import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';

// Registers the chart download menu (CSV/XLS and images) on every Highcharts chart
import 'highcharts/modules/exporting';
import 'highcharts/modules/offline-exporting';
import 'highcharts/modules/export-data';
import * as Highcharts from 'highcharts';

// Data downloads first and a short list, so the menu isn't clipped inside small chart cards
Highcharts.setOptions({
  exporting: {
    buttons: {
      contextButton: {
        menuItems: ['downloadCSV', 'downloadXLS', 'separator', 'downloadPNG', 'downloadSVG', 'downloadPDF'],
      },
    },
  },
});

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
