---
sidebar_position: 4
---

# Login

## vacs asks you to log in again on Linux

In this situation you were logged in before, but vacs shows the login page when you start it.

vacs protects your saved login with a key in your system's keyring. While the keyring is locked,
vacs cannot read that key and asks you to unlock the keyring. If you cancel that prompt, vacs starts
without your saved login. On some desktops, such as Fedora 45 with GNOME, the same happens if you
do not answer the prompt within a minute. Your saved login is kept in both cases.

### What to do

1. Close vacs and start it again.
2. Unlock the keyring when you are asked to. vacs then uses your saved login.
3. If no prompt appears, restart your computer and start vacs again. On Fedora 45 with GNOME, the
   system does not show the prompt again after you cancel it until you restart.

You can also log in and use vacs without unlocking the keyring, but vacs cannot save that login, so
you may have to log in again the next time you start it.
