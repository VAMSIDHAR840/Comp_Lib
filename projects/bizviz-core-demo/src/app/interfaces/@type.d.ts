export interface NavItem {
  name: string;
  icon: string;
  route: string;
  expanded?: boolean;
  subItems?: NavItem[];
}
