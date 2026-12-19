const createCrudRouter = require("./crudRouter");

module.exports = createCrudRouter({
  table: "fees",
  plural: "fees",
  singular: "fee",
  publicOrder: "course",
  publicAscending: true,
  normalize: (body) => ({
    course: body.course,
    duration: body.duration,
    total_fee: body.total_fee,
    first_year_fee: body.first_year_fee,
    other_fee: body.other_fee,
  }),
});
