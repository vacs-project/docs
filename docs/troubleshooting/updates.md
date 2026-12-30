---
sidebar_position: 3
---

# Updates

## Update fails with the RPM package

In this situation you installed vacs from the `.rpm` package, clicked **Update & Restart**, entered
your password, possibly twice, and the update still failed.

vacs signs its RPM packages with a key of its own. Your system has to know that key before it
installs a signed package. Fedora 45 and newer refuse packages signed with an unknown key, and
other distributions are expected to follow. Installing vacs by hand with `dnf` does not check the
key, so the first install works and only the built-in updater runs into the problem.

The `.deb` package and the AppImage are not affected.

### What to do

1. Import the signing key once:

    ```bash
    sudo rpm --import https://raw.githubusercontent.com/vacs-project/vacs/main/docs/rpm-signing-key.pem
    ```

2. Start the update again from the [Settings](../getting-started/updating.md#applying-an-update).

You only need to do this once.

If you want to check the key before importing it, its fingerprint is
`D132 5E39 9B73 6B07 DFDE 8AB8 E6EB 1DC8 A5EA B2C5`.

---

## "Failed to kill vacs" on Windows

In this situation you started an update on Windows, and the installer stopped with "Failed to kill
vacs. Please close it first then try again", even though vacs was already closed.

The installer cannot replace the vacs program file while something else has it open. That can be
another program or a Windows service, not only vacs itself. Since v3.2.1, the installer waits up to
about 12 seconds for the file to become free before it gives up. Your installed version stays in
place when the update stops.

### What to do

1. Close the installer and start vacs again.
2. Start the update again from the [Settings](../getting-started/updating.md#applying-an-update).
3. If it fails again, restart Windows and repeat the update.

---

## vacs does not start after an update on Windows

Sometimes vacs does not open again by itself after an update on Windows. The update is installed
in this case. Start vacs from the Start menu or your desktop shortcut as usual.

We are still looking for the cause, see [issue #1570](https://github.com/vacs-project/vacs/issues/1570).
