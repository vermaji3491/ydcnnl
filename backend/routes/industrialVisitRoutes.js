const createCrudRouter = require("./crudRouter");
const { dateOnly } = require("./contentHelpers");

module.exports = createCrudRouter({
  table: "industrial_visits",
  plural: "visits",
  singular: "visit",
  publicFilters: { published: true },
  publicOrder: "visit_date",
  normalize: (body) => ({
    company_name: body.company_name,
    visit_date: body.visit_date || null,
    location: body.location,
    category: body.category || "Manufacturing",
    duration: body.duration,
    students: body.students,
    purpose: body.purpose,
    description: body.description,
    what_students_saw: body.what_students_saw,
    activities: body.activities,
    learnings: body.learnings,
    outcomes: body.outcomes,
    coordinator: body.coordinator,
    main_image: body.main_image,
    video_url: body.video_url,
    gallery: body.gallery || [],
    published: body.published === undefined ? true : body.published,
  }),
  serialize: (row) => ({ ...row, visit_date: dateOnly(row.visit_date) }),
});
