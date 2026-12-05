// Adds a Moments tab (the discourse-shoutbox message board) to the
// experimental mobile footer navigation — core's `mobile_footer_navigation`.
//
// The tab is a sidebar panel that stays out of the desktop sidebar (hidden)
// and opts into the bar through its `mobileTab`, the same way the Boards and
// Events plugins do. Which tabs the bar shows, and in what order, is up to the
// core setting `mobile_footer_navigation_tabs`; this plugin only offers
// Moments as one of its choices.
import { apiInitializer } from "discourse/lib/api";
import { routeWithin } from "discourse/lib/mobile-tab-bar";
import { i18n } from "discourse-i18n";

const TAB_KEY = "moments";
const MOMENTS_URL = "/shoutbox";
const DEFAULT_ICON = "compass";

export default apiInitializer((api) => {
  const siteSettings = api.container.lookup("service:site-settings");

  // The tab leads into the shoutbox plugin's pages and takes its name from
  // that plugin's translation — there is nothing to link to without it.
  if (!siteSettings.shoutbox_enabled) {
    return;
  }

  // Lists Moments among the choices of `mobile_footer_navigation_tabs`
  api.registerMobileFooterTab({
    key: TAB_KEY,
    label: "shoutbox.title",
    primary: siteSettings.moments_tab_primary,
  });

  api.addSidebarPanel(
    (BaseCustomSidebarPanel) =>
      class extends BaseCustomSidebarPanel {
        key = TAB_KEY;

        get hidden() {
          return true;
        }

        get mobileTab() {
          return {
            label: i18n("shoutbox.title"),
            icon: siteSettings.moments_tab_icon || DEFAULT_ICON,
            url: MOMENTS_URL,
            primary: siteSettings.moments_tab_primary,
            // Both routes the shoutbox plugin registers: the feed and the
            // per-message page. The latter is left unnested — it carries its
            // own back link, so the header need not add one.
            ownsRoute: (routeInfo) =>
              routeWithin(routeInfo, "shoutbox", "shoutboxMessage"),
          };
        }
      }
  );
});
