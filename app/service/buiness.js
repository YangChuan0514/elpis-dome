const BaseService = require('@yangchuan0514/elpis').Service.Base;
module.exports = (app) => {
  return class ProjectTextService extends BaseService(app) {
    async nameList() {
      let nameOptions = [
        {
          label: "王小虎1",
          value: "王小虎1",
        },
        {
          label: "王小虎2",
          value: "王小虎2",
        },
        {
          label: "王小虎3",
          value: "王小虎4",
        },
      ];
      return {
        data: nameOptions,
        meta: {},
      };
    }
    async getList(query) {
      let { pageSize, currentPage, ...rest } = query;
      let list = [
        {
          product_id: "1",
          product_name: "王小虎1",
          price: 22,
          inventory: 100,
          create_time: "2023-01-01",
        },
        {
          product_id: "2",
          product_name: "王小虎2",
          price: 23,
          inventory: 100,
          create_time: "2023-01-01",
        },
        {
          product_id: "3",
          product_name: "王小虎3",
          price: 24,
          inventory: 100,
          create_time: "2023-01-01",
        },
      ];
      if (rest.product_id) {
        list = list.filter((item) => item.product_id === rest.product_id);
      }
      if (rest.price) {
        list = list.filter((item) => item.price == rest.price);
      }
      if (rest.product_name) {
        list = list.filter((item) => item.product_name == rest.product_name);
      }
      return {
        data: list,
        meta: {
          total: list.length,
          pageSize: pageSize,
          currentPage: currentPage,
        },
      };
    }
    async remove({ product_id, proj_key }) {
      if (!product_id) {
        throw new Error("product_id is required");
      }
      return {
        data: {
          product_id,
          proj_key,
        },
        meta: {},
      };
    }
  };
};
