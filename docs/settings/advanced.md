---
sidebar_position: 6
---

# Advanced Settings

The **Advanced Settings** Menu allows you to change various settings that are not covered by the other configuration menus and influence the overall behavior of the application.

---

## Opening Advanced Settings

The **Advanced Settings** Menu can be accessed from the settings page (1), by clicking the **Advanced** button (2).

<img
src="/img/settings/AdvancedConfig.png"
alt="vacs Settings Page with the settings button and the Advanced button numbered 1 and 2"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

---

The dialog is divided into four sections: **Audio & Radio** on the left, **Mini Mode** above **Interface** on the right, and **Remote Control** across the bottom.

{/* TODO(screenshot): /img/settings/AdvancedConfigPage.png - Recapture: the Advanced dialog was reorganized in vacs 3.2.0 into Audio & Radio and Mini Mode / Interface columns with Remote Control across the bottom, and is now much wider. Set the width below to fit the new image. */}

<img
src="/img/settings/AdvancedConfigPage.png"
alt="The Advanced settings dialog"
style={{
    width: "40%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

---

## Audio & Radio

### Audio backend

Selects the audio backend used by vacs (by default WASAPI for Windows, ALSA for Linux and CoreAudio for macOS).

### Couple mode

Controls how the **CPL** button behaves when coupling frequencies.

- **Original**: Click **CPL** to enter Couple Mode, then click an individual frequency to couple it. Click **CPL** again to exit Couple Mode. Double-clicking **CPL** while outside Couple Mode couples all TX-enabled frequencies at once.
- **Fast**: Click **FAST CPL** to immediately couple all TX-enabled frequencies at once, without entering Couple Mode. The button label changes from **CPL** to **FAST CPL** to reflect this behavior.

### Enable radio playback

When checked, vacs will record incoming radio transmissions - via TrackAudio or Audio for VATSIM, depending on your [Radio Integration](./transmit.md#radio-integration) - and make them available for playback. Disabling this setting stops all future recordings, stops a replay that is playing, and deletes all existing (non-exported) recordings.

## Mini Mode

Available from **vacs 3.2.0**.

These settings change how the [mini mode](/interface/overview#mini-mode) window looks. If you change them from a [remote control](/using-vacs/remote-control) browser while vacs is in mini mode, the mini window changes right away.

### Layout

Arranges the mini window:

- **Indicator left** (the default): the status indicator left of the two call slots.
- **Indicator right**: the status indicator right of the two call slots.
- **Indicator only**: just the status indicator, without the call slots.

### Scroll long labels

When checked (the default), a call label that does not fit into its slot scrolls through its text. Uncheck it to cut long labels off with an ellipsis instead. The setting is unavailable with the **Indicator only** layout, which has no labels.

## Interface

### Show scroll cue arrows

When checked (the default), a small tab with an arrow appears at each edge of the radio page, the direct access page and the client page where content is hidden. Uncheck it to hide the tabs. The mouse wheel still scrolls the pages as described in [Hidden content](../interface/overview.md#hidden-content).

## Remote Control

The **Remote Control** section allows you to enable and configure the [remote control feature](../using-vacs/remote-control.md), which provides the ability to control vacs remotely via a web interface.

### Enable remote control

When checked, the remote control feature is activated and vacs starts listening for incoming connections on the address and port configured below.

vacs does not change your firewall. If other devices cannot connect, allow the port on the machine running vacs, see [Troubleshooting](../using-vacs/remote-control.md#the-browser-cannot-connect).

### Address

The IP and port vacs should listen on for incoming remote control connections. By default, vacs listens on all available network interfaces on port 9600 (`0.0.0.0:9600`).

For sake of convenience, you can also just specify the IP (without port) and vacs will use the default port 9600.

See [Changing the listen address and port](../using-vacs/remote-control.md#changing-the-listen-address-or-port) for more details and examples.
