import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
interface NavItem {
  name: string;
  icon: string;
  route: string;
  pKey?: number;
  subItems?: NavItem[];
  selected?: boolean;
  subRoute?: string;
  showPopup?: boolean;
}
@Component({
  selector: 'lib-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.css', '../../styles/styles.scss'],
})
export class SideBarComponent implements OnInit {
  constructor(private router: Router) {}

  @Output() selectedNavItem = new EventEmitter<NavItem>();
  parentItemData!: NavItem;
  subItemData!: NavItem;
  collapsed: boolean = false;
  selectedRoute: string = '';
  darkMode: Boolean = sessionStorage.getItem('theme') == 'dark' ? true : false;
  navList: NavItem[] = [];
  navItems: NavItem[] = [
    {
      name: 'Home',
      icon: 'home',
      route: 'home/#/home/document',
      subItems: [],
    },
    // {
    //   name: 'Data Search',
    //   icon: 'data_search',
    //   route: 'home/#/home/global-search-home',
    //   subItems: [],
    // },
    {
      name: 'Catalog',
      icon: 'data_catalog',
      route: 'home/#/home/datacatalog',
      subItems: [],
    },
    {
      name: 'Data Center',
      pKey: 10002,
      icon: 'data_center',
      route: 'datacenter/index.html',
      subItems: [
        {
          name: 'My Connectors',
          icon: 'connector',
          route: 'datacenter/#/connectors',
          subRoute: 'datacenter/#/connectors',
        },
        // {
        //   name: 'Data Quality',
        //   icon: 'data_quality',
        //   route: 'datacenter/#/dataQualityView',
        //   subRoute: 'datacenter/#/dataQualityView',
        // },
        {
          pKey: 100110,
          name: 'Data Preparation',
          icon: 'data_prep',
          route: 'datacenter/index.html',
          subRoute: '/preparation',
        },
        {
          name: 'Lake House',
          icon: 'data_lake',
          route: 'datacenter/#/lakeHouse',
          subRoute: 'datacenter/#/lakeHouse',
        },
      ],
    },
    {
      name: 'Data Engineering',
      icon: 'data_engineering',
      route: 'datapipeline/index.html',
      pKey: 10075,
      subItems: [
        {
          name: 'Pipelines',
          pKey: 10075,
          icon: 'data_pipeline',
          route: 'datapipeline/index.html',
          subRoute: '/pipelines',
        },
        {
          name: 'Jobs',
          pKey: 10075,
          icon: 'jobs',
          route: 'datapipeline/index.html',
          subRoute: '/jobs',
        },
        {
          name: 'Overview',
          pKey: 10075,
          icon: 'overview',
          route: 'datapipeline/index.html',
          subRoute: '/dashboard/job',
        },
        {
          name: 'Trash',
          pKey: 10075,
          icon: 'delete',
          route: 'datapipeline/index.html',
          subRoute: '/trash',
        },
      ],
    },
    {
      name: 'Data Science Lab',
      pKey: 1100113,
      icon: 'ds_lab',
      route: 'notebook/index.html',
      subItems: [
        {
          name: 'Projects',
          icon: 'project_menu',
          route: 'notebook/index.html',
          subRoute: '/project',
        },
        {
          name: 'Agentic Tools',
          icon: 'project_menu',
          route: 'notebook/index.html',
          subRoute: '/ai-agents',
        },
        {
          name: 'Models',
          icon: 'model_menu',
          route: 'notebook/index.html',
          subRoute: '/model',
        },
        {
          name: 'AutoML',
          icon: 'automl',
          route: 'notebook/index.html',
          subRoute: '/automl',
        },
        {
          name: 'Trash',
          icon: 'delete',
          route: 'notebook/index.html',
          subRoute: '/trash',
        },
      ],
    },
    {
      name: 'Reports',
      icon: 'reports',
      route: 'home/#/home/action/createstory',
      subItems: [],
    },
    {
      name: 'Designer',
      pKey: 10008,
      icon: 'designer',
      route: 'designer/views/designer/designhome.html',
      subItems: [],
    },
    {
      name: 'Data Agent',
      pKey: 101145,
      icon: 'genai',
      route: 'newGenAi/#/genai',
      subItems: [],
    },
    {
      name: 'Monitoring',
      icon: 'pipeline_moniter',
      route: 'monitoringDashboard/',
      subItems: [],
    },
    {
      name: 'Others',
      icon: 'others',
      route: '',
      subItems: [
        {
          name: 'Survey',
          pKey: 10013,
          icon: 'servey',
          route: 'survey/views/survey/index.html#/',
          subRoute: 'survey/views/survey/index.html#/',
        },
        {
          name: 'Forms',
          pKey: 10195,
          icon: 'forms',
          route: 'forms/index.html',
          subRoute: 'forms/index.html',
        },
      ],
    },
    // { name: 'Support', icon: 'support', route: '/support', subItems: [] },
  ];

