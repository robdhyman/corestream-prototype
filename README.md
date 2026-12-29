# CoreStream · Kharon prototype

A clickable prototype of Kharon, an agent that traces sanctions Exposure in an analyst's graph. Kharon is scripted (no live model) and the case is fictional.

**Live:** https://robdhyman.github.io/corestream-prototype/

```bash
npm install
npm run dev   # http://localhost:5173, best at 1520×1088
npm test      # the state layer's tests (vitest)
npm run e2e   # the browser suite: walks of the built prototype by real clicks (run `npm run build` first)
npm run check # everything, in order: type check, unit tests, build, browser suite
```

The suite walks a deployed copy when given its address:

```bash
E2E_BASE_URL=https://robdhyman.github.io/corestream-prototype/ npm run e2e
```

`?scene=S4` opens a scene; `[` and `]` step through them; `Shift+R` restarts.
