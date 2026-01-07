module.exports = {
    name: 'elpis-start',
    db:{
      client: 'mysql',
      connection: {
        host: 'localhost',
        user: 'root',
        password: '123456',
        database: 'elpis',
      },
      pool: {
        min: 2,
        max: 10,
      },
    }
  }