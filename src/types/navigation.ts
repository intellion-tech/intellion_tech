export type NavigationLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavigationItem = NavigationLink & {
  children?: readonly NavigationLink[];
};
