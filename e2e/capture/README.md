# Capture scripts

Scripts that take pictures of the prototype (the scene gallery, the share card) live here. They are run on request,
with `npm run capture`, and never by `npm run e2e` or `npm run check`: the suite ignores this folder.

A capture script is a file named `*.capture.ts` in this folder. It imports `test` from `../support/test`, so it gets
the same setup as a walk: the clock paused from before load, reduced motion, the introduction counted as seen. It
runs under the config beside this file, which takes one picture at a time at double density.
