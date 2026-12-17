---
sidebar_position: 2
---

# Wayland

Wayland does not let an application observe the keyboard while another window has focus, so vacs binds its hotkeys through your desktop's global shortcuts portal instead. This has a few consequences:

- Keys are assigned in your desktop's shortcut settings, not in vacs. See [Platform support](../settings/hotkeys.md#platform-support) for how the Hotkeys and Transmit pages look on Wayland.
- On desktops whose portal offers no global shortcuts, for example GNOME before version 47 and older Plasma releases, keyboard shortcuts are unavailable altogether. vacs starts normally and says so on the Hotkeys and Transmit pages; joystick buttons and voice activation still work.
- If vacs reports that keyboard shortcuts are unavailable on a desktop that should support them, check that `xdg-desktop-portal` and the portal backend for your desktop are installed, for example `xdg-desktop-portal-kde`, `xdg-desktop-portal-gnome` or `xdg-desktop-portal-hyprland`.
- Wayland does not let one application press keys in another, so the [Audio for VATSIM](../settings/transmit.md#radio-integration) radio integration, which presses your Audio for VATSIM push-to-talk key for you, cannot work. TrackAudio is controlled directly and works as usual.
- Wayland does not let an application keep its window on top or choose where it appears, so the [Always on Top](/settings/misc#always-on-top) setting is unavailable, the [mini mode](/interface/overview#mini-mode) window does not stay on top of other windows, and vacs cannot remember or restore where you put it. On KDE Plasma, the mini window also keeps its title bar. Mini mode still works otherwise: it shows your calls and lets you handle them. A KWin script fixes all of this on KDE Plasma, see [KDE Plasma](#kde-plasma).

## KDE Plasma

On KDE Plasma, the **vacs window behavior** KWin script gives vacs the window behavior that Wayland does not let it set itself:

- The [Always on Top](/settings/misc#always-on-top) setting works.
- The [mini mode](/interface/overview#mini-mode) window stays on top, has no title bar, shows on all virtual desktops, and goes back to where you last moved it.

The script works with Plasma 5.27 and Plasma 6 and needs vacs 3.2.0 or later. To install it:

1. Open **System Settings** > **Window Management** > **KWin Scripts**.
2. Click **Get New...**, search for "vacs window behavior" and install it. You can also download the `.kwinscript` file from the [script's latest release](https://github.com/vacs-project/kwin-script/releases/latest) and add it with **Install from File...**.
3. Enable **vacs window behavior** in the list and click **Apply**.
4. Restart vacs. vacs looks for the script when it starts, so the **Always on Top** button stays unavailable until then.

Good to know:

- vacs remembers where you put the mini window only until vacs or KWin restarts. After that, the mini window first appears where the full window was.
- While **Always on Top** is on, the task manager tooltip shows the vacs window title a second time. vacs adds an invisible character to its window title to tell the script about the setting.

Without the script, you can still keep vacs on top yourself: press `Alt+F3` on the vacs window and choose **More Actions** > **Keep Above Others**.

On GNOME and other Wayland desktops, vacs cannot keep its window on top, and there is no script for them.
