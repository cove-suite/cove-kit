---
'@cove-suite/icons': minor
---

Android library via JitPack: `com.github.cove-suite:cove-kit:icons-v<version>` (repo-level coordinate while there is one Android module; AAR with the VectorDrawables and Compose ImageVectors). The Kotlin package is now `dev.cove.kit.icons` (was `com.cove.chat.ui.icons`). The Android sources moved out of the npm package to `android/icons` in the repo, so `android/` is no longer shipped on npm. Drawable names are unchanged (`ic_cove_*`, `ic_cove_std_*`); they now tint with `?android:attr/colorControlNormal` so the library needs no AppCompat.
