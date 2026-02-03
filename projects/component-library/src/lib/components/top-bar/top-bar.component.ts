import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  HostListener,
  ElementRef,
  SimpleChanges,
} from '@angular/core';
import { ComponentLibraryService } from '../../component-library.service';
import { Router } from '@angular/router';
declare const window: any;
declare var bootstrap: any;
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
declare var app_brand_cfg: any;
@Component({
  selector: 'lib-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.scss'],
})
export class TopBarComponent implements OnInit {
  navList: NavItem[] = [];
  showBox: boolean = false;
  spacekey = window.sessionStorage.getItem('bvz_spacekey');
  collapsed: boolean = false;
  selectedRoute: string = '';
  permissions: any[] = [];
  @Input() dropdownItems: { id: string; name: string }[] = [];
  @Output() selectedItem = new EventEmitter<string>();
  @Input() searchResults: any[] = [];
  @Output() searchValueChanged = new EventEmitter<string>();
  @Output() searchValueClicked = new EventEmitter<string>();
  selectedWorkspace: { id: string; name: string } | null = null;
  workspaceDetails = {};
  workspaceData: any;
  tenantName: any;
  workspace = [];
  workspaceName: any;
  permissionsArr: any[] = [];
  searchTriggered = false;
  activeIndex: number = -1;
  brandConfig = window.parent['app_brand_cfg'] || window['app_brand_cfg'];
  logoUrl: any;
  appName: any;
  isMobile: boolean = false;
  isBdb: boolean = true;
  userIdFromSession: number = Number(sessionStorage.getItem('bvz_userid'));
  @Output() signOutClicked: EventEmitter<void> = new EventEmitter();
  iconNumberToValue: any = {
    '998315': 'administration',
    '898305': 'security',
    // '829590' : "bdbForm",
    '829590': 'forms',
    '798406': 'pipeline',
    '798306': 'dataConnector',
    '498314': 'designer',
    '98323': 'servey',
    '98317': 'ds_lab',
    '98407': 'genai',
  };

  admin: boolean = false;
  userSecurity: boolean = false;
  setting: boolean = true;
  userInfo: any;
  myAccount = true;
  about = true;
  signOut = true;
  customSignout = 'default';
  myaccountRoute = '/home/#/myaccount';
  aboutRoute = '/home/#/home/welcome';
  adminRoute = '/home/#/admin';
  notificationCount: any = 0;
  notifications: any = [];
  isNavigating = false;
  designerPermission: boolean = false;

  navItems: NavItem[] = [
    { name: 'Create', icon: 'create', route: '/create', subItems: [] },
    {
      name: 'Home',
      icon: 'home',
      route: 'home/#/home/document',
      subItems: [],
    },
    {
      name: 'Data search',
      icon: 'data_search',
      route: 'data-search',
      subItems: [],
    },
    {
      name: 'Data center',
      pKey: 10002,
      icon: 'data_center',
      route: '',
      subItems: [
        {
          name: 'My connectors',
          icon: 'connector',
          route: 'datacenter/#/data-connector',
        },
        {
          name: 'Data Quality',
          icon: 'data_quality',
          route: 'datacenter/#/quality',
        },
        {
          pKey: 100110,
          name: 'Data Preparation',
          icon: 'data_prep',
          route: 'datacenter/#/preparation',
        },
        {
          name: 'Widgets',
          icon: 'widgets',
          route: 'datacenter/#/widgets',
        },
        {
          name: 'Feature Store',
          icon: 'feature_store',
          route: 'datacenter/#/featurestore',
        },
      ],
    },
    {
      name: 'Data Engineering',
      icon: 'data_engineering',
      route: '',
      subItems: [
        {
          name: 'Pipeline',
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
          name: 'Clusters',
          pKey: 10075,
          icon: 'jobs',
          route: 'datapipeline/index.html',
          subRoute: '/cannelClusterEvents',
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
          icon: 'trash',
          route: 'datapipeline/index.html',
          subRoute: '/trash',
        },
        {
          name: 'Data Science Lab',
          pKey: 1100113,
          icon: 'ds_lab',
          route: 'notebook/index.html',
        },
      ],
    },
    {
      name: 'Reports',
      pKey: 2,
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
      name: 'Others',
      icon: 'others',
      route: 'others',
      subItems: [
        {
          name: 'Survey',
          pKey: 10013,
          icon: 'servey',
          route: 'data-center/adsf',
        },
        {
          name: 'Forms',
          pKey: 10195,
          icon: 'forms',
          route: 'data-center/asdf',
        },
      ],
    },
    { name: 'Support', icon: 'support', route: '/support', subItems: [] },
  ];
  sessionStorage: any;
  constructor(
    private router: Router,
    private elementRef: ElementRef,
    private componentLibraryService: ComponentLibraryService
  ) {
    this.isMobile = window.innerWidth <= 768;
  }

