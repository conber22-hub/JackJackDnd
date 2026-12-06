import { test, expect, startDM } from './helpers.js';

test('Low quality renders varied, inexpensive woods and the actual Village of Barovia landmarks', async ({ page }) => {
  test.setTimeout(120_000);
  const terrainRequests = [];
  page.on('request', req => { if (/\/assets\/terrain\/.*\.glb$/.test(new URL(req.url()).pathname)) terrainRequests.push(req.url()); });
  await startDM(page, 'barovia', '2');

  const wood = () => page.evaluate(() => {
    const D = window.DreadDelve, { built, rock } = D.floorViews[0];
    return [built, rock].map(group => Object.fromEntries(group.children.flatMap(o => {
      const id = o.userData.variety || (o.userData.trees ? 'pine' : o.userData.woodSnags ? 'snag' : null);
      return id ? [[id, { count:o.count, perTree:o.geometry.attributes.position.count / 3,
        instanced:o.isInstancedMesh, placement:Array.from(o.instanceMatrix.array) }]] : [];
    })));
  });
  const woodland = await wood();
  for (const layer of woodland){
    expect(Object.keys(layer).sort()).toEqual(['broadleaf', 'leaningFir', 'pine', 'snag']);
    for (const batch of Object.values(layer)){
      expect(batch.count).toBeGreaterThan(0); expect(batch.instanced).toBe(true);
    }
    expect(layer.leaningFir.perTree).toBe(layer.pine.perTree);
    expect(layer.broadleaf.perTree).toBeLessThanOrEqual(layer.pine.perTree);
  }
  await page.evaluate(() => window.DreadDelve.buildFloor(0));
  expect(await wood()).toEqual(woodland);
  expect(terrainRequests).toEqual([]);

  const landmarks = () => page.evaluate(() => {
    const D = window.DreadDelve, f = D.get().floors[0], { built } = D.floorViews[0];
    return built.children.filter(o => o.userData.landmark).map(o => {
      const x = Math.round(o.position.x + D.get().meta.size / 2 - .5),
        y = Math.round(o.position.z + D.get().meta.size / 2 - .5), i = y * f.W + x;
      return { id:o.userData.landmark, onStone:f.masonry.includes(i), draws:o.children.length };
    });
  });
  expect(await landmarks()).toEqual([
    { id:'tavernWindow', onStone:true, draws:2 },
    { id:'churchSteeple', onStone:true, draws:1 },
  ]);

  // A cutaway landmark is visible as soon as the doorway is explored, never through undiscovered fog.
  await page.evaluate(() => {
    const D = window.DreadDelve; D.ui.tableView = true; D.get().explored[0] = new Set(); D.buildFloor(0);
  });
  expect(await landmarks()).toEqual([]);
  await page.evaluate(() => {
    const D = window.DreadDelve, f = D.get().floors[0], r = f.rooms.find(r => r.name === 'The tavern');
    const door = f.doors.find(d => (d.i / f.W | 0) === r.y - 1 && d.i % f.W >= r.x && d.i % f.W < r.x + r.w);
    D.get().explored[0].add(door.i); D.buildFloor(0);
  });
  expect(await landmarks()).toEqual([{ id:'tavernWindow', onStone:true, draws:2 }]);
});
