const createCrudRouter = require("./crudRouter");

module.exports = createCrudRouter({
  table: "gallery_items",
  plural: "gallery",
  singular: "item",
  publicFilters: { published: true },
  publicOrder: "created_at",
  imageBucket: "gallery",
  normalize: (body, image) => {
    const imageUrl = image?.filePath || body.image_url || body.imageUrl || body.media_url;
    return {
      title: body.title,
      category: body.category || "Campus",
      description: body.description,
      media_type: body.media_type || "image",
      media_url: imageUrl,
      image_url: imageUrl,
      published: body.published === undefined ? true : body.published,
    };
  },
  serialize: (row) => ({
    ...row,
    image_url: row.image_url || row.media_url || "",
  }),
});
