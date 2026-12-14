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
