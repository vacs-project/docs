---
sidebar_position: 3
---

# Updating

vacs includes a built-in update mechanism that allows you to easily install new versions as they become available.

---

## Update Notification

When a new version of vacs is available, a notification will appear in the top bar of the application. \
The update indicator appears in the top navigation bar, directly below the current version number. \
This informs you that a newer version is ready to be installed.

<img
src="/img/getting-started/update_available.png"
alt="Update Available"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

Clicking the update notification will take you to the [Settings](../settings/misc.md) page, where you can start the update process. It will also automatically open the changelog for the new version so you can see what's changed and decide whether you want to update right away or continue using the current version.

Clicking the current version will take you to the release notes of the currently installed version, letting you easily review the changes introduced since your last update.

---

## Applying an Update

To update vacs:

- Open the **Settings** by clicking the settings button (1) in the top right corner or clicking the update notification.
- Locate the **Update & Restart** Button (2), which takes the place of **Check for Updates** while an update is available, and click it.

<img
src="/img/getting-started/update_available_settings.png"
alt="Start Update Process"
style={{
    width: "80%",
    display: "block",
    margin: "1.5rem auto",
    borderRadius: "8px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  }}
/>

vacs will then automatically:

- download the latest version,
- install the update,
- restart and launch the updated application.

If an update on Windows fails, or vacs does not open again afterwards, see
[Troubleshooting](../troubleshooting/updates.md#failed-to-kill-vacs-on-windows).

:::note[Update fails with the RPM package]
If you installed the `.rpm` package and the update asks for your password but then fails, your
system does not know the key vacs signs its packages with. Fedora 45 and newer refuse such
packages. Import the key once, then start the update again:

```bash
sudo rpm --import https://raw.githubusercontent.com/vacs-project/vacs/main/docs/rpm-signing-key.pem
```

If you want to check the key before importing it, its fingerprint is
`D132 5E39 9B73 6B07 DFDE 8AB8 E6EB 1DC8 A5EA B2C5`.

See [Update fails with the RPM package](../troubleshooting/updates.md#update-fails-with-the-rpm-package)
for details.
:::

:::tip[Best Practice]
It is always recommended to keep vacs up to date to ensure:

- bug fixes,
- compatibility with other systems,
- access to new features.
  :::

---

## Mandatory Updates

Some releases change how vacs talks to our server, and older versions can no longer connect once they are out. When such an update is available, a **Mandatory update** dialog covers the window right after vacs starts, in addition to the usual notification.

The dialog names the version you need, for example "In order to continue using VACS, you will need to update to version v3.0.0.", and offers two buttons:

- **Update** downloads and installs the new version. A progress bar shows the download, and vacs restarts on its own once the update is installed.
- **Quit** closes vacs without updating.

vacs cannot be used until you update. If the update fails, the dialog comes back so you can try again.

:::warning[Versions 1.x and 2.x No Longer Supported]
vacs versions 1.x and 2.x are no longer supported and can no longer connect to our server. Update to the latest available version to continue using vacs.

v2.0.0 changed the underlying protocol and call routing, and v3.0.0 changed how vacs talks to our server again to add [conference calls](../using-vacs/conference-calls.md). You can find more details about these changes in the [What's New](../whats-new.mdx) page, including [Migrating from v2.x to v3.0.0](../whats-new.mdx#migrating-from-v2x-to-v300).
:::
