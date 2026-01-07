const ELpis = require('@yangchuan0514/elpis');

// 设置环境变量，webpack 配置需要读取这个变量
process.env._ENV = 'local';

ELpis.startServer({
  name: '希腊女神',
  homePath: '/view/dashboard',
  apiSignKey:'asfnaosfja487hasfh3898has9e82hfh3'
});
ELpis.buildFrontend('local');