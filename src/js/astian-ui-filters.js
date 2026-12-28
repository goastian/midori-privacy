// The generic ads.* rule also matches the Astian Ads control panel.
// Restrict these exceptions to UI assets loaded by ads.astian.org itself.
export default [
    '@@||ads.astian.org/build/assets/$script,stylesheet,font,domain=ads.astian.org',
    '@@||ads.astian.org/vendor/orchid/css/$stylesheet,domain=ads.astian.org',
    '@@||ads.astian.org/vendor/orchid/js/$script,domain=ads.astian.org',
    '@@||ads.astian.org/cdn-cgi/scripts/*/cloudflare-static/rocket-loader.min.js$script,domain=ads.astian.org',
].join('\n');
