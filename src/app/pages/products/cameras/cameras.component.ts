import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../components/back-to-top/back-to-top.component';
import { SeoService } from '../../../services/seo.service';

@Component({
  selector: 'app-cameras',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent],
  templateUrl: './cameras.component.html',
  styleUrl: './cameras.component.css'
})
export class CamerasComponent implements OnInit {
  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Təhlükəsizlik Kameraları',
      description: 'Eviniz və işinizin təhlükəsizliyi üçün ən yaxşı keyfiyyətli kamera həlləri. WiFi, 4G, Solar panelli və outdoor kameralar.',
      keywords: 'təhlükəsizlik kamerası, WiFi kamera, 4G kamera, solar kamera, outdoor kamera, Bakı',
      url: '/products/cameras'
    });
  }
}
