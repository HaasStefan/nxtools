import { moveFileAsync } from './move-file.js';

describe('moveFile', () => {
  it('should work', async () => {
    await expect(moveFileAsync('source/file.txt', 'destination/')).resolves.toEqual(undefined);
  });
});