  ngOnInit(): void {
    this.setTheme(this.getStoredTheme());
    this.getUserPermissions();
    const currentUrl = this.router.url;
    let status = this.getCollapseStatus();
    if (status == 'open' || status == null) {
      this.collapsed = false;
      sessionStorage.setItem('sidebar', 'open');
    } else {
      this.collapsed = true;
      sessionStorage.setItem('sidebar', 'close');
    }
    if (currentUrl.includes('connectors')) {
      this.navList.forEach(item => {
        if (item.name == 'Data Center') {
          item.selected = true;
        }
      });
    }
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const allowedRoutes = [
          '/trash',
          '/dashboard/job',
          '/jobs',
          '/pipelines',
        ];
        let currentRoute = sessionStorage.getItem('currentPage') || '';
        if (
          sessionStorage.getItem('selectedRoute') ===
            'datapipeline/index.html' &&
          allowedRoutes.includes(currentRoute)
        ) {
          for (const item of this.navList) {
            if (item.subItems && item.subItems.length > 0) {
              const matchSubRoute = item.subItems.find(
                sub => sub.subRoute === currentRoute
              );
              if (matchSubRoute) {
                this.parentItemData = item;
                this.subItemData = matchSubRoute;
                this.onSubItemClick(this.subItemData, this.parentItemData);
                break;
              }
            }
          }
        }
      }
    });
  }

  getUserPermissions() {
    const userInfo = sessionStorage.getItem('bvz_authInfo') ?? '';
    let permissions = [];
    try {
      if (userInfo == '' || userInfo == undefined) {
        permissions = [];
      } else {
        const parsed = JSON.parse(userInfo);
        permissions = parsed?.permissions ?? [];
      }
    } catch (e) {
      console.error('Error parsing user info from sessionStorage:', e);
      permissions = [];
    }

    // const permissions = userInfo ? JSON.parse(userInfo)?.permissions : [];
    const permissionPKeys = permissions.map(
      (permission: { pKey: number }) => permission.pKey
    );
    this.navList = this.navItems
      .map(nav => {
        if (
          !nav.pKey ||
          (permissionPKeys?.length && permissionPKeys.includes(nav.pKey))
        ) {
          if (nav.subItems && nav.subItems.length > 0) {
            const filteredSubItems = nav.subItems.filter(
              subItem =>
                !subItem.pKey ||
                (permissionPKeys?.length &&
                  permissionPKeys.includes(subItem.pKey))
            );
            return { ...nav, subItems: filteredSubItems };
          }
          return nav;
        }
        return null;
      })
      .filter((nav): nav is NavItem => nav !== null);

    if (this.navList[this.navList.length - 1].name == 'Others') {
      if (this.navList[this.navList.length - 1]?.subItems?.length == 0) {
        this.navList.splice(this.navList.length - 1, 1);
      }
    }

    this.settingInitialLoad();
  }

  settingInitialLoad(): void {
    const selectedRoute =
      sessionStorage.getItem('selectedRoute') || 'home/#/home/document';
    this.selectedRoute = sessionStorage.getItem('subRoute') || '';
    const findItem = this.navList.find(item => item.route === selectedRoute);
    if (findItem) {
      findItem.selected = true;
      if (findItem?.subItems?.length) {
        const subItem = findItem.subItems.find(
          subItem => subItem.subRoute === this.selectedRoute
        );
        subItem && (subItem.selected = true);
      }
    }
  }

  onItemClick(item: NavItem): void {
    // this.selectedRoute = item.route;
    item.selected = !item.selected;
    if (!item?.subItems?.length && item.route) {
      sessionStorage.setItem('selectedRoute', item.route);
      sessionStorage.removeItem('subRoute');
      sessionStorage.removeItem('currentPage');
    }
    // if (item.route) {
    //   sessionStorage.setItem('selectedRoute', item.route);
    // }
    // if (!item.selected) {
    //   item.subItems?.forEach(subItem => (subItem.selected = false));
    // }
    this.selectedNavItem.emit(item);
  }

  // Handle sub-item clicks
  onSubItemClick(subItem: NavItem, parentItem: NavItem): void {
    this.selectedRoute = subItem.subRoute || '';
    parentItem.selected = true;
    subItem.selected = true;
    // parentItem.subItems?.forEach(sibling => {
    //   if (sibling !== subItem) {
    //     sibling.selected = false;
    //   }
    // });
    if (subItem.route && subItem.subRoute) {
      sessionStorage.setItem('selectedRoute', parentItem.route);
      sessionStorage.setItem('subRoute', subItem.subRoute);
    }
    this.selectedNavItem.emit(subItem);
    sessionStorage.setItem('currentPage', subItem.subRoute ?? '');
  }

  // Helper method to determine if a parent item or its sub-items are active
  isActive(item: NavItem): boolean {
    const isItem = // item.route === this.selectedRoute ||
      item.subItems?.some(subItem => subItem.route === this.selectedRoute);
    return isItem || false;
  }

  collapse() {
    this.collapsed = !this.collapsed;
    sessionStorage.setItem('sidebar', this.collapsed ? 'close' : 'open');
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    this.setTheme(this.darkMode ? 'dark' : 'light');
  }

  setTheme(theme: 'light' | 'dark'): void {
    document.body.setAttribute('data-theme', theme);
    sessionStorage.setItem('theme', theme);
    localStorage.setItem('theme', theme);
  }

  isSubItemsSelected(item: NavItem): boolean {
    return !!item.subItems?.some(subItem => subItem.selected);
  }

  get parentRoute(): string {
    return sessionStorage.getItem('selectedRoute') ?? '';
  }

  getStoredTheme(): 'light' | 'dark' {
    return (sessionStorage.getItem('theme') as 'light' | 'dark') || 'light';
  }
  getCollapseStatus() {
    return sessionStorage.getItem('sidebar');
  }

  showPopup(item: NavItem): void {
    item.showPopup = true;
  }

  hidePopup(item: any) {
    item.hideTimeout = setTimeout(() => {
      item.showPopup = false;
    }, 50);
  }

  keepPopupOpen(item: any) {
    if (item.hideTimeout) {
      clearTimeout(item.hideTimeout);
    }
    item.showPopup = true;
  }
}
