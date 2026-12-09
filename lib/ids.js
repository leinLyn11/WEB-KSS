// ID berurutan: nilai terbesar + 1 (cukup untuk aplikasi satu klinik).
async function nextId(db, koleksi, field) {
  const r = await db.collection(koleksi).find({}, { projection: { [field]: 1, _id: 0 } })
    .sort({ [field]: -1 }).limit(1).toArray();
  return r.length ? Number(r[0][field]) + 1 : 1;
}
module.exports = { nextId };
