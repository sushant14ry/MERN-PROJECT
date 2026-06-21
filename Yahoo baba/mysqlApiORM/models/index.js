import Sequelize from "sequelize";

const sequelize = new Sequelize("contact", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

sequelize
  .authenticate()
  .then(() => {
    console.log("Database Connected");
  })
  .catch((err) => {
    console.log("Error in Database Connection" + err.stack);
  });

export default sequelize;
