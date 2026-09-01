/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

// Collapsing behavior disabled: nav links always stay inline in the header
// (see _sass/_navigation.scss, .visible-links) instead of being moved into
// the hidden dropdown, so this is kept as a no-op for compatibility.
function updateNav() {}

$btn.on('click', function() {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});