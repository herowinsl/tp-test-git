var parseHeadline = function(str) {
  var headlineRegExp = /^(\#{1,6})\s*([^\#\n]+)$/gm;
  return str.replace(headlineRegExp, function(match, hashes, content) {
    var count = hashes.length;
    return '<h' + count + '>' + content.trim() + '</h' + count + '>\n';
  });
};

var parseLink = function(str) {
  var linkRegExp = /\[([^\]]+)\]\(([^)]+)\)/g;
  return str.replace(linkRegExp, function(match, text, url) {
    return '<a href="' + url + '">' + text + '</a>';
  });
};

var parseBold = function(str) {
  var boldRegExp = /\*\*(.*?)\*\*/g;
  return str.replace(boldRegExp, function(match, content) {
    return '<strong>' + content + '</strong>';
  });
};

var parseStrong = function(str) {
  var strongRegExp = /~~(.*?)~~/g;
  return str.replace(strongRegExp, function(match, content) {
    return '<strong>' + content + '</strong>';
  });
};

var parseItalic = function(str) {
  var italicRegExp = /(\*|_)(.*?)\1/g;
  return str.replace(italicRegExp, function(match, p1, content) {
    return '<i>' + content + '</i>';
  });
};

var parseHorizontaleLine = function(str) {
  var horizontalRegExp = /^(\*\*\*|---|___)$/gm;
  return str.replace(horizontalRegExp, '<hr>');
};

var markdown = {
  parse: function(str, strict) {
    'use strict';
    str = parseHeadline(str);
    str = parseBold(str);
    str = parseStrong(str);
    str = parseItalic(str);
    str = parseLink(str);
    str = parseHorizontaleLine(str);
    return str;
  }
};

module.exports = markdown;
