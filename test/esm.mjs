import { strict as assert } from 'node:assert';
import { Store } from '../dist/locally.mjs';

describe('ES module', function () {
  it('should compress and read values in Node', function () {
    const store = new Store();
    for (const value of ['value', 'null', 'undefined', null, undefined]) {
      store.set('esm', value, { compress: true });
      assert.equal(store.get('esm'), value);
    }
    store.remove('esm');
  });
});
