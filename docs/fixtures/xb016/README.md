# XB-016: Carousel image placement

Use a disposable Studio Card Carousel with JSON editing enabled as documented in
the repository README. Build and serve this branch's Carousel assets first.

1. Open **Edit → JSON → Choose File** and import `legacy.json`, `left.json`, or
   `right.json`. **Importing saves immediately.** Reopen the editor after import;
   do not save stale form data. Publishing the unit is a separate action.
2. Each fixture contains two horizontal images with conflicting per-card positions,
   a vertical image, a background image and a text-only control.
3. Under **Settings → Image position**, legacy and Left select Left; Right selects
   Right. Only this carousel-wide selector controls the horizontal image positions.
4. Change the selector, save, reopen and export the data. The root `imagePosition`
   is preserved. Legacy omission defaults to `left` on save.
5. Enable a horizontal image's background mode, save and reopen. The selector
   retains its choice and background treatment is unchanged. Disable background
   mode: the regular image returns to the selected side. Authored vertical cards
   keep images above the text. Added horizontal image cards use the same side.
6. In Preview, check both horizontal images at 1440px: images are left for legacy
   and Left, right for Right, with text opposite and rounded outside corners.
   Existing image fitting is retained; the other three controls are unchanged.
7. Resize **1440 → 390 → 767 → 768 → 1440px** without refreshing. Images remain
   above text below 768px and return to the selected side from 768px. Navigate to
   all five cards using arrows and dots; check keyboard focus on the selector.

Published learner verification requires separate authorization to publish a test
unit. Record Studio persistence, Preview and published learner results separately.
XB-014 image-share compatibility remains unverified until that feature exists.
