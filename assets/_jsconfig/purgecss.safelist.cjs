// Added to the PurgeCSS safelist of hugolify-theme-bootstrap: what the site's
// scripts add after load, so never in hugo_stats.json.
// - .word: Splitting (js/features/animation.js), hero animation
// - svg: the arrows of Splide (site/vendors/_splide.sass)
module.exports = ['word', 'svg'];
