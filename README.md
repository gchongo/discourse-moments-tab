# discourse-moments-tab

Adds a **Moments** tab to Discourse's experimental
[mobile footer navigation](https://meta.discourse.org/t/try-the-experimental-mobile-footer-navigation/417307).
The tab leads to the message board of the
[discourse-shoutbox](https://github.com/gchongo/discourse-shoutbox) plugin.

It is a small companion plugin: one initializer, one small stylesheet, three
settings, no migrations. It does not change anything in the mobile footer
navigation itself — it only offers Moments to it, the same way the Boards and
Events plugins do.

## Requirements

- [discourse-shoutbox](https://github.com/gchongo/discourse-shoutbox) installed
  and enabled. Without it the tab is not registered.
- The core setting `mobile footer navigation` enabled.

## Install

Add the clone step to your `app.yml` after_code hooks:

```yaml
hooks:
  after_code:
    - exec:
        cd: $home/plugins
        cmd:
          - git clone https://github.com/gchongo/discourse-moments-tab.git
```

Then `./launcher rebuild app`.

On a running container the plugin can also be cloned straight into the plugins
folder, followed by a precompile and a restart:

```sh
docker exec app git clone https://github.com/gchongo/discourse-moments-tab.git /var/www/discourse/plugins/discourse-moments-tab
docker exec app bash -c 'cd /var/www/discourse && su discourse -c "RAILS_ENV=production bundle exec rake assets:precompile"'
docker restart app
```

Keep the `app.yml` entry as well, so a rebuild does not drop the plugin.

## Settings

Settings → Plugins → Moments tab
(`/admin/plugins/discourse-moments-tab`).

- `moments_tab_enabled` (default: true) registers the tab. Turning it off
  disables the plugin.
- `moments_tab_primary` (default: true) places Moments right after the forum's
  tab, ahead of other add-ons, so it stays on the bar instead of under More.
- `moments_tab_icon` (default: compass) is the icon of the tab. The bar shows
  icons only; the name is read out by screen readers.

The tab's name is the message board's own translation
(`js.shoutbox.title`, "Moments"), so the sidebar link, the page title and the
tab always share one name. Change it under Customize → Text.

## Which tabs the bar shows

This plugin deliberately has no setting of its own for that. Which tabs the bar
shows, and in what order, is the core setting `mobile_footer_navigation_tabs`
(available once this plugin is installed: Moments appears among its choices).

- Four tabs or fewer: all of them sit on the bar and there is no More menu.
- More than four: only the first three sit on the bar, the rest go under More.
- The order follows the list.

## How it behaves

- On phones the forum's menu leaves out links to sections that have a tab of
  their own, so the Moments sidebar link disappears from the hamburger menu
  there and the tab takes its place. The desktop sidebar keeps the link.
- Tapping the tab goes to `/shoutbox`; while the tab is active, tapping it again
  returns to the message list.
- On a message's page (`/shoutbox/m/:id`) the tab is active, but the page is not
  treated as a nested one: it already carries its own back link, so the header
  does not add a second one.

## Rewind avatar shimmer

While a Discourse Rewind is waiting to be opened, the Rewind plugin lays a
48px shimmer over the header avatar, placed for core's 40px avatar button.
This site's theme makes that button 32px and flush with the page's right edge,
so the shimmer ran past the page and made every page 2px wider than the
screen. On a phone the page could then be dragged sideways, showing blank
space beside it — only while logged in, and only while the Rewind notification
is active.

The plugin's stylesheet centres the shimmer on the avatar
(`assets/stylesheets/common/moments-tab.scss`). Turning the plugin off turns
that fix off with it.

## Notes

- The plugin API this relies on (`mobileTab` on a sidebar panel,
  `registerMobileFooterTab`, `routeWithin`) is marked experimental by Discourse
  and may change in a future upgrade.
- To remove the tab, turn the plugin off or set `moments_tab_enabled` to false.
