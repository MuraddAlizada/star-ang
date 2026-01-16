import { Injectable } from '@angular/core';
import { Product } from '../components/product-card/product-card.component';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private allProducts: Product[] = [
    { 
      name: 'WiFi Kameralar', 
      description: 'Simsiz bağlantı ilə asanlıqla quraşdırın. Telefondan canlı izləyin.', 
      link: '/products/cameras', 
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=300&fit=crop',
      features: ['1080p HD', 'Gecə Görüntüsü', 'Mobil Tətbiq'],
      badge: 'Populyar',
      badgeType: 'popular'
    },
    { 
      name: '4G Sim Kartlı Kameralar', 
      description: 'WiFi bağlantıya ehtiyac yoxdur. Sim kartla mobil şəbəkə üzərindən işləyir.', 
      link: '/products/cameras/4g', 
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400&h=300&fit=crop',
      features: ['4G Mobil Şəbəkə', 'WiFi Ehtiyacı Yoxdur', 'Uzaq Məsafə'],
      badge: 'Yeni',
      badgeType: 'new'
    },
    { 
      name: 'Solar Panelli Kameralar', 
      description: 'Günəş enerjisi ilə işləyən müstəqil kameralar. Kabelsiz quraşdırma.', 
      link: '/products/cameras/panel', 
      image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=400&h=300&fit=crop',
      features: ['4-16 Kanal', 'HDD Saxlama', 'Uzaqdan Giriş'],
      badge: 'Pro',
      badgeType: 'pro'
    },
    { 
      name: 'Video Damafonlar', 
      description: 'Qapınızdakı hər kəsi görün. Telefondan cavab verin.', 
      link: '/products/damafonlar/video', 
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      features: ['HD Video', 'İki Tərəfli Səs', 'WiFi Bağlantı'],
      badge: 'Ən Çox Satılan'
    },
    { 
      name: 'Mənzil Damafonları', 
      description: 'Çox mənzilli binalar üçün peşəkar damafon sistemləri.', 
      link: '/products/damafonlar/menzil', 
      image: 'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=400&h=300&fit=crop',
      features: ['Çox İstifadəçi', 'Qapı Açma', 'Kart Oxuyucu']
    },
    { 
      name: 'Ağıllı Damafonlar', 
      description: 'Smart ev sisteminizə inteqrasiya. Səslə idarə edin.', 
      link: '/products/damafonlar/agilli', 
      image: 'https://images.unsplash.com/photo-1558089687-e1123b7c7d78?w=400&h=300&fit=crop',
      features: ['Alexa Dəstəyi', 'Google Home', 'Avtomatlaşdırma'],
      badge: 'Yeni',
      badgeType: 'new'
    },
    { 
      name: 'Ev Kinoteatrı Proyektorları', 
      description: 'Evinizi kinoteatra çevirin. Yüksək keyfiyyətli görüntü.', 
      link: '/products/projectors/ev', 
      image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&h=300&fit=crop',
      features: ['4K UHD', '3000+ Lümen', 'HDR Dəstəyi'],
      badge: 'Populyar',
      badgeType: 'popular'
    },
    { 
      name: 'Ofis Proyektorları', 
      description: 'Təqdimatlar və iclaslar üçün peşəkar proyektorlar.', 
      link: '/products/projectors/ofis', 
      image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&h=300&fit=crop',
      features: ['Full HD', 'Səssiz İşləmə', 'WiFi Bağlantı']
    },
    { 
      name: 'Mini Proyektorlar', 
      description: 'Kompakt və portativ. Hər yerə aparın.', 
      link: '/products/projectors/mini', 
      image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=400&h=300&fit=crop',
      features: ['Portativ', 'Batareya ilə', 'Bluetooth'],
      badge: 'Yeni',
      badgeType: 'new'
    },
    { 
      name: 'Android TV Boxlar', 
      description: 'Android OS ilə smart funksiyalar. Minlərlə kanal və tətbiq.', 
      link: '/products/tv-boxes/android', 
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
      features: ['Android 11-13', '4K Dəstəyi', 'WiFi + Ethernet'],
      badge: 'Populyar',
      badgeType: 'popular'
    },
    { 
      name: '4K Ultra HD TV Boxlar', 
      description: '4K Ultra HD görüntü ilə yüksək keyfiyyətli TV Boxlar.', 
      link: '/products/tv-boxes/4k', 
      image: 'https://images.unsplash.com/photo-1593359863503-f598dc6ce06f?w=400&h=300&fit=crop',
      features: ['4K Ultra HD', 'HDR10+', 'Dolby Audio'],
      badge: 'Yeni',
      badgeType: 'new'
    },
    { 
      name: 'Pro & Premium TV Boxlar', 
      description: 'Peşəkar performans üçün premium TV Boxlar. 8GB+ RAM.', 
      link: '/products/tv-boxes/pro', 
      image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop',
      features: ['8GB+ RAM', '128GB+ Yaddaş', '4K 60fps'],
      badge: 'Pro',
      badgeType: 'pro'
    },
    { 
      name: 'TV Kronşteynləri', 
      description: 'Divar üçün möhkəm və etibarlı tutucular.', 
      link: '/products/tv-accessories/kronstein', 
      image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=300&fit=crop',
      features: ['32-75 düym', 'Bucaq tənzimi']
    },
    { 
      name: 'HDMI Kabellər', 
      description: 'Yüksək sürətli HDMI 2.1 kabellər. 8K dəstəyi.', 
      link: '/products/tv-accessories/kabeller', 
      image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400&h=300&fit=crop',
      features: ['HDMI 2.1', '48Gbps']
    },
    { 
      name: 'Krosna Aparatları', 
      description: 'Peyklərdən gələn siqnalları qəbul və dekod edən cihazlar.', 
      link: '/products/tv-accessories/krosna', 
      image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=300&fit=crop',
      features: ['Mini Receivers', 'Receivers', 'HD/4K Dəstəyi']
    },
    { 
      name: 'Pultlar & Aksesuarlar', 
      description: 'Simsiz klaviaturalar, TV pultları və digər Bluetooth aksesuarlar.', 
      link: '/products/tv-accessories/pultlar', 
      image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=300&fit=crop',
      features: ['Universal Pult', 'Bluetooth', 'Simsiz Klaviatura']
    }
  ];

  search(query: string): Product[] {
    if (!query || query.trim().length < 2) {
      return [];
    }

    const searchTerm = query.toLowerCase().trim();
    return this.allProducts.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.features.some(feature => feature.toLowerCase().includes(searchTerm))
    );
  }

  getAllProducts(): Product[] {
    return this.allProducts;
  }
}

