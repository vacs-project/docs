---
sidebar_position: 3
---

# Radio Page

The **Radio page** integrates with [TrackAudio](https://github.com/pierr3/TrackAudio) and lets you manage your radio stack without leaving the vacs window. It is available whenever the TrackAudio radio integration is selected, whether or not TrackAudio is currently connected.

:::warning
The Radio page is currently only available if the TrackAudio radio integration is selected in the transmit configuration. See [Transmit Modes](../settings/transmit.md) for more information.

The page remains inactive if you use the Audio for Vatsim radio integration.
:::

<img
src="/img/radio/radio_overview.png"
alt="Radio Page"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

---

## When TrackAudio is not connected

You can open the Radio page even while vacs has no connection to TrackAudio, or while TrackAudio itself is not connected to VATSIM voice. Instead of your radio stack, the page then shows one of these messages:

| Message | Meaning |
|---------|---------|
| No TrackAudio radio connection. | vacs is not connected to TrackAudio, for example because TrackAudio is not running yet. Your radio PTT key does nothing until vacs is connected again. A **Retry** link is shown below it. |
| TrackAudio radio connection failed. | The connection was lost, or several transmit attempts in a row got no response. This is the same state that turns the Radio button red, see [Troubleshooting](#the-radio-button-turned-red). A **Retry** link is shown below it. |
| TrackAudio is not connected to VATSIM voice. | vacs is connected to TrackAudio, but TrackAudio has no voice connection, so it has no frequencies to show. This happens before you press **Connect** in TrackAudio, and can happen after you reconnect to the VATSIM network, because TrackAudio drops its voice connection when you disconnect. Press **Connect** in TrackAudio, and your frequencies appear here as soon as it is connected. |

Click **Retry** to attempt the connection again. Start TrackAudio and connect it to the network first, otherwise the attempt fails again and the same message stays on the page. The voice message has no **Retry** link, because reconnecting vacs to TrackAudio does not connect TrackAudio to voice.

<img
src="/img/radio/radio_no_connection.png"
alt="The Radio page without a TrackAudio connection"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

The **Radio** button in the bottom control bar stays available in this state as well: clicking it opens the Radio page and retries the connection at the same time. The button is only disabled in the "Radio Integration not configured" state, see [Radio](./overview.md#radio).

---

## Add a station

To add a station, enter the desired callsign in the text field and hit enter or click the "+" button next to it. Manually adding a frequency is not supported.

With a long list of stations, the text field can move out of view at the top of the page. Scroll up or click the tab at the top edge to reach it, see [Hidden content](./overview.md#hidden-content).

:::info
This will only add the exact station you entered due to a limitation of the TrackAudio API.
Adding all child stations automatically is not possible.
:::

:::note
Removing a station is currently not supported due to a limitation of the TrackAudio API.
:::

## Frequency Object

A frequency object represents a single station in its current state and controls its usage.

<img
src="/img/radio/radio_freqobj.png"
alt="Frequency Object"
style={{
    width: "10.5rem",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

---

You can toggle receiving and transmitting by clicking either Rx or Tx. Clicking Tx automatically enables Rx.

<div style={{display: "flex", gap: "2rem", justifyContent: "center", alignItems: "center", marginBottom: "var(--ifm-leading)"}}>
<img
src="/img/radio/radio_freqobj_rx.png"
alt="Frequency Object Rx"
style={{
    width: "10.5rem",
    display: "block",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

<img
src="/img/radio/radio_freqobj_tx.png"
alt="Frequency Object Tx"
style={{
    width: "10.5rem",
    display: "block",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>
</div>

If you actively receive or transmit on that station, the respective button will be blue.

<div style={{display: "flex", gap: "2rem", justifyContent: "center", alignItems: "center", marginBottom: "var(--ifm-leading)"}}>
<img
src="/img/radio/radio_freqobj_rx_active.png"
alt="Frequency Object Rx Active"
style={{
    width: "10.5rem",
    display: "block",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

<img
src="/img/radio/radio_freqobj_tx_active.png"
alt="Frequency Object Tx Active"
style={{
    width: "10.5rem",
    display: "block",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>
</div>

By clicking the speaker icon, audio output can be toggled to the speaker device configured in TrackAudio.

<img
src="/img/radio/radio_freqobj_speaker.png"
alt="Frequency Object Speaker"
style={{
    width: "10.5rem",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

:::warning
The headset and speaker devices playing the radio transmissions are **separate** from the ones in vacs and need to be configured in TrackAudio.
:::

## Cross Coupling

Two coupling modes are available, configurable in the [Advanced Settings](../settings/advanced.md).

**Original mode**: Click **CPL** to enter Couple Mode, then click the desired frequency objects one by one. Click **CPL** again to exit Couple Mode. You can also **double-click CPL** outside of Couple Mode to immediately couple all TX-enabled frequencies at once.

<img
src="/img/radio/radio_cross_couple_original.gif"
alt="Frequency Cross Couple (Original mode)"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

:::note
In Original mode, do not click the Rx, Tx or speaker button when selecting frequencies to couple; click the left side of the frequency object instead.

Cross coupling automatically enables Tx and Rx.
:::

---

**Fast mode**: Click **FAST CPL** to immediately couple all TX-enabled frequencies at once, without entering Couple Mode. The button label changes from **CPL** to **FAST CPL** when this mode is active. To uncouple an individual frequency in Fast mode, toggle its **TX** off.

<img
src="/img/radio/radio_cross_couple_fast.gif"
alt="Frequency Cross Couple (Fast mode)"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

---

A cross coupled frequency is indicated by two arrows next to the speaker.

<img
src="/img/radio/radio_freqobj_cross_coupled.png"
alt="Frequency Object Cross Coupled"
style={{
    width: "10.5rem",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

---

## Troubleshooting

### The radio button turned red

The radio button turns red when vacs has lost its connection to TrackAudio, or when several
transmit attempts in a row got no response from TrackAudio. The second case is the important one:
your radio PTT is pressing, but nothing is reaching TrackAudio, and nothing else on screen would
tell you.

Click the red button to reconnect. This re-establishes the link to TrackAudio and clears vacs's
transmission state, so it is also the right first step if PTT feels stuck.

<img
src="/img/radio/radio_button_error.png"
alt="The radio button in its error state"
style={{
    width: "12.5rem",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

### TrackAudio is running, but vacs does not connect

Check that only one TrackAudio window is open. vacs can only connect to the one you started first.
If you close that one, the other keeps running, but vacs cannot connect to it and shows
"No TrackAudio radio connection."

Two TrackAudio windows also keep disconnecting each other from VATSIM voice, which turns your
frequencies off every few seconds. Close all TrackAudio windows, then start it once.

### PTT no longer transmits, and only reconnecting TrackAudio helps

If your radio PTT stops transmitting after a while, the radio button stays its normal color, and
the only thing that brings it back is disconnecting and reconnecting TrackAudio itself, then the
problem is on the TrackAudio side rather than in vacs.

In this situation TrackAudio does receive the key press from vacs and reports back that it has
started transmitting, but no audio reaches the network. vacs has no way to see past that point, so
it cannot detect or fix it. Reconnecting TrackAudio's voice connection clears it.

:::tip
If you hit this, it is worth reporting to the TrackAudio developers with a TrackAudio log covering
the affected period. A vacs log alone can only show that vacs sent the transmission and TrackAudio
acknowledged it.
:::