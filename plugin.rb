# frozen_string_literal: true

# name: discourse-moments-tab
# about: Adds a Moments tab (the discourse-shoutbox message board) to the
#        experimental mobile footer navigation, and keeps the Discourse Rewind
#        avatar shimmer inside the page.
# version: 1.1.0
# authors: gchongo
# url: https://github.com/gchongo/discourse-moments-tab

enabled_site_setting :moments_tab_enabled

register_asset "stylesheets/common/moments-tab.scss"
