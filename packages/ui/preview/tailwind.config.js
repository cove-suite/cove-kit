import preset from '@cove-suite/tokens/preset'

/** Same setup a consumer uses: the kit preset plus a content glob over the built UI package. */
export default {
  presets: [preset],
  content: ['./index.html', './src/**/*.{ts,tsx}', '../dist/**/*.js'],
}