  ngOnInit() {
    this.isMobile = window.innerWidth <= 768;
    this.logoUrl =
      (window.parent['appRootPath'] || window['appRootPath']) +
      'home/shared/brand/images/BIZVIZ_logo.png';
    this.appName = this.brandConfig.appShortName;
    this.getUserPermissions();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.searchResults && changes.searchResults.currentValue) {
      this.activeIndex = 0;
    }
    this.logoUrl =
      (window.parent['appRootPath'] || window['appRootPath']) +
      'home/shared/brand/images/BIZVIZ_logo.png';
    this.appName =
      window.parent['app_brand_cfg']?.appShortName ||
      window['app_brand_cfg']?.appShortName;
  }

  ngAfterViewInit() {
    this.logoUrl =
      (window.parent['appRootPath'] || window['appRootPath']) +
      'home/shared/brand/images/BIZVIZ_logo.png';
    this.appName =
      window.parent['app_brand_cfg']?.appShortName ||
      window['app_brand_cfg']?.appShortName;
  }

  onSelect(item: { id: string; name: string }) {
    this.selectedWorkspace = item;
    this.selectedItem.emit(item.id);
  }

  getUserPermissions() {
    const bvz_authInfo = sessionStorage.getItem('bvz_authInfo') ?? '';
    this.notificationCount = bvz_authInfo
      ? JSON.parse(bvz_authInfo)?.notificationCount
      : 0;
    this.notifications = bvz_authInfo
      ? JSON.parse(bvz_authInfo)?.notifications || []
      : [];

    this.isMobile = window.innerWidth <= 768;
    this.logoUrl =
      (window.parent['appRootPath'] || window['appRootPath']) +
      'home/shared/brand/images/BIZVIZ_logo.png';
    this.appName = this.brandConfig.appShortName;
    this.tenantName = sessionStorage.getItem('bvz_tenant');
    const parsedInfo = bvz_authInfo ? JSON.parse(bvz_authInfo) : {};
    const permissions = parsedInfo?.permissions ?? [];
    this.userInfo = parsedInfo?.user ?? {};
    this.designerPermission =
      permissions?.some((perm: { name: string }) => perm.name === 'Designer') ||
      false;

    // console.log('designerPermission', this.designerPermission);
    // const permissions = bvz_authInfo
    //   ? JSON.parse(bvz_authInfo)?.permissions
    //   : [];

    // this.userInfo = bvz_authInfo ? JSON.parse(bvz_authInfo)?.user : {};

    this.permissionsArr = permissions;
    this.permissionsArr = this.permissionsArr.map(perm => {
      if (perm.name == 'Data Science Labs') perm.name = 'DS Lab';
      if (perm.name == 'BDB Form') perm.name = 'Forms';
      if (perm.name == 'User') perm.name = 'Security';
      if (perm.name == 'Data Agent') perm.icon = '98407';
      perm.icon = this.iconNumberToValue[perm.icon];
      return perm;
    });
    this.permissions.push({
      icon: 'home',
      name: 'Home',
      nameId: 'Home',
      menuDisplayType: 1,
      status: 1,
    });
    this.permissions.push(...this.permissionsArr);
    this.permissions.push({
      icon: 'reports',
      name: 'Report',
      nameId: 'Report',
      menuDisplayType: 1,
      status: 1,
    });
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
    this.permissions.forEach(app => {
      if (app.name == 'Data Pipeline') {
        app['route'] = '/datapipeline/index.html';
      } else if (app.name == 'Home') {
        app['route'] = '/home/#/home/document';
      } else if (app.name == 'Admin') {
        app['route'] = '/home/#/admin';
      } else if (app.name == 'Security') {
        app['route'] = '/home/#/users';
      } else if (app.name == 'Forms') {
        app['route'] = '/forms/index.html';
      } else if (app.name == 'Data Center') {
        app['route'] = '/datacenter/#/connectors';
      } else if (app.name == 'Designer') {
        app['route'] = '/designer/views/designer/designhome.html';
      } else if (app.name == 'Survey') {
        app['route'] = '/survey/views/survey/index.html#/';
      } else if (app.name == 'DS Lab') {
        app['route'] = '/notebook/index.html';
      } else if (app.name == 'Report') {
        app['route'] = '/home/#/home/action/createstory';
      } else if (app.name == 'Data Agent') {
        app['route'] = '/newGenAi/#/genai';
      }
    });
    this.permissions.forEach(per => {
      if (per.name == 'Security') {
        this.userSecurity = true;
      } else if (per.name == 'Admin') {
        this.admin = true;
      } else {
      }
    });
    if (this.userSecurity && this.admin) {
      this.adminRoute = '/home/#/admin';
    } else if (this.userSecurity && !this.admin) {
      this.adminRoute = '/home/#/users';
    } else if (!this.userSecurity && this.admin) {
      this.adminRoute = '/home/#/admin';
    } else if (!this.userSecurity && !this.admin) {
      this.setting = false;
    }
    this.workspaceData = sessionStorage.getItem('workspace');
  }

  logout() {
    this.signOutClicked.emit();
  }

  afterLogout(): void {
    let route = 'signin';
    if (
      sessionStorage.getItem('bvz_authInfo') &&
      JSON.parse(sessionStorage.getItem('bvz_authInfo') + '').user.lite === true
    ) {
      route = 'lite-preview';
    }
    let ssoURL = sessionStorage.getItem('sso_login_url');
    localStorage.clear();
    sessionStorage.clear();
    sessionStorage.setItem('sso_login_url', ssoURL + '');

    window.location.href = `${window.location.origin}/home/#/${route}`;
    // this.router.navigate([route]).then(() => {
    //   window.location.reload();
    // });
  }

  showPopup(item: NavItem): void {
    item.showPopup = true;
  }

  hidePopup(item: NavItem): void {
    item.showPopup = false;
  }

  navigateBy(item: any, route: string): void {
    if (sessionStorage.getItem('currentPage')) {
      // sessionStorage.removeItem('currentPage');
    }
    let appRootPath = window.parent['appRootPath'] || window['appRootPath'];
    sessionStorage.setItem('selectedRoute', item.route);
    let url = `${window['server_url']}${route}`;
    if (appRootPath) {
      appRootPath = appRootPath.replace(/\/$/, '');
      url = `${appRootPath}${route}`;
    }

    if (
      item &&
      item != '' &&
      (item.name === 'Designer' ||
        item.name == 'Forms' ||
        item.name == 'Survey')
    )
      window.open(url, '_blank');
    else parent.window.location.href = url;
    if (item.route === 'notebook/index.html')
      sessionStorage.removeItem('currentPage');
  }
  closeAllPopups() {
    this.searchTriggered = false;
  }
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.closeAllPopups();
    }
  }

  globalFilter(event: string) {
    this.searchTriggered = true;
    this.searchValueChanged.emit(event);

    if (!event) {
      this.resetSearch();
    }

    if (!this.isNavigating) {
      this.activeIndex = this.searchResults.length ? 0 : -1;
    }

    this.isNavigating = false; // Reset after filter
  }
  onKeyDown(event: KeyboardEvent) {
    if (!this.searchTriggered || this.searchResults.length === 0) return;

    this.isNavigating = true;

    if (event.key === 'ArrowDown') {
      this.activeIndex = (this.activeIndex + 1) % this.searchResults.length;
      event.preventDefault();
    } else if (event.key === 'ArrowUp') {
      this.activeIndex =
        (this.activeIndex - 1 + this.searchResults.length) %
        this.searchResults.length;
      event.preventDefault();
    } else if (event.key === 'Enter') {
      if (this.activeIndex >= 0) {
        this.navigateGlobalSearch(this.searchResults[this.activeIndex]);
      }
      event.preventDefault();
    }

    setTimeout(() => {
      const items = document.querySelectorAll('.sidebar-item1');
      const activeItem = items[this.activeIndex] as HTMLElement;
      if (activeItem) {
        activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  navigateGlobalSearch(items: any): void {
    let assetType = items.Asset_Type;
    let appRootPath = window.parent['appRootPath'] || window['appRootPath'];
    let route = '';

    if (!items || !items.Asset_Type || !items.keys) {
      console.warn('Invalid item passed to navigation');
      return;
    }

    const dataCenterTypes = [
      'Database',
      'Dataset Attribute',
      'Datastore Attribute',
    ];
    const dataconnectorTypes = ['Data Connector'];
    const datasheetTypes = ['Datasheet'];
    const DatasandboxTypes = ['Sandbox'];
    const DatasetTypes = ['Dataset'];
    const datastoreTypes = ['Datastore'];
    const featureStoreTypes = ['Feature Store'];
    const dashboardTypes = ['Dashboard'];
    const WidgetType = ['Widget'];
    const PipelineTypes = ['Pipeline', 'Pipeline Component', 'Event'];
    const jobTypes = ['Job', 'Task'];
    const dsProjectTypes = [
      'DS Project',
      'Artifact',
      'Utility Script',
      'Notebook',
    ];
    const dsAiAgents = ['Agentic Tool'];
    const dsModelTypes = ['Model'];
    const reportTypes = ['Report'];
    const tableTypes = ['Table', 'Attribute'];
    const apiTypes = ['API Service'];

    if (dataCenterTypes.includes(assetType)) {
      route = appRootPath
        ? 'datacenter/#/connectors'
        : '/datacenter/#/connectors';
    } else if (dataconnectorTypes.includes(assetType)) {
      const connectorID = String(items.keys?.datasourceID || 'unknown');
      if (items.keys?.Connector_Type === 'googleanalyticsapiconnector') {
        route = appRootPath
          ? `datacenter/#/connector-googleanal-update/${connectorID}`
          : `/datacenter/#/connector-googleanal-update/${connectorID}`;
      } else if (items.keys?.Connector_Type === 'googlesheetapiconnector') {
        route = appRootPath
          ? `datacenter/#/connector-googlesheet-update/${connectorID}`
          : `/datacenter/#/connector-googlesheet-update/${connectorID}`;
      } else if (items.keys?.Connector_Type === 'googlebigqueryapiconnector') {
        route = appRootPath
          ? `datacenter/#/connector-googleBigQuery-update/${connectorID}`
          : `/datacenter/#/connector-googleBigQuery-update/${connectorID}`;
      } else if (items.keys?.Connector_Type === 'googleformapiconnector') {
        route = appRootPath
          ? `datacenter/#/connector-googleform-update/${connectorID}`
          : `/datacenter/#/connector-googleform-update/${connectorID}`;
      } else if (items.keys?.Connector_Type === 'mongo') {
        route = appRootPath
          ? `datacenter/#/connector-mongodb-update/${connectorID}`
          : `/datacenter/#/connector-mongodb-update/${connectorID}`;
      } else {
        const rawType = items.keys?.Connector_Type;
        const type =
          rawType === 'jiraapiconnector'
            ? 'jira'
            : String(rawType || 'unknown');
        route = appRootPath
          ? `datacenter/#/connector-${type}-update/${connectorID}`
          : `/datacenter/#/connector-${type}-update/${connectorID}`;
      }
    } else if (WidgetType.includes(assetType)) {
      route = appRootPath
        ? `datacenter/#/connectors`
        : `/datacenter/#/connectors`;
      let item = JSON.stringify(items);
      sessionStorage.setItem('widgetPage', `${item}`);
    } else if (datasheetTypes.includes(assetType)) {
      const sheetid = String(items.keys?.id || 'unknown');
      route = appRootPath
        ? `datacenter/#/datasheets/update/${sheetid}`
        : `/datacenter/#/datasheets/update/${sheetid}`;
    } else if (DatasandboxTypes.includes(assetType)) {
      const datasandboxID = String(items.keys?.id || 'unknown');
      route = appRootPath
        ? `datacenter/#/connectors`
        : `/datacenter/#/connectors`;
      sessionStorage.setItem(
        'searchCriteria',
        JSON.stringify({
          assetType: assetType,
          datasandboxID: datasandboxID,
        })
      );
      sessionStorage.setItem('currentRoute', route);
    } else if (DatasetTypes.includes(assetType)) {
      const datasetId = String(items.keys?.datasourceID || 'unknown');

      if (items.keys?.Connector_Type === 'jiraapiconnector') {
        route = appRootPath
          ? `datacenter/#/datasets/jira/update/${datasetId}`
          : `/datacenter/#/datasets/jira/update/${datasetId}`;
      } else if (items.keys?.Connector_Type === 'googlesheetapiconnector') {
        route = appRootPath
          ? `datacenter/#/datasets/googlesheet/update/${datasetId}`
          : `/datacenter/#/datasets/googlesheet/update/${datasetId}`;
      } else if (items.keys?.Connector_Type === 'googleanalyticsapiconnector') {
        route = appRootPath
          ? `datacenter/#/datasets/ga/update/${datasetId}`
          : `/datacenter/#/datasets/ga/update/${datasetId}`;
      } else if (items.keys?.Connector_Type === 'googleformapiconnector') {
        route = appRootPath
          ? `datacenter/#/datasets/googleform/update/${datasetId}`
          : `/datacenter/#/datasets/googleform/update/${datasetId}`;
      } else {
        route = appRootPath
          ? `datacenter/#/datasets/update/${datasetId}`
          : `/datacenter/#/datasets/update/${datasetId}`;
      }
    } else if (datastoreTypes.includes(assetType)) {
      const datastoreID = String(items.keys?.id || 'unknown');
      if (items.keys?.Type === 2) {
        route = appRootPath
          ? `datacenter/#/metadatastores/update/${datastoreID}`
          : `datacenter/#/metadatastores/update/${datastoreID}`;
      } else {
        route = appRootPath
          ? `datacenter/#/datastores/update/${datastoreID}`
          : `/datacenter/#/datastores/update/${datastoreID}`;
      }
    } else if (featureStoreTypes.includes(assetType)) {
      const featurestoreID = String(items.keys?.id || 'unknown');
      const connectorID = String(items.keys?.datasourceID || 'unknown');
      route = appRootPath
        ? `datacenter/#/feature-store/${connectorID}/${featurestoreID}`
        : `/datacenter/#/feature-store/${connectorID}/${featurestoreID}`;
    } else if (dashboardTypes.includes(assetType)) {
      route = appRootPath
        ? 'designer/views/designer/designhome.html'
        : '/designer/views/designer/designhome.html';

      const url = appRootPath
        ? `${appRootPath}${route}`
        : `${window['server_url']}${route}`;

      window.open(url, '_blank');
      this.designerPermission = false;
      // console.log('athis.designerPermission', this.designerPermission);
      this.resetSearch();
      return;
    } else if (PipelineTypes.includes(assetType)) {
      const pipelineId = String(items.keys?.pipelineId || 'unknown');
      sessionStorage.setItem('currentPage', `/editor?id=${pipelineId}`);
      localStorage.setItem('currentPage', `/editor?id=${pipelineId}`);
      route = appRootPath
        ? 'datapipeline/index.html'
        : '/datapipeline/index.html';
    } else if (jobTypes.includes(assetType)) {
      // console.log('assetType', assetType);
      const jobId = String(items.keys?.jobId || 'unknown');
      // console.log('jobId', jobId);
      sessionStorage.setItem('currentPage', `/job-editor?id=${jobId}`);
      localStorage.setItem('currentPage', `/job-editor?id=${jobId}`);
      route = appRootPath
        ? 'datapipeline/index.html'
        : '/datapipeline/index.html';
    } else if (dsProjectTypes.includes(assetType)) {
      let item = JSON.stringify(items);
      sessionStorage.setItem('DsPage', `${item}`);
      route = appRootPath ? 'notebook/index.html' : '/notebook/index.html';
      this.searchValueClicked.emit(items);
    } else if (dsAiAgents.includes(assetType)) {
      let item = JSON.stringify(items);
      sessionStorage.setItem('AgenticPage', `${item}`);
      route = appRootPath ? 'notebook/index.html' : '/notebook/index.html';
      this.searchValueClicked.emit(items);
    } else if (dsModelTypes.includes(assetType)) {
      let item = JSON.stringify(items);
      sessionStorage.setItem('ModelPage', `${item}`);
      route = appRootPath ? 'notebook/index.html' : '/notebook/index.html';
      this.searchValueClicked.emit(items);
    } else if (reportTypes.includes(assetType)) {
      route = appRootPath ? 'home/#/home/document' : '/home/#/home/document';
      const item = JSON.stringify(items);
      sessionStorage.setItem('reportPage', item);

      const targetUrl = appRootPath
        ? `${appRootPath}${route}`
        : `${window['server_url']}${route}`;

      if (parent.window.location.href === targetUrl) {
        parent.window.location.reload();
      } else {
        parent.window.location.href = targetUrl;
      }

      this.resetSearch();
      return;
    } else if (tableTypes.includes(assetType)) {
      route = appRootPath
        ? 'home/#/home/datacatalog'
        : '/home/#/home/datacatalog';
      let item = JSON.stringify(items);
      sessionStorage.setItem('tablePage', `${item}`);
    } else if (apiTypes.includes(assetType)) {
      const apiID = String(items.keys?.id || 'unknown');
      route = appRootPath
        ? `datacenter/#/data-as-api/update/${apiID}`
        : `/datacenter/#/data-as-api/update/${apiID}`;
    }

    if (route) {
      parent.window.location.href = appRootPath
        ? `${appRootPath}${route}`
        : `${window['server_url']}${route}`;
      this.resetSearch();
    } else {
      console.warn(`No matching route found for asset type: ${assetType}`);
    }
  }

  resetSearch() {
    this.searchTriggered = false;
    this.searchResults = [];
    // Clear the value in the lib-search component
    this.activeIndex = -1;

    const searchInput = document.querySelector(
      '.search-bar input'
    ) as HTMLInputElement;
    if (searchInput) {
      searchInput.value = '';
      searchInput.blur(); // Optional: remove focus
    }
  }

  seeAll() {
    window.location.href = `${window.location.origin}/home/#/notifications`;
  }
}
