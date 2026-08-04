const u = (id: string, w: number, q = 75) =>
  `https://images.unsplash.com/photo-${id}?q=${q}&w=${w}&auto=format&fit=crop`;

export const IMG = {
  welder: u("1504328345606-18bbc8c9d7d1", 2000),
  metalMacro: u("1537462715879-360eeb61a0ad", 1400),
  toolsWall: u("1530124566582-a618bc2615dc", 1400),
  blacksmith: u("1473621038790-b778b4750efe", 1600),
  drafting: u("1503387762-592deb58ef4e", 1600),
  steelFrame: u("1429497419816-9ca5cfb4571a", 2000),
  warehouse: u("1587293852726-70cdb56c2866", 2000),
  facade: u("1494891848038-7bd202a2afeb", 1600),
  orangeArch: u("1486718448742-163732cd1544", 2000),
  siteAerial: u("1541888946425-d81bb19240f5", 1800),
};
