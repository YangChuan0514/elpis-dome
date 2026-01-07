module.exports = {
  name: "淘宝",
  desc: "淘宝电商管理系统",
  homePage: "?proj_key=taobao&key=product",
  menu: [
    {
      key: "order",
      moduleType: "iframe",
      iframeConfig: {
        path: "https://element.eleme.cn/#/zh-CN/component/checkbox",
      },
    },
    {
      key: 'client',
      menuType: "group",
      subMenu: [
        {
          key: "client1",
          name: "客户管理1",
          menuType: "module",
          moduleType: "custom",
          customConfig: {
            path: "/todo",
          },
        },
        {
          key: "client2",
          name: "客户管理2",
          menuType: "module",
          moduleType: "custom",
          customConfig: {
            path: "/todo",
          },
        },
        {
          key: "client3",
          name: "客户管理3",
          menuType: "module",
          moduleType: "custom",
          customConfig: {
            path: "/todo",
          },
        },
      ]
    },
    {
      key: "operating",
      name: "运营活动",
      menuType: "module",
      moduleType: "sider",
      siderConfig: {
        menu: [
          {
            key: "coupon",
            name: "优惠卷",
            menuType: "module",
            moduleType: "custom",
            customConfig: {
              path: "/todo",
            },
          },
          {
            key: "limited",
            name: "限量购",
            menuType: "module",
            moduleType: "custom",
            customConfig: {
              path: "/todo",
            },
          },
          {
            key: "festivak",
            name: "节日活动",
            menuType: "module",
            moduleType: "iframe",
            iframeConfig: {
              path: "https://element.eleme.cn/#/zh-CN/component/checkbox",
            },
          },
          {
            key: "festivak1",
            name: "节日活动1",
            menuType: "group",
            subMenu:[
              {
                key: "tag1",
                name: "标签1",
                menuType: "module",
                moduleType: "schema",
                schemeConfig: {
                  path: "/schema/taobao",
                },
              },{
                key: "tag2",
                name: "标签2",
                menuType: "module",
                moduleType: "iframe",
                iframeConfig: {
                  path: "https://element.eleme.cn/#/zh-CN/component/checkbox",
                },
              },{
                key: "tag3",
                name: "标签3",
                menuType: "module",
                moduleType: "custom",
                customConfig: {
                  path: "/todo",
                },
              }
            ]
          },
        ],
      },
    },
  ],
};
