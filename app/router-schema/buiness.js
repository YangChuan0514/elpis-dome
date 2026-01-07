module.exports = {
    "/api/proj/product/list": {
      get: {},
      delete: {
        query: {
          type: "object",
          properties: {
            product_id: {
              type: "string",
            },
          },
          required: ["product_id"],
        },
      }
    },
  };
  