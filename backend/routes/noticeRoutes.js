const createCrudRouter = require("./crudRouter");
const { dateOnly } = require("./contentHelpers");

module.exports = createCrudRouter({
  table: "notices",
  plural: "notices",
  singular: "notice",
  publicFilters: { published: true },
  publicOrder: "date",
  normalize: ({ is_active, published, ...body }) => ({
    title: body.title,
    description: body.description,
    category: body.category,
    date: body.date,
    pdf_url: body.pdf_url || body.pdfUrl,
    image_url: body.image_url || body.imageUrl,
    published: is_active ?? published ?? true,
  }),
  serialize: (row) => ({
    ...row,
    date: dateOnly(row.date),
    is_active: row.published,
  }),
});
