const createCrudRouter = require("./crudRouter");

module.exports = createCrudRouter({
  table: "events",
  plural: "events",
  singular: "event",
  publicFilters: { published: true },
  publicOrder: "date",
  publicAscending: true,
  normalize: (body) => ({
    title: body.title,
    date: body.date,
    time: body.time,
    venue: body.venue,
    description: body.description,
    image_url: body.image_url || body.imageUrl,
    registration_link: body.registration_link || body.registrationLink,
    published: body.published === undefined ? true : body.published,
  }),
});
