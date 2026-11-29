# Simple Tabs on small wall panels

*A working concept for [Simple Tabs](https://github.com/agoberg85/home-assistant-simple-tabs)*

Simple Tabs is a good fit for wall panels, but devices such as the Sonoff NSPanel Pro (480 × 480) reveal a few usability issues:

- Tab titles take up too much space, while icons are too small for touch control.
- Not all tabs fit on the screen, and there is no indication of hidden tabs.
- The active tab title changes position, making it unsuitable as a fixed content heading.
- Animations make tab switching feel slow on less powerful devices.

The proposed improvements have already been implemented and tested in Home Assistant. Each has its own issue and pull request. All screenshots are 480 × 480 CSS pixels.

## The changes

### Tab width and icon size

`tab_width` sets a fixed tab width. With `hide_inactive_tab_titles: true` it applies only to the active tab, which then works as the content heading. `icon_height` sets the icon size.

![tab_width and icon_height](vision/img/tab-width.png)

### Arrows

`show_arrows: true` shows an arrow on each side where tabs are hidden.

![show_arrows](vision/img/arrows.png)

### Fixed position of the active tab

`align_active_tab: true` keeps the active tab at the `tabs_alignment` position, also for the first and last tab and when all tabs fit. The other tabs move instead.

![align_active_tab](vision/img/align.gif)

### No animations

`swipe_animation: false` already switches the content instantly, but the tab buttons and the tab bar were still animated. Now nothing is.

## Example configuration

All options together:

```yaml
type: custom:simple-tabs
hide_inactive_tab_titles: true
tab_width: 300px                  # 49
icon_height: 32px                 # 49
show_arrows: true                 # 48
align_active_tab: true            # 47
tabs_alignment: center
swipe_animation: false            # 46
tabs:
  - title: Home
    icon: mdi:home
    card:
      type: markdown
      content: Content of the home tab.
  # ...
```

## Merge order

| # | Change | Issue | PR | Size |
|---|---|---|---|---|
| 1 | No animations | [#46](https://github.com/agoberg85/home-assistant-simple-tabs/issues/46) | [#54](https://github.com/agoberg85/home-assistant-simple-tabs/pull/54) | +14 / −3 |
| 2 | Tab width and icon size | [#49](https://github.com/agoberg85/home-assistant-simple-tabs/issues/49) | [#55](https://github.com/agoberg85/home-assistant-simple-tabs/pull/55) | +44 / −2 |
| 3 | Arrows | [#48](https://github.com/agoberg85/home-assistant-simple-tabs/issues/48) | [#56](https://github.com/agoberg85/home-assistant-simple-tabs/pull/56) | +137 / −1 |
| 4 | Fixed position of the active tab | [#47](https://github.com/agoberg85/home-assistant-simple-tabs/issues/47) | [#57](https://github.com/agoberg85/home-assistant-simple-tabs/pull/57), builds on #56 | +84 / −2 |

All options are off by default, so existing configurations don't change. #55/#56 and #54/#57 touch the same lines, and I'll rebase after each merge.

Comments are welcome in the issues. Thank you, Anders, for Simple Tabs.
