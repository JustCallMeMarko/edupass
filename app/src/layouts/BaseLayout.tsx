import { ChevronsUpDown, CircleHelp, Ellipsis, Settings, UserRound } from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useSidebar } from "@/hooks/use-sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { dashboardNavigation, type DashboardRole } from "@/constants/dashboard-navigation";
import type { DashboardRoutes } from "@/constants/routes";
import logo from "../assets/Logo.svg";

type DashboardLayoutProps = { role: DashboardRole; routes: DashboardRoutes };

function DashboardSidebar({ role, routes }: DashboardLayoutProps) {
  const { isMobile } = useSidebar();
  const navigate = useNavigate();
  const { items, label } = dashboardNavigation[role];

  if (isMobile) return null;

  function openMenuDestination(path: string) {
    void navigate(path);
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link
              to={routes.HOME}
              aria-label="EduPass home"
              className="grid h-8 w-full grid-cols-[2rem_minmax(0,1fr)] items-center gap-2 overflow-hidden rounded-md text-sm font-semibold hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sidebar-ring"
            >
              <span className="flex size-7 items-center justify-center justify-self-center rounded-md bg-black">
                <img src={logo} alt="" className="size-7 brightness-0 invert" />
              </span>
              <span
                aria-hidden="true"
                className="whitespace-nowrap group-data-[collapsible=icon]:opacity-0 motion-safe:transition-opacity motion-safe:duration-150"
              >
                EduPass
              </span>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarSeparator className="self-stretch data-horizontal:w-auto group-data-[collapsible=icon]:ml-2.5 group-data-[collapsible=icon]:self-start group-data-[collapsible=icon]:data-horizontal:w-7" />

      <SidebarContent>
        <nav aria-label={label + " navigation"}>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map(({ path, label: itemLabel, icon: Icon }) => (
                  <SidebarMenuItem key={path}>
                    <SidebarMenuButton
                      aria-label={itemLabel}
                      tooltip={itemLabel}
                      className="aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium"
                      render={<NavLink to={path} end />}
                    >
                      <Icon aria-hidden="true" />
                      <span>{itemLabel}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </nav>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                    size="lg"
                    tooltip="Profile"
                    aria-label="Open profile menu"
                    className="data-[popup-open]:bg-sidebar-accent"
                  />
                }
              >
                <Avatar size="sm">
                  <AvatarFallback>
                    <UserRound aria-hidden="true" className="size-4" />
                  </AvatarFallback>
                </Avatar>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-medium">Profile</span>
                  <span className="truncate text-xs text-sidebar-foreground/65">{label}</span>
                </span>
                <ChevronsUpDown
                  aria-hidden="true"
                  className="ml-auto group-data-[collapsible=icon]:hidden"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="right" sideOffset={8} className="min-w-40">
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => openMenuDestination(routes.PROFILE)}
                >
                  <UserRound aria-hidden="true" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => openMenuDestination(routes.SETTINGS)}
                >
                  <Settings aria-hidden="true" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => openMenuDestination(routes.HELP)}
                >
                  <CircleHelp aria-hidden="true" />
                  Help / Docs
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

const mobileTabClass =
  "flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full px-2 text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function MobileDashboardNavigation({ role, routes }: DashboardLayoutProps) {
  const { items, label } = dashboardNavigation[role];
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const mainItems = items.slice(0, 3);
  const extraItems = items.slice(3);
  const accountItems = [
    { path: routes.PROFILE, label: "Profile", icon: UserRound },
    { path: routes.SETTINGS, label: "Settings", icon: Settings },
    { path: routes.HELP, label: "Help / Docs", icon: CircleHelp },
  ];
  const activePath = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const moreIsActive = [...extraItems, ...accountItems].some(({ path }) => path === activePath);

  return (
    <nav
      aria-label={label + " mobile navigation"}
      className="pointer-events-none fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 px-4 md:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-76 gap-1 rounded-full border border-white/15 bg-[#242526] p-[3px] shadow-lg">
        {mainItems.map(({ path, label: itemLabel, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end
            aria-label={itemLabel}
            className={
              mobileTabClass + " aria-[current=page]:bg-white/15 aria-[current=page]:text-white"
            }
          >
            <Icon aria-hidden="true" className="size-5.25" />
          </NavLink>
        ))}
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="More navigation options"
            render={
              <Button
                variant="ghost"
                data-active={moreIsActive}
                className={
                  mobileTabClass +
                  " h-auto data-[active=true]:bg-white/15 data-[active=true]:text-white"
                }
              />
            }
          >
            <Ellipsis aria-hidden="true" className="size-5.25" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            side="top"
            sideOffset={12}
            className="w-60 min-w-0 max-w-[calc(100vw-2rem)] rounded-xl p-2"
          >
            {extraItems.map(({ path, label: itemLabel, icon: Icon }) => (
              <DropdownMenuItem
                key={path}
                className="min-h-12 cursor-pointer gap-3 rounded-lg px-3 py-2 text-base"
                onClick={() => void navigate(path)}
              >
                <Icon aria-hidden="true" className="size-5.25" />
                {itemLabel}
              </DropdownMenuItem>
            ))}
            {extraItems.length > 0 && <DropdownMenuSeparator />}
            {accountItems.map(({ path, label: itemLabel, icon: Icon }) => (
              <DropdownMenuItem
                key={path}
                className="min-h-12 cursor-pointer gap-3 rounded-lg px-3 py-2 text-base"
                onClick={() => void navigate(path)}
              >
                <Icon aria-hidden="true" className="size-5.25" />
                {itemLabel}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}

function DashboardHeader() {
  const { open } = useSidebar();

  return (
    <header className="sticky top-0 z-20 hidden h-[calc(3rem+1px)] shrink-0 items-center border-b bg-background px-4 md:flex">
      <SidebarTrigger aria-expanded={open} />
    </header>
  );
}

export default function BaseLayout({ role, routes }: DashboardLayoutProps) {
  return (
    <TooltipProvider>
      <SidebarProvider style={{ "--sidebar-width": "13rem" } as React.CSSProperties}>
        <DashboardSidebar role={role} routes={routes} />
        <SidebarInset className="min-w-0">
          <DashboardHeader />
          <div className="mx-auto w-full max-w-6xl px-5 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-8 md:py-8 lg:px-12">
            <Outlet />
          </div>
          <MobileDashboardNavigation role={role} routes={routes} />
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
