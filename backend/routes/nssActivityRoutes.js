const createCrudRouter = require("./crudRouter");
const { dateOnly } = require("./contentHelpers");

module.exports = createCrudRouter({
  table: "nss_activities",
  plural: "activities",
  singular: "activity",
  publicFilters: { published: true },
  publicOrder: "activity_date",
  normalize: (body) => ({
    title: body.title,
    activity_date: body.activity_date || null,
    year: body.year,
    location: body.location,
    description: body.description,
    students_participated: body.students_participated,
    main_image: body.main_image || body.image_url,
    image_url: body.image_url || body.main_image,
    video_url: body.video_url,
    gallery: body.gallery || [],
    published: body.published === undefined ? true : body.published,
  }),
  serialize: (row) => ({
    ...row,
    activity_date: dateOnly(row.activity_date),
    image_url: row.image_url || row.main_image || "",
  }),
});
