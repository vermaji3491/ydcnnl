const createCrudRouter = require("./crudRouter");

module.exports = createCrudRouter({
  table: "courses",
  plural: "courses",
  singular: "course",
  publicFilters: { active: true },
  publicOrder: "name",
  publicAscending: true,
  normalize: (body) => ({
    name: body.name,
    code: body.code,
    duration: body.duration,
    eligibility: body.eligibility,
    seats: body.seats,
    fee: body.fee,
    description: body.description,
    image_url: body.image_url || body.imageUrl,
    active: body.active === undefined ? true : body.active,
  }),
});
