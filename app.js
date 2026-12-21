const { exec } = require('child_process');
function ping(host) { exec('ping -c 1 ' + host); }
function calc(input) { return eval(input); }
module.exports = { ping, calc };