---
sidebar_position: 1
---

# Overview
This page provides a complete overview of the vacs interface, including layout structure, button groups, basic call handling and basic call source selection.

## General Layout

The interface is divided into several functional areas:

---
### Top Status Bar
The top bar displays:

1. The current time
2. The VATSIM CID used for your vacs connection
3. The active station (e.g., 'LOWW_APP')
4. The running vacs version
5. (If you are not using the latest version, that an update is available.)
6. The call status indicator, see below. Click it to switch to [mini mode](#mini-mode).
7. (If a call fails, the reason, here REMOTE TARGET DID NOT ANSWER.)

The small status indicator (6) in the top-left corner shows call state:
- 🟢 Green → Ready / Connected
- 🟠 Orange → Connecting, reconnecting, or connected without incoming audio
- ⚫ Gray → Idle / Not connected

This can also be supplemented by an audible indication. For futher information, see [Call Settings](../settings/call.md).

If the indicator stays orange on a call that is otherwise established, the call is not delivering audio to you. A muted speaker icon on the call in the call sequence marks which call is affected. See [One-way audio](../troubleshooting/audio.md#one-way-audio-you-cannot-hear-the-other-controller).

In a [conference call](../using-vacs/conference-calls.md) the indicator reports the worst connection in the call, not the call as a whole. It is green only while every participant is connected, so a single participant whose connection has dropped turns it orange even though everyone else is fine. The call display shows the same thing with its icons, and a disconnected participant takes precedence over one that is merely not sending audio: you see the disconnected icon, not the muted speaker.

<img
src="/img/interface/topbar.png"
alt="The top status bar with its contents numbered 1 to 7"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

### Function Buttons
The upper button row contains operational controls such aus:

- **PRIO**: Initiate PRIO Calls, see below.
- **HOLD**
- **CONF**: Add further sectors to a running call, see below.
- **SUITE PICKUP**
- **TRANS**
- **DIV**
- **PLAYBACK**
- **SAY AGAIN**
- **SPLIT**

Of these buttons, PRIO, CONF, PLAYBACK and SAY AGAIN are functional; the rest are not simulated yet.

**CONF** turns a running call into a conference: press it, then the key of the sector you want to add. It is only available while a call is established, and lights up while the call is a conference. See [Conference calls](../using-vacs/conference-calls.md) for how it works and who may use it.

**SAY AGAIN** replays the most recent recorded radio transmission without leaving the page you are on. See [Say Again](./playback.md#say-again) for what it does and when it is available.

A PRIO Call indicates to the reciever of the call, that the caller considers this call to be urgent. It is highlighted with a yellow border in the recievers vacs, and uses a special sound, to gain attention.

<img
src="/img/interface/tabbed_incoming_call_prio.gif"
alt="vacs Settings Page"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

PRIO-Calls can be disabled, see [Call Settings](../settings/call.md).

--- 

### Direct Access Page

:::info[Terminology Definition]

For clarity within this documentation, the following terms are used:

- **Direct Access Page** → The central station grid containing all available coordination positions (outlined in blue in the image below).
- **Direct Access Key** → An individual station button within the Direct Access Page used to initiate or receive calls (one of them outlined in violet in the image below).

These terms are used consistently throughout the documentation.
:::

The direct access page contains all available coordination stations.

Each key represents one station and may appear in different states:

1. Key that does not reference a station (flat disabled key, any label in gray; the key marked here has no label).
2. Station that is online and callable (raised enabled key with black text).
3. Key referencing a station not currently online on vacs (flat disabled key with black text).
4. Station currently controlled by your position (raised enabled key with gray text).

Some FIRs also set up [conference keys](../using-vacs/conference-calls.md#conference-keys), which call several stations with one press. They look like a regular station key and light up only while all of their stations are ringing or in the call.

<img
src="/img/interface/directaccesspage.png"
alt="The direct access page with the four key states numbered 1 to 4"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

The direct access page is the primary interaction area for initiating and receiving calls.

### Bottom Control Bar

The lower section contains further buttons, which are important during the useage of vacs.

<img
src="/img/interface/bottom.png"
alt="vacs Settings Page"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

#### Radio 
The Radio button indicates the current state of the [Radio Integration](../settings/transmit.md#radio-integration) and allows reconnecting when necessary. The button color and state reflect the current radio status.

| Button Color    | Text Color | Enabled  | State                            | Description                                                                                                                                                                              |
| --------------- | ---------- | -------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gray            | Gray       | Disabled | Radio Integration not configured | Radio Integration is set to **None**, or the required Radio PTT key is missing (e.g., no key captured for Voice Activation, or no pseudo-PTT key configured for Audio for VATSIM). |
| Gray            | Black      | Enabled  | Not connected                    | Radio integration is configured, but no connection to TrackAudio exists, so your radio PTT key does nothing. Click the button to retry the connection; with TrackAudio it also opens the [Radio page](./radio.md), which then offers a Retry link. *(In Audio for VATSIM this state usually does not occur.)* |
| Gray            | Black      | Enabled  | Connected, no RX                 | A connection to the radio client exists, but no frequency is currently being received. *(In Audio for VATSIM this state usually does not occur.)*                                        |
| Emerald         | Black      | Enabled  | Idle                             | At least one frequency is tuned and ready, but nobody is currently transmitting and you are not transmitting.                                                                            |
| Cornflower Blue | Black      | Enabled  | Active transmission              | Either you or someone else (pilot, other station in general) is currently transmitting on the tuned frequency.                                                                                                       |
| Red             | Black      | Enabled  | Error                            | The connection to TrackAudio was lost, or several transmit attempts in a row got no response from it. Click the button to reconnect, see [Troubleshooting](./radio.md#troubleshooting). |


#### CPL 

The CPL button is used to [cross couple](./radio.md#cross-coupling) radio frequencies. See the [Radio page documentation](./radio.md#cross-coupling) for a full explanation of how coupling works and the available modes.

The functionality is only available if TrackAudio radio integration is used and a connection to TrackAudio is established.

#### RADIO PRIO 
This button always affects your call microphone according to your chosen [Call Mic Mode](../settings/transmit.md#call-mic-mode), and additionally couples with your [Radio Integration](../settings/transmit.md#radio-integration) if one is configured. For a full breakdown of every combination, please refer to [Transmit Modes](../settings/transmit.md#how-call-mic-mode-and-radio-integration-interact).

#### Phone
The Phone button provides quick navigation back to the main phone interface and indicates active phone communication.

| Button Behavior | Description |
|-----------------|-------------|
| Gray | When no phone call is active, the button remains unchanged (gray). |
| Solid green | When a phone call is active, the Phone button lights up continuously in green, matching the call display. |

_On click behavior_

Clicking the **Phone** button always navigates back toward the top level of the phone interface.

| Current Location | Result |
|------------------|--------|
| Inside any menu (e.g. settings page, sub-settings page, mission page, telephone directory) | The interface exits the current menu and returns to the phone interface. |
| Inside a tabbed profile | The interface navigates one page level upward within the tab structure. |
| Inside a non-tabbed profile | The interface navigates directly to the top-level page. |
| Already on the top level | The fallback profile is displayed. |

#### END 
The END button is used to terminate calls and to exit menus, returning the interface toward the main level.

| Button Behavior | Description |
|-----------------|-------------|
| Static | The END button does not change its appearance and does not indicate any state. |

_On click behavior_

Clicking the **END** button performs two actions depending on the current interface state.

| Current Situation | Result |
|-------------------|--------|
| Active outgoing call | The outgoing call is cancelled. |
| Active call | The call is terminated. In a conference you leave it, and it ends for everyone only if you are the leader. |
| Rejected / error call display | The call entry is cleared from the display. |
| Radio playback running | The replay is stopped, whether it was started on the Playback page or with **SAY AGAIN**. |
| Inside any menu (e.g. settings page, sub-settings page, mission page, telephone directory) | The interface exits the current menu. |
| Inside a tabbed profile | The interface navigates one page level upward within the tab structure. |
| Inside a non-tabbed profile | The interface navigates directly to the top-level page. |
| Already on the top level | The fallback profile remains displayed. |

#### Tabs (Tabbed Layout)

If you are using the Tabbed-Layout, the pre-configured tabs will be visible in the right part of the Bottom Control Bar.

### Split and Cycle Views

Most profiles show the radio page and the phone page one at a time, and you switch between them with the **Radio** and **Phone** buttons. A profile can instead ask for one of two views that let you keep both in sight. Which view you get is part of the profile your FIR publishes, so there is nothing to configure in vacs, and neither view has anything to do with the unimplemented **SPLIT** key in the upper function key row.

Both views require the TrackAudio [Radio Integration](../settings/transmit.md#radio-integration) and a tabbed profile. With Audio for VATSIM, or without a radio integration, such a profile behaves like any other and keeps the Radio and Phone buttons.

**Split view** replaces the Radio and Phone buttons with two tabs:

| Tab | Shows |
|-----|-------|
| Phone | The phone page across the whole main area, as usual. |
| Radio | The radio page on the left and the direct access keys of the phone page on the right. This is the mixed view. |

<img
src="/img/interface/split_view_mixed.png"
alt="A split view profile in the mixed view, the radio page next to the direct access keys"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

**Cycle view** replaces the Radio and Phone buttons with a single **Page** button carrying three cells, **R**, **P** and **M**. Every click moves one step on: **R** for the radio page, **P** for the phone page, **M** for the mixed view. The cell of the page you are on is highlighted.

<img
src="/img/interface/page_cycle_button.png"
alt="The Page button of a cycle view profile with the M cell highlighted"
style={{
    width: "6rem",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

With either view, vacs opens the mixed view when the profile loads. Selecting the Radio tab, or stepping to **R** or **M**, also retries the TrackAudio connection if it is currently down.

_The divider_

In the mixed view, the two pages are separated by a divider you can move. It stays invisible until you point at the gap between the pages, where it shows up as a gray bar and the cursor changes to a left-right arrow. Drag it with the mouse or your finger to give the direct access keys more or less room; the radio page takes whatever is left. The keys can be narrowed down to a single column, and the radio page always keeps enough space for one frequency object.

Double-click the divider to put it back to the default width. vacs remembers the width you set for each profile separately, including after a restart.

By default the direct access keys get room for four columns. Your FIR can set a different starting width, either as a number of key columns or as a number of frequency columns on the radio page, with the keys taking the rest. Dragging the divider always overrides that, and the double-click returns to the width your FIR chose.

<img src="/img/interface/split_view_columns.png" alt="The mixed view of a profile that sets five key columns for the phone page" className="screenshot" style={{ width: "80%" }} />

In the mixed view the direct access keys are slightly narrower than usual, so more of them fit next to the radio page.

### Hidden content

The radio page, the direct access page and the client page you see without a profile have no scrollbar. When one of them has more content than fits, a small gray tab with an arrow appears at each edge where the rest is hidden. The tab disappears once you have scrolled to the end in that direction.

Click or tap a tab to scroll one row or column toward it. If a page has more columns than fit but all of its rows are visible, the mouse wheel scrolls it sideways, without holding Shift. If the page also has hidden content above or below, the mouse wheel scrolls up and down as usual.

If you do not want the tabs, turn off **Show scroll cue arrows** in the [Advanced Settings](../settings/advanced.md#show-scroll-cue-arrows).

<img src="/img/interface/hidden_content.png" alt="The radio page with a tab at its top edge and the direct access page with a tab at its right edge" className="screenshot" style={{ width: "80%" }} />

---

## Mini mode

Available from **vacs 3.2.0**.

Mini mode shrinks vacs into a small window that stays on top of your other windows, so you can give the screen to your radar client and still see and handle your calls. The mini window has no title bar and shows the status indicator (1) next to two slots of the call queue (2 and 3).

:::tip[How to switch to mini mode]
Click the small call status indicator in the top left of the top status bar (6 in the image under [Top Status Bar](#top-status-bar)). You can also bind a [key](/settings/hotkeys#toggle-mini-mode).
:::

<img src="/img/interface/mini_mode.png" alt="The mini window with the status indicator numbered 1, a call with ACC E1 EC in the first slot numbered 2 and a waiting call from ACC N1 EC in the second slot numbered 3" className="screenshot" style={{ width: "22rem" }} />

- **The status indicator (1)** shows the same colors as in the full window.
- **The first slot (2)** shows your current call, in the same colors as the call display. Click it to end the call, or to clear a rejected or failed call.
- **The second slot (3)** shows the first call waiting in the call queue. Click it to accept the call. If you are in a call, [End active call on accept](/settings/call#end-active-call-on-accept) decides what happens, as in the full window.

When you are not in a call, both slots show waiting calls. Further waiting calls are not shown in the mini window: you only hear them ring. A conference shows **CONF**, as on the call display. The mini window does not show the disconnected and muted speaker icons of the call display; the status indicator turns orange as usual.

Labels that do not fit into a slot scroll through their text. You can have them cut off instead, see [Scroll long labels](/settings/advanced#scroll-long-labels).

### Moving the mini window

Press anywhere on the mini window and drag to move it. vacs remembers where you put it, and where you put the full window too, also when you close vacs while in mini mode. vacs always starts in the full window, even if you closed it in mini mode, and opens the mini window at its remembered place the next time you switch to it. If that place is no longer on any of your screens, for example because a monitor is unplugged, the mini window stays where the full window was.

### Returning to the full window

Click the status indicator to return to the full window. If you move the mouse more than a few pixels while you click, vacs moves the mini window instead. vacs restores the size, position and zoom you had before, as well as fullscreen or a maximized window, and the [Always on Top](/settings/misc#always-on-top) setting.

vacs also returns to the full window by itself whenever something needs your attention:

- an error message,
- your connection being terminated,
- choosing your position when you connect.

You can also switch to and from mini mode with a [key binding](/settings/hotkeys#toggle-mini-mode).

The zoom shortcuts (`Ctrl +`, `Ctrl -` and `Ctrl 0`, `Cmd` on macOS) do nothing in mini mode; the mini window is always shown at 100% zoom.

### Layouts

The mini window comes in three layouts, which you choose in the [Advanced Settings](/settings/advanced#mini-mode):

- **Indicator left** (the default): the status indicator left of the two slots.
- **Indicator right**: the status indicator right of the two slots. The slots swap places as well, so your current call stays next to the status indicator.
- **Indicator only**: just the status indicator, in a small square window, for when you only want to see whether a call is running.

<img src="/img/interface/mini_mode_indicator_right.png" alt="The mini window in the Indicator right layout, with the current call next to the status indicator and the waiting call on the left" className="screenshot" style={{ width: "20.5rem" }} />

<img src="/img/interface/mini_mode_indicator_only.png" alt="The mini window in the Indicator only layout, with a green status indicator during a call" className="screenshot" style={{ width: "3rem" }} />

### Limitations

Mini mode is only available in the desktop window. In a [remote control](/using-vacs/remote-control) browser, clicking the status indicator does nothing, but you can change the mini mode settings there.

:::warning[Wayland]
On Linux with Wayland, vacs cannot keep the mini window on top of other windows, and it cannot remember or restore the position of the mini window. On KDE Plasma, the mini window also keeps its title bar, and the vacs window behavior KWin script fixes all three, see [KDE Plasma](/known-issues-limitations/wayland#kde-plasma).
:::

---

## Call States

### Incoming Call

When a station calls you:
- The calling station is highlighted.
- The call can be accepted by clicking on one of the blinking green buttons.
- Visual and audible feedback indicates, that the call has been established (sound + green indicator).

<img
src="/img/interface/tabbed_incoming_call.gif"
alt="vacs Settings Page"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

In the shown example, the sector **ACC N1 EC** (Caller) calls **APP VB-EC** (Recipient).

### Outgoing Call

In the simplest terms, initiating a call in vacs (without choosing a call source yourself, for that, see below) works as follows:

- Click the Station you intend to call.
- This corresponding button will be displayed in green with a gray border, until the recipient of the call has picked up. The button will then turn green without a gray border.
- The recipient sees your call source as the caller. If your FIR's dataset defines one for your position, vacs selects it automatically when you connect (see [Use default call sources](../settings/call.md#use-default-call-sources)). Without any call source, a generic identifier of your position is displayed on the recipient's end instead, here LOWW APP.

<img
src="/img/interface/tabbed_outgoing_call.png"
alt="vacs Settings Page"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

In the shown example, the sector **ACC E1 EC** (Recipient) is being called and has not picked up yet. No source was selected manually: **APP VB-EC** (dark orange) is the call source vacs selected automatically for the position, so the recipient sees the call coming from APP VB-EC.

---

## Call Source Selection
vacs allows selecting the originating station (call source) for outgoing calls. By using this, the recipient of your call, recieves a more precise description of the caller, rather than just a generic identifier of your position (e.g. APP-VB PLC instead of LOWW APP). 

The selected call source is indicated in orange color on the direct access page:

<img
src="/img/interface/tabbed_call_source.png"
alt="vacs Settings Page"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

There are two different types of call sources:
- Fixed Call Source (indicated in dark orange, **APP VB-EC** in this screenshot).
- Temporary Call Source (indicated in light orange, **APP VN-EC** in this screenshot).

These will be discussed in the following subchapters.

### Fixed Call Source
The fixed call source (**APP VB-EC** in the screenshot above) is the default station used for outgoing calls.

It remains active until manually changed.

### Temporary Call Source
A temporary call source (**APP VN-EC** in the screenshot above) can be selected for the next call only.

After the call ends, vacs automatically reverts to the fixed call source, if available.

:::tip Recommended Configuration
It is recommended to configure a **fixed call source** representing the station you most frequently call from.

This ensures that outgoing calls use the correct caller by default and avoids the need to manually select a call source for every call.
:::


