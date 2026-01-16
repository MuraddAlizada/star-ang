import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../components/back-to-top/back-to-top.component';
import { SeoService } from '../../../services/seo.service';

@Component({
  selector: 'app-tv-boxes',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent],
  templateUrl: './tv-boxes.component.html',
  styleUrl: './tv-boxes.component.css'
})
export class TvBoxesComponent implements OnInit {
  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'TV Boxlar',
      description: 'Android TV qutuları. Televizorunuzu ağıllı funksiyalarla təchiz edən cihazlar. Minlərlə kanal və tətbiq dəstəyi ilə.',
      keywords: 'TV Box, Android TV Box, 4K TV Box, streaming, IPTV, Bakı',
      url: '/products/tv-boxes'
    });
  }
}
