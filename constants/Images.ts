// I would use svg icons with createIconSetFromIcoMoon() and selection.json
// but the documentation says not to install additional packages
// I hope that solution is okay for this assigenment
// App is upgradable so we can easily add selection.json & icoomoon.ttf

export enum IMAGES {
  PL_HERO = require("../assets/images/pl-hero.png"),
  PL_ICON_BACK = require("../assets/images/pl-icon-back.png"),
  PL_ICON_DOTS = require("../assets/images/pl-icon-dots.png"),
  PL_LOGO = require("../assets/images/pl-logo.png"),
  SEARCH_ICON = require("../assets/images/search-icon.png"),
  STAR_ICON = require("../assets/images/star-icon.png"),

  TAB_FAVORITES_ICON = require("../assets/images/favorites-icon.png"),
  TAB_COMMENT_ICON = require("../assets/images/comment-icon.png"),
  TAB_NEW_SIGHTING_ICON = require("../assets/images/new-sighting-icon.png"),
  TAB_PIN_ICON = require("../assets/images/pin-icon.png"),

  TAB_FAVORITES_ACTIVE = require("../assets/images/favorites-active.png"),
  TAB_COMMENT_ACTIVE = require("../assets/images/comment-active.png"),
  TAB_NEW_SIGHTING_ACTIVE = require("../assets/images/new-sighting-active.png"),
  TAB_PIN_ACTIVE = require("../assets/images/sighting-list-active.png"),
}
