# GameSense Forum for Steam

A Steam desktop theme inspired by the GameSense/Skeet forum. The palette, spectrum stripe, Verdana sizing, and shelf width come from the saved forum stylesheet. Lime marks primary actions and online status. Links use blue. Notification cards, unread indicators, errors, and VAC and game-ban notices use purple.

## Install on Windows

1. Install [Millennium](https://docs.steambrew.app/users/getting-started/installation) for Steam.
2. Extract the archive and place the `GameSense-Forum` folder in `<Steam install folder>\millennium\themes`. The manifest should be at `<Steam install folder>\millennium\themes\GameSense-Forum\skin.json`.
3. In the Steam desktop app, open **Steam → Millennium → Themes** and select **GameSense Forum**. Restart Steam if prompted.

To revert, select Steam’s default theme in the same menu.

The theme styles the desktop Library, Collections, game details, Downloads, Settings, Storage Manager, notifications, pop-up menus, and Friends & Chat. Store coverage includes Featured, search, game pages, Cart, the checkout shell, web sign-in, Charts, News, Points Shop, Discovery Queue, Wishlist, and Personal Calendar. Community styles include profiles, Groups, Discussions, Broadcasts, Workshop, Market, Badges, Inventory, and notifications.

The theme includes CSS for Big Picture menus, Steam Input, the default on-screen keyboard, and Shift+Tab tools such as Game Notes and media controls. It also styles the Chromium-rendered sign-in, account picker, and startup indicator.

The stylesheet applies to views Millennium can reach. Steam's native updater runs before the theme loader. Windows and games draw their own interfaces independently. You can edit the shared colors in `palette.css`.
