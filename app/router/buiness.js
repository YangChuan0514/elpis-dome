module.exports = (app, router) => {
    const { buiness: BuinessController } = app.controller;
    router.get(
      "/api/proj/product/list",
      BuinessController.getList.bind(BuinessController)
    );
    router.delete(
      "/api/proj/product",
      BuinessController.remove.bind(BuinessController)
    );
    router.get(
      "/api/proj/product/name",
      BuinessController.nameList.bind(BuinessController)
    );
  };
  