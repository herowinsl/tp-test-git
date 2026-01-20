var parseHeadline = function(str) {
  var headlineRegExp = /^(\#{1,6})\s*([^\#\n]+)$/gm;
  return str.replace(headlineRegExp, function(match, hashes, content) {
    var count = hashes.length;
    return '<h' + count + '>' + content.trim() + '</h' + count + '>\n';
  });
};

var parseLink = function(str) {
  var linkRegExp = /\[([^\[]+)\]\(([^\)]+)\)/;
  var stra = [];
  while ((stra = linkRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], '<a ' + 'href="' + stra[2] + '">' + stra[1] + '</a>');
  }
  return str;
}


var markdown = {
 parse: function (str, strict) {
  'use strict';
  str = parseHeadline(str);
  str = parseLink(str);
  str = parseCode(str);
  return str;
 }
};
var parseCode = function(str) {
  var codeRegExp = /(`)(.*?)\1/;
  var stra = [];
  while ((stra = codeRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], '<pre>' + stra[2] + '</pre>');
  }
  return str;
}
module.exports = markdown;
