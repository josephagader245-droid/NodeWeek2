const { length, adder } = require("./singleexport");

module.exports.length = function(arr){
    return 'There are ' + arr.length + ' element in this array';
};

module.exports.adder = function(a,b){
    return `The sum is ${a + b}`;
};

var pi = 3.142;

module.exports = {
    length,
    adder,
    pi
};