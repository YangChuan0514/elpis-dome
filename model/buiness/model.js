module.exports = {
  model: "dashboard",
  name: "电商系统",
  menu: [
    {
      key: "product",
      name: "商品管理",
      menuType: "module",
      moduleType: "schema",
      schemaConfig: {
        api: "/api/proj/product", //schema解析页面api 遵循Restful规范
        schema: {
          // 板块数据结构
          type: "object", // 数据结构类型
          properties: {
            // 数据结构属性
            product_id: {
              type: "string",
              label: "商品ID",
              tableOption: {
                width: 300,
                "show-overflow-tooltip": true,
              },
              searchOption: {
                comType: "input",
              },
            },
            product_name: {
              type: "string",
              label: "商品名称",
              tableOption: {
                width: 200,
              },
              searchOption: {
                comType: "select",
                api: '/api/proj/product/name',
                default: '',
              },
            },
            price: {
              type: "number",
              label: "价格",
              tableOption: {
                width: 200,
              },
              searchOption: {
                comType: "select",
                default: 22,
                enumList: [
                  {
                    label: "22",
                    value: 22,
                  },
                  {
                    label: "23",
                    value: 23,
                  },
                  {
                    label: 24,
                    value: 24,
                  },
                ],
              },
            },
            inventory: {
              type: "number",
              label: "库存",
              tableOption: {
                width: 200,
              },
            },
            create_time: {
              type: "string",
              label: "创建时间",
              tableOption: {
                width: 200,
              },
            },
          },
        },
        tableConfig: {
          headerButtons: [
            {
              label: "添加商品",
              eventKey: "showComponent",
              type: "primary",
            },
          ],
          rowButtons: [
            {
              label: "编辑",
              eventKey: "showComponent",
              type: "warning",
            },
            {
              label: "删除",
              eventKey: "remove",
              type: "danger",
              params: {
                product_id: "schema::product_id",
              },
            },
          ],
        }, // 表格配置
        searchConfig: {}, // 搜索配置
        components: {}, // 组件配置
      },
    },
    {
      key: "order",
      name: "订单管理",
      menuType: "module",
      moduleType: "custom",
      customConfig: {
        path: "/todo",
      },
    },
    {
      key: "client",
      name: "客户管理",
      menuType: "module",
      moduleType: "custom",
      customConfig: {
        path: "/todo",
      },
    },
  ],
};
