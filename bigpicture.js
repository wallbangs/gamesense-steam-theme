(() => {
    function start() {
        const menuTitles = /^(MainMenu|QuickAccess)_/i;
        if (menuTitles.test(document.title)) return;
        if (document.title !== "Steam Big Picture Mode" &&
            !document.body.classList.contains("GamepadUIPopupWindowBody")) {
            return;
        }

        function styleMenus() {
            const themeSheet = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
                .find((link) => /\/(?:bigpicture|client)\.css(?:[?#]|$)/i.test(link.href));
            if (!themeSheet) return;

            let contexts;
            try {
                contexts = window.opener?.SteamUIStore?.WindowStore?.m_Parent
                    ?.m_GamepadNavigationManager?.m_rgAllContexts;
            } catch {
                return;
            }

            // These menus can be separate Steam documents without a Millennium stylesheet.
            const stylesheetUrl = new URL("bigpicture.css", themeSheet.href).href;
            for (const context of contexts ?? []) {
                for (const tree of context.m_rgGamepadNavigationTrees ?? []) {
                    const menuWindow = tree.m_window;
                    if (!menuWindow || menuWindow === window || menuWindow.closed) continue;

                    try {
                        const menu = menuWindow.document;
                        const isMenu = menuTitles.test(menu.title) ||
                            /^(MainNav|QuickAccess)/i.test(String(tree.m_ID ?? "")) ||
                            menu.querySelector("#MainNavMenuContainer, #QuickAccess-Menu");
                        if (!isMenu || !menu.head || menu.getElementById("gamesense-bigpicture-css")) continue;

                        const link = menu.createElement("link");
                        link.id = "gamesense-bigpicture-css";
                        link.rel = "stylesheet";
                        link.href = stylesheetUrl;
                        menu.head.append(link);
                    } catch {
                        // Steam can close a menu while a navigation tree still points to it.
                    }
                }
            }
        }

        styleMenus();
        const timer = window.setInterval(styleMenus, 400);
        window.addEventListener("pagehide", () => window.clearInterval(timer), { once: true });
    }

    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start, { once: true });
})();
