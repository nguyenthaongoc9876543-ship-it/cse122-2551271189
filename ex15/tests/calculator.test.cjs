const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const test = require('node:test');
const { runInNewContext } = require('node:vm');

const source = readFileSync(resolve(__dirname, '../js/script.js'), 'utf8');
const document = {
  getElementById: () => ({}),
  querySelector: () => ({ addEventListener() {} }),
  addEventListener() {},
};
const evaluate = runInNewContext(`${source}\n; tinhGiaTri`, { document });

for (const [expression, result] of [
  ['12+8*3', 36], ['(2+3)*4', 20], ['-(2+3)*4', -20],
  ['2*-3', -6], ['8/4/2', 1], ['8-4-2', 2],
  ['.1+0.2', 0.3], ['200*10%', 20], ['(25+25)%', 0.5],
  ['1.2e+21/3', 4e20],
]) {
  test(`${expression} = ${result}`, () => assert.equal(evaluate(expression), result));
}

for (const [expression, error] of [
  ['6/(3-3)', /Không thể chia cho 0/], ['(2+3', /Thiếu ngoặc đóng/],
  ['2+', /Biểu thức không hợp lệ/], ['2+3)', /Biểu thức không hợp lệ/],
  ['1e308*10', /Kết quả quá lớn/],
]) {
  test(`Báo lỗi cho ${expression}`, () => assert.throws(() => evaluate(expression), error));
}
