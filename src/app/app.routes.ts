import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'products',
    children: [
      {
        path: 'cameras',
        children: [
          {
            path: '',
            loadComponent: () => import('./pages/products/cameras/cameras.component').then(m => m.CamerasComponent)
          },
          {
            path: 'wifi',
            loadComponent: () => import('./pages/products/cameras/wifi/wifi.component').then(m => m.WifiComponent)
          },
          {
            path: '4g',
            loadComponent: () => import('./pages/products/cameras/4g/4g.component').then(m => m.FourGComponent)
          },
          {
            path: 'panel',
            loadComponent: () => import('./pages/products/cameras/panel/panel.component').then(m => m.PanelComponent)
          },
          {
            path: 'ptz',
            loadComponent: () => import('./pages/products/cameras/ptz/ptz.component').then(m => m.PtzComponent)
          }
        ]
      },
      {
        path: 'damafonlar',
        children: [
          {
            path: '',
            loadComponent: () => import('./pages/products/damafonlar/damafonlar.component').then(m => m.DamafonlarComponent)
          },
          {
            path: 'video',
            loadComponent: () => import('./pages/products/damafonlar/video/video.component').then(m => m.VideoComponent)
          },
          {
            path: 'menzil',
            loadComponent: () => import('./pages/products/damafonlar/menzil/menzil.component').then(m => m.MenzilComponent)
          },
          {
            path: 'agilli',
            loadComponent: () => import('./pages/products/damafonlar/agilli/agilli.component').then(m => m.AgilliComponent)
          }
        ]
      },
      {
        path: 'projectors',
        children: [
          {
            path: '',
            loadComponent: () => import('./pages/products/projectors/projectors.component').then(m => m.ProjectorsComponent)
          },
          {
            path: 'ev',
            loadComponent: () => import('./pages/products/projectors/ev/ev.component').then(m => m.EvComponent)
          },
          {
            path: 'mini',
            loadComponent: () => import('./pages/products/projectors/mini/mini.component').then(m => m.MiniComponent)
          }
        ]
      },
      {
        path: 'tv-boxes',
        children: [
          {
            path: '',
            loadComponent: () => import('./pages/products/tv-boxes/tv-boxes.component').then(m => m.TvBoxesComponent)
          },
          {
            path: 'android',
            loadComponent: () => import('./pages/products/tv-boxes/android/android.component').then(m => m.AndroidComponent)
          },
          {
            path: '4k',
            loadComponent: () => import('./pages/products/tv-boxes/4k/4k.component').then(m => m.FourKComponent)
          },
          {
            path: 'pro',
            loadComponent: () => import('./pages/products/tv-boxes/pro/pro.component').then(m => m.ProComponent)
          }
        ]
      },
      {
        path: 'tv-accessories',
        children: [
          {
            path: '',
            loadComponent: () => import('./pages/products/tv-accessories/tv-accessories.component').then(m => m.TvAccessoriesComponent)
          },
          {
            path: 'tv-box',
            loadComponent: () => import('./pages/products/tv-accessories/tv-box/tv-box.component').then(m => m.TvBoxComponent)
          },
          {
            path: 'kronstein',
            loadComponent: () => import('./pages/products/tv-accessories/kronstein/kronstein.component').then(m => m.KronsteinComponent)
          },
          {
            path: 'kabeller',
            loadComponent: () => import('./pages/products/tv-accessories/kabeller/kabeller.component').then(m => m.KabellerComponent)
          },
          {
            path: 'krosna',
            loadComponent: () => import('./pages/products/tv-accessories/krosna/krosna.component').then(m => m.KrosnaComponent)
          },
          {
            path: 'pultlar',
            loadComponent: () => import('./pages/products/tv-accessories/pultlar/pultlar.component').then(m => m.PultlarComponent)
          }
        ]
      }
    ]
  },
  {
    path: '404',
    loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
