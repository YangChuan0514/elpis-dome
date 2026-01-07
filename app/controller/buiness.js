const BaseController = require('@yangchuan0514/elpis').Controller.Base;
module.exports = (app) => {
  return class BuinessController extends BaseController(app) {
    async nameList(ctx) {
      const { buiness: BuinessService } = app.service;
      const res = await BuinessService.nameList(ctx);
      this.success(ctx, res.data, res.metadata);
    }
    async getList(ctx) {
      const { buiness: BuinessService } = app.service;
      const res = await BuinessService.getList(ctx.query);
      this.success(ctx, res.data, res.metadata);
    }
    async remove(ctx) {
      const { buiness: BuinessService } = app.service;
      const res = await BuinessService.remove({
        product_id: ctx.query.product_id,
        proj_key: ctx.request.header.proj_key,
      });
      this.success(ctx, res.data, res.metadata);
    }
  };
};
