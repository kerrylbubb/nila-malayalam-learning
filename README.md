# Nila HTTPS site bundle

This directory contains the static files for hosting Nila over HTTPS. It is
generated from the parent project by running:

```sh
python3 build_pages_site.py
```

The bundle includes only the audio files referenced by `audio-manifest.js`.
Publish the contents of this directory as the root of the GitHub Pages site.
