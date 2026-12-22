---
sidebar_position: 5
---

# Call Settings

The **Call Config** Menu allows you to change various call-related settings, customising how calls behave, with options for priority calls, visual highlights, and sound effects.

---

## Opening Call Config

The **Call Config** Menu can be accessed from the settings page (1), by clicking the **Call** button (2).

<img
src="/img/settings/CallConfig.png"
alt="vacs Settings Page with the settings button and the Call button numbered 1 and 2"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

The Call Config page lists its options in two columns, each switched on or off by the checkbox next to it. **General** on the left covers how calls behave, **Sounds** on the right the notification sounds of a call. All of them are enabled by default, except **Always relay calls**. Below both columns, the **Ring sounds** section lets you replace the built-in chimes with your own sound files.

---

## General
The left column of the page holds these settings:

### Highlight incoming target
When enabled, the target of an incoming call will be visually highlighted (light green).

### Enable priority calls
When enabled, priority calls are accepted.

Priority calls can be distinguished from normal calls by a yellow border visible in the call-sequence, as well as a special sound.  They can be initiated by clicking the **PRIO** button before commencing a call.

### Use default call sources
When enabled, vacs automatically sets your default call source based on the position you are logged in with. The first matching station defined in the dataset by your vACC and currently controlled by you is selected. You can still override this manually at any time.

If disabled, no default call source is set automatically and you will need to select one yourself.

### Always relay calls
Available from **vacs 2.6.0**.

When enabled, call audio is always sent through one of our relay servers instead of directly to the other controller. This setting is **disabled** by default.

Normally vacs sends call audio **directly** between the two controllers, which keeps latency as low as possible. A relay server is only used when a direct connection cannot be established. Turning this setting on skips the direct attempt entirely and always uses the relay.

