import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../components/back-to-top/back-to-top.component';
import { SeoService } from '../../../services/seo.service';

@Component({
  selector: 'app-damafonlar',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent],
  templateUrl: './damafonlar.component.html',
  styleUrl: './damafonlar.component.css'
})
export class DamafonlarComponent implements OnInit {
  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Damafon Sistemləri',
      description: 'Video damafonlar və qapı zəngi sistemləri. Ev və iş üçün ağıllı həllər. Smart damafonlar, mənzil damafonları və qlazok kameralar.',
      keywords: 'damafon, video damafon, smart damafon, mənzil damafonu, qapı zəngi, Bakı',
      url: '/products/damafonlar'
    });
  }
}
