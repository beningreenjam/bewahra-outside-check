# Bewahra outside check

This repository checks, from outside, that what Bewahra publishes works for someone who has nothing but the public instructions.

It holds no secret and no repository variable. Everything it downloads is public.

## What it checks

- The `bewahra` command-line tool installs with the documented shell command on Linux and macOS, and with the documented PowerShell command on Windows, and the installed tool runs.
- The Gate action resolves as `bewahra/gate@v0` and by version tag, downloads Gate and starts it.

`.github/workflows/bewahra.yml` is the workflow from the Gate setup guide, unchanged. `.github/workflows/outside-check.yml` runs the installers and the version-pinned action references.

`src/greeting.ts` exists only so that the tools have something to analyse.

## Run it again

Push to `main`, or start **Outside check** by hand from the Actions tab. To check another release, change the version tags in `outside-check.yml`.