You should only enable this if you regularly have trouble hearing the other controller. See [One-way audio](../troubleshooting/audio.md#one-way-audio-you-cannot-hear-the-other-controller) for when that applies and what vacs already does about it on its own.

This setting only affects **your** client. It does not require anything of the controller you are calling, and it works regardless of which version they are running.

:::note[Latency]
Relaying adds a detour through our server, so calls connect and carry audio slightly slower than a direct connection. The difference is small and usually not noticeable in conversation, but there is no reason to leave this on if your calls work fine without it.
:::

The relay servers are run by the vacs core maintainers, and relayed audio is not recorded or stored. See [About the relay servers](../troubleshooting/audio.md#about-the-relay-servers), our [Privacy Policy](../legal/privacy-policy.md#34-audio-data) and our [Terms of Use](../legal/disclaimer.md).

### End active call on accept
Available from **vacs 3.0.0**.

When enabled, clicking a ringing call while you are in a call ends the call you are in and accepts the new one in one step. You are only ever in one call at a time. This setting is **enabled** by default.

If you prefer to finish each call yourself, turn the setting off. A ringing call then cannot be accepted while you are in a call, and clicking it does nothing: end your current call with **END** first, then pick up. See [Receiving a call](../using-vacs/receiving-a-call.md#when-you-are-already-in-a-call).

The setting applies wherever you click an incoming call: the flashing key of the caller, its answer key in the call queue on the right, or its slot in the [mini mode](/interface/overview#mini-mode) window. Even with the setting on, a few things keep you from picking up:

- **A call you placed is still ringing.** As long as the other controller has not answered, a ringing incoming call cannot be accepted. End your outgoing call with **END** first.
- **A rejected or failed call is still shown in the call display.** Clear it first by clicking it, as without this setting.
- **The [Accept first call](./hotkeys.md#accept-first-call) hotkey** is not affected. It still does nothing while you are in a call.

:::warning[Conference calls]
If the call you are in is a [conference](../using-vacs/conference-calls.md), accepting a new call takes you out of the conference, exactly like pressing **END**. If you are the **conference leader**, that ends the conference for everyone in it.

Because this setting is on by default, a single click on a ringing call can end a conference for all its participants. Keep that in mind while you lead one, or turn the setting off if you would rather end calls only with **END**.
:::

---

## Sounds
The right column of the page turns the notification sounds of a call on or off:

### Call start
When enabled, a notification sound is played when a call is successfully initiated. This provides audible confirmation that the call has been successfully established.

:::info[Call Establishment Delay]
When initiating or receiving a call, there is a short delay of approximately **50-200 milliseconds** before the call is fully established.

This delay is visually indicated by the **orange circle** in the top-left corner, which turns **green** once the connection is active.

If **Call start** is enabled, this state change is also confirmed audibly.
:::

### Call end
When enabled, a notification sound is played when a call ends. This confirms that the call has been terminated.

### Participant joined
Available from **vacs 3.0.0**.

When enabled, a short sound is played when another controller joins a call you are already on. This only applies to [conference calls](../using-vacs/conference-calls.md): the first controller joining a call is its start, and is announced by the call start sound instead. The same goes for you joining a conference that is already running: you hear the call start sound once, not a joined sound for everyone who was already in it.

Turning the setting on plays the sound once, so you know what to listen for.

<img
  src="/img/settings/CallConfigPage.png"
  alt="The Call Config page with the Participant joined and Participant left sounds marked"
  className="screenshot"
  style={{ width: "75%" }}
/>

The two conference sounds are marked in the screenshot above:

1. **Participant joined**
2. **Participant left**

### Participant left
Available from **vacs 3.0.0**.

When enabled, a short sound is played when a controller leaves a call that carries on without them. When the last other controller leaves, the call is over and the call end sound is played instead.

Turning the setting on plays the sound once, so you know what to listen for.

---

## Ring sounds
Available from **vacs 2.8.0**.

By default, an incoming call plays a short built-in chime, and a [priority call](../using-vacs/making-a-call.md#prio-calls) plays a more urgent one. The **Ring sounds** section at the bottom of the Call Config page lets you replace either of them with a sound file of your own, for example the ringing tone you are used to from the real system at your unit.

<img
src="/img/settings/CallConfigRingSounds.png"
alt="The Ring sounds section of the Call Config with a custom ring sound selected"
style={{
    width: "75%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

Each ring has a field that reads **Built-in chime** or the name of the chosen file, followed by a **loop** button and an **X**.

- Click the field to open a file dialog and pick a `.wav` file. vacs plays it once so you can check it.
- Click the **X** to go back to the built-in chime for that ring. It plays once as confirmation.
- Click the **loop** button (two circling arrows) to repeat your custom sound until you pick up. It turns blue while it is on. Click it again to play the sound only once.
- Hover the field to see the full path.

The **Priority ring** field is only available while **Enable priority calls** is on, since a priority call is the only thing that plays it.

The file has to be a **WAV** file between **0.1 and 30 seconds** long. Other formats such as MP3 are not supported. Mono or stereo, and any common sample rate, are fine: vacs converts the file to what your output device needs. If a file cannot be used, vacs tells you why and keeps the previous sound.

Unless the loop button is on, the sound plays once per incoming call, through the [speaker device](./audio.mdx#audio-device-configuration) when one is configured and otherwise through your headset, and it stops as soon as you pick up. vacs levels every custom file to the loudness of the built-in chime, so the [Chime Volume](./audio.mdx#chime-volume) slider means the same thing whichever sound is set, and releasing that slider plays the current ring sound as well.

:::tip[Looping a ring sound]
Available from **vacs 3.0.0**.

A looping ring sound starts again **3 seconds** after it finished, until no incoming call is ringing any more, for example because you picked up the last one or the caller hung up. Only custom sounds can loop: the button is greyed out while a ring uses the built-in chime or its file cannot be loaded. vacs remembers the loop setting when you clear or replace the file.

To change the pause, set `ring_sound_loop_pause_seconds` in the `[audio]` section of `audio.toml`, for example `ring_sound_loop_pause_seconds = 1.5`, and restart vacs. **Open Config** in the [Miscellaneous settings](./misc.md#open-config) opens the folder. `0` repeats the sound without a pause.
:::

:::note[Keep the file in place]
vacs remembers the path of the file, not its contents. If you move or delete the file, vacs plays the built-in chime from the next start on, and the Call Config page shows the file name in red until you pick a file again or press the **X**.
:::

:::info[Remote control]
Choosing a file is only possible in the desktop client, because the file dialog opens there. A [remote control](../using-vacs/remote-control.md) session shows the current sounds, can turn looping on or off, and can reset them to the built-in chime.
:::
